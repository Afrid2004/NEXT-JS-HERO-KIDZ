"use server";

import { authOptions } from "@/lib/authOptions";
import { getServerSession } from "next-auth";
import { clearCart, getCartByUserId } from "./Cart";
import { collections, dbConnect } from "@/lib/dbConnect";
import { ObjectId } from "mongodb";
import { sendOrderMail } from "@/lib/sendOrderMail";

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
      await sendOrderMail(newOrderData);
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

export const getAllOrders = async () => {
  const session = await getServerSession(authOptions);

  if (!session?.user || session.role !== "admin") {
    return [];
  }

  const orderCollection = await dbConnect(collections.ORDERS);

  const result = await orderCollection
    .find({})
    .sort({ createdAt: -1 })
    .toArray();

  return result.map((order) => ({
    ...order,
    _id: order._id.toString(),
  }));
};

export const updateOrderStatus = async (id, status) => {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user || session.role !== "admin") {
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
