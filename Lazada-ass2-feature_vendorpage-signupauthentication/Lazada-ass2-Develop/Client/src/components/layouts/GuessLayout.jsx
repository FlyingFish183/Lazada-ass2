import { Outlet } from "react-router-dom";
import NavBar from "../commons/NavBar.jsx";
import Footer from "../commons/Footer.jsx";
import SearchBar from "../commons/SearchBar.jsx";

import { useSelector } from 'react-redux';
import { selectSignInIsShow, selectSignUpIsShow } from '../features/model/signInSlice';
import AuthModal from "../commons/auth/AuthModal.jsx";

import GuessNotice from "../commons/GuessNotice.jsx";

const GuestLayout = () => {
    const guessNoticeShow = useSelector( (state) => state.guessNotice.isShow )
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
            
            {/* Auth Modal - replacing old GuessLog */}
            <AuthModal 
                isSignInVisible={isSignInVisible}
                isSignUpVisible={isSignUpVisible}
            />
            
            {guessNoticeShow && <GuessNotice /> }
        </div>
    );
};

export default GuestLayout;