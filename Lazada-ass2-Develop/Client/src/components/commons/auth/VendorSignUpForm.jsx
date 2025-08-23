import { useState } from "react";
import { useDispatch } from "react-redux";
import { registerUser } from "../../features/auth/authThunk";
import { clearError } from "../../features/auth/authSlice";

const VendorSignUpForm = ({ onSwitchToSignIn, onClose }) => {
    const dispatch = useDispatch();
    const [formData, setFormData] = useState({
        username: '',
        password: '',
        confirmPassword: '',
        businessName: '',
        businessAddress: '',
        email: '',
        phone: '',
        profilePicture: null
    });
    const [errors, setErrors] = useState({});
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const validateForm = () => {
        const newErrors = {};

        // Username validation
        if (!formData.username) {
            newErrors.username = 'Username is required';
        } else if (!/^[a-zA-Z0-9]{8,15}$/.test(formData.username)) {
            newErrors.username = 'Username must be 8-15 characters, letters and numbers only';
        }

        // Password validation
        if (!formData.password) {
            newErrors.password = 'Password is required';
        } else if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,20}$/.test(formData.password)) {
            newErrors.password = 'Password must be 8-20 characters with at least one uppercase, lowercase, digit, and special character (!@#$%^&*)';
        }

        // Confirm password validation
        if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
        }

        // Business name validation
        if (!formData.businessName || formData.businessName.length < 5) {
            newErrors.businessName = 'Business name must be at least 5 characters';
        }

        // Business address validation
        if (!formData.businessAddress || formData.businessAddress.length < 5) {
            newErrors.businessAddress = 'Business address must be at least 5 characters';
        }

        // Email or Phone validation (at least one is required)
        if (!formData.email && !formData.phone) {
            newErrors.email = 'Either email or phone number is required';
            newErrors.phone = 'Either email or phone number is required';
        } else {
            // If email is provided, validate it
            if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) {
                newErrors.email = 'Please enter a valid email address';
            }
            // If phone is provided, validate it (basic validation)
            if (formData.phone && formData.phone.length < 10) {
                newErrors.phone = 'Phone number must be at least 10 digits';
            }
        }

        // Profile picture is optional, no validation needed

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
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

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setFormData(prev => ({
                ...prev,
                profilePicture: file
            }));
            if (errors.profilePicture) {
                setErrors(prev => ({
                    ...prev,
                    profilePicture: ''
                }));
            }
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        dispatch(clearError());
        
        if (!validateForm()) {
            return;
        }

        try {
            const userData = {
                ...formData,
                role: 'vendor'
            };
            await dispatch(registerUser(userData)).unwrap();
            // Registration successful, switch to sign in
            onSwitchToSignIn();
        } catch (error) {
            console.error('Registration failed:', error);
        }
    };

    return (
        <div className="w-full max-w-sm mx-auto px-4">
            <h2 className="text-xl font-bold text-center mb-4 text-gray-800">Create Vendor Account</h2>
            <p className="text-center text-gray-600 mb-4 text-sm">Start selling your products</p>

            <form onSubmit={handleSubmit} className="space-y-3">
                {/* Username */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
                    <input
                        type="text"
                        name="username"
                        value={formData.username}
                        onChange={handleInputChange}
                        placeholder="Enter username (8-15 characters)"
                        className={`w-full p-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm ${
                            errors.username ? 'border-red-500' : 'border-gray-300'
                        }`}
                    />
                    {errors.username && <p className="text-red-500 text-xs mt-1">{errors.username}</p>}
                </div>

                {/* Password */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                    <div className="relative">
                        <input
                            type={showPassword ? "text" : "password"}
                            name="password"
                            value={formData.password}
                            onChange={handleInputChange}
                            placeholder="Enter password"
                            className={`w-full p-2 pr-10 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm ${
                                errors.password ? 'border-red-500' : 'border-gray-300'
                            }`}
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                        >
                            {showPassword ? "👁️‍🗨️" : "👁️"}
                        </button>
                    </div>
                    {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
                </div>

                {/* Confirm Password */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
                    <div className="relative">
                        <input
                            type={showConfirmPassword ? "text" : "password"}
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleInputChange}
                            placeholder="Confirm your password"
                            className={`w-full p-2 pr-10 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm ${
                                errors.confirmPassword ? 'border-red-500' : 'border-gray-300'
                            }`}
                        />
                        <button
                            type="button"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                        >
                            {showConfirmPassword ? "👁️‍🗨️" : "👁️"}
                        </button>
                    </div>
                    {errors.confirmPassword && <p className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>}
                </div>

                {/* Business Name */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Business Name</label>
                    <input
                        type="text"
                        name="businessName"
                        value={formData.businessName}
                        onChange={handleInputChange}
                        placeholder="Enter your business name"
                        className={`w-full p-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm ${
                            errors.businessName ? 'border-red-500' : 'border-gray-300'
                        }`}
                    />
                    {errors.businessName && <p className="text-red-500 text-xs mt-1">{errors.businessName}</p>}
                </div>

                {/* Business Address */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Business Address</label>
                    <textarea
                        name="businessAddress"
                        value={formData.businessAddress}
                        onChange={handleInputChange}
                        placeholder="Enter your business address"
                        rows="2"
                        className={`w-full p-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm ${
                            errors.businessAddress ? 'border-red-500' : 'border-gray-300'
                        }`}
                    />
                    {errors.businessAddress && <p className="text-red-500 text-xs mt-1">{errors.businessAddress}</p>}
                </div>

                {/* Email or Phone */}
                <div className="grid grid-cols-1 gap-3">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            placeholder="Enter your email"
                            className={`w-full p-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm ${
                                errors.email ? 'border-red-500' : 'border-gray-300'
                            }`}
                        />
                        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                        <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            placeholder="Enter your phone number"
                            className={`w-full p-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm ${
                                errors.phone ? 'border-red-500' : 'border-gray-300'
                            }`}
                        />
                        {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                    </div>
                </div>

                {/* Profile Picture */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Profile Picture (Optional)</label>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent border-gray-300 text-sm"
                    />
                    <p className="text-xs text-gray-500 mt-1">Upload a profile picture (optional)</p>
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    className="w-full bg-orange-500 text-white py-3 px-4 rounded-lg hover:bg-orange-600 focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 transition-colors text-sm"
                >
                    Create Vendor Account
                </button>
            </form>

            <div className="mt-6 text-center">
                <p className="text-sm text-gray-600">
                    Already have an account?{" "}
                    <button
                        onClick={onSwitchToSignIn}
                        className="text-orange-500 hover:text-orange-600 font-medium"
                    >
                        Sign In
                    </button>
                </p>
            </div>
        </div>
    );
};

export default VendorSignUpForm;
