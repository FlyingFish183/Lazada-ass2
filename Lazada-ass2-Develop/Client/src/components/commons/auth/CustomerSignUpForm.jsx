import { useState } from "react";
import { useDispatch } from "react-redux";
import { registerUser } from "../../features/auth/authThunk";
import { clearError } from "../../features/auth/authSlice";

const CustomerSignUpForm = ({ onSwitchToSignIn, onClose }) => {
    const dispatch = useDispatch();
    const [formData, setFormData] = useState({
        username: '',
        password: '',
        confirmPassword: '',
        name: '',
        address: '',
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
        } else if (formData.password.length < 8) {
            newErrors.password = 'Password must be at least 8 characters';
        }

        // Confirm password validation
        if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
        }

        // Name validation
        if (!formData.name || formData.name.length < 5) {
            newErrors.name = 'Name must be at least 5 characters';
        }

        // Address validation
        if (!formData.address || formData.address.length < 5) {
            newErrors.address = 'Address must be at least 5 characters';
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
                role: 'customer'
            };
            const result = await dispatch(registerUser(userData)).unwrap();
            // Registration successful, switch to sign in
            onSwitchToSignIn();
        } catch (error) {
            console.error('CustomerSignUpForm: Registration failed:', error);
        }
    };

    return (
        <div className="w-full max-w-sm mx-auto px-4">
            <h2 className="text-xl font-bold text-center mb-4 text-gray-800">Create Customer Account</h2>
            <p className="text-center text-gray-600 mb-4 text-sm">Sign up to start shopping</p>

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

                {/* Name */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Enter your full name"
                        className={`w-full p-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm ${
                            errors.name ? 'border-red-500' : 'border-gray-300'
                        }`}
                    />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                </div>

                {/* Address */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                    <textarea
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        placeholder="Enter your address"
                        rows="2"
                        className={`w-full p-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm ${
                            errors.address ? 'border-red-500' : 'border-gray-300'
                        }`}
                    />
                    {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
                </div>

                {/* Email */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="Enter your email address"
                        className={`w-full p-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm ${
                            errors.email ? 'border-red-500' : 'border-gray-300'
                        }`}
                    />
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                </div>

                {/* Phone */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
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
                    <p className="text-xs text-gray-500 mt-1">Either email or phone number is required</p>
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
                    Create Account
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

export default CustomerSignUpForm;
