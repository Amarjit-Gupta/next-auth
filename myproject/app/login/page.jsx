"use client"
import { useRouter } from "next/navigation";
import { useState } from "react";
const Login = () => {

    const [inputValue, setInputValue] = useState({
        email: "",
        password: ""
    });

    const route = useRouter();

    const handleChange = (e) => {
        setInputValue({ ...inputValue, [e.target.name]: e.target.value });
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        // console.log(inputValue);
        try {
            let result = await fetch("/api/login", {
                method: "POST",
                body: JSON.stringify(inputValue),
                headers: { "Content-type": "application/json" },
                credentials: "include"
            });
            let data = await result.json();
            if (data.success) {
                alert(data.message);
                route.push("/");
            }
            else {
                alert(data.message);
            }
        }
        catch (err) {
            console.log("something went wrong...", err.message);
        }
    }

    return (
        <>
            <h1>Login page</h1>
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="">Email Id: </label>
                    <input type="email" name="email" value={inputValue.email} onChange={handleChange} />
                </div>
                <div>
                    <label htmlFor="">Password: </label>
                    <input type="password" name="password" value={inputValue.password} onChange={handleChange} />
                </div>
                <div>
                    <input type="submit" value={'Submit'} />
                </div>
            </form>
        </>
    );
};
export default Login;