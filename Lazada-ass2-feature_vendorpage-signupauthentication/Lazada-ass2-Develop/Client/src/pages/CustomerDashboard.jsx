import { useSelector } from "react-redux";
import { selectUser, selectUserRole } from "../components/features/auth/authSelector";

const CustomerDashboard = () => {
    const user = useSelector(selectUser);
    const userRole = useSelector(selectUserRole);

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="max-w-4xl mx-auto px-4">
                <div className="bg-white rounded-lg shadow-md p-6">
                    <div className="flex items-center space-x-4 mb-6">
                        <div className="text-4xl">🛒</div>
                        <div>
                            <h1 className="text-3xl font-bold text-gray-800">Customer Dashboard</h1>
                            <p className="text-gray-600">Welcome back, {user?.name || user?.username}!</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {/* Profile Info */}
                        <div className="bg-blue-50 p-6 rounded-lg">
                            <h3 className="text-lg font-semibold text-blue-800 mb-3">Profile Information</h3>
                            <div className="space-y-2 text-sm">
                                <p><span className="font-medium">Username:</span> {user?.username}</p>
                                <p><span className="font-medium">Name:</span> {user?.name}</p>
                                <p><span className="font-medium">Address:</span> {user?.address}</p>
                                <p><span className="font-medium">Role:</span> {userRole}</p>
                            </div>
                        </div>

                        {/* Quick Actions */}
                        <div className="bg-green-50 p-6 rounded-lg">
                            <h3 className="text-lg font-semibold text-green-800 mb-3">Quick Actions</h3>
                            <div className="space-y-2">
                                <button className="w-full bg-green-500 text-white py-2 px-4 rounded hover:bg-green-600 transition-colors">
                                    Browse Products
                                </button>
                                <button className="w-full bg-green-500 text-white py-2 px-4 rounded hover:bg-green-600 transition-colors">
                                    View Orders
                                </button>
                                <button className="w-full bg-green-500 text-white py-2 px-4 rounded hover:bg-green-600 transition-colors">
                                    Shopping Cart
                                </button>
                            </div>
                        </div>

                        {/* Recent Activity */}
                        <div className="bg-purple-50 p-6 rounded-lg">
                            <h3 className="text-lg font-semibold text-purple-800 mb-3">Recent Activity</h3>
                            <div className="space-y-2 text-sm text-gray-600">
                                <p>• Last login: Today</p>
                                <p>• Orders placed: 0</p>
                                <p>• Items in cart: 0</p>
                                <p>• Wishlist items: 0</p>
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 p-6 bg-orange-50 rounded-lg">
                        <h3 className="text-lg font-semibold text-orange-800 mb-3">Getting Started</h3>
                        <p className="text-orange-700">
                            Welcome to your customer dashboard! Here you can browse products, place orders, 
                            and manage your shopping experience. Start by exploring our product catalog.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CustomerDashboard;
