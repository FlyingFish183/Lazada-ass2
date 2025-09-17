// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { FaChartLine, FaDollarSign, FaBox, FaStar, FaEye, FaShoppingCart, FaPlus } from 'react-icons/fa';
import { fetchSellerInfo, fetchSellerProducts } from '../../../features/shop/shopThunk.js';
import { selectSellerInfo, selectSellerProducts, selectSellerStatus } from '../../../features/shop/shopInforSlice.js';

const BASE_URL = "http://localhost:5000";

const SellerStatistics = ({ products: propProducts, shopData: propShopData }) => {
    const dispatch = useDispatch();
    const reduxSellerInfo = useSelector(selectSellerInfo);
    const reduxProducts = useSelector(selectSellerProducts);
    const status = useSelector(selectSellerStatus);
    const [orders, setOrders] = useState([]);
    const [ordersStatus, setOrdersStatus] = useState('idle');
    
    // Use Redux data if available, otherwise fall back to props
    const products = reduxProducts.length > 0 ? reduxProducts : (propProducts || []);
    const shopData = reduxSellerInfo.businessName ? reduxSellerInfo : (propShopData || {});

    useEffect(() => {
        // Only fetch seller info if we don't have it and we're not already loading
        if (!propShopData && status !== 'loading' && !reduxSellerInfo.businessName) {
            dispatch(fetchSellerInfo());
        }
        // Note: ProductList component will handle fetching products
    }, [dispatch, propShopData, status, reduxSellerInfo.businessName]);

    // Fetch orders for real sales/revenue numbers
    useEffect(() => {
        const load = async () => {
            try {
                setOrdersStatus('loading');
                const token = localStorage.getItem('authToken');
                const res = await fetch(`${BASE_URL}/seller/orders`, {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                const data = await res.json();
                if (!res.ok || !data.success) throw new Error(data.error || 'Failed to load orders');
                setOrders(data.orders || []);
                setOrdersStatus('succeeded');
            } catch (e) {
                console.error('SellerStatistics orders fetch error:', e);
                setOrdersStatus('failed');
            }
        };
        load();
    }, []);
    // Calculate statistics from products data
    const totalProducts = products.length;
    const activeProducts = products.filter(p => (p.status || '').toString().toUpperCase() === 'ACTIVE').length;
    const totalStock = products.reduce((sum, p) => sum + (p.stock || p.quantity || 0), 0);

    // Compute totals and trend from orders (only items belonging to this seller)
    const { totalSales, totalRevenue, monthlySales } = useMemo(() => {
        let sales = 0;
        let revenue = 0;
        const monthly = new Map();
        for (const order of orders) {
            const d = order.createdAt ? new Date(order.createdAt) : null;
            const key = d ? `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}` : 'unknown';
            for (const item of order.items || []) {
                if (item.productId && item.productId.sellerId) {
                    const qty = Number(item.quantity) || 0;
                    const price = Number(item.price) || 0;
                    sales += qty;
                    revenue += qty * price;
                    const curr = monthly.get(key) || { sales: 0, revenue: 0 };
                    curr.sales += qty;
                    curr.revenue += qty * price;
                    monthly.set(key, curr);
                }
            }
        }
        const trend = [];
        const now = new Date();
        for (let i = 5; i >= 0; i--) {
            const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
            const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
            const label = d.toLocaleString(undefined, { month: 'short' });
            const val = monthly.get(key) || { sales: 0, revenue: 0 };
            trend.push({ month: label, sales: val.sales, revenue: val.revenue });
        }
        return { totalSales: sales, totalRevenue: revenue, monthlySales: trend };
    }, [orders]);
    const averageRating = products.length > 0 
        ? (products.reduce((sum, p) => sum + p.rating, 0) / products.length).toFixed(1)
        : 0;

    // Category distribution
    const categoryStats = products.reduce((acc, product) => {
        acc[product.category] = (acc[product.category] || 0) + 1;
        return acc;
    }, {});

    // Top performing products
    const topProducts = [...products]
        .sort((a, b) => b.sales - a.sales)
        .slice(0, 5);

    // Low stock products (less than 10 units)
    const lowStockProducts = products.filter(p => p.stock < 10);

    // monthlySales now computed from orders

    if (status === 'loading' && products.length === 0) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-800">Statistics & Analytics</h2>
                {shopData.businessName && (
                    <div className="text-right">
                        <h3 className="text-lg font-semibold text-gray-700">{shopData.businessName}</h3>
                        <p className="text-sm text-gray-500">
                            {shopData.isVerified ? '✓ Verified Seller' : 'Pending Verification'}
                        </p>
                    </div>
                )}
            </div>

            {/* Key Metrics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white rounded-lg shadow-md p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-600">Total Products</p>
                            <p className="text-2xl font-bold text-gray-900">{totalProducts}</p>
                        </div>
                        <div className="p-3 bg-blue-100 rounded-full">
                            <FaBox className="text-blue-600 text-xl" />
                        </div>
                    </div>
                    <div className="mt-4">
                        <span className="text-sm text-gray-500">
                            {activeProducts} active, {totalProducts - activeProducts} inactive
                        </span>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-md p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-600">Total Sales</p>
                            <p className="text-2xl font-bold text-gray-900">{totalSales}</p>
                        </div>
                        <div className="p-3 bg-green-100 rounded-full">
                            <FaShoppingCart className="text-green-600 text-xl" />
                        </div>
                    </div>
                    <div className="mt-4">
                        <span className="text-sm text-gray-500">
                            Across all products
                        </span>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-md p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                            <p className="text-2xl font-bold text-gray-900">${totalRevenue.toLocaleString()}</p>
                        </div>
                        <div className="p-3 bg-yellow-100 rounded-full">
                            <FaDollarSign className="text-yellow-600 text-xl" />
                        </div>
                    </div>
                    <div className="mt-4">
                        <span className="text-sm text-gray-500">
                            From product sales
                        </span>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-md p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-600">Average Rating</p>
                            <p className="text-2xl font-bold text-gray-900">{averageRating}</p>
                        </div>
                        <div className="p-3 bg-purple-100 rounded-full">
                            <FaStar className="text-purple-600 text-xl" />
                        </div>
                    </div>
                    <div className="mt-4">
                        <span className="text-sm text-gray-500">
                            Customer satisfaction
                        </span>
                    </div>
                </div>
            </div>

            {/* Charts and Detailed Stats */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Sales Trend Chart */}
                <div className="bg-white rounded-lg shadow-md p-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Monthly Sales Trend</h3>
                    <div className="space-y-3">
                        {monthlySales.map((month) => (
                            <div key={month.month} className="flex items-center justify-between">
                                <span className="text-sm text-gray-600 w-12">{month.month}</span>
                                <div className="flex-1 mx-4">
                                    <div className="bg-gray-200 rounded-full h-2">
                                        <div 
                                            className="bg-orange-500 h-2 rounded-full transition-all duration-300"
                                            style={{ width: `${(month.sales / 300) * 100}%` }}
                                        ></div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="text-sm font-medium text-gray-900">{month.sales}</div>
                                    <div className="text-xs text-gray-500">${month.revenue}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Category Distribution */}
                <div className="bg-white rounded-lg shadow-md p-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Products by Category</h3>
                    <div className="space-y-3">
                        {Object.entries(categoryStats).map(([category, count]) => (
                            <div key={category} className="flex items-center justify-between">
                                <span className="text-sm text-gray-600">{category}</span>
                                <div className="flex items-center space-x-3">
                                    <div className="w-20 bg-gray-200 rounded-full h-2">
                                        <div 
                                            className="bg-blue-500 h-2 rounded-full"
                                            style={{ width: `${(count / totalProducts) * 100}%` }}
                                        ></div>
                                    </div>
                                    <span className="text-sm font-medium text-gray-900 w-8 text-right">{count}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Top Products and Alerts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Top Performing Products */}
                <div className="bg-white rounded-lg shadow-md p-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Top Performing Products</h3>
                    <div className="space-y-3">
                        {topProducts.map((product, index) => (
                            <div key={product.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                                <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                                    <span className="text-sm font-medium text-orange-600">#{index + 1}</span>
                                </div>
                                <img 
                                    src={product.image} 
                                    alt={product.name}
                                    className="w-12 h-12 object-cover rounded"
                                />
                                <div className="flex-1">
                                    <h4 className="text-sm font-medium text-gray-900">{product.name}</h4>
                                    <p className="text-xs text-gray-500">{product.sales} sold</p>
                                </div>
                                <div className="text-right">
                                    <div className="text-sm font-medium text-green-600">${product.price}</div>
                                    <div className="text-xs text-gray-500">★ {product.rating}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Alerts and Notifications */}
                <div className="bg-white rounded-lg shadow-md p-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Alerts & Notifications</h3>
                    <div className="space-y-3">
                        {lowStockProducts.length > 0 && (
                            <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                                <div className="flex items-center space-x-2">
                                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                                    <span className="text-sm font-medium text-red-800">Low Stock Alert</span>
                                </div>
                                <p className="text-xs text-red-600 mt-1">
                                    {lowStockProducts.length} products have low stock
                                </p>
                            </div>
                        )}

                        {totalStock < 100 && (
                            <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                                <div className="flex items-center space-x-2">
                                    <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                                    <span className="text-sm font-medium text-yellow-800">Inventory Warning</span>
                                </div>
                                <p className="text-xs text-yellow-600 mt-1">
                                    Total stock is running low ({totalStock} units)
                                </p>
                            </div>
                        )}

                        {averageRating < 4.0 && (
                            <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg">
                                <div className="flex items-center space-x-2">
                                    <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                                    <span className="text-sm font-medium text-orange-800">Rating Alert</span>
                                </div>
                                <p className="text-xs text-orange-600 mt-1">
                                    Average rating is below 4.0 stars
                                </p>
                            </div>
                        )}

                        {activeProducts === 0 && (
                            <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                                <div className="flex items-center space-x-2">
                                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                    <span className="text-sm font-medium text-blue-800">No Active Products</span>
                                </div>
                                <p className="text-xs text-blue-600 mt-1">
                                    All products are currently inactive
                                </p>
                            </div>
                        )}

                        {activeProducts > 0 && totalSales === 0 && (
                            <div className="p-3 bg-purple-50 border border-purple-200 rounded-lg">
                                <div className="flex items-center space-x-2">
                                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                                    <span className="text-sm font-medium text-purple-800">No Sales Yet</span>
                                </div>
                                <p className="text-xs text-purple-600 mt-1">
                                    Products are active but no sales recorded
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <button className="p-4 bg-orange-50 border border-orange-200 rounded-lg hover:bg-orange-100 transition-colors">
                        <div className="flex items-center space-x-3">
                            <FaPlus className="text-orange-600 text-xl" />
                            <div className="text-left">
                                <div className="font-medium text-orange-800">Add Product</div>
                                <div className="text-xs text-orange-600">Create new listing</div>
                            </div>
                        </div>
                    </button>

                    <button className="p-4 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors">
                        <div className="flex items-center space-x-3">
                            <FaChartLine className="text-blue-600 text-xl" />
                            <div className="text-left">
                                <div className="font-medium text-blue-800">View Reports</div>
                                <div className="text-xs text-blue-600">Detailed analytics</div>
                            </div>
                        </div>
                    </button>

                    <button className="p-4 bg-green-50 border border-green-200 rounded-lg hover:bg-green-100 transition-colors">
                        <div className="flex items-center space-x-3">
                            <FaEye className="text-green-600 text-xl" />
                            <div className="text-left">
                                <div className="font-medium text-green-800">Preview Shop</div>
                                <div className="text-xs text-green-600">Customer view</div>
                            </div>
                        </div>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SellerStatistics;
