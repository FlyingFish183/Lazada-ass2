// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: Jayden Bolth
// # ID: s4104354

import { Outlet } from "react-router-dom";
import NavBar from "../commons/NavBar.jsx";
import Footer from "../commons/Footer.jsx";

const ProfileLayout = () => {
    return (
        <div className="bg-gray-200 min-h-screen">
            <NavBar />
            <main className="lg:mx-[18%] my-8 p-6 bg-white rounded-lg shadow-md">
                <Outlet />
            </main>
            <Footer />
        </div>
    );
};

export default ProfileLayout;