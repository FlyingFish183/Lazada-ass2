import React from "react";
import SignUpForm from "../SignUpForm.jsx";

const ShipperSignUp = () => {
    return (
        <div className="min-h-[60vh] flex items-center justify-center py-10">
            <SignUpForm defaultRole="shipper" hideRoleSelect={true} />
        </div>
    );
};

export default ShipperSignUp;

