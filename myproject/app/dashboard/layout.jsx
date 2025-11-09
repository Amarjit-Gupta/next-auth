"use client"

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import NavBar from "./nav/page";
import "../globals.css";

export default function RootLayout ({children}){

    const [loading,setLoading] = useState(true);

    const [user,setUser] = useState(null);

    const route = useRouter();

    const checkAuth = async () => {
        try{
            let result = await fetch("/api/checkAuth",{
                method:"GET",
                credentials:"include"
            });
            let data = await result.json();
            if(data.isAuthenticated){
                setUser(data?.data?.name)
                setLoading(false);
            }
            else{
                route.push("/");
            }
        }
        catch (err) {
            console.log("something went wrong...", err.message);
        }
    }

    useEffect(()=>{
        checkAuth();
    },[]);

    if(loading){
        return(<h1>loading...</h1>)
    }

    return(
        <>
        <NavBar/>
                <h1>navbar {user}</h1>
                {children}
        </>
    );
};