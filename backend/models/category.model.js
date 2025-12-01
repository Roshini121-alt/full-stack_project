import mongoose from "mongoose";

const categoryScheme=new mongoose.Schema({
    name:{type:String,required:true,unique:true},
    count:{type:Number,required:true},
    icon:{type:String,required:true}
},{timestamps:true})



const categoryModel=mongoose.model('Category',categoryScheme);
export default categoryModel