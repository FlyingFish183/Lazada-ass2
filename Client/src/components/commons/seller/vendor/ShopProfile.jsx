import { useState } from 'react';
import { FaEdit, FaSave, FaTimes, FaUpload, FaStar, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

const ShopProfile = ({ shopData, onUpdate }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState(shopData);
    const [errors, setErrors] = useState({});

    const categories = [
        'Electronics',
        'Clothing',
        'Home & Garden',
        'Books',
        'Sports & Outdoors',
        'Beauty & Health',
        'Toys & Games',
        'Automotive',
        'Food & Beverages',
        'Other'
    ];

    const validateForm = () => {
        const newErrors = {};

        if (!formData.businessName.trim()) {
            newErrors.businessName = 'Business name is required';
        }

        if (!formData.businessAddress.trim()) {
            newErrors.businessAddress = 'Business address is required';
        }

        if (!formData.description.trim()) {
            newErrors.description = 'Description is required';
        } else if (formData.description.length < 10) {
            newErrors.description = 'Description must be at least 10 characters';
        }

        if (!formData.phone.trim()) {
            newErrors.phone = 'Phone number is required';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Valid email is required';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSave = () => {
        if (validateForm()) {
            onUpdate(formData);
            setIsEditing(false);
        }
    };

    const handleCancel = () => {
        setFormData(shopData);
        setErrors({});
        setIsEditing(false);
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

    const handleImageUpload = (e, type) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                setFormData(prev => ({
                    ...prev,
                    [type]: e.target.result
                }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleCategoryChange = (category) => {
        const newCategories = formData.categories.includes(category)
            ? formData.categories.filter(c => c !== category)
            : [...formData.categories, category];
        
        setFormData(prev => ({
            ...prev,
            categories: newCategories
        }));
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-800">Shop Profile</h2>
                {!isEditing ? (
                    <button
                        onClick={() => setIsEditing(true)}
                        className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 flex items-center space-x-2"
                    >
                        <FaEdit />
                        <span>Edit Profile</span>
                    </button>
                ) : (
                    <div className="flex space-x-2">
                        <button
                            onClick={handleCancel}
                            className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                        >
                            <FaTimes className="inline mr-2" />
                            Cancel
                        </button>
                        <button
                            onClick={handleSave}
                            className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 flex items-center space-x-2"
                        >
                            <FaSave />
                            <span>Save Changes</span>
                        </button>
                    </div>
                )}
            </div>

            {/* Banner and Logo Section */}
            <div className="relative">
                <img
                    src={formData.banner}
                    alt="Shop banner"
                    className="w-full h-48 object-cover rounded-lg"
                />
                {isEditing && (
                    <div className="absolute top-4 right-4">
                        <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleImageUpload(e, 'banner')}
                            className="hidden"
                            id="banner-upload"
                        />
                        <label
                            htmlFor="banner-upload"
                            className="bg-white/90 hover:bg-white text-gray-700 px-3 py-2 rounded-lg cursor-pointer flex items-center space-x-2 transition-colors"
                        >
                            <FaUpload />
                            <span>Change Banner</span>
                        </label>
                    </div>
                )}
                
                <div className="absolute -bottom-16 left-6">
                    <div className="relative">
                        <img
                            src={formData.logo}
                            alt="Shop logo"
                            className="w-32 h-32 object-cover rounded-full border-4 border-white shadow-lg"
                        />
                        {isEditing && (
                            <div className="absolute bottom-0 right-0">
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => handleImageUpload(e, 'logo')}
                                    className="hidden"
                                    id="logo-upload"
                                />
                                <label
                                    htmlFor="logo-upload"
                                    className="bg-orange-500 text-white p-2 rounded-full cursor-pointer hover:bg-orange-600 transition-colors"
                                >
                                    <FaUpload />
                                </label>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Shop Info */}
            <div className="mt-20 bg-white rounded-lg shadow-md p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Left Column */}
                    <div className="space-y-4">
                        {/* Business Name */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Business Name *
                            </label>
                            {isEditing ? (
                                <input
                                    type="text"
                                    name="businessName"
                                    value={formData.businessName}
                                    onChange={handleInputChange}
                                    className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent ${
                                        errors.businessName ? 'border-red-500' : 'border-gray-300'
                                    }`}
                                />
                            ) : (
                                <p className="text-lg font-semibold text-gray-900">{formData.businessName}</p>
                            )}
                            {errors.businessName && <p className="text-red-500 text-sm mt-1">{errors.businessName}</p>}
                        </div>

                        {/* Description */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Description *
                            </label>
                            {isEditing ? (
                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleInputChange}
                                    rows="4"
                                    className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent ${
                                        errors.description ? 'border-red-500' : 'border-gray-300'
                                    }`}
                                />
                            ) : (
                                <p className="text-gray-700">{formData.description}</p>
                            )}
                            {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description}</p>}
                        </div>

                        {/* Contact Information */}
                        <div className="space-y-3">
                            <div className="flex items-center space-x-3">
                                <FaPhone className="text-gray-400" />
                                {isEditing ? (
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleInputChange}
                                        placeholder="Phone number"
                                        className={`flex-1 p-2 border rounded focus:ring-2 focus:ring-orange-500 focus:border-transparent ${
                                            errors.phone ? 'border-red-500' : 'border-gray-300'
                                        }`}
                                    />
                                ) : (
                                    <span className="text-gray-700">{formData.phone}</span>
                                )}
                            </div>
                            {errors.phone && <p className="text-red-500 text-sm ml-6">{errors.phone}</p>}

                            <div className="flex items-center space-x-3">
                                <FaEnvelope className="text-gray-400" />
                                {isEditing ? (
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        placeholder="Email address"
                                        className={`flex-1 p-2 border rounded focus:ring-2 focus:ring-orange-500 focus:border-transparent ${
                                            errors.email ? 'border-red-500' : 'border-gray-300'
                                        }`}
                                    />
                                ) : (
                                    <span className="text-gray-700">{formData.email}</span>
                                )}
                            </div>
                            {errors.email && <p className="text-red-500 text-sm ml-6">{errors.email}</p>}

                            <div className="flex items-start space-x-3">
                                <FaMapMarkerAlt className="text-gray-400 mt-1" />
                                {isEditing ? (
                                    <textarea
                                        name="businessAddress"
                                        value={formData.businessAddress}
                                        onChange={handleInputChange}
                                        placeholder="Business address"
                                        rows="2"
                                        className={`flex-1 p-2 border rounded focus:ring-2 focus:ring-orange-500 focus:border-transparent ${
                                            errors.businessAddress ? 'border-red-500' : 'border-gray-300'
                                        }`}
                                    />
                                ) : (
                                    <span className="text-gray-700">{formData.businessAddress}</span>
                                )}
                            </div>
                            {errors.businessAddress && <p className="text-red-500 text-sm ml-6">{errors.businessAddress}</p>}
                        </div>
                    </div>

                    {/* Right Column */}
                    <div className="space-y-4">
                        {/* Categories */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Product Categories
                            </label>
                            {isEditing ? (
                                <div className="grid grid-cols-2 gap-2">
                                    {categories.map((category) => (
                                        <label key={category} className="flex items-center space-x-2">
                                            <input
                                                type="checkbox"
                                                checked={formData.categories.includes(category)}
                                                onChange={() => handleCategoryChange(category)}
                                                className="rounded border-gray-300 text-orange-500 focus:ring-orange-500"
                                            />
                                            <span className="text-sm text-gray-700">{category}</span>
                                        </label>
                                    ))}
                                </div>
                            ) : (
                                <div className="flex flex-wrap gap-2">
                                    {formData.categories.map((category) => (
                                        <span
                                            key={category}
                                            className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm"
                                        >
                                            {category}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Statistics */}
                        <div className="bg-gray-50 rounded-lg p-4">
                            <h4 className="font-medium text-gray-900 mb-3">Shop Statistics</h4>
                            <div className="space-y-2">
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Rating:</span>
                                    <div className="flex items-center space-x-1">
                                        <FaStar className="text-yellow-400" />
                                        <span className="font-medium">{formData.rating}</span>
                                    </div>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Total Sales:</span>
                                    <span className="font-medium text-green-600">${formData.totalSales}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Total Products:</span>
                                    <span className="font-medium text-blue-600">{formData.totalProducts}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ShopProfile;
