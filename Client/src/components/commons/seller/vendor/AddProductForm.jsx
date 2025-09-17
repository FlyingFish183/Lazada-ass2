// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { FaTimes, FaUpload } from 'react-icons/fa';
import { addProduct } from '../../../features/shop/shopThunk.js';
import { validateProduct, FRONTEND_CATEGORIES } from '../../../features/shop/productValidation.js';

const AddProductForm = ({ onAdd, onClose }) => {
    const dispatch = useDispatch();
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: '',
        category: '',
        quantity: '',
        images: [],
        color: [],
        size: [],
        status: 'active'
    });
    const [newColor, setNewColor] = useState('');
    const [newSize, setNewSize] = useState('');
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Use categories from validation utility
    const categories = FRONTEND_CATEGORIES;

    const validateForm = () => {
        // Use the validation utility
        const validation = validateProduct(formData);
        setErrors(validation.errors);
        return validation.isValid;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (validateForm()) {
            setIsSubmitting(true);
            try {
                // Create FormData for file upload
                const formDataToSend = new FormData();
                
                // Add text fields
                formDataToSend.append('name', formData.name);
                formDataToSend.append('description', formData.description);
                formDataToSend.append('price', formData.price);
                formDataToSend.append('category', formData.category.toUpperCase()); // Convert to uppercase
                formDataToSend.append('quantity', formData.quantity);
                formDataToSend.append('status', formData.status.toUpperCase()); // Convert to uppercase
                
                // Add colors and sizes as individual array items
                formData.color.forEach(color => {
                    formDataToSend.append('color', color);
                });
                formData.size.forEach(size => {
                    formDataToSend.append('size', size);
                });
                
                // Add image files
                console.log('AddProductForm: Adding images to FormData:', formData.images);
                formData.images.forEach((imageData, index) => {
                    console.log('AddProductForm: Adding image file:', imageData.file, 'name:', imageData.file?.name);
                    formDataToSend.append('images', imageData.file);
                });
                
                // Debug FormData contents
                console.log('AddProductForm: FormData contents:');
                for (let [key, value] of formDataToSend.entries()) {
                    console.log(key, value);
                }
                
                if (onAdd) {
                    // Use prop function if provided (for backward compatibility)
                    await onAdd(formDataToSend);
                } else {
                    // Use Redux thunk for API call
                    await dispatch(addProduct(formDataToSend)).unwrap();
                }
                onClose();
            } catch (error) {
                console.error('Error adding product:', error);
                setErrors({ submit: error.message || 'Failed to add product' });
            } finally {
                setIsSubmitting(false);
            }
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const handleImageUpload = (e) => {
        const files = Array.from(e.target.files);
        if (files.length > 0) {
            const newImages = [];
            let processedCount = 0;
            
            files.forEach(file => {
                const reader = new FileReader();
                reader.onload = (e) => {
                    newImages.push({
                        file: file,
                        preview: e.target.result,
                        name: file.name
                    });
                    processedCount++;
                    
                    if (processedCount === files.length) {
                        setFormData(prev => ({
                            ...prev,
                            images: [...prev.images, ...newImages]
                        }));
                    }
                };
                reader.readAsDataURL(file);
            });
        }
    };

    const removeImage = (index) => {
        setFormData(prev => ({
            ...prev,
            images: prev.images.filter((_, i) => i !== index)
        }));
    };

    const addColor = () => {
        if (newColor.trim() && !formData.color.includes(newColor.trim())) {
            setFormData(prev => ({
                ...prev,
                color: [...prev.color, newColor.trim()]
            }));
            setNewColor('');
        }
    };

    const addSize = () => {
        if (newSize.trim() && !formData.size.includes(newSize.trim())) {
            setFormData(prev => ({
                ...prev,
                size: [...prev.size, newSize.trim()]
            }));
            setNewSize('');
        }
    };

    const removeColorSize = (type, index) => {
        setFormData(prev => ({
            ...prev,
            [type]: prev[type].filter((_, i) => i !== index)
        }));
    };

    const handleColorKeyPress = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            addColor();
        }
    };

    const handleSizeKeyPress = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            addSize();
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-lg shadow-lg">
                {/* Header */}
                <div className="flex justify-between items-center p-6 border-b">
                    <h2 className="text-2xl font-bold text-gray-800">Add New Product</h2>
                    <button
                        onClick={onClose}
                        className="text-gray-500 hover:text-gray-700 text-2xl"
                    >
                        <FaTimes />
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-4 sm:space-y-6">
                    {/* Product Name */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Product Name *
                        </label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            className="w-full p-2 sm:p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm sm:text-base"
                            placeholder="Enter product name"
                            required
                        />
                        {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Description *
                        </label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleInputChange}
                            placeholder="Enter product description"
                            rows="4"
                            className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent ${
                                errors.description ? 'border-red-500' : 'border-gray-300'
                            }`}
                        />
                        {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description}</p>}
                    </div>

                    {/* Price and Category Row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Price *
                            </label>
                            <div className="relative">
                                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">$</span>
                                <input
                                    type="number"
                                    name="price"
                                    value={formData.price}
                                    onChange={handleInputChange}
                                    placeholder="0.00"
                                    step="0.01"
                                    min="0"
                                    className={`w-full p-3 pl-8 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent ${
                                        errors.price ? 'border-red-500' : 'border-gray-300'
                                    }`}
                                />
                            </div>
                            {errors.price && <p className="text-red-500 text-sm mt-1">{errors.price}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Category *
                            </label>
                            <select
                                name="category"
                                value={formData.category}
                                onChange={handleInputChange}
                                className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent ${
                                    errors.category ? 'border-red-500' : 'border-gray-300'
                                }`}
                            >
                                <option value="">Select a category</option>
                                {categories.map((category) => (
                                    <option key={category} value={category}>
                                        {category.charAt(0).toUpperCase() + category.slice(1)}
                                    </option>
                                ))}
                            </select>
                            {errors.category && <p className="text-red-500 text-sm mt-1">{errors.category}</p>}
                        </div>
                    </div>

                    {/* Stock */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Stock Quantity *
                        </label>
                        <input
                            type="number"
                            name="quantity"
                            value={formData.quantity}
                            onChange={handleInputChange}
                            placeholder="Enter quantity"
                            min="0"
                            className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent ${
                                errors.quantity ? 'border-red-500' : 'border-gray-300'
                            }`}
                        />
                        {errors.quantity && <p className="text-red-500 text-sm mt-1">{errors.quantity}</p>}
                    </div>

                    {/* Product Images */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Product Images (up to 10)
                        </label>
                        
                        {/* Image Preview Grid */}
                        {formData.images.length > 0 && (
                            <div className="grid grid-cols-4 gap-4 mb-4">
                                {formData.images.map((imageData, index) => (
                                    <div key={index} className="relative">
                                        <img
                                            src={imageData.preview}
                                            alt={`Product preview ${index + 1}`}
                                            className="w-full h-24 object-cover rounded-lg border"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => removeImage(index)}
                                            className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-red-600"
                                        >
                                            <FaTimes />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                        
                        {/* Upload Button */}
                        <div className="flex items-center space-x-4">
                            <input
                                type="file"
                                accept="image/*"
                                multiple
                                onChange={handleImageUpload}
                                className="hidden"
                                id="image-upload"
                            />
                            <label
                                htmlFor="image-upload"
                                className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg cursor-pointer flex items-center space-x-2 transition-colors"
                            >
                                <FaUpload />
                                <span>Upload Images</span>
                            </label>
                            <p className="text-xs text-gray-500">
                                Recommended: 800x800px, JPG or PNG. Max 10 images.
                            </p>
                        </div>
                    </div>

                    {/* Colors and Sizes */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Colors
                            </label>
                            <div className="space-y-3">
                                {/* Color input */}
                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        value={newColor}
                                        onChange={(e) => setNewColor(e.target.value)}
                                        onKeyPress={handleColorKeyPress}
                                        placeholder="Enter color (e.g., Red, Blue)"
                                        className="flex-1 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
                                    />
                                    <button
                                        type="button"
                                        onClick={addColor}
                                        disabled={!newColor.trim() || formData.color.includes(newColor.trim())}
                                        className="px-3 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-sm transition-colors"
                                    >
                                        Add
                                    </button>
                                </div>
                                {/* Color tags */}
                                <div className="flex flex-wrap gap-2">
                                    {formData.color.map((color, index) => (
                                        <span key={index} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm flex items-center">
                                            {color}
                                            <button
                                                type="button"
                                                onClick={() => removeColorSize('color', index)}
                                                className="ml-2 text-blue-600 hover:text-blue-800 font-bold"
                                            >
                                                ×
                                            </button>
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Sizes
                            </label>
                            <div className="space-y-3">
                                {/* Size input */}
                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        value={newSize}
                                        onChange={(e) => setNewSize(e.target.value)}
                                        onKeyPress={handleSizeKeyPress}
                                        placeholder="Enter size (e.g., S, M, L, XL)"
                                        className="flex-1 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
                                    />
                                    <button
                                        type="button"
                                        onClick={addSize}
                                        disabled={!newSize.trim() || formData.size.includes(newSize.trim())}
                                        className="px-3 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-sm transition-colors"
                                    >
                                        Add
                                    </button>
                                </div>
                                {/* Size tags */}
                                <div className="flex flex-wrap gap-2">
                                    {formData.size.map((size, index) => (
                                        <span key={index} className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm flex items-center">
                                            {size}
                                            <button
                                                type="button"
                                                onClick={() => removeColorSize('size', index)}
                                                className="ml-2 text-green-600 hover:text-green-800 font-bold"
                                            >
                                                ×
                                            </button>
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Status */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Status
                        </label>
                        <select
                            name="status"
                            value={formData.status}
                            onChange={handleInputChange}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        >
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                        </select>
                    </div>

                    {/* Submit Error */}
                    {errors.submit && (
                        <div className="p-3 bg-red-100 border border-red-300 rounded-lg">
                            <p className="text-red-700 text-sm">{errors.submit}</p>
                        </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row justify-end space-y-2 sm:space-y-0 sm:space-x-4 pt-4 border-t">
                        <button
                            type="button"
                            onClick={onClose}
                            className="w-full sm:w-auto px-6 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm sm:text-base"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full sm:w-auto px-6 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 disabled:bg-gray-400 transition-colors flex items-center justify-center space-x-2 text-sm sm:text-base"
                        >
                            {isSubmitting ? (
                                <>
                                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                                    <span>Adding...</span>
                                </>
                            ) : (
                                <span>Add Product</span>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddProductForm;
