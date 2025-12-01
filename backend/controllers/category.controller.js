import categoryModel from "../models/category.model.js";

export const getCategories=async (req,res)=>{
    try{
        //fetch the categories from the database
        const categories=await categoryModel.find({})
        return res.status(200).json(categories)
    }catch(err){
        return res.status(500).json({message:"Server Error!"})
    }

}