"use server";

import { collections, dbConnect } from "@/lib/dbConnect";
import { ObjectId } from "mongodb";

// get all products
export const getAllProducts = async () => {
  const productCollection = await dbConnect(collections.PRODUCTS);

  const products = await productCollection.find().sort({ _id: -1 }).toArray();

  return products.map((product) => ({
    ...product,
    _id: product._id.toString(),
    isActive: product.isActive !== false,
  }));
};

// get active products
export const getActiveProducts = async () => {
  const productCollection = await dbConnect(collections.PRODUCTS);

  const products = await productCollection
    .find({ isActive: { $ne: false } })
    .sort({ _id: -1 })
    .toArray();

  return products.map((product) => ({
    ...product,
    _id: product._id.toString(),
  }));
};

// Get latest 8 active products
export const getLatestActiveProducts = async () => {
  const productCollection = await dbConnect(collections.PRODUCTS);

  const products = await productCollection
    .find({ isActive: { $ne: false } })
    .sort({ createdAt: -1 })
    .limit(8)
    .toArray();

  return products.map((product) => ({
    ...product,
    _id: product._id.toString(),
  }));
};

// get single product
export const getSingleProduct = async (id) => {
  if (!id || id.length !== 24 || !ObjectId.isValid(id)) {
    return {};
  }

  const query = {
    _id: new ObjectId(id),
  };

  const productCollection = await dbConnect(collections.PRODUCTS);
  const result = await productCollection.findOne(query);

  if (!result) {
    return {};
  }

  return {
    ...result,
    _id: result._id.toString(),
    isActive: result.isActive !== false,
  };
};

// get single active product
export const getSingleActiveProduct = async (id) => {
  if (!id || id.length !== 24 || !ObjectId.isValid(id)) {
    return {};
  }

  const productCollection = await dbConnect(collections.PRODUCTS);

  const result = await productCollection.findOne({
    _id: new ObjectId(id),
    isActive: { $ne: false },
  });

  if (!result) {
    return {};
  }

  return {
    ...result,
    _id: result._id.toString(),
  };
};

// add product
export const addProduct = async (productData) => {
  try {
    const productCollection = await dbConnect(collections.PRODUCTS);

    const newProduct = {
      ...productData,
      title: productData.title.trim(),
      bangla: productData.bangla || "",
      price: Number(productData.price) || 0,
      discount: Number(productData.discount) || 0,

      sizes: productData.sizes || [],
      color: productData.color || [],
      info: productData.info || [],
      qna: productData.qna || [],

      isActive: productData.isActive !== false,

      reviews: 0,
      sold: 0,
      ratings: 0,
    };

    const result = await productCollection.insertOne(newProduct);

    return {
      success: true,
      insertedId: result.insertedId.toString(),
    };
  } catch (error) {
    console.error("Add Product Error:", error);

    return {
      success: false,
      message: "Failed to add product.",
    };
  }
};

// update product
export const updateProduct = async (id, productData) => {
  try {
    if (!id || id.length !== 24 || !ObjectId.isValid(id)) {
      return { success: false, message: "Invalid product ID." };
    }

    const productCollection = await dbConnect(collections.PRODUCTS);

    const updatedProduct = {
      ...productData,
      title: productData.title.trim(),
      bangla: productData.bangla || "",
      price: Number(productData.price) || 0,
      discount: Number(productData.discount) || 0,

      sizes: productData.sizes || [],
      color: productData.color || [],
      info: productData.info || [],
      qna: productData.qna || [],

      isActive: productData.isActive !== false,
    };

    delete updatedProduct.reviews;
    delete updatedProduct.sold;
    delete updatedProduct.ratings;

    const result = await productCollection.updateOne(
      { _id: new ObjectId(id) },
      { $set: updatedProduct },
    );

    if (result.matchedCount === 0) {
      return { success: false, message: "Product not found." };
    }

    return { success: true };
  } catch (error) {
    console.error("Update Product Error:", error);

    return {
      success: false,
      message: "Failed to update product.",
    };
  }
};

// delete product
export const deleteProduct = async (id) => {
  try {
    if (!id || id.length !== 24 || !ObjectId.isValid(id)) {
      return { success: false, message: "Invalid product ID." };
    }

    const productCollection = await dbConnect(collections.PRODUCTS);

    const result = await productCollection.deleteOne({
      _id: new ObjectId(id),
    });

    if (result.deletedCount === 0) {
      return { success: false, message: "Product not found." };
    }

    return { success: true };
  } catch (error) {
    console.error("Delete Product Error:", error);

    return {
      success: false,
      message: "Failed to delete product.",
    };
  }
};
