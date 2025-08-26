import { Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import NavBar from "../commons/NavBar.jsx";
import Footer from "../commons/Footer.jsx";
import SearchBar from "../commons/SearchBar.jsx";
import AuthModal from "../commons/auth/AuthModal.jsx";
import { selectSignInIsShow, selectSignUpIsShow } from "../features/model/signInSlice";

const MainLayout = () => {
    const isSignInVisible = useSelector(selectSignInIsShow);
    const isSignUpVisible = useSelector(selectSignUpIsShow);

    return (
        <div className="bg-gray-200">
            <NavBar />
            <SearchBar />
            <main className="lg:mx-[18%]">
                <Outlet />
            </main>
            <Footer />
            
            {/* Auth Modal */}
            <AuthModal 
                isSignInVisible={isSignInVisible}
                isSignUpVisible={isSignUpVisible}
            />
        </div>
    );
};

export default MainLayout;
