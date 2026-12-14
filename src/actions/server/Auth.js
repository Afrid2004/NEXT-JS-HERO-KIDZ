"use server";

import bcrypt from "bcryptjs";
import { ObjectId } from "mongodb";
import { getServerSession } from "next-auth";
import { collections, dbConnect } from "@/lib/dbConnect";

// Get current Admin or Super Admin
const getCurrentAdmin = async () => {
  const { authOptions } = await import("@/lib/authOptions");
  const session = await getServerSession(authOptions);

  if (!session?.id || !ObjectId.isValid(session.id)) return null;

  const userCollection = await dbConnect(collections.USERS);

  const currentUser = await userCollection.findOne({
    _id: new ObjectId(session.id),
  });

  if (
    !currentUser ||
    currentUser.isActive === false ||
    currentUser.isSuspended === true ||
    !["admin", "superadmin"].includes(currentUser.role)
  ) {
    return null;
  }

  return {
    id: currentUser._id.toString(),
    role: currentUser.role,
  };
};

// Register User
export async function PostUser(payload) {
  try {
    const name = payload?.name?.trim();
    const email = payload?.email?.trim().toLowerCase();
    const password = payload?.password;
    const confirmpassword = payload?.confirmpassword;

    if (!name || !email || !password || !confirmpassword) {
      return {
        success: false,
        message: "All fields are required",
      };
    }

    if (name.length < 3) {
      return {
        success: false,
        message: "Name must be at least 3 characters long",
      };
    }

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (!emailRegex.test(email)) {
      return {
        success: false,
        message: "Please enter a valid email",
      };
    }

    if (password !== confirmpassword) {
      return {
        success: false,
        message: "Password doesn't match",
      };
    }

    const userCollection = await dbConnect(collections.USERS);

    const existUser = await userCollection.findOne({ email });

    if (existUser) {
      return {
        success: false,
        message: "User already exists",
      };
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const currentDate = new Date();

    const newUser = {
      provider: "credentials",
      name,
      email,
      password: hashedPassword,
      role: "user",
      isActive: true,
      isSuspended: false,
      createdAt: currentDate,
      updatedAt: currentDate,
    };

    const result = await userCollection.insertOne(newUser);

    return {
      success: result.acknowledged,
      message: result.acknowledged
        ? "Registration successful"
        : "Failed to create account",
      insertedId: result.insertedId?.toString(),
    };
  } catch (error) {
    console.error("PostUser Error:", error);

    return {
      success: false,
      message: "Something went wrong",
    };
  }
}

// Login User
export async function LoginUser(payload) {
  try {
    const email = payload?.email?.trim().toLowerCase();
    const password = payload?.password;

    if (!email || !password) return null;

    const userCollection = await dbConnect(collections.USERS);

    const user = await userCollection.findOne({
      email,
      provider: "credentials",
    });

    if (
      !user ||
      user.isActive === false ||
      user.isSuspended === true ||
      !user.password
    ) {
      return null;
    }

    const matchPassword = await bcrypt.compare(password, user.password);

    if (!matchPassword) return null;

    return {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      image: user.image || "",
      role: user.role,
      provider: "credentials",
      isActive: user.isActive !== false,
      isSuspended: user.isSuspended === true,
    };
  } catch (error) {
    console.error("LoginUser Error:", error);
    return null;
  }
}

// Get All Users
export async function getAllUsers() {
  try {
    const currentAdmin = await getCurrentAdmin();

    if (!currentAdmin) {
      return {
        success: false,
        message: "Unauthorized access",
        users: [],
      };
    }

    const userCollection = await dbConnect(collections.USERS);

    const users = await userCollection
      .find({}, { projection: { password: 0 } })
      .sort({ createdAt: -1, _id: -1 })
      .toArray();

    return {
      success: true,
      users: users.map((user) => ({
        ...user,
        _id: user._id.toString(),

        image: user.image || "",

        createdAt: user.createdAt
          ? new Date(user.createdAt).toISOString()
          : null,

        updatedAt: user.updatedAt
          ? new Date(user.updatedAt).toISOString()
          : null,

        isActive: user.isActive !== false,
        isSuspended: user.isSuspended === true,
      })),
    };
  } catch (error) {
    console.error("getAllUsers Error:", error);

    return {
      success: false,
      message: "Failed to load users",
      users: [],
    };
  }
}

// Update User Role
export async function updateUserRole(userId, newRole) {
  try {
    const currentAdmin = await getCurrentAdmin();

    if (!currentAdmin) {
      return {
        success: false,
        message: "Unauthorized access",
      };
    }

    if (currentAdmin.role !== "superadmin") {
      return {
        success: false,
        message: "Only Super Admin can change user roles",
      };
    }

    if (!ObjectId.isValid(userId)) {
      return {
        success: false,
        message: "Invalid user ID",
      };
    }

    if (!["user", "admin"].includes(newRole)) {
      return {
        success: false,
        message: "Invalid role",
      };
    }

    if (currentAdmin.id === userId) {
      return {
        success: false,
        message: "You cannot change your own role",
      };
    }

    const userCollection = await dbConnect(collections.USERS);

    const targetUser = await userCollection.findOne({
      _id: new ObjectId(userId),
    });

    if (!targetUser) {
      return {
        success: false,
        message: "User not found",
      };
    }

    if (targetUser.role === "superadmin") {
      return {
        success: false,
        message: "Super Admin role cannot be changed",
      };
    }

    const result = await userCollection.updateOne(
      { _id: new ObjectId(userId) },
      {
        $set: {
          role: newRole,
          updatedAt: new Date(),
        },
      },
    );

    return {
      success: result.modifiedCount > 0,
      message:
        result.modifiedCount > 0
          ? "User role updated successfully"
          : "No changes made",
    };
  } catch (error) {
    console.error("updateUserRole Error:", error);

    return {
      success: false,
      message: "Failed to update user role",
    };
  }
}

// Suspend, Activate or Deactivate User
export async function updateUserStatus(userId, action) {
  try {
    const currentAdmin = await getCurrentAdmin();

    if (!currentAdmin) {
      return {
        success: false,
        message: "Unauthorized access",
      };
    }

    if (!ObjectId.isValid(userId)) {
      return {
        success: false,
        message: "Invalid user ID",
      };
    }

    const allowedActions = ["suspend", "activate", "deactivate"];

    if (!allowedActions.includes(action)) {
      return {
        success: false,
        message: "Invalid action",
      };
    }

    if (currentAdmin.id === userId) {
      return {
        success: false,
        message: "You cannot change your own account status",
      };
    }

    const userCollection = await dbConnect(collections.USERS);

    const targetUser = await userCollection.findOne({
      _id: new ObjectId(userId),
    });

    if (!targetUser) {
      return {
        success: false,
        message: "User not found",
      };
    }

    if (targetUser.role === "superadmin") {
      return {
        success: false,
        message: "Super Admin account is protected",
      };
    }

    if (currentAdmin.role === "admin" && targetUser.role !== "user") {
      return {
        success: false,
        message: "Admin can only manage regular users",
      };
    }

    let updateData = {};

    if (action === "suspend") {
      updateData = {
        isSuspended: true,
        isActive: true,
      };
    }

    if (action === "activate") {
      updateData = {
        isSuspended: false,
        isActive: true,
      };
    }

    if (action === "deactivate") {
      updateData = {
        isSuspended: false,
        isActive: false,
      };
    }

    const result = await userCollection.updateOne(
      { _id: new ObjectId(userId) },
      {
        $set: {
          ...updateData,
          updatedAt: new Date(),
        },
      },
    );

    return {
      success: result.modifiedCount > 0,
      message:
        result.modifiedCount > 0
          ? "User status updated successfully"
          : "No changes made",
    };
  } catch (error) {
    console.error("updateUserStatus Error:", error);

    return {
      success: false,
      message: "Failed to update user status",
    };
  }
}
