import Navbar from "@/components/shared/Navbar";
import Header from "@/components/shared/Header";
import BrakingNews from "@/components/shared/BrakingNews";


const MainLayout = ({children}) => {
    return (
        <>
           <Header></Header>
           <BrakingNews></BrakingNews>
           <Navbar></Navbar>
            {children}
        </>
    );
};

export default MainLayout;