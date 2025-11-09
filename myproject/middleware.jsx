import { NextResponse } from "next/server";

export const middleware = (request) => {
    let token = request.cookies.get("token");
    console.log("token",token);
    if(token && (request.nextUrl.pathname=="/login" || request.nextUrl.pathname=="/signup")){
        return NextResponse.redirect(new URL("/",request.url));
    }

    if(!token && (request.nextUrl.pathname=="/" || request.nextUrl.pathname.startsWith=="/dashboard")){
        return NextResponse.redirect(new URL("/login",request.url));
    }
}

export const config = {
    matcher:["/login","/signup","/","/dashboard/:path*"]
}