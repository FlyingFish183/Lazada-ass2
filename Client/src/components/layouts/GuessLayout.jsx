import { Outlet } from "react-router-dom";
import NavBar from "../commons/NavBar.jsx";
import Footer from "../commons/Footer.jsx";
import SearchBar from "../commons/SearchBar.jsx";

import { useDispatch, useSelector } from 'react-redux';
import { showSignIn, hideSignIn } from '../features/model/signInSlice';
import { showSignUp, hideSignUp } from '../features/model/signUpSlice';
import LoginForm from "../commons/LoginForm.jsx";
import SignUpForm from "../commons/SignUpForm.jsx";
import GuessNotice from "../commons/GuessNotice.jsx";

const GuestLayout = () => {
    const dispatch = useDispatch();
    const signInShow = useSelector((state) => state.signIn.isShow);
    const signUpShow = useSelector((state) => state.signUp.isShow);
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
            {signInShow && <LoginForm onClose={() => dispatch(hideSignIn())} />}
            {signUpShow && <SignUpForm onClose={() => dispatch(hideSignUp())} />}
            {guessNoticeShow && <GuessNotice /> }

        </div>
    );
};

export default GuestLayout;