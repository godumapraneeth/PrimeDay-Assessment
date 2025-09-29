import User from "../models/User.js";
import bcrypt from "bcryptjs";

export const getUserProfile=async(req,res)=>{
    try{
        const user=req.user;
        if(!user){
            return res.status(404).json({message:"User not found"});
        }
        res.json({
            _id:user._id,
            name:user.name,
            email:user.email,
        });
    }catch(err){
        console.error(err);
        res.status(500).json({message:"Server error"});
    }
};


export const updateUserProfile=async(req,res)=>{
    try{
        const user=req.user;
        if(!user){
            return res.status(404).json({message:"User not found"});
        }

        user.name=req.body.name  || user.name;
        user.email=req.body.email || user.email;

        if(req.body.password){
            const salt=await bcrypt.genSalt(10);
            user.password=await bcrypt.hash(req.body.password,salt);
        }

        const updatedUser=await user.save();

        res.json({
            _id:updatedUser._id,
            name:updatedUser.name,
            email:updatedUser.email,
        });
    }catch(err){
        console.error(err);
        res.status(500).json({message:"Server error"});
    }
}