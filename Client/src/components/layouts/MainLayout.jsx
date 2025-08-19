import { Outlet } from "react-router-dom";
import NavBar from "../commons/NavBar.jsx";
import Footer from "../commons/Footer.jsx";
import SearchBar from "../commons/SearchBar.jsx";

const MainLayout = () => {
    return (
        <div className = " bg-gray-200">
            <NavBar />
            <SearchBar />
            <main className="lg:mx-[18%] ">
                <Outlet />
            </main>
            <Footer />

        </div>

    );
};

export default MainLayout;
