import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { selectUser, selectUserRole } from '../components/features/auth/authSelector';
import ProductList from '../components/features/vendor/ProductList';
import AddProductForm from '../components/features/vendor/AddProductForm';
import ShopProfile from '../components/features/vendor/ShopProfile';
import VendorStatistics from '../components/features/vendor/VendorStatistics';
import { FaStore, FaChartBar, FaPlus, FaList, FaUser, FaSignOutAlt, FaHome } from 'react-icons/fa';
import { useDispatch } from 'react-redux';
import { logoutUser } from '../components/features/auth/authThunk';
import { Link } from 'react-router-dom';

const VendorDashboard = () => {
    const [activeTab, setActiveTab] = useState('products');
    const [showAddProduct, setShowAddProduct] = useState(false);
    const user = useSelector(selectUser);
    const userRole = useSelector(selectUserRole);
    const dispatch = useDispatch();

    // Mock shop data - replace with actual API call later
    const [shopData, setShopData] = useState({
        businessName: user?.businessName || 'My Store',
        businessAddress: user?.businessAddress || '123 Business St',
        description: 'Welcome to our store! We offer quality products at great prices.',
        phone: '+1234567890',
        email: 'store@example.com',
        logo: 'https://via.placeholder.com/150',
        banner: 'https://via.placeholder.com/800x200',
        categories: ['Electronics', 'Clothing', 'Home & Garden'],
        rating: 4.5,
        totalSales: 1250,
        totalProducts: 45
    });

    // Mock products data - replace with actual API call later
    const [products, setProducts] = useState([
        {
            id: 1,
            name: 'Wireless Bluetooth Headphones',
            description: 'High-quality wireless headphones with noise cancellation',
            price: 89.99,
            category: 'Electronics',
            stock: 25,
            image: 'https://via.placeholder.com/200x200',
            status: 'active',
            sales: 45,
            rating: 4.3
        },
        {
            id: 2,
            name: 'Organic Cotton T-Shirt',
            description: 'Comfortable organic cotton t-shirt in various colors',
            price: 24.99,
            category: 'Clothing',
            stock: 100,
            image: 'https://via.placeholder.com/200x200',
            status: 'active',
            sales: 78,
            rating: 4.7
        },
        {
            id: 3,
            name: 'Smart LED Light Bulb',
            description: 'WiFi-enabled smart light bulb with voice control',
            price: 34.99,
            category: 'Home & Garden',
            stock: 15,
            image: 'https://via.placeholder.com/200x200',
            status: 'active',
            sales: 32,
            rating: 4.1
        }
    ]);

    const handleLogout = () => {
        dispatch(logoutUser());
    };

    const addProduct = (newProduct) => {
        const product = {
            ...newProduct,
            id: Date.now(),
            status: 'active',
            sales: 0,
            rating: 0
        };
        setProducts([...products, product]);
        setShowAddProduct(false);
    };

    const removeProduct = (productId) => {
        setProducts(products.filter(product => product.id !== productId));
    };

    const modifyProduct = (productId, updatedProduct) => {
        setProducts(products.map(product => 
            product.id === productId ? { ...product, ...updatedProduct } : product
        ));
    };

    const updateShopProfile = (updatedData) => {
        setShopData({ ...shopData, ...updatedData });
    };

    const renderContent = () => {
        switch (activeTab) {
            case 'products':
                return (
                    <div>
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-bold text-gray-800">Product Management</h2>
                            <button
                                onClick={() => setShowAddProduct(true)}
                                className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 flex items-center space-x-2"
                            >
                                <FaPlus />
                                <span>Add Product</span>
                            </button>
                        </div>
                        <ProductList 
                            products={products}
                            onRemove={removeProduct}
                            onModify={modifyProduct}
                        />
                    </div>
                );
            case 'profile':
                return <ShopProfile shopData={shopData} onUpdate={updateShopProfile} />;
            case 'statistics':
                return <VendorStatistics products={products} shopData={shopData} />;
            default:
                return null;
        }
    };

    if (userRole !== 'vendor') {
        return (
            <div className="min-h-screen bg-gray-100 flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-red-600 mb-4">Access Denied</h1>
                    <p className="text-gray-600">You don't have permission to access this page.</p>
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
                                <p className="text-gray-600">Welcome back, {user?.businessName || user?.username}</p>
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
                            <button
                                onClick={() => setActiveTab('products')}
                                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                                    activeTab === 'products' 
                                        ? 'bg-orange-500 text-white' 
                                        : 'text-gray-700 hover:bg-gray-100'
                                }`}
                            >
                                <FaList />
                                <span>Products</span>
                            </button>
                            <button
                                onClick={() => setActiveTab('profile')}
                                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                                    activeTab === 'profile' 
                                        ? 'bg-orange-500 text-white' 
                                        : 'text-gray-700 hover:bg-gray-100'
                                }`}
                            >
                                <FaUser />
                                <span>Shop Profile</span>
                            </button>
                            <button
                                onClick={() => setActiveTab('statistics')}
                                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                                    activeTab === 'statistics' 
                                        ? 'bg-orange-500 text-white' 
                                        : 'text-gray-700 hover:bg-gray-100'
                                }`}
                            >
                                <FaChartBar />
                                <span>Statistics</span>
                            </button>
                        </nav>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1">
                        {renderContent()}
                    </div>
                </div>
            </div>

            {/* Add Product Modal */}
            {showAddProduct && (
                <AddProductForm 
                    onAdd={addProduct}
                    onClose={() => setShowAddProduct(false)}
                />
            )}
        </div>
    );
};

export default VendorDashboard;
