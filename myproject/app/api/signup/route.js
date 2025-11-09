import User from "@/config/db";
import { NextResponse } from "next/server";
import Jwt from 'jsonwebtoken';
const jwtKey = "secretKey";

export const POST = async (req) => {
    try{
        const {name,email,password} = await req.json();
        // console.log(name,email,password);
        let existUser = await User.findOne({email});
        if(!name || !email || !password){
             return NextResponse.json({success:false,message:"please provide name email and password"},{status:400});
        }
        if(existUser){
            return NextResponse.json({success:false,message:"User already exist"},{status:400});
        }
        let user = new User({name,email,password});
        let data = await user.save();
        let token = Jwt.sign({id:data._id},jwtKey,{expiresIn:"7d"});
        let response = NextResponse.json({success:true,message:"user signup successfully",data},{status:200});
        response.cookies.set("token",token,{httpOnly:true,secure:false,path:"/",maxAge:7*24*60*60,sameSite:"lax"});
        return response;
    }
    catch(err){
        return NextResponse.json({success:false,message:"something went wrong...",error:err.message},{status:500});
    }
}