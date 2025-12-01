import cartModel from "../models/cart.model.js";
import courseModel from "../models/course.model.js";
import mongoose from "mongoose";

// GET CART ITEMS
export const getCartItems = async (req, res) => {
  try {
    const { id: userId } = req.params;
    let cart = await cartModel
      .findOne({ userId })
      .populate({
        path: "items.course",
        populate: [
          { path: "instructor", select: "name" },
          { path: "category", select: "name" }
        ]
      });

    if (!cart) {
      cart = await cartModel.create({ userId, items: [] });
    }

    return res.status(200).json(cart);
  } catch (err) {
    console.error("Error in getCartItems:", err);
    res.status(500).json({ message: "Failed to get cart", error: err.message });
  }
};


// ADD ITEM
export const addItemToCart = async (req, res) => {
  try {
    const { userId, courseId, quantity } = req.body;

    if (!userId || !courseId) {
      return res.status(400).json({ message: "User ID and Course ID are required" });
    }

    // Check course exists
    const course = await courseModel.findById(courseId);
    if (!course) return res.status(404).json({ message: "Course not found" });

    // Check if user already purchased
    const alreadyPurchased = await courseModel.findOne({
      _id: courseId,
      enrolledStudents: userId
    });

    if (alreadyPurchased) {
      return res.status(400).json({ message: "You already own this course" });
    }

    // Find or create cart
    let cart = await cartModel.findOne({ userId });

    if (!cart) {
      cart = new cartModel({
        userId,
        items: [{ course: courseId, quantity: quantity || 1 }]
      });
    } else {
      // Prevent duplicates
      const exists = cart.items.some(
        (item) => item.course.toString() === courseId
      );
      if (exists) {
        return res.status(400).json({ message: "Course already in cart" });
      }

      cart.items.push({ course: courseId, quantity: quantity || 1 });
    }

    await cart.save();

    await cart.populate({
      path: "items.course",
      populate: [
        { path: "instructor", select: "name" },
        { path: "category", select: "name" }
      ]
    });

    res.status(200).json(cart);

  } catch (error) {
    console.error("Error in addItemToCart:", error);
    res.status(500).json({ message: "Failed to add to cart", error: error.message });
  }
};


// REMOVE ONE ITEM
export const removeFromCart = async (req, res) => {
  try {
    const { courseId } = req.params;
    const { userId } = req.body;

    const cart = await cartModel.findOne({ userId });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    cart.items = cart.items.filter(
      (item) => item.course.toString() !== courseId
    );

    await cart.save();

    const updated = await cartModel
      .findOne({ userId })
      .populate({
        path: "items.course",
        populate: [
          { path: "instructor", select: "name" },
          { path: "category", select: "name" }
        ]
      });

    res.status(200).json(updated);

  } catch (error) {
    console.error("Error in removeFromCart:", error);
    res.status(500).json({ message: "Failed to remove item", error: error.message });
  }
};


// CLEAR CART
export const clearCart = async (req, res) => {
  try {
    const { userId } = req.params;

    const cart = await cartModel.findOne({ userId });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    cart.items = [];
    await cart.save();

    res.status(200).json(cart);
  } catch (error) {
    res.status(500).json({ message: "Failed to clear cart", error: error.message });
  }
};


// REMOVE PURCHASED ITEMS
export const removePurchasedItems = async (req, res) => {
  try {
    const { userId, courseIds } = req.body;

    const objectIds = courseIds.map(
      (id) => new mongoose.Types.ObjectId(id)
    );

    await cartModel.updateOne(
      { userId },
      { $pull: { items: { course: { $in: objectIds } } } }
    );

    return res
      .status(200)
      .json({ message: "Purchased items removed from cart" });

  } catch (error) {
    console.error("Error in removePurchasedItems:", error);
    return res.status(500).json({
      message: "Failed to remove purchased items",
      error: error.message
    });
  }
};
