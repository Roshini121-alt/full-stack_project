import dotenv from "dotenv";
dotenv.config()

import express from "express";
import cors from "cors"
import morgan from "morgan";
import connectDB from "./config/mongoose.js";
import authRouter from "./routes/auth.route.js";
import courseRouter from "./routes/course.route.js";
import categoryRouter from "./routes/category.route.js";
import paymentRouter from "./routes/payment.route.js";
import userRouter from "./routes/user.route.js";
import cartRouter from "./routes/cart.route.js";

const app=express()
const port=process.env.PORT || 3000

app.use(express.json());
app.use(cors());
app.use("/api/auth",authRouter) //goes to authRoute
app.use("/api/courses",courseRouter) //goes to courseRoute
app.use("/api/categories",categoryRouter) //goes to categoryRoute
app.use("/api/payment",paymentRouter) //payment
app.use("/api/user",userRouter) //user
app.use("/api/cart",cartRouter) //cart

if(process.env.NODE_ENV === "dev"){
    app.use(morgan("dev"))
}

app.get("/",(req,res)=>{
    res.send("Welcome to Smart LMS App")
})

app.listen(port,()=>{
    console.log(`Server listening on port ${port}`)
    connectDB()
})