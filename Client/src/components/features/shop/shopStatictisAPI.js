// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

// Removed unused mock data - now using real backend API

// API: Fetch shop statistics by seller ID (for public view)
export async function fetchShopStatisticById(sellerId) {
    try {
        console.log("Fetching shop info for seller ID:", sellerId);
        
        const response = await fetch(`http://localhost:5000/catalog/sellers/${sellerId}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        console.log('Shop info API response:', result);
        
        if (result.success && result.shop) {
            return result.shop;
        } else {
            throw new Error('Shop not found');
        }
    } catch (error) {
        console.error('fetchShopStatisticById error:', error);
        throw error;
    }
}

// New API: Fetch seller information by token (for seller dashboard)
export const fetchSellerInfoAPI = async (token) => {
    console.log("Fetching seller info for token:", token);
    
    try {
        const response = await fetch('http://localhost:5000/auth/seller', {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || 'Failed to fetch seller info');
        }

        const data = await response.json();
        
        // Map backend response to frontend format
        const mappedData = {
            username: data.data.username,
            password: data.data.password, // Only for display purposes
            img: data.data.image,
            address: data.data.address ? 
                (typeof data.data.address === 'string' ? data.data.address : 
                 `${data.data.address.street || ''}${data.data.address.district ? ', ' + data.data.address.district : ''}${data.data.address.city ? ', ' + data.data.address.city : ''}${data.data.address.country ? ', ' + data.data.address.country : ''}`) : 
                '',
            phone: data.data.phone,
            businessName: data.data.businessName,
            businessDescription: data.data.businessDescription,
            listingProducts: data.data.listingProduct || [],
            totalSales: 0, // This would need to be calculated from orders
            joinedDate: data.data.createdAt ? new Date(data.data.createdAt).toISOString().split('T')[0] : null,
            isVerified: data.data.isActive || false,
        };

        return mappedData;
    } catch (error) {
        console.error('Error fetching seller info:', error);
        throw error;
    }
};


// New API: Update seller information
export const updateSellerInfoAPI = async (token, updatedInfo) => {
    console.log("Updating seller info for token:", token, updatedInfo);
    
    try {
        // Check if updatedInfo is FormData
        const isFormData = updatedInfo instanceof FormData;
        
        let response;
        
        if (isFormData) {
            console.log('Sending FormData to backend');
            // Don't stringify FormData, just log that we're sending it
            console.log('FormData entries:');
            for (let [key, value] of updatedInfo.entries()) {
                console.log(key, value);
            }
            
            response = await fetch('http://localhost:5000/profile/seller', {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    // Don't set Content-Type for FormData, let browser set it with boundary
                },
                body: updatedInfo,
            });
        } else {
            // Map frontend format to backend format
            const backendUpdateData = {
                image: updatedInfo.img || '',
                address: updatedInfo.address,
                phone: updatedInfo.phone,
                businessDescription: updatedInfo.businessDescription,
                // Note: businessName is immutable in backend, so we don't include it
            };

            console.log('Sending update data to backend:', JSON.stringify(backendUpdateData, null, 2));
            
            response = await fetch('http://localhost:5000/profile/seller', {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(backendUpdateData),
            });
        }

        if (!response.ok) {
            const errorData = await response.json();
            console.error('Backend validation error:', errorData);
            throw new Error(Array.isArray(errorData.error) ? errorData.error.map(e => e.msg).join(', ') : errorData.error || 'Failed to update seller info');
        }

        const data = await response.json();
        console.log('Backend update response data:', data);
        console.log('Backend update response data.user:', data.user);
        
        // Map backend response back to frontend format
        const mappedData = {
            username: data.user?.username || data.username,
            password: data.user?.password || data.password, // Only for display purposes
            img: data.user?.image || data.image,
            address: data.user?.address || data.address,
            phone: data.user?.phone || data.phone,
            businessName: data.user?.businessName || data.businessName,
            businessDescription: data.user?.businessDescription || data.businessDescription,
            listingProducts: data.user?.listingProduct || data.listingProduct || [],
            totalSales: 0, // This would need to be calculated from orders
            joinedDate: data.user?.createdAt || data.createdAt ? new Date(data.user?.createdAt || data.createdAt).toISOString().split('T')[0] : null,
            isVerified: data.user?.isActive || data.isActive || false,
        };
        
        console.log('Mapped update response data:', mappedData);
        console.log('Mapped update response data fields:', {
            img: mappedData.img,
            phone: mappedData.phone,
            businessDescription: mappedData.businessDescription,
            address: mappedData.address
        });

        return mappedData;
    } catch (error) {
        console.error('Error updating seller info:', error);
        throw error;
    }
};

// API: Update seller password
export const updateSellerPasswordAPI = async (token, passwordData) => {
    try {
        const response = await fetch('http://localhost:5000/profile/seller/password', {
            method: 'PUT',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(passwordData),
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || 'Failed to update password');
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error updating seller password:', error);
        throw error;
    }
};

// Product Management API Functions

// Fetch seller's products
export const fetchSellerProductsAPI = async (token) => {
    console.log("Fetching seller products for token:", token);
    
    try {
        const response = await fetch('http://localhost:5000/seller/listproducts', {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || 'Failed to fetch products');
        }

        const data = await response.json();
        console.log('Fetched products:', data);
        return data.products || [];
    } catch (error) {
        console.error('Error fetching seller products:', error);
        throw error;
    }
};

// Add new product
export const addProductAPI = async (token, productData) => {
    console.log("Adding product for token:", token, productData);
    
    try {
        // Check if productData is FormData (for file uploads)
        const isFormData = productData instanceof FormData;
        
        let response;
        
        if (isFormData) {
            console.log('Sending FormData to backend for product creation');
            console.log('FormData entries:');
            for (let [key, value] of productData.entries()) {
                console.log(key, value);
            }
            
            response = await fetch('http://localhost:5000/seller/addproducts', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    // Don't set Content-Type for FormData, let browser set it with boundary
                },
                body: productData,
            });
        } else {
            // Handle regular JSON data (backward compatibility)
            const { prepareProductForBackend } = await import('./productValidation.js');
            const backendProductData = prepareProductForBackend(productData);

            console.log('Mapped product data for backend:', backendProductData);
            
            response = await fetch('http://localhost:5000/seller/addproducts', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(backendProductData),
            });
        }

        if (!response.ok) {
            const errorData = await response.json();
            console.error('API Error Response:', errorData);
            console.error('Response Status:', response.status);
            console.error('Response Headers:', response.headers);
            const errorMessage = Array.isArray(errorData.error) 
                ? errorData.error.map(e => e.msg || e.message || e).join(', ')
                : errorData.error || 'Failed to add product';
            throw new Error(errorMessage);
        }

        const data = await response.json();
        console.log('Product added successfully:', data);
        return data.product;
    } catch (error) {
        console.error('Error adding product:', error);
        throw error;
    }
};

// Update existing product
export const updateProductAPI = async (token, productId, productData) => {
    console.log("Updating product for token:", token, productId, productData);
    
    try {
        // Check if productData is FormData (for file uploads)
        const isFormData = productData instanceof FormData;
        
        let response;
        
        if (isFormData) {
            console.log('Sending FormData to backend for product update');
            console.log('FormData entries:');
            for (let [key, value] of productData.entries()) {
                console.log(key, value);
            }
            
            response = await fetch(`http://localhost:5000/seller/updateproducts/${productId}`, {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    // Don't set Content-Type for FormData, let browser set it with boundary
                },
                body: productData,
            });
        } else {
            // Handle regular JSON data
            let backendProductData;
            
            if (Object.keys(productData).length === 1 && productData.status) {
                // Status-only update - send only status
                console.log('=== STATUS UPDATE API DEBUG ===');
                console.log('Input productData.status:', productData.status);
                console.log('Status type:', typeof productData.status);
                
                // Direct mapping - don't convert, just pass through
                backendProductData = {
                    status: productData.status
                };
                console.log('Status-only update, sending:', backendProductData);
                console.log('=== END STATUS UPDATE API DEBUG ===');
            } else {
                // Full product update - use validation utility
                const { prepareProductForBackend } = await import('./productValidation.js');
                backendProductData = prepareProductForBackend(productData);
                console.log('Full product update, sending:', backendProductData);
            }
            
            response = await fetch(`http://localhost:5000/seller/updateproducts/${productId}`, {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(backendProductData),
            });
        }

        if (!response.ok) {
            const errorData = await response.json();
            const errorMessage = Array.isArray(errorData.error) 
                ? errorData.error.map(e => e.msg || e.message || e).join(', ')
                : errorData.error || 'Failed to update product';
            throw new Error(errorMessage);
        }

        const data = await response.json();
        console.log('Product updated successfully:', data);
        return data.product;
    } catch (error) {
        console.error('Error updating product:', error);
        throw error;
    }
};

// Delete product
export const deleteProductAPI = async (token, productId) => {
    console.log("Deleting product for token:", token, productId);
    
    try {
        const response = await fetch(`http://localhost:5000/seller/deleteproducts/${productId}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || 'Failed to delete product');
        }

        const data = await response.json();
        console.log('Product deleted successfully:', data);
        return data;
    } catch (error) {
        console.error('Error deleting product:', error);
        throw error;
    }
};
