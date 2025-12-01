import userModel from "../models/user.model.js";

export const getUserProfile=async (req,res)=>{
    try{
        const user=await userModel.findById(req.user._id)
        if(!user){
            return res.status(404).json({message:"User not found!"})
        }

        return res.status(200).json(user)
    }catch(err){
        console.log(`error occured while fetching user details ${err}`)
        return res.status(401).json({message:`error occured while fetching user details ${err}`})
    }
}

export const updateUserProfile=async (req,res)=>{
    try{
        const {name,email,phone,address}=req.body
        const user=await userModel.findById(req.user._id)
        if(!user){
            return res.status(404).json({message:"User not found!"})
        }

        //update the details after getting user
        user.name=name ? name : user.name
        user.email=email ? email : user.email
        user.phoneNo=phone ? phone :user.phoneNo
        user.address= address ? address : user.address

        const updatedUser=await user.save()

        return res.status(200).json(updatedUser)
    }catch(err){
        console.log(`error occured while updating user details ${err}`)
        return res.status(401).json({message:`error occured while updating user details ${err}`})
    }
}


