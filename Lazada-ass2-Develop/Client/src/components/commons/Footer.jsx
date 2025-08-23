import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-white py-6 border-t border-gray-200">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-6">
                    {/* Lazada Section */}
                    <div>
                        <h3 className="text-lg font-semibold text-gray-900">LAZADA</h3>
                        <ul className="mt-2 space-y-2 text-blue-600">
                            <li><a href="#" className="hover:underline">About Lazada</a></li>
                            <li><a href="#" className="hover:underline">Sell on Lazada</a></li>
                            <li><a href="#" className="hover:underline">Affiliate Program</a></li>
                            <li><a href="#" className="hover:underline">Careers</a></li>
                            <li><a href="#" className="hover:underline">Terms & Conditions</a></li>
                            <li><a href="#" className="hover:underline">Privacy Policy</a></li>
                            <li><a href="#" className="hover:underline">Press & Media</a></li>
                            <li><a href="#" className="hover:underline">Intellectual Property Protection</a></li>
                            <li><a href="#" className="hover:underline">Operating Regulation</a></li>
                            <li><a href="#" className="hover:underline">Procedure of claim and dispute handling</a></li>
                        </ul>
                    </div>

                    {/* Contact Us Section */}
                    <div>
                        <h3 className="text-lg font-semibold text-gray-900">CONTACT US</h3>
                        <ul className="mt-2 space-y-2 text-blue-600">
                            <li><a href="#" className="hover:underline">Hotline & Online chat (24/7)</a></li>
                            <li><a href="#" className="hover:underline">Help Center</a></li>
                            <li><a href="#" className="hover:underline">How to Buy</a></li>
                            <li><a href="#" className="hover:underline">Shipping & Delivery</a></li>
                            <li><a href="#" className="hover:underline">International Product Policy</a></li>
                            <li><a href="#" className="hover:underline">How to Return</a></li>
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
                        <h3 className="text-lg font-semibold text-gray-900">Lazada Southeast Asia</h3>
                        <div className="flex justify-center md:justify-start space-x-2 mt-2">
                            <img src="https://flagcdn.com/w20/id.png" alt="Indonesia" className="h-5" />
                            <img src="https://flagcdn.com/w20/my.png" alt="Malaysia" className="h-5" />
                            <img src="https://flagcdn.com/w20/ph.png" alt="Philippines" className="h-5" />
                            <img src="https://flagcdn.com/w20/sg.png" alt="Singapore" className="h-5" />
                            <img src="https://flagcdn.com/w20/th.png" alt="Thailand" className="h-5" />
                            <img src="https://flagcdn.com/w20/vn.png" alt="Vietnam" className="h-5" />
                        </div>
                    </div>
                    <div className="mb-4 md:mb-0">
                        <div className="flex justify-center md:justify-start space-x-4">
                            <a href="#" className="text-blue-600 hover:underline">Facebook</a>
                            <a href="#" className="text-blue-600 hover:underline">LinkedIn</a>
                            <a href="#" className="text-red-600 hover:underline">YouTube</a>
                            <a href="#" className="text-pink-600 hover:underline">Instagram</a>
                            <a href="#" className="text-gray-600 hover:underline">TikTok</a>
                        </div>
                    </div>
                    <p className="text-gray-500 text-sm">&copy; Lazada 2025</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;