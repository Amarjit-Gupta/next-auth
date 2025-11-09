"use client"
import { useRouter } from "next/navigation";
import NavBar from "./dashboard/nav/page";

const Home = () => {

  const route = useRouter();

  const handleLogout = async () => {
    try {
      let result = await fetch("/api/logout", {
        method: "GET",
        credentials: "include"
      });
      let data = await result.json();
      console.log(data);
      if (data.success) {
        alert(data.message);
        route.push("/login");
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
    <NavBar/>
      <h1>Home page</h1>
      <button onClick={handleLogout}>Logout</button>
    </>
  );
};
export default Home;