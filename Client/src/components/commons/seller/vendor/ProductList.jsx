// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { FaEdit, FaTrash, FaEye, FaEyeSlash } from 'react-icons/fa';
import EditProductForm from './EditProductForm';
import { updateProduct, deleteProduct } from '../../../features/shop/shopThunk.js';
import { selectSellerProducts, selectSellerStatus } from '../../../features/shop/shopInforSlice.js';

const ProductList = ({ products: propProducts, onRemove, onModify, onSuccess, onError }) => {
    const dispatch = useDispatch();
    const reduxProducts = useSelector(selectSellerProducts);
    const status = useSelector(selectSellerStatus);
    
    // Use Redux products if available, otherwise fall back to props
    const products = reduxProducts.length > 0 ? reduxProducts : (propProducts || []);
    
    // Debug logging
    console.log('ProductList: reduxProducts:', reduxProducts);
    console.log('ProductList: propProducts:', propProducts);
    console.log('ProductList: final products:', products);
    console.log('ProductList: status:', status);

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
                if (onError) {
                    onError('Failed to update product: ' + error.message);
                } else {
                    alert('Failed to update product: ' + error.message);
                }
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
                    await dispatch(deleteProduct(productId)).unwrap();
                } catch (error) {
                    console.error('Error deleting product:', error);
                    if (onError) {
                        onError('Failed to delete product: ' + error.message);
                    } else {
                        alert('Failed to delete product: ' + error.message);
                    }
                }
            }
        }
    };

    const toggleStatus = async (productId, currentStatus) => {
        console.log('=== STATUS TOGGLE DEBUG ===');
        console.log('toggleStatus called with:', { productId, currentStatus, type: typeof currentStatus });
        console.log('Product from state:', products.find(p => p.id === productId));
        
        // Normalize current status for comparison
        const normalizedCurrentStatus = currentStatus?.toUpperCase();
        const newStatus = (normalizedCurrentStatus === 'ACTIVE') ? 'UNACTIVE' : 'ACTIVE';
        
        console.log('Status change calculation:', { 
            original: currentStatus, 
            normalized: normalizedCurrentStatus, 
            newStatus: newStatus,
            isActive: normalizedCurrentStatus === 'ACTIVE'
        });
        
        if (onModify) {
            console.log('Using onModify prop function');
            onModify(productId, { status: newStatus });
        } else {
            // Use Redux thunk for API call
            try {
                console.log('Dispatching updateProduct with:', { productId, productData: { status: newStatus } });
                const result = await dispatch(updateProduct({
                    productId,
                    productData: { status: newStatus }
                })).unwrap();
                console.log('Status update successful:', result);
                console.log('Updated product status should be:', newStatus);
            } catch (error) {
                console.error('Error updating product status:', error);
                console.error('Full error object:', error);
                if (onError) {
                    onError('Failed to update product status: ' + (error.message || error));
                } else {
                    alert('Failed to update product status: ' + (error.message || error));
                }
            }
        }
        console.log('=== END STATUS TOGGLE DEBUG ===');
    };

    if (status === 'loading') {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="text-center">
                    <div className="relative mb-4">
                        <div className="animate-spin rounded-full h-12 w-12 border-4 border-orange-200 border-t-orange-500 mx-auto"></div>
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-6 h-6 bg-orange-500 rounded-full animate-pulse"></div>
                        </div>
                    </div>
                    <p className="text-gray-600 font-medium">Loading products...</p>
                </div>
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
        <div className="space-y-6">
            {products.length === 0 ? (
                <div className="text-center py-12">
                    <p className="text-gray-500 text-lg">No products found. Add your first product to get started!</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
                    {products.map((product) => (
                        <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow flex flex-col h-full">
                            {/* Product Image */}
                            <div className="h-40 sm:h-48 bg-gray-200 flex items-center justify-center">
                                {(() => {
                                    // Debug logging
                                    console.log('ProductList - Product:', product.name, 'Images:', product.img);
                                    
                                    // Check for images in different possible formats
                                    let imageUrl = null;
                                    
                                    if (product.image) {
                                        imageUrl = product.image;
                                    } else if (product.img && Array.isArray(product.img) && product.img.length > 0) {
                                        imageUrl = product.img[0].url || product.img[0];
                                    } else if (product.img && typeof product.img === 'string') {
                                        imageUrl = product.img;
                                    }
                                    
                                    console.log('ProductList - Resolved image URL:', imageUrl);
                                    
                                    return imageUrl ? (
                                        <img
                                            src={imageUrl}
                                            alt={product.name}
                                            className="w-full h-full object-cover"
                                            onError={(e) => {
                                                console.error('Image load error for:', imageUrl);
                                                e.target.src = 'https://via.placeholder.com/300x200?text=No+Image';
                                            }}
                                            onLoad={() => {
                                                console.log('Image loaded successfully:', imageUrl);
                                            }}
                                        />
                                    ) : (
                                        <span className="text-gray-400 text-sm">No Image</span>
                                    );
                                })()}
                            </div>

                            {/* Product Info */}
                            <div className="p-3 sm:p-4 flex-grow">
                                <div className="flex flex-col sm:flex-row justify-between items-start mb-2 space-y-2 sm:space-y-0">
                                    <h3 className="text-base sm:text-lg font-semibold text-gray-800 line-clamp-2 flex-1">{product.name}</h3>
                                    <span className={`px-2 py-1 rounded-full text-xs font-medium whitespace-nowrap ${
                                        (product.status === 'active' || product.status === 'ACTIVE') 
                                            ? 'bg-green-100 text-green-800' 
                                            : 'bg-red-100 text-red-800'
                                    }`}>
                                        {(product.status === 'active' || product.status === 'ACTIVE') ? 'Active' : 'Inactive'}
                                    </span>
                                </div>
                                
                                <p className="text-gray-600 text-xs sm:text-sm mb-3 line-clamp-2">{product.description}</p>
                                <div className="space-y-1">
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-gray-500">Category:</span>
                                        <span className="text-gray-700 capitalize font-medium">{product.category}</span>
                                    </div>
                                    {product.color && product.color.length > 0 && (
                                        <div className="flex justify-between items-center text-sm">
                                            <span className="text-gray-500">Colors:</span>
                                            <span className="text-gray-700 font-medium">{product.color.slice(0, 2).join(', ')}{product.color.length > 2 ? '...' : ''}</span>
                                        </div>
                                    )}
                                    {product.size && product.size.length > 0 && (
                                        <div className="flex justify-between items-center text-sm">
                                            <span className="text-gray-500">Sizes:</span>
                                            <span className="text-gray-700 font-medium">{product.size.slice(0, 2).join(', ')}{product.size.length > 2 ? '...' : ''}</span>
                                        </div>
                                    )}
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-gray-500">Sales:</span>
                                        <span className="text-blue-600 font-medium">{product.sales || 0} sold</span>
                                    </div>
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-gray-500">Rating:</span>
                                        <span className="text-yellow-600 font-medium">★ {product.rating || 0}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="p-3 sm:p-4 border-t bg-gray-50 mt-auto">
                                <div className="grid grid-cols-3 gap-2">
                                    <button
                                        onClick={() => handleEdit(product)}
                                        className="bg-blue-500 text-white py-2 px-1 rounded-md hover:bg-blue-600 transition-colors flex items-center justify-center text-xs sm:text-sm font-medium"
                                    >
                                        <FaEdit className="text-xs mr-1" />
                                        <span className="hidden sm:inline">Edit</span>
                                    </button>
                                    <button
                                        onClick={() => toggleStatus(product.id, product.status)}
                                        className={`py-2 px-1 rounded-md transition-colors flex items-center justify-center text-xs sm:text-sm font-medium ${
                                            product.status?.toUpperCase() === 'ACTIVE'
                                                ? 'bg-yellow-500 text-white hover:bg-yellow-600'
                                                : 'bg-green-500 text-white hover:bg-green-600'
                                        }`}
                                    >
                                        {product.status?.toUpperCase() === 'ACTIVE' ? <FaEyeSlash className="text-xs mr-1" /> : <FaEye className="text-xs mr-1" />}
                                        <span className="hidden sm:inline">{product.status?.toUpperCase() === 'ACTIVE' ? 'Hide' : 'Show'}</span>
                                    </button>
                                    <button
                                        onClick={() => handleRemove(product.id)}
                                        className="bg-red-500 text-white py-2 px-1 rounded-md hover:bg-red-600 transition-colors flex items-center justify-center text-xs sm:text-sm font-medium"
                                    >
                                        <FaTrash className="text-xs mr-1" />
                                        <span className="hidden sm:inline">Remove</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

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
