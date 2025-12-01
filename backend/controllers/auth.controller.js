import userModel from "../models/user.model.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import crypto from "crypto"
import nodemailer from "nodemailer"

export const registerUser=async (req,res)=>{
    try{
        //get user details from req body
        const {name,email,password,phoneNo,address}=req.body

        //check if user already exist
        const existingUser=await userModel.findOne({email})
        if(existingUser){
            return res.status(400).json({message:"User with email already exists!"})
        }

        // Check if phone number already exists
        const existingPhone = await userModel.findOne({ phoneNo });
        if (existingPhone) {
        return res.status(400).json({ message: "User with this phone number already exists!" });
        }

        const salt=await bcrypt.genSalt(6)
        const hashedPassword=await bcrypt.hash(password,salt)
        const newUser=new userModel({
            name:name,
            email:email,
            password:hashedPassword,
            phoneNo:phoneNo,
            address:address
        })

        await newUser.save();
        res.status(201).send("Registered successfully")
    }catch(err){
        console.error("Registration error:", err);
        res.status(500).send("Something went error!")
    }
}

export const loginUser=async (req,res)=>{
    try{
        const {email,password}=req.body

        //check if user already exist
        const user=await userModel.findOne({email})
        console.log("user info from login ",user)
        if(!user){
            return res.status(400).json({message:"User with email doesnot exists!"})
        }
        
        //match passwords
        const isMatch=await bcrypt.compare(password,user.password)
        if(!isMatch){
            return res.status(400).json({message:"Invalid credentials"})
        }

         //create and return token
        const payload={
            user:{
                id:user.id,
                role:user.role,
                name:user.name
            }
        }

        const token=jwt.sign(
            payload,
            process.env.JWT_SECRET,
            {expiresIn:'5d'}
        )
        res.status(200).json({token,user})
    
    }catch(err){
        console.log(err)
        res.status(500).send("Something went error!")
    }
}



// FORGOT PASSWORD
export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await userModel.findOne({ email });
    if (!user)
      return res.status(404).json({ message: "User not found" });

    // Create reset token
    const resetToken = crypto.randomBytes(32).toString("hex");

    user.resetPasswordToken = resetToken;
    user.resetPasswordExpire = Date.now() + 10 * 60 * 1000; // 10 mins

    await user.save();

    const resetURL = `http://localhost:5173/reset-password/${resetToken}`;

    // Email setup
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL,
        pass: process.env.EMAIL_PASS,
      },
    });

    const message = `
      <h2>Password Reset Request</h2>
      <p>Click the link to reset your password</p>
      <a href="${resetURL}">${resetURL}</a>
    `;

    await transporter.sendMail({
      from: process.env.EMAIL,
      to: user.email,
      subject: "Password Reset",
      html: message,
    });

    res.status(200).json({ message: "Reset link sent to email" });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error" });
  }
};



// RESET PASSWORD
export const resetPassword = async (req, res) => {
  try {

    const { token } = req.params;
    const { password } = req.body;

    const user = await userModel.findOne({
      resetPasswordToken: token,
      resetPasswordExpire: { $gt: Date.now() }, // token not expired
    });

    if (!user)
      return res.status(400).json({ message: "Invalid or expired token" });

    // Hash new password
    const hashedPassword = await bcrypt.hash(password, 10);

    user.password = hashedPassword;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;

    await user.save();

    res.status(200).json({ message: "Password reset successful" });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error" });
  }
};
