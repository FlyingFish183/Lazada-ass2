import React from "react";
import SignUpForm from "../SignUpForm.jsx";

const SellerSignUp = () => {
    return (
        <div className="min-h-[60vh] flex items-center justify-center py-10">
            <SignUpForm defaultRole="seller" hideRoleSelect={true} />
        </div>
    );
};

export default SellerSignUp;

