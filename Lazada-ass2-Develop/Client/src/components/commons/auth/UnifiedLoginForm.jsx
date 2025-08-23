import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../../features/auth/authThunk";
import { clearError } from "../../features/auth/authSlice";
import { selectAuthLoading, selectAuthError } from "../../features/auth/authSelector";

const UnifiedLoginForm = ({ onSwitchToSignUp, onClose }) => {
    const dispatch = useDispatch();
    const loading = useSelector(selectAuthLoading);
    const error = useSelector(selectAuthError);
    
    const [formData, setFormData] = useState({
        username: '',
        password: '',
        role: 'customer'
    });
    const [errors, setErrors] = useState({});
    const [showPassword, setShowPassword] = useState(false);

    const roles = [
        { value: 'customer', label: 'Customer', icon: '🛒' },
        { value: 'vendor', label: 'Vendor', icon: '🏪' },
        { value: 'shipper', label: 'Shipper', icon: '🚚' }
    ];

    const validateForm = () => {
        const newErrors = {};

        if (!formData.username) {
            newErrors.username = 'Username is required';
        }

        if (!formData.password) {
            newErrors.password = 'Password is required';
        }

        if (!formData.role) {
            newErrors.role = 'Please select a role';
        }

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
        // Clear auth error when user makes changes
        if (error) {
            dispatch(clearError());
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        dispatch(clearError());
        
        if (!validateForm()) {
            return;
        }

        try {
            const result = await dispatch(loginUser(formData)).unwrap();
            // Login successful, close the form
            onClose();
        } catch (error) {
            console.error('UnifiedLoginForm: Login failed:', error);
        }
    };

    return (
        <div className="w-full max-w-sm mx-auto">
            <h2 className="text-xl font-bold text-center mb-4 text-gray-800">Sign In</h2>
            <p className="text-center text-gray-600 mb-4 text-sm">Welcome back! Please sign in to your account</p>

            <form onSubmit={handleSubmit} className="space-y-3">
                {/* Role Selection */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Select Your Role</label>
                    <div className="grid grid-cols-3 gap-2">
                        {roles.map((role) => (
                            <button
                                key={role.value}
                                type="button"
                                onClick={() => handleInputChange({ target: { name: 'role', value: role.value } })}
                                className={`p-3 rounded-lg border-2 transition-all ${
                                    formData.role === role.value
                                        ? 'border-orange-500 bg-orange-50 text-orange-700'
                                        : 'border-gray-300 hover:border-gray-400 text-gray-700'
                                }`}
                            >
                                <div className="text-center">
                                    <div className="text-xl mb-1">{role.icon}</div>
                                    <div className="text-xs font-medium">{role.label}</div>
                                </div>
                            </button>
                        ))}
                    </div>
                    {errors.role && <p className="text-red-500 text-sm mt-1">{errors.role}</p>}
                </div>

                {/* Username */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
                    <input
                        type="text"
                        name="username"
                        value={formData.username}
                        onChange={handleInputChange}
                        placeholder="Enter your username"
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
                            placeholder="Enter your password"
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

                {/* Submit Button */}
                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-orange-500 text-white py-3 px-4 rounded-lg hover:bg-orange-600 focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                >
                    {loading ? 'Signing In...' : 'Sign In'}
                </button>

                {/* Error Display */}
                {error && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                        <p className="text-red-600 text-sm">{error}</p>
                    </div>
                )}
            </form>

            <div className="mt-4 text-center">
                <p className="text-sm text-gray-600">
                    Don't have an account?{" "}
                    <button
                        onClick={onSwitchToSignUp}
                        className="text-orange-500 hover:text-orange-600 font-medium"
                    >
                        Sign Up
                    </button>
                </p>
            </div>
        </div>
    );
};

export default UnifiedLoginForm;
