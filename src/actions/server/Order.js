"use server";

import { authOptions } from "@/lib/authOptions";
import { getServerSession } from "next-auth";
import { clearCart, getCartByUserId } from "./Cart";
import { collections, dbConnect } from "@/lib/dbConnect";
import { ObjectId } from "mongodb";
import { sendOrderMail } from "@/lib/sendOrderMail";
import { sendAdminOrderMail } from "@/lib/sendAdminOrderMail";

const ORDER_STATUSES = [
  "pending",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
];

export const createOrder = async (payloadData) => {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user || !session.id) {
      return { success: false, message: "Please login first." };
    }

    const cart = await getCartByUserId();

    if (!cart.length) {
      return { success: false, message: "Your cart is empty." };
    }

    const orderCollection = await dbConnect(collections.ORDERS);

    const totalPrice = cart.reduce(
      (sum, item) => sum + item.quantity * item.price,
      0,
    );

    const uuid = crypto.randomUUID().replace(/-/g, "").toUpperCase();
    const trackingId = `HRKZ-${uuid.slice(0, 4)}-${uuid.slice(4, 8)}`;

    const newOrderData = {
      ...payloadData,
      trackingId,
      userId: session.id,
      username: session.user.name || cart[0].username,
      email: session.user.email || cart[0].email,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      status: "pending",
      totalPrice,
      items: cart.map((item) => ({
        productId: item.productId,
        title: item.title,
        image: item.image,
        price: item.price,
        quantity: item.quantity,
      })),
    };

    const result = await orderCollection.insertOne(newOrderData);

    if (result.insertedId) {
      await clearCart();

      // Customer Confirmation Email
      try {
        await sendOrderMail(newOrderData);
      } catch (error) {
        console.error("Customer Order Email Error:", error);
      }

      // Admin and Super Admin Notification
      try {
        await sendAdminOrderMail(newOrderData);
      } catch (error) {
        console.error("Admin Order Email Error:", error);
      }
    }

    return { success: Boolean(result.insertedId) };
  } catch (error) {
    console.error("Create Order Error:", error);
    return { success: false, message: "Failed to create order." };
  }
};

export const getOrdersByUserId = async () => {
  const session = await getServerSession(authOptions);

  if (!session?.user || !session.id) {
    return [];
  }

  const orderCollection = await dbConnect(collections.ORDERS);

  const result = await orderCollection
    .find({ userId: session.id })
    .sort({ createdAt: -1 })
    .toArray();

  return result.map((order) => ({
    ...order,
    _id: order._id.toString(),
  }));
};

export const getSingleOrder = async (id) => {
  const session = await getServerSession(authOptions);

  if (!session?.user || !session.id || !id || !ObjectId.isValid(id)) {
    return null;
  }

  const orderCollection = await dbConnect(collections.ORDERS);

  const result = await orderCollection.findOne({
    _id: new ObjectId(id),
    userId: session.id,
  });

  if (!result) return null;

  return {
    ...result,
    _id: result._id.toString(),
  };
};

// Get All Orders with Customer Profile Images
export const getAllOrders = async () => {
  const session = await getServerSession(authOptions);

  if (!session?.user || !["admin", "superadmin"].includes(session.role)) {
    return [];
  }

  const orderCollection = await dbConnect(collections.ORDERS);
  const userCollection = await dbConnect(collections.USERS);

  const result = await orderCollection
    .find({})
    .sort({ createdAt: -1 })
    .toArray();

  // Collect unique user IDs
  const userIds = [
    ...new Set(
      result
        .map((order) => order.userId)
        .filter((id) => id && ObjectId.isValid(id))
        .map((id) => id.toString()),
    ),
  ];

  // Get customer profile images
  const users = userIds.length
    ? await userCollection
        .find(
          {
            _id: {
              $in: userIds.map((id) => new ObjectId(id)),
            },
          },
          {
            projection: {
              image: 1,
            },
          },
        )
        .toArray()
    : [];

  // Map user ID with profile image
  const userImageMap = new Map(
    users.map((user) => [user._id.toString(), user.image || ""]),
  );

  return result.map((order) => ({
    ...order,
    _id: order._id.toString(),
    userImage: userImageMap.get(order.userId?.toString()) || "",
  }));
};

// Update Order Status
export const updateOrderStatus = async (id, status) => {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user || !["admin", "superadmin"].includes(session.role)) {
      return { success: false, message: "Unauthorized access." };
    }

    if (!id || !ObjectId.isValid(id)) {
      return { success: false, message: "Invalid order ID." };
    }

    if (!ORDER_STATUSES.includes(status)) {
      return { success: false, message: "Invalid order status." };
    }

    const orderCollection = await dbConnect(collections.ORDERS);

    const result = await orderCollection.updateOne(
      { _id: new ObjectId(id) },
      {
        $set: {
          status,
          updatedAt: new Date().toISOString(),
        },
      },
    );

    if (!result.matchedCount) {
      return { success: false, message: "Order not found." };
    }

    return { success: true };
  } catch (error) {
    console.error("Update Order Status Error:", error);

    return {
      success: false,
      message: "Failed to update order status.",
    };
  }
};
