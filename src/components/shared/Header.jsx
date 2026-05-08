import Logo from "@/assets/logo.png"
import Image from "next/image";
import { format, compareAsc } from "date-fns";

const Header = () => {
    return (
        <div className="text-center py-8">
             <Image src={Logo} width={300} height={200} alt="logo" className="mx-auto" />
             <p>Journalism Without Fear or Favour</p>
             <p>{format(new Date(), "EEEE,PP")}</p>
        </div>
    );
};

export default Header;