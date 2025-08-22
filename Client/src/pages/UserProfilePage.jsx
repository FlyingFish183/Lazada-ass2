// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: Jayden Bolth
// # ID: s4104354

import CustomerProfile from "../components/commons/profile/CustomerProfile";
import VendorProfile from "../components/commons/profile/VendorProfile";
import ShipperProfile from "../components/commons/profile/ShipperProfile";

const UserProfilePage = () => {
    // TODO: Replace this with actual logged-in user data from backend
    // const user = useContext(UserContext) or fetch from API
    const user = {
        role: "customer", // change to "vendor" or "shipper" to test
    };

    return (
        <>
            {user.role === "customer" && <CustomerProfile />}
            {user.role === "vendor" && <VendorProfile />}
            {user.role === "shipper" && <ShipperProfile />}
        </>
    );
};

export default UserProfilePage;