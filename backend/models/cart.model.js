import mongoose, { Schema } from "mongoose";

const cartItemSchema=new mongoose.Schema({
    course:{
        type:Schema.ObjectId,
        ref:'Course',
        required:true
    },
    quantity:{type:Number,default:1,min:1}
})

const cartSchema=new mongoose.Schema({
    userId:{
        type:Schema.ObjectId,
        ref:'User',
        required:true,
        unique:true
    },
    items:[cartItemSchema]
},{timestamps:true})

const cartModel=mongoose.model('Cart',cartSchema)
export default cartModel