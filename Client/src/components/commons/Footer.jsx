// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: Jayden Bolth
// # ID: s4104354

import React from 'react';
import { Link } from "react-router-dom";

const Footer = () => {
    return (
        <footer className="bg-white py-6 border-t border-gray-200">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-6">
                    {/* Lazada Section */}
                    <div>
                        <h3 className="text-lg font-semibold text-gray-900">Team6-Rmit</h3>
                        <ul className="mt-2 space-y-2 text-blue-600">
                            <li><Link to="/about" className="hover:underline mb-2 block">About us</Link></li>
                            <li><Link to="/help" className="hover:underline mb-2 block">Help Center</Link></li>
                            <li><Link to="/policy" className="hover:underline">Policies</Link></li>
                        </ul>
                    </div>

                    {/* Contact Us Section */}
                    <div>
                        <h3 className="text-lg font-semibold text-gray-900">CONTACT US</h3>
                        <ul className="mt-2 space-y-2 text-blue-600">
                        <li> Park Chang Yong - s4021263</li>
                        <li> Le Hung - s4061665</li>
                        <li> Nguyen Huynh Minh Nhu - s4104540</li>
                        <li> Jayden Bolth - s4104354</li>
                        </ul>
                    </div>

                    {/* Payment Methods Section */}
                    <div>
                        <h3 className="text-lg font-semibold text-gray-900">Payment methods</h3>
                        <div className="mt-2 flex flex-wrap justify-center md:justify-start space-x-2">
                            <img src="https://upload.wikimedia.org/wikipedia/commons/4/41/Visa_Logo.png" alt="Visa" className="h-8" />
                            <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-8" />
                            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSgber4MngQY983WF6ItDL0bzmmImENuVrPw&s" alt="JCB" className="h-8" />
                            <img src="https://cdn-icons-png.flaticon.com/512/2489/2489756.png" alt="Cash on Delivery" className="h-8" />
                            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnV4cUM7jBauINof35Yn_unOz976Iz5okV8A&s" alt="MoMo" className="h-8" />

                        </div>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left border-t border-gray-200 pt-4">
                    <div className="mb-4 md:mb-0">
                        <h3 className="text-lg font-semibold text-gray-900">Team6-Rmit Southeast Asia</h3>
                        <div className="flex justify-center md:justify-start space-x-2 mt-2">
                            <img src="https://flagcdn.com/w20/id.png" alt="Indonesia" className="h-5" />
                            <img src="https://flagcdn.com/w20/my.png" alt="Malaysia" className="h-5" />
                            <img src="https://flagcdn.com/w20/ph.png" alt="Philippines" className="h-5" />
                            <img src="https://flagcdn.com/w20/sg.png" alt="Singapore" className="h-5" />
                            <img src="https://flagcdn.com/w20/th.png" alt="Thailand" className="h-5" />
                            <img src="https://flagcdn.com/w20/vn.png" alt="Vietnam" className="h-5" />
                        </div>
                    </div>
                    <p className="text-gray-500 text-sm">&copy; Team6-Rmit 2025</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;