"use client"
import Link from "next/link";
import Image from "next/image";
import UseAvatar from "@/assets/user.png"
import NavLink from "./NavLink";
import { authClient } from "@/lib/auth-client";


const Navbar = () => {


    const { data: session,isPending } = authClient.useSession();

    const user = session?.user;
     console.log(user);



    return (
        <div className="flex justify-between container mx-auto gap-4 mt-5">
            <div></div>
            <ul className="flex justify-between items-center text-gray-700 gap-3">
                <li><NavLink href={"/"}>Home</NavLink></li>
                <li><NavLink href={"/about-us"}>About</NavLink></li>
                <li><NavLink href={"/career"} className={'text-yellow-400'}>Career</NavLink></li>
            </ul>

            <div className="flex justify-center items-center gap-2">
                {
                  isPending? "loading..": user ? (<><h2>Hello,{user?.name}</h2><button onClick={async()=>await authClient.signOut()} className="btn bg-purple-500 text-white">Logout</button></>) : (  <><Image src={UseAvatar} alt="user avatar" width={60} height={60} />
                <Link href={"/login"}><button className="btn bg-purple-500 text-white">Login</button></Link>
                   </> )
                }
                
            
            </div>
        </div>
    );
};

export default Navbar;