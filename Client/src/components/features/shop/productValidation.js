// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

// Product validation utility to match backend schema
// Mirrors the validation rules from Server/commerce-platform/seller-operations/presentation/middleware/productValidationMiddleware.js

export const PRODUCT_CATEGORIES = [
  'ELECTRONICS',
  'FASHION', 
  'HOME',
  'BEAUTY',
  'SPORTS',
  'AUTOMOTIVE',
  'GROCERY',
  'BOOKS',
  'WATCHES',
  'CAMERAS',
  'COMPUTERS',
  'MOBILE',
  'OTHER'
];
export const PRODUCT_STATUS = ['ACTIVE', 'UNACTIVE'];

// Frontend display categories (lowercase for UI)
export const FRONTEND_CATEGORIES = PRODUCT_CATEGORIES.map(cat => cat.toLowerCase());

// Validation functions
export const validateProduct = (product) => {
    const errors = {};
    let isValid = true;

    // Name validation
    if (!product.name || product.name.trim().length === 0) {
        errors.name = 'Product name is required';
        isValid = false;
    } else if (product.name.trim().length < 2) {
        errors.name = 'Product name must be at least 2 characters';
        isValid = false;
    } else if (product.name.trim().length > 100) {
        errors.name = 'Product name must be less than 100 characters';
        isValid = false;
    }

    // Description validation (optional but if provided should be valid)
    if (product.description && product.description.trim().length > 500) {
        errors.description = 'Description must be less than 500 characters';
        isValid = false;
    }

    // Category validation
    if (!product.category) {
        errors.category = 'Category is required';
        isValid = false;
    } else if (!PRODUCT_CATEGORIES.includes(product.category.toUpperCase())) {
        errors.category = 'Invalid category selected';
        isValid = false;
    }

    // Price validation
    const price = parseFloat(product.price);
    if (!product.price || isNaN(price)) {
        errors.price = 'Price is required and must be a number';
        isValid = false;
    } else if (price < 0) {
        errors.price = 'Price must be greater than or equal to 0';
        isValid = false;
    }

    // Quantity validation
    const quantity = parseInt(product.quantity);
    if (product.quantity === '' || product.quantity === null || product.quantity === undefined) {
        // Quantity is optional, default to 0
    } else if (isNaN(quantity) || quantity < 0) {
        errors.quantity = 'Quantity must be a non-negative number';
        isValid = false;
    }

    // Image validation (optional but if provided should be valid)
    if (product.image && typeof product.image === 'string' && product.image.trim().length > 0) {
        // Basic URL validation for image
        try {
            new URL(product.image);
        } catch {
            // If not a valid URL, assume it's a base64 or file path (valid for uploads)
            if (!product.image.startsWith('data:image/') && !product.image.includes('/')) {
                errors.image = 'Invalid image format';
                isValid = false;
            }
        }
    }

    // Colors validation (optional)
    if (product.color && !Array.isArray(product.color)) {
        errors.color = 'Colors must be an array';
        isValid = false;
    }

    // Sizes validation (optional)
    if (product.size && !Array.isArray(product.size)) {
        errors.size = 'Sizes must be an array';
        isValid = false;
    }

    // Rating validation - SELLERS CANNOT SET RATING
    // Rating is managed by the system based on customer reviews
    // Remove any rating from seller input
    if (product.rating !== undefined) {
        delete product.rating;
    }

    // Status validation
    if (product.status && !['active', 'unactive', 'ACTIVE', 'UNACTIVE'].includes(product.status)) {
        errors.status = 'Status must be either active or unactive';
        isValid = false;
    }

    return { isValid, errors };
};

// Helper function to prepare product data for backend
export const prepareProductForBackend = (frontendProduct) => {
    const backendProduct = {
        name: frontendProduct.name?.trim(),
        category: frontendProduct.category?.toUpperCase(),
        price: parseFloat(frontendProduct.price) || 0,
        quantity: parseInt(frontendProduct.quantity) || 0,
        color: Array.isArray(frontendProduct.color) ? frontendProduct.color : [],
        size: Array.isArray(frontendProduct.size) ? frontendProduct.size : [],
        // Rating is NOT included - it's managed by the system based on customer reviews
        status: frontendProduct.status?.toLowerCase() === 'unactive' ? 'UNACTIVE' : 'ACTIVE'
    };

    // Handle image - convert to backend format
    if (frontendProduct.image) {
        if (typeof frontendProduct.image === 'string') {
            backendProduct.img = [{
                url: frontendProduct.image,
                alt: frontendProduct.name || 'Product image'
            }];
        }
    } else {
        backendProduct.img = [];
    }

    // Add description if provided
    if (frontendProduct.description) {
        backendProduct.description = frontendProduct.description.trim();
    } else {
        backendProduct.description = '';
    }

    return backendProduct;
};

// Helper function to prepare backend product for frontend display
export const prepareProductForFrontend = (backendProduct) => {
    return {
        id: backendProduct.id,
        name: backendProduct.name,
        description: backendProduct.description || '',
        category: backendProduct.category?.toLowerCase(),
        price: backendProduct.price,
        quantity: backendProduct.quantity,
        stock: backendProduct.quantity, // Alias for compatibility
        image: backendProduct.img?.[0]?.url || '', // Keep for backward compatibility
        img: backendProduct.img || [], // Preserve full image array
        color: backendProduct.color || [],
        size: backendProduct.size || [],
        rating: backendProduct.rating || 0, // Rating is read-only for sellers
        status: backendProduct.status || 'ACTIVE',
        sales: backendProduct.sales || 0,
        updatedAt: backendProduct.updatedAt
    };
};
