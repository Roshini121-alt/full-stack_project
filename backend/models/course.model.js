import mongoose, { Schema } from "mongoose";

//lesson schema
const lessonScheme=new mongoose.Schema({
    title:{type:String,required:true},
    videoUrl:{type:String,required:true},
    type:{type: String,enum: ["video", "quiz"],required: true,default: "video"},
    content:{type: mongoose.Schema.Types.Mixed,default: {}}
})

//module Schema
const moduleSchema=new mongoose.Schema({
    title:{type:String,required:true},
    lessons:[lessonScheme]
})


//course schema
const courseScheme=new mongoose.Schema({
    title:{type:String,required:true},
    description:{type:String,required:true},
    price:{type:Number,required:true,default:0},
    rating:{type:Number,required:true,default:0},
    topics:[String],
    enrolled:{type:String,required:true,default:0},
    image:{type:String,required:true},
    instructor:{
        type:Schema.ObjectId,
        ref:"User",
        required:true
    },
    category:{
        type:Schema.ObjectId,
        ref:"Category",
        required:true
    },
    enrolledStudents:[{
        type:Schema.ObjectId,
        ref:'User'
    }],
    modules:[moduleSchema]
},{timestamps:true})



const courseModel=mongoose.model('Course',courseScheme);
export default courseModel