import express from "express";
import { getCartItems,addItemToCart,removeFromCart,clearCart, removePurchasedItems } from "../controllers/cart.controller.js";

const cartRouter = express.Router();

cartRouter.post("/add", addItemToCart);
cartRouter.post("/remove-purchased", removePurchasedItems)
cartRouter.get("/:id", getCartItems);
cartRouter.delete("/remove/:courseId", removeFromCart);
cartRouter.delete("/clear/:userId", clearCart);


 

export default cartRouter;
