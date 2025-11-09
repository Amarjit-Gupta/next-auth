import { NextResponse } from "next/server";

export const GET = async (req) => {
    try {
        let response = NextResponse.json({success:true, message: "user logout successfully..." }, { status: 200 });
        response.cookies.delete("token", { path: "/" });
        return response
    }
    catch (err) {
        return NextResponse.json({success:false, message: "something went wrong...", error: err.message }, { status: 500 });
    }
}