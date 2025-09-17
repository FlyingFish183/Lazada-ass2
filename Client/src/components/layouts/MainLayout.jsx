import { Outlet } from "react-router-dom";
import NavBar from "../commons/NavBar.jsx";
import Footer from "../commons/Footer.jsx";
import SearchBar from "../commons/SearchBar.jsx";

const MainLayout = () => {
    return (
        <div className="bg-gray-200 w-full">
            <NavBar />
            <SearchBar />
            <main className="w-full max-w-[1920px] mx-auto">
                <Outlet />
            </main>
            <Footer />
        </div>

    );
};

export default MainLayout;
