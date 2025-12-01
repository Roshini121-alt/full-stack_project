import express from "express"
import { authMiddleware } from "../middlewares/authMiddleware.js"
import { createPaymentIntent } from "../controllers/payment.controller.js"


const paymentRouter=express.Router()

//payment intent
paymentRouter.post("/create-payment-intent",authMiddleware, createPaymentIntent)

export default paymentRouter