import User from "@/config/db";
import { NextResponse } from "next/server";
import Jwt from 'jsonwebtoken';
import { cookies } from "next/headers";
const jwtKey = "secretKey";

export const GET = async (req) => {
    try{
        let cookieStore = cookies();
        let token = (await cookieStore).get("token")?.value;
        //console.log(token);
        if(token){
            let decode = Jwt.verify(token,jwtKey);
            //console.log(decode);
            let data = await User.findOne({_id:decode.id});
            return NextResponse.json({isAuthenticated:true,data},{status:200});
        }
        return NextResponse.json({isAuthenticated:false},{status:400});
    }
    catch(err){
        return NextResponse.json({message:"something went wrong...",error:err.message},{status:500});
    }
}