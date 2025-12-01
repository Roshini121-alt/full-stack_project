import jwt from "jsonwebtoken"
import userModel from "../models/user.model.js";

export const authMiddleware=async (req,res,next)=>{
    //get token from request header
    //Bearer token

    const authHeader = req.headers.authorization;

    if(!authHeader || !authHeader.startsWith('Bearer')){
        return res.status(401).json({message:"Unauthorized, no token!"})
    }else{
        try{
            const tokenArray=authHeader.split(' ') //["Bearer" ,"token"]
            const token=tokenArray[1];

            //decode the token
            //token info about user
            const decodedToken=jwt.verify(token,process.env.JWT_SECRET)

            //fetch user info from userId stored in token
            req.user=await userModel.findById(decodedToken.user.id)
            next()
        }catch(err){
            return res.status(401).json({message:"UNauthorized, invalid token!"})
        }
    }
     
}