import SignInForm from "../customer/SignInForm.jsx";
import {hideSignIn, showSignIn} from "../../features/model/signInSlice.js";
import SignUpForm from "../customer/SignUpForm.jsx";
import {hideSignUp, showSignUp} from "../../features/model/signUpSlice.js";
import {useDispatch, useSelector} from "react-redux";
import {useState} from "react";

const GuessLog =() => {
    const dispatch = useDispatch()
    const signInShow = useSelector((state) => state.signIn.isShow);
    const signUpShow = useSelector((state) => state.signUp.isShow);

    return(<>
        {signInShow && <SignInForm />}
        {signUpShow && <SignUpForm />}
        </>)
}
export default GuessLog