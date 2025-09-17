// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import { Outlet } from "react-router-dom";
import NavBar from "../commons/NavBar.jsx";
import Footer from "../commons/Footer.jsx";
import SearchBar from "../commons/SearchBar.jsx";

import { useDispatch, useSelector } from 'react-redux';
import { showSignIn} from '../features/model/signInSlice';
import { showSignUp } from '../features/model/signUpSlice';

import GuessNotice from "../commons/GuessNotice.jsx";
import GuessLog from "../commons/guess/GuessLog.jsx";

const GuestLayout = () => {
    const dispatch = useDispatch();

    const guessNoticeShow = useSelector( (state) => state.guessNotice.isShow )
    return (
        <div className="bg-gray-200">
            <NavBar
                onSignInClick={() => dispatch(showSignIn())}
                onSignUpClick={() => dispatch(showSignUp())}
            />
            <SearchBar />
            <main className="lg:mx-[18%]">
                <Outlet />
            </main>
            <Footer />
            <GuessLog />
            {guessNoticeShow && <GuessNotice /> }

        </div>
    );
};

export default GuestLayout;