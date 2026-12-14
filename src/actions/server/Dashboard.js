"use server";

import { authOptions } from "@/lib/authOptions";
import { collections, dbConnect } from "@/lib/dbConnect";
import { getServerSession } from "next-auth";

export const getDashboardData = async () => {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user || !["admin", "superadmin"].includes(session.role)) {
      return {
        success: false,
        stats: {
          products: 0,
          orders: 0,
          blogs: 0,
          users: 0,
        },
        recentOrders: [],
        latestProducts: [],
      };
    }

    const productCollection = await dbConnect(collections.PRODUCTS);
    const orderCollection = await dbConnect(collections.ORDERS);
    const blogCollection = await dbConnect(collections.BLOGS);
    const userCollection = await dbConnect(collections.USERS);

    const [
      totalProducts,
      totalOrders,
      totalBlogs,
      totalUsers,
      recentOrders,
      latestProducts,
    ] = await Promise.all([
      productCollection.countDocuments(),
      orderCollection.countDocuments(),
      blogCollection.countDocuments(),
      userCollection.countDocuments(),

      orderCollection.find({}).sort({ createdAt: -1 }).limit(5).toArray(),

      productCollection.find({}).sort({ _id: -1 }).limit(5).toArray(),
    ]);

    return {
      success: true,

      stats: {
        products: totalProducts,
        orders: totalOrders,
        blogs: totalBlogs,
        users: totalUsers,
      },

      recentOrders: recentOrders.map((order) => ({
        _id: order._id.toString(),
        id: order.trackingId || `#${order._id.toString().slice(-6)}`,
        customer: order.username || order.name || "Unknown Customer",
        product:
          order.items?.length > 0
            ? order.items[0].title +
              (order.items.length > 1 ? ` +${order.items.length - 1} more` : "")
            : "No Product",
        amount: Number(order.totalPrice || 0),
        status: order.status || "pending",
      })),

      latestProducts: latestProducts.map((product) => ({
        _id: product._id.toString(),
        name: product.title || "Untitled Product",
        category: product.category || "Uncategorized",
        price: Number(product.price || 0),
      })),
    };
  } catch (error) {
    console.error("Get Dashboard Data Error:", error);

    return {
      success: false,
      stats: {
        products: 0,
        orders: 0,
        blogs: 0,
        users: 0,
      },
      recentOrders: [],
      latestProducts: [],
    };
  }
};
