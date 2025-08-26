// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: Jayden Bolth
// # ID: s4104354

import CustomerProfile from "../components/commons/profile/CustomerProfile";
import VendorProfile from "../components/commons/profile/VendorProfile";
import ShipperProfile from "../components/commons/profile/ShipperProfile";
import {useSelector} from "react-redux";

const UserProfilePage = () => {
    const {role} = useSelector((state) => state.auth)
    return (
        <>
            {role === "customer" && <CustomerProfile />}
            {role === "vendor" && <VendorProfile />}
            {role === "shipper" && <ShipperProfile />}
        </>
    );
};

export default UserProfilePage;