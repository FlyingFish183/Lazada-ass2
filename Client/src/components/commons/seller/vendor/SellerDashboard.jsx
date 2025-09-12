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
import { FaStore, FaChartBar, FaPlus, FaList, FaUser, FaSignOutAlt, FaHome } from 'react-icons/fa';
import { logout } from '../../../features/auth/authSlice.js';

const SellerDashboardWithRedux = () => {
    const [showAddProduct, setShowAddProduct] = useState(false);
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
        dispatch(logout());
        navigate('/');
    };

    const handleAddProduct = async (productData) => {
        try {
            await dispatch(addProduct(productData));
            setShowAddProduct(false);
            alert('Product added successfully!');
        } catch (error) {
            console.error('Error adding product:', error);
            alert('Failed to add product: ' + error.message);
        }
    };


    // Component for Products page
    const ProductsPage = () => (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Product Management</h2>
                <button
                    onClick={() => setShowAddProduct(true)}
                    className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 flex items-center space-x-2"
                >
                    <FaPlus />
                    <span>Add Product</span>
                </button>
            </div>
            <ProductList />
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
            <div className="min-h-screen bg-gray-100 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
                    <p className="text-gray-600">Loading seller data...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-100">
            {/* Header */}
            <div className="bg-white shadow-sm border-b">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center py-4">
                        <div className="flex items-center space-x-4">
                            <FaStore className="text-3xl text-orange-500" />
                            <div>
                                <h1 className="text-2xl font-bold text-gray-900">Seller Center</h1>
                                <p className="text-gray-600">Welcome back, {shopData.businessName}</p>
                            </div>
                        </div>
                        <div className="flex items-center space-x-4">
                            <Link
                                to="/"
                                className="flex items-center space-x-2 bg-orange-100 text-orange-700 px-4 py-2 rounded-lg hover:bg-orange-200 transition-colors border border-orange-300"
                            >
                                <FaHome />
                                <span>Return to Landing Page</span>
                            </Link>
                            <button
                                onClick={handleLogout}
                                className="flex items-center space-x-2 text-gray-600 hover:text-red-600 transition-colors"
                            >
                                <FaSignOutAlt />
                                <span>Logout</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="flex space-x-8">
                    {/* Sidebar */}
                    <div className="w-64 flex-shrink-0">
                        <nav className="space-y-2">
                            <NavLink
                                to="/seller/products"
                                className={({ isActive }) =>
                                    `w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                                        isActive 
                                            ? 'bg-blue-500 text-white' 
                                            : 'text-gray-700 hover:bg-gray-100'
                                    }`
                                }
                            >
                                <FaList />
                                <span>Products</span>
                            </NavLink>
                            <NavLink
                                to="/seller/profile"
                                className={({ isActive }) =>
                                    `w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                                        isActive 
                                            ? 'bg-blue-500 text-white' 
                                            : 'text-gray-700 hover:bg-gray-100'
                                    }`
                                }
                            >
                                <FaUser />
                                <span>Shop Profile</span>
                            </NavLink>
                            <NavLink
                                to="/seller/statistics"
                                className={({ isActive }) =>
                                    `w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                                        isActive 
                                            ? 'bg-blue-500 text-white' 
                                            : 'text-gray-700 hover:bg-gray-100'
                                    }`
                                }
                            >
                                <FaChartBar />
                                <span>Statistics</span>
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
        </div>
    );
};

export default SellerDashboardWithRedux;
