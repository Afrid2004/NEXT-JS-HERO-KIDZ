"use server";

import { authOptions } from "@/lib/authOptions";
import { collections, dbConnect } from "@/lib/dbConnect";
import { ObjectId } from "mongodb";
import { getServerSession } from "next-auth";
import { revalidatePath } from "next/cache";

export const handleAddToCart = async (productId) => {
  const session = await getServerSession(authOptions);
  const cartsCollection = await dbConnect(collections.CARTS);
  const productsCollection = await dbConnect(collections.PRODUCTS);
  if (!session?.user) return { success: false };
  const user = session.user;
  const query = {
    productId: productId,
    userId: session.id,
  };
  const isExistCart = await cartsCollection.findOne(query);
  // if already exist then increament
  if (isExistCart) {
    const updatedDoc = {
      $inc: {
        quantity: 1,
      },
    };
    const result = await cartsCollection.updateOne(query, updatedDoc);
    return { success: Boolean(result.modifiedCount) };
  }
  const product = await productsCollection.findOne({
    _id: new ObjectId(productId),
  });
  const cartData = {
    title: product.title,
    productId: product?._id.toString(),
    email: user?.email,
    quantity: 1,
    image: product.image,
    price: product.price - (product.price * product.discount) / 100,
    username: user?.name,
    userId: session.id,
  };
  const result = await cartsCollection.insertOne(cartData);
  return { success: result.acknowledged };
};

// get cart item by user id
export const getCartByUserId = async () => {
  const session = (await getServerSession(authOptions)) || {};
  const user = session?.user;

  if (!user) return [];

  const cartsCollection = await dbConnect(collections.CARTS);

  const query = {
    userId: session.id,
  };

  const products = await cartsCollection.find(query).toArray();

  return products.map((product) => ({
    ...product,
    _id: product._id.toString(),
  }));
};

// delete cart
export const deleteCart = async (id) => {
  const session = (await getServerSession(authOptions)) || {};
  const user = session?.user;
  if (!user) return { success: false };
  if (id?.length != 24) {
    return { success: false };
  }
  const cartsCollection = await dbConnect(collections.CARTS);
  const query = {
    _id: new ObjectId(id),
    userId: session.id,
  };
  const result = await cartsCollection.deleteOne(query);
  // if (result.deletedCount) {
  //   revalidatePath("/cart");
  // }
  return { success: Boolean(result.deletedCount) };
};

// increase cart quantity
export const increaseCartItem = async (id, quantity) => {
  const session = (await getServerSession(authOptions)) || {};
  const user = session?.user;
  if (!user) return { success: false };
  const cartsCollection = await dbConnect(collections.CARTS);
  if (quantity >= 10) {
    return { success: false, message: "You cannot add 10 items at a time!" };
  }
  const query = {
    _id: new ObjectId(id),
    userId: session.id,
  };
  const updatedDoc = {
    $inc: {
      quantity: 1,
    },
  };
  const result = await cartsCollection.updateOne(query, updatedDoc);
  return { success: Boolean(result.modifiedCount) };
};

// decrease cart quantity
export const decreaseCartItem = async (id, quantity) => {
  const session = (await getServerSession(authOptions)) || {};
  const user = session?.user;
  if (!user) return { success: false };
  const cartsCollection = await dbConnect(collections.CARTS);
  if (quantity <= 1) {
    return {
      success: false,
      message: "Quantity cant be empty",
    };
  }
  const query = {
    _id: new ObjectId(id),
    userId: session.id,
  };
  const updatedDoc = {
    $inc: {
      quantity: -1,
    },
  };
  const result = await cartsCollection.updateOne(query, updatedDoc);
  return { success: Boolean(result.modifiedCount) };
};

export const clearCart = async () => {
  const session = (await getServerSession(authOptions)) || {};
  const user = session?.user;
  if (!user) return { success: false };
  const cartsCollection = await dbConnect(collections.CARTS);
  const query = {
    userId: session.id,
  };
  const result = await cartsCollection.deleteMany(query);
  return { success: Boolean(result.deletedCount) };
};
