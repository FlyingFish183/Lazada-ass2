// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Routes, Route, Navigate, NavLink, Link, useNavigate } from 'react-router-dom';
// Auth selectors - create inline since authSelector file doesn't exist
const selectUser = (state) => state.auth.user;
const selectUserRole = (state) => state.auth.role;
import { fetchSellerInfo, fetchSellerProducts, updateSellerInfo, addProduct } from '../../../features/shop/shopThunk.js';
import { selectSellerInfo, selectSellerProducts, selectSellerStatus, addProductToListing } from '../../../features/shop/shopInforSlice.js';
import ProductList from './ProductList.jsx';
import AddProductForm from './AddProductForm.jsx';
import VendorProfile from '../../profile/VendorProfile.jsx';
import SellerStatistics from './SellerStatistics.jsx';
import SellerOrders from './SellerOrders.jsx';
import ProductSuccess from '../../../commons/ProductSuccess.jsx';
import { FaStore, FaChartBar, FaPlus, FaList, FaUser, FaSignOutAlt, FaHome } from 'react-icons/fa';
import { useLogout } from '../../../features/auth/useLogout.js';

const SellerDashboardWithRedux = () => {
    const [showAddProduct, setShowAddProduct] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const { logout } = useLogout();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    
    // Auth selectors
    const user = useSelector(selectUser);
    const userRole = useSelector(selectUserRole);
    
    // Shop selectors
    const sellerInfo = useSelector(selectSellerInfo);
    const products = useSelector(selectSellerProducts);
    const status = useSelector(selectSellerStatus);

    useEffect(() => {
        // Fetch seller data when component mounts
        const token = localStorage.getItem('authToken') || 'dummy-token';
        // Only fetch if not already loaded
        if (sellerInfo.businessName === null) {
            dispatch(fetchSellerInfo());
        }
        // Fetch products if not already loaded and not currently loading
        if (products.length === 0 && status !== 'loading') {
            console.log('SellerDashboard: Fetching products...');
            dispatch(fetchSellerProducts());
        }
    }, [dispatch, sellerInfo.businessName, products.length, status]);

    // Transform Redux data to match existing component props format
    const shopData = {
        businessName: sellerInfo.businessName || user?.businessName || 'My Store',
        businessAddress: sellerInfo.address || user?.businessAddress || '123 Business St',
        description: 'Welcome to our store! We offer quality products at great prices.',
        phone: sellerInfo.phone || '+1234567890',
        email: user?.email || 'store@example.com',
        logo: sellerInfo.img || 'https://via.placeholder.com/150',
        banner: 'https://via.placeholder.com/800x200',
        categories: ['Electronics', 'Clothing', 'Home & Garden'],
        rating: 4.5,
        totalSales: sellerInfo.totalSales || 0,
        totalProducts: products.length,
        isVerified: sellerInfo.isVerified || false,
        joinedDate: sellerInfo.joinedDate
    };

    const handleLogout = () => {
        logout();
    };

    const handleAddProduct = async (productData) => {
        try {
            console.log('SellerDashboard: Adding product with data:', productData);
            console.log('SellerDashboard: Current user:', user);
            console.log('SellerDashboard: Current role:', userRole);
            console.log('SellerDashboard: Auth token:', localStorage.getItem('authToken'));
            
            await dispatch(addProduct(productData)).unwrap();
            console.log('SellerDashboard: Product added successfully, refreshing product list...');
            
            // Refresh the product list after successful addition
            dispatch(fetchSellerProducts());
            
            setShowAddProduct(false);
            setSuccessMessage('Product added successfully!');
            setShowSuccess(true);
        } catch (error) {
            console.error('Error adding product:', error);
            const errorMessage = error?.message || error?.error || 'Unknown error occurred';
            console.log('Error details:', { error, message: error?.message, errorMessage });
            setSuccessMessage('Failed to add product: ' + errorMessage);
            setShowSuccess(true);
        }
    };

    const handleSuccessClose = () => {
        setShowSuccess(false);
        setSuccessMessage('');
    };


    // Component for Products page
    const ProductsPage = () => (
        <div>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 space-y-4 sm:space-y-0">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-800">Product Management</h2>
                <button
                    onClick={() => setShowAddProduct(true)}
                    className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 flex items-center space-x-2 w-full sm:w-auto justify-center text-sm sm:text-base"
                >
                    <FaPlus />
                    <span>Add Product</span>
                </button>
            </div>
            <ProductList 
                onSuccess={(message) => {
                    setSuccessMessage(message);
                    setShowSuccess(true);
                }}
                onError={(message) => {
                    setSuccessMessage(message);
                    setShowSuccess(true);
                }}
            />
        </div>
    );

    // Component for Profile page
    const ProfilePage = () => <VendorProfile />;

    // Component for Statistics page
    const StatisticsPage = () => <SellerStatistics />;

    if (userRole !== 'seller') {
        return (
            <div className="min-h-screen bg-gray-100 flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-xl font-semibold text-gray-800 mb-2">Access Denied</h2>
                    <p className="text-gray-600">You need seller privileges to access this dashboard.</p>
                </div>
            </div>
        );
    }

    if (status === 'loading') {
        return (
            <div className="min-h-screen bg-gradient-to-br from-orange-50 to-blue-50 flex items-center justify-center">
                <div className="text-center p-8 bg-white rounded-2xl shadow-xl max-w-md mx-4">
                    <div className="relative mb-6">
                        <div className="animate-spin rounded-full h-16 w-16 border-4 border-orange-200 border-t-orange-500 mx-auto"></div>
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-8 h-8 bg-orange-500 rounded-full animate-pulse"></div>
                        </div>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">Loading Seller Center</h3>
                    <p className="text-gray-600 mb-4">Please wait while we prepare your dashboard...</p>
                    <div className="flex justify-center space-x-1">
                        <div className="w-2 h-2 bg-orange-400 rounded-full animate-bounce" style={{animationDelay: '0ms'}}></div>
                        <div className="w-2 h-2 bg-orange-400 rounded-full animate-bounce" style={{animationDelay: '150ms'}}></div>
                        <div className="w-2 h-2 bg-orange-400 rounded-full animate-bounce" style={{animationDelay: '300ms'}}></div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-100">
            {/* Header */}
            <div className="bg-white shadow-sm border-b">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center py-4 space-y-4 sm:space-y-0">
                        <div className="flex items-center space-x-4">
                            <FaStore className="text-2xl sm:text-3xl text-orange-500" />
                            <div>
                                <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Seller Center</h1>
                                <p className="text-sm sm:text-base text-gray-600 truncate">Welcome back, {shopData.businessName}</p>
                            </div>
                        </div>
                        <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-4 w-full sm:w-auto">
                            <Link
                                to="/"
                                className="flex items-center justify-center space-x-2 bg-orange-100 text-orange-700 px-3 sm:px-4 py-2 rounded-lg hover:bg-orange-200 transition-colors border border-orange-300 w-full sm:w-auto text-sm"
                            >
                                <FaHome />
                                <span className="hidden sm:inline">Return to Landing Page</span>
                                <span className="sm:hidden">Home</span>
                            </Link>
                            <button
                                onClick={handleLogout}
                                className="flex items-center justify-center space-x-2 text-gray-600 hover:text-red-600 transition-colors w-full sm:w-auto text-sm"
                            >
                                <FaSignOutAlt />
                                <span>Logout</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="flex flex-col lg:flex-row lg:space-x-8 space-y-6 lg:space-y-0">
                    {/* Sidebar */}
                    <div className="w-full lg:w-64 lg:flex-shrink-0">
                        <nav className="flex lg:flex-col lg:space-y-2 space-x-2 lg:space-x-0 overflow-x-auto lg:overflow-x-visible">
                            <NavLink
                                to="/seller/products"
                                className={({ isActive }) =>
                                    `flex-shrink-0 lg:w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors whitespace-nowrap ${
                                        isActive 
                                            ? 'bg-blue-500 text-white' 
                                            : 'text-gray-700 hover:bg-gray-100'
                                    }`
                                }
                            >
                                <FaList />
                                <span className="hidden sm:inline">Products</span>
                            </NavLink>
                            <NavLink
                                to="/seller/profile"
                                className={({ isActive }) =>
                                    `flex-shrink-0 lg:w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors whitespace-nowrap ${
                                        isActive 
                                            ? 'bg-blue-500 text-white' 
                                            : 'text-gray-700 hover:bg-gray-100'
                                    }`
                                }
                            >
                                <FaUser />
                                <span className="hidden sm:inline">Shop Profile</span>
                            </NavLink>
                            <NavLink
                                to="/seller/statistics"
                                className={({ isActive }) =>
                                    `flex-shrink-0 lg:w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors whitespace-nowrap ${
                                        isActive 
                                            ? 'bg-blue-500 text-white' 
                                            : 'text-gray-700 hover:bg-gray-100'
                                    }`
                                }
                            >
                                <FaChartBar />
                                <span className="hidden sm:inline">Statistics</span>
                            </NavLink>
                            <NavLink
                                to="/seller/orders"
                                className={({ isActive }) =>
                                    `flex-shrink-0 lg:w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors whitespace-nowrap ${
                                        isActive 
                                            ? 'bg-blue-500 text-white' 
                                            : 'text-gray-700 hover:bg-gray-100'
                                    }`
                                }
                            >
                                <FaList />
                                <span className="hidden sm:inline">Orders</span>
                            </NavLink>
                        </nav>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1">
                        <Routes>
                            <Route path="/" element={<Navigate to="/seller/products" replace />} />
                            <Route path="/products" element={<ProductsPage />} />
                            <Route path="/profile" element={<ProfilePage />} />
                            <Route path="/statistics" element={<StatisticsPage />} />
                            <Route path="/orders" element={<SellerOrders />} />
                        </Routes>
                    </div>
                </div>
            </div>

            {/* Add Product Modal */}
            {showAddProduct && (
                <AddProductForm 
                    onAdd={handleAddProduct}
                    onClose={() => setShowAddProduct(false)}
                />
            )}

            {/* Success Modal */}
            {showSuccess && (
                <ProductSuccess 
                    message={successMessage}
                    onClose={handleSuccessClose}
                />
            )}
        </div>
    );
};

export default SellerDashboardWithRedux;
