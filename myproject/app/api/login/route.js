import User from "@/config/db";
import { NextResponse } from "next/server";
import Jwt from 'jsonwebtoken';
const jwtKey = "secretKey";

export const POST = async (req) => {
    try{
        const {email,password} = await req.json();
        // console.log(email,password);
        let user = await User.findOne({email});
        if(!email || !password){
             return NextResponse.json({message:"please provide email and password",success:false},{status:400});
        }
        if(!user){
            return NextResponse.json({message:"Invalid Email",success:false},{status:400});
        }
        if(user && user.password!==password){
            return NextResponse.json({message:"Invalid Password",success:false},{status:400});
        }
        let token = Jwt.sign({id:user._id},jwtKey,{expiresIn:"7d"});
        let response = NextResponse.json({message:"user login successfully",success:true,user},{status:200});
        response.cookies.set("token",token,{httpOnly:true,secure:false,path:"/",maxAge:7*24*60*60,sameSite:"lax"});
        return response;
    }
    catch(err){
        return NextResponse.json({success:false,message:"something went wrong...",error:err.message},{status:500});
    }
}