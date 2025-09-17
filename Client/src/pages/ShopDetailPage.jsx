// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaStar, FaComments, FaClock, FaUserFriends, FaStore, FaHeart, FaArrowLeft } from 'react-icons/fa';
import { useDispatch, useSelector } from 'react-redux';
import { showGuessNotice } from '../components/features/model/guessNoticeSlice.js';
import { shopService, mockShopData, mockProductsData } from '../components/features/shop/shopService.js';

const ShopDetailPage = () => {
    const { shopId } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();

    // Shop and products state
    const [shop, setShop] = useState(null);
    const [products, setProducts] = useState([]);

    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('all');

    // Fetch shop and products data
    useEffect(() => {
        const fetchShopData = async () => {
            setLoading(true);
            try {
                // Fetch shop data
                const shopResponse = await shopService.getShopById(shopId);
                const shopData = shopResponse.shop;
                
                // Fetch products data
                const productsResponse = await shopService.getProductsByShopId(shopId, { 
                    category: activeTab === 'all' ? null : activeTab,
                    limit: 20 
                });
                const productsData = productsResponse.products;
                
                // Calculate online status based on lastLogin
                const lastLogin = shopData.lastLogin ? new Date(shopData.lastLogin) : null;
                const now = new Date();
                const isOnline = lastLogin ? (now - lastLogin) < (15 * 60 * 1000) : false; // Online if last login within 15 minutes
                
                // Calculate time ago string
                let lastSeen = "Never";
                if (lastLogin) {
                    const diffInMinutes = Math.floor((now - lastLogin) / (1000 * 60));
                    if (diffInMinutes < 1) {
                        lastSeen = "Just now";
                    } else if (diffInMinutes < 60) {
                        lastSeen = `${diffInMinutes} minutes ago`;
                    } else if (diffInMinutes < 1440) { // Less than 24 hours
                        const hours = Math.floor(diffInMinutes / 60);
                        lastSeen = `${hours} hour${hours > 1 ? 's' : ''} ago`;
                    } else {
                        const days = Math.floor(diffInMinutes / 1440);
                        lastSeen = `${days} day${days > 1 ? 's' : ''} ago`;
                    }
                }

                // Transform shop data to match component expectations
                setShop({
                    id: shopData.id,
                    businessName: shopData.name,
                    businessDescription: shopData.businessDescription,
                    image: "https://qtac-3ok3ye.s3.ap-southeast-2.amazonaws.com/wp-content/uploads/2024/11/26094411/RMITLogo.png", // Default image
                    rating: shopData.ratings,
                    totalRatings: 0,
                    products: shopData.products,
                    isOnline: isOnline,
                    lastSeen: lastSeen
                });
                
                // Transform products data to match component expectations
                const transformedProducts = productsData.map(product => ({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    originalPrice: product.price * 1.2, // Calculate original price for discount
                    discount: Math.floor((1 - product.price / (product.price * 1.2)) * 100),
                    img: product.img?.[0]?.url || product.img || "https://static.vecteezy.com/system/resources/previews/032/980/211/non_2x/new-item-rubber-grunge-stamp-seal-vector.jpg",
                    rating: product.rating,
                    sold: Math.floor(Math.random() * 1000) + 100, // Random sold count
                    color: product.color || ["Black", "White"],
                    category: product.category
                }));
                
                setProducts(transformedProducts);
            } catch (error) {
                console.error('Error fetching shop data:', error);
                // Fallback to mock data on error
                setShop({ ...mockShopData, id: shopId });
                setProducts(mockProductsData);
            } finally {
                setLoading(false);
            }
        };
        fetchShopData();
    }, [shopId, activeTab]);


    const filteredProducts = activeTab === 'all' 
        ? products 
        : products.filter(product => product.category === activeTab);

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50">
                <div className="container mx-auto px-4 py-6">
                    <div className="animate-pulse">
                        <div className="h-8 bg-gray-300 rounded w-1/4 mb-6"></div>
                        <div className="bg-white rounded-lg shadow p-6 mb-6">
                            <div className="flex items-center gap-4">
                                <div className="rounded-full bg-gray-300 h-20 w-20"></div>
                                <div className="space-y-2">
                                    <div className="h-6 bg-gray-300 rounded w-48"></div>
                                    <div className="h-4 bg-gray-200 rounded w-32"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="container mx-auto px-4 py-6">
                {/* Back Button */}
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-6"
                >
                    <FaArrowLeft className="text-sm" />
                    Back
                </button>

                {/* Shop Header */}
                <div className="bg-white rounded-lg shadow p-6 mb-6">
                    <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                        {/* Shop Profile */}
                        <div className="flex flex-col items-center">
                            <img
                                src={shop.image}
                                alt={shop.businessName}
                                className="w-20 h-20 rounded-full object-cover"
                            />
                            <div className="text-center mt-2">
                                <div className="flex items-center gap-1 text-sm text-gray-600">
                                    <div className={`w-2 h-2 rounded-full ${shop.isOnline ? 'bg-green-500' : 'bg-gray-400'}`}></div>
                                    <span>{shop.isOnline ? `Online ${shop.lastSeen}` : 'Offline'}</span>
                                </div>
                                <div className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded mt-1">
                                    Official Store
                                </div>
                            </div>
                        </div>

                        {/* Shop Info */}
                        <div className="flex-1">
                            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                                <div>
                                    <h1 className="text-2xl font-bold text-gray-900 mb-2">
                                        {shop.businessName}
                                    </h1>
                                    <p className="text-gray-600 mb-4 max-w-2xl">
                                        {shop.businessDescription}
                                    </p>
                                </div>
                                
                                
                            </div>

                            {/* Shop Statistics */}
                            <div className="grid grid-cols-2 gap-4 mt-6">
                                <div className="text-center">
                                    <div className="text-lg font-semibold text-gray-900">{shop.products.toLocaleString()}</div>
                                    <div className="text-sm text-gray-600">Products</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-lg font-semibold text-gray-900">{shop.rating}</div>
                                    <div className="text-sm text-gray-600 flex items-center justify-center gap-1">
                                        <FaStar className="text-yellow-500 text-xs" />
                                        ({shop.totalRatings.toLocaleString()})
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Navigation Tabs */}
                <div className="bg-white rounded-lg shadow mb-6">
                    <div className="flex overflow-x-auto">
                        {['all', 'FASHION', 'SPORTS', 'ELECTRONICS', 'HOME', 'BEAUTY'].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`px-6 py-4 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                                    activeTab === tab
                                        ? 'border-red-500 text-red-600'
                                        : 'border-transparent text-gray-600 hover:text-gray-800'
                                }`}
                            >
                                {tab === 'all' ? 'All Products' : tab}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Products Section */}
                <div className="bg-white rounded-lg shadow p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-semibold text-gray-900">
                            Products ({filteredProducts.length})
                        </h2>
                        <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                            View All →
                        </button>
                    </div>

                    {/* Products Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {filteredProducts.map((product) => (
                            <div 
                                key={product.id} 
                                className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
                                onClick={() => navigate(`/customer/productdetail?productId=${product.id}&shopId=${shopId}`)}
                            >
                                {/* Product Image */}
                                <div className="relative">
                                    <img
                                        src={product.img}
                                        alt={product.name}
                                        className="w-full h-48 object-cover"
                                    />
                                    {product.discount > 0 && (
                                        <div className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
                                            -{product.discount}%
                                        </div>
                                    )}
                                </div>

                                {/* Product Info */}
                                <div className="p-4">
                                    <h3 className="font-medium text-gray-900 mb-2 line-clamp-2">
                                        {product.name}
                                    </h3>
                                    
                                    {/* Rating */}
                                    <div className="flex items-center gap-1 mb-2">
                                        <FaStar className="text-yellow-500 text-xs" />
                                        <span className="text-sm text-gray-600">{product.rating}</span>
                                        <span className="text-xs text-gray-500">({product.sold} sold)</span>
                                    </div>

                                    {/* Price */}
                                    <div className="flex items-center gap-2 mb-3">
                                        <span className="text-lg font-semibold text-red-600">
                                            ${product.price}
                                        </span>
                                        {product.originalPrice > product.price && (
                                            <span className="text-sm text-gray-500 line-through">
                                                ${product.originalPrice}
                                            </span>
                                        )}
                                    </div>

                                    {/* Colors */}
                                    <div className="flex gap-1">
                                        {product.color.slice(0, 3).map((color, index) => (
                                            <div
                                                key={index}
                                                className="w-4 h-4 rounded-full border border-gray-300"
                                                style={{ backgroundColor: color.toLowerCase() }}
                                                title={color}
                                            />
                                        ))}
                                        {product.color.length > 3 && (
                                            <span className="text-xs text-gray-500">+{product.color.length - 3}</span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {filteredProducts.length === 0 && (
                        <div className="text-center py-12 text-gray-500">
                            No products found in this category.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ShopDetailPage;
