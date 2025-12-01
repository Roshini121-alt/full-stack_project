import express from "express"
import { getCategories } from "../controllers/category.controller.js"

const categoryRouter=express.Router()

//get all categories
categoryRouter.get("/",getCategories)

export default categoryRouter