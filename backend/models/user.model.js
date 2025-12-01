import mongoose from "mongoose";

const userScheme=new mongoose.Schema({
    name:{type:String,required:true},
    email:{type:String,required:true,unique:true},
    password:{type:String,required:true},
    phoneNo:{type:Number,required:true,unique:true},
    address:{type:String,required:true},
    role:{type:String,enum:["student","instructor","admin"],default:"student"},
    resetPasswordToken: {type:String},
    resetPasswordExpire: {type:Date}
},{timestamps:true})


const userModel=mongoose.model('User',userScheme);
export default userModel