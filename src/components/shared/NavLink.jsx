"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";

const NavLink = ({href,className,children}) => {
    const pathname = usePathname();

    console.log(pathname);

    const isActiveUlr = pathname===href;
    
    return (
        <Link href={href} className={`${isActiveUlr ? "border-b-2 border-b-purple-500" :""} ${className}`}>{children}</Link>
    );
};

export default NavLink;