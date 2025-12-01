import express from "express"
import { getUserProfile,updateUserProfile } from "../controllers/user.controller.js"
import { authMiddleware } from "../middlewares/authMiddleware.js"


const userRouter=express.Router()

//get user profile info
userRouter.get("/profile",authMiddleware,getUserProfile)

//update user profile
userRouter.put("/update-profile",authMiddleware,updateUserProfile)


export default userRouter