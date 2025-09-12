import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { FaEdit, FaTrash, FaEye, FaEyeSlash } from 'react-icons/fa';
import EditProductForm from './EditProductForm';
import { addProduct, updateProduct, deleteProduct } from '../../../features/shop/shopThunk.js';
import { selectSellerProducts } from '../../../features/shop/shopInforSlice.js';

const ProductList = ({ products: propProducts, onRemove, onModify }) => {
    const dispatch = useDispatch();
    const reduxProducts = useSelector(selectSellerProducts);
    
    // Use Redux products if available, otherwise fall back to props
    const products = reduxProducts.length > 0 ? reduxProducts : (propProducts || []);
    
    // Debug logging
    console.log('ProductList: reduxProducts:', reduxProducts);
    console.log('ProductList: propProducts:', propProducts);
    console.log('ProductList: final products:', products);

    // ProductList is now a pure display component - products are fetched by parent
    const [editingProduct, setEditingProduct] = useState(null);
    const [showEditForm, setShowEditForm] = useState(false);

    const handleEdit = (product) => {
        setEditingProduct(product);
        setShowEditForm(true);
    };

    const handleSaveEdit = async (updatedProduct) => {
        if (onModify) {
            // Use prop function if available (existing pattern)
            onModify(editingProduct.id, updatedProduct);
        } else {
            // Use Redux thunk for API call
            try {
                await dispatch(updateProduct({
                    productId: editingProduct.id,
                    productData: updatedProduct
                }));
            } catch (error) {
                console.error('Error updating product:', error);
                alert('Failed to update product: ' + error.message);
                return;
            }
        }
        setShowEditForm(false);
        setEditingProduct(null);
    };

    const handleRemove = async (productId) => {
        if (window.confirm('Are you sure you want to remove this product?')) {
            if (onRemove) {
                // Use prop function if available (existing pattern)
                onRemove(productId);
            } else {
                // Use Redux thunk for API call
                try {
                    await dispatch(deleteProduct(productId));
                } catch (error) {
                    console.error('Error deleting product:', error);
                    alert('Failed to delete product: ' + error.message);
                }
            }
        }
    };

    const toggleStatus = async (productId, currentStatus) => {
        const newStatus = currentStatus === 'active' ? 'inactive' : 'active';
        if (onModify) {
            // Use prop function if available (existing pattern)
            onModify(productId, { status: newStatus });
        } else {
            // Use Redux thunk for API call
            try {
                await dispatch(updateProduct({
                    productId,
                    productData: { status: newStatus === 'active' ? 'ACTIVE' : 'INACTIVE' }
                }));
            } catch (error) {
                console.error('Error updating product status:', error);
                alert('Failed to update product status: ' + error.message);
            }
        }
    };

    if (status === 'loading') {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
            </div>
        );
    }

    if (products.length === 0) {
        return (
            <div className="text-center py-12">
                <div className="text-gray-400 text-6xl mb-4">📦</div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No products yet</h3>
                <p className="text-gray-500">Start by adding your first product to your store.</p>
            </div>
        );
    }

    return (
        <div>
            {/* Product Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product, index) => (
                    <div key={product.id || `product-${index}`} className="bg-white rounded-lg shadow-md overflow-hidden">
                        {/* Product Image */}
                        <div className="relative">
                            <img 
                                src={product.image || 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPk5vIEltYWdlPC90ZXh0Pjwvc3ZnPg=='} 
                                alt={product.name || 'Product'}
                                className="w-full h-48 object-cover"
                                onError={(e) => {
                                    console.log('Image load error for product:', product);
                                    e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPk5vIEltYWdlPC90ZXh0Pjwvc3ZnPg==';
                                }}
                            />
                            <div className="absolute top-2 right-2">
                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                    product.status === 'active' 
                                        ? 'bg-green-100 text-green-800' 
                                        : 'bg-gray-100 text-gray-800'
                                }`}>
                                    {product.status}
                                </span>
                            </div>
                        </div>

                        {/* Product Info */}
                        <div className="p-4">
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">{product.name}</h3>
                            <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>
                            
                            <div className="space-y-2 mb-4">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">Price:</span>
                                    <span className="font-semibold text-green-600">${product.price}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">Stock:</span>
                                    <span className={`font-semibold ${
                                        product.stock > 10 ? 'text-green-600' : 
                                        product.stock > 0 ? 'text-yellow-600' : 'text-red-600'
                                    }`}>
                                        {product.stock} units
                                    </span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">Category:</span>
                                    <span className="text-gray-700">{product.category}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">Sales:</span>
                                    <span className="text-blue-600">{product.sales} sold</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">Rating:</span>
                                    <span className="text-yellow-600">★ {product.rating}</span>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex space-x-2">
                                <button
                                    onClick={() => handleEdit(product)}
                                    className="flex-1 bg-blue-500 text-white py-2 px-3 rounded-md hover:bg-blue-600 transition-colors flex items-center justify-center space-x-2"
                                >
                                    <FaEdit />
                                    <span>Edit</span>
                                </button>
                                <button
                                    onClick={() => toggleStatus(product.id, product.status)}
                                    className={`flex-1 py-2 px-3 rounded-md transition-colors flex items-center justify-center space-x-2 ${
                                        product.status === 'active'
                                            ? 'bg-yellow-500 text-white hover:bg-yellow-600'
                                            : 'bg-green-500 text-white hover:bg-green-600'
                                    }`}
                                >
                                    {product.status === 'active' ? <FaEyeSlash /> : <FaEye />}
                                    <span>{product.status === 'active' ? 'Hide' : 'Show'}</span>
                                </button>
                                <button
                                    onClick={() => handleRemove(product.id)}
                                    className="flex-1 bg-red-500 text-white py-2 px-3 rounded-md hover:bg-red-600 transition-colors flex items-center justify-center space-x-2"
                                >
                                    <FaTrash />
                                    <span>Remove</span>
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Edit Product Modal */}
            {showEditForm && editingProduct && (
                <EditProductForm
                    product={editingProduct}
                    onSave={handleSaveEdit}
                    onClose={() => {
                        setShowEditForm(false);
                        setEditingProduct(null);
                    }}
                />
            )}
        </div>
    );
};

export default ProductList;
