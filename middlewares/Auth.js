import express from "express";
import jwt from "jsonwebtoken";
import { User } from "../model/User.js";

export const isAuthenticate = async(req,res,next)=>{
    const token = req.header('Auth');

    if(!token)
    {
        res.json({message : "Not Authorized, Please login first",status : false})
    }
    else
    {
        const decoded = jwt.verify(token,"@rjun_17");
        let userid = decoded.userid;
        let findUser = await User.findOne({_id : userid})

        if(!findUser)
        {
            res.json({message : "User not found", status : false})
        }
        req.userdate = findUser;
        next();
    }
}