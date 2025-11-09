import Link from "next/link";
import { useRouter } from "next/navigation";

const NavBar = () => {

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
            <div className="nav">
                <ul>
                    <li><Link href="/">Home</Link></li>
                    <li><Link href="/dashboard/about">About</Link></li>
                    <li><Link href="/dashboard/contact">Contact</Link></li>
                    <li><button className="logout" onClick={handleLogout}>logout</button></li>
                </ul>
            </div>
        </>
    )
}
export default NavBar;