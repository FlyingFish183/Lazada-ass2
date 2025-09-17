// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: Jayden Bolth
// # ID: s4104354

import React, { useEffect, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import registrationAPI from "../features/QueryAPI/registrationAPI.js";
import SignUpSuccess from "./SignUpSuccess.jsx";
import SignUpError from "./SignUpError.jsx";

const SignUpForm = ({ defaultRole = "customer", hideRoleSelect = false, onSuccess }) => {
    /// handle for sign up api call with query
    const mutation = useMutation({
        mutationKey: ["register"],
        mutationFn: ({ role, form }) => registrationAPI(role, form),
        onSuccess: () => {
            if (onSuccess) {
                onSuccess();
            } else {
                setShowSuccess(true);
            }
        },
        onError: (error) => {
            console.log('Signup error:', error);
            
            // Extract error message and details from the error
            const errorMessage = error.message || 'An error occurred during signup. Please try again.';
            const errorField = error.field || (errorMessage.toLowerCase().includes('email') ? 'email' : 
                                 errorMessage.toLowerCase().includes('username') ? 'username' : null);
            
            // Set the error message and show the error modal
            setErrorMessage(errorMessage);
            setShowError(true);
            
            // If we have a field-specific error, focus and clear that field
            if (errorField) {
                setTimeout(() => {
                    const input = document.querySelector(`input[name="${errorField}"]`);
                    if (input) {
                        // Clear the field that caused the error
                        setForm(prev => ({
                            ...prev,
                            [errorField]: ''
                        }));
                        // Focus the field after state update
                        setTimeout(() => input.focus(), 0);
                    }
                }, 100);
            }
        },
    });

    const [form, setForm] = useState({
        username: "",
        email: "",
        fullname: "",
        password: "",
        confirmPassword: "",
        phone: "",
        address: {
            street: "",
            district: "",
            city: "",
            country: "Vietnam"
        },
        role: defaultRole,
        
        // Seller fields
        businessName: "",
        businessDescription: "",
        
        // Shipper fields
        hub: "",
        vehicleInfo: {
            type: "",
            plateNumber: ""
        }
    });

    const [errors, setErrors] = useState({}); // store error messages
    const [touched, setTouched] = useState({}); // track if user touched a field
    const [showSuccess, setShowSuccess] = useState(false); // track if sign up was successful
    const [showError, setShowError] = useState(false); // track if there's an error
    const [errorMessage, setErrorMessage] = useState(""); // store error message

    useEffect(() => {
        setForm((prev) => ({ ...prev, role: defaultRole }));
    }, [defaultRole]);

    const validate = (field, value) => {
        let message = "";
        const minLength = 5; // Minimum length requirement for fields
        const passwordMinLength = 8; // Stronger requirement for password

        // Handle nested fields (e.g., address.street)
        const fieldParts = field.split('.');
        const fieldName = fieldParts[0];
        const subField = fieldParts[1];

        // Get the value for nested fields
        const fieldValue = subField ? (value || '') : value;

        switch (fieldName) {
            case "username":
                if (!fieldValue.trim()) {
                    message = "Username is required";
                } else if (fieldValue.trim().length < minLength) {
                    message = `Username must be at least ${minLength} characters`;
                }
                break;
                
            case "email":
                if (!fieldValue.trim()) {
                    message = "Email is required";
                } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fieldValue)) {
                    message = "Please enter a valid email address";
                }
                break;
                
            case "password":
                if (!fieldValue) {
                    message = "Password is required";
                } else if (fieldValue.length < passwordMinLength) {
                    message = `Password must be at least ${passwordMinLength} characters`;
                } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/.test(fieldValue)) {
                    message = "Password must include uppercase, lowercase, number, and special character";
                } else if (form.confirmPassword && fieldValue !== form.confirmPassword) {
                    message = "Passwords do not match";
                }
                break;
                
            case "confirmPassword":
                if (!fieldValue) {
                    message = "Please confirm your password";
                } else if (fieldValue !== form.password) {
                    message = "Passwords do not match";
                }
                break;
                
            case "fullname":
                if (form.role === "shipper" && !fieldValue.trim()) {
                    message = "Full name is required";
                } else if (fieldValue && fieldValue.trim().length > 0 && fieldValue.trim().length < minLength) {
                    message = `Full name must be at least ${minLength} characters`;
                }
                break;
                
            case "phone":
                if (form.role === "shipper" && !fieldValue.trim()) {
                    message = "Phone number is required";
                } else if (fieldValue && fieldValue.trim().length > 0) {
                    if (fieldValue.trim().length < 10 || fieldValue.trim().length > 15) {
                        message = "Phone number must be 10-15 digits";
                    } else if (!/^\d+$/.test(fieldValue.trim())) {
                        message = "Phone number must contain only digits";
                    }
                }
                break;
                
            case "businessName":
                if (form.role === "seller") {
                    if (!fieldValue.trim()) {
                        message = "Business name is required";
                    } else if (fieldValue.trim().length < minLength) {
                        message = `Business name must be at least ${minLength} characters`;
                    }
                }
                break;
                
            case "businessDescription":
                if (form.role === "seller") {
                    if (!fieldValue.trim()) {
                        message = "Business description is required";
                    } else if (fieldValue.trim().length < minLength) {
                        message = `Business description must be at least ${minLength} characters`;
                    }
                }
                break;
                
            case "hub":
                if (form.role === "shipper") {
                    if (!fieldValue.trim()) {
                        message = "Please choose a shipping hub";
                    }
                }
                break;
                
            case "type":
            case "plateNumber":
                if (form.role === "shipper") {
                    if (!fieldValue.trim()) {
                        message = `Vehicle ${fieldName === 'type' ? 'type' : 'plate number'} is required`;
                    } else if (fieldName === 'plateNumber' && fieldValue.trim().length < minLength) {
                        message = `Plate number must be at least ${minLength} characters`;
                    }
                }
                break;
                
            case "address":
                if (subField) {
                    if (!fieldValue.trim()) {
                        message = `${subField.charAt(0).toUpperCase() + subField.slice(1)} is required`;
                    } else if (subField !== 'district' && fieldValue.trim().length < minLength) {
                        message = `${subField.charAt(0).toUpperCase() + subField.slice(1)} must be at least ${minLength} characters`;
                    }
                }
                break;
                
            case "vehicleInfo":
                if (form.role === "shipper" && subField) {
                    if (!fieldValue.trim()) {
                        message = `${subField === 'type' ? 'Vehicle type' : 'Plate number'} is required`;
                    } else if (subField === 'plateNumber' && fieldValue.trim().length < minLength) {
                        message = `Plate number must be at least ${minLength} characters`;
                    }
                }
                break;
            default:
                break;
        }

        return message;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        
        // Handle nested object updates
        if (name.includes('.')) {
            const [parent, child] = name.split('.');
            setForm(prev => ({
                ...prev,
                [parent]: {
                    ...prev[parent],
                    [child]: value
                }
            }));
        } else {
            setForm({ ...form, [name]: value });
        }

        // validate live
        if (touched[name]) {
            setErrors({ ...errors, [name]: validate(name, value) });
        }
    };

    const handleBlur = (e) => {
        const { name, value } = e.target;
        setTouched({ ...touched, [name]: true });
        setErrors({ ...errors, [name]: validate(name, value) });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Flatten form for validation
        const flatForm = {
            ...form,
            'address.street': form.address.street,
            'address.district': form.address.district,
            'address.city': form.address.city,
            'vehicleInfo.type': form.vehicleInfo.type,
            'vehicleInfo.plateNumber': form.vehicleInfo.plateNumber,
        };

        // validate all fields
        const newErrors = {};
        Object.keys(flatForm).forEach((key) => {
            const err = validate(key, flatForm[key]);
            if (err) newErrors[key] = err;
        });

        setErrors(newErrors);
        setTouched(
            Object.keys(flatForm).reduce((acc, key) => ({ ...acc, [key]: true }), {})
        );

        if (Object.keys(newErrors).length > 0) return;

        mutation.mutate({ role: form.role, form: form });
    };

    const inputClass = (field) => {
        if (!touched[field]) return "w-full border border-black rounded px-3 py-2"; // default black
        return errors[field]
            ? "w-full border border-red-500 rounded px-3 py-2" // invalid
            : "w-full border border-green-500 rounded px-3 py-2"; // valid
    };

    const handleSuccessContinue = () => {
        setShowSuccess(false);
        // Call the onSuccess callback if provided
        if (onSuccess) {
            onSuccess();
        }
        
        // Reset form
        setForm({
            username: "",
            email: "",
            fullname: "",
            password: "",
            confirmPassword: "",
            phone: "",
            address: {
                street: "",
                district: "",
                city: "",
                country: "Vietnam"
            },
            role: defaultRole,
            businessName: "",
            businessDescription: "",
            hub: "",
            vehicleInfo: {
                type: "",
                plateNumber: ""
            }
        });
        setErrors({});
        setTouched({});
    };

    const handleErrorClose = () => {
        setShowError(false);
        setErrorMessage('');
        
        // Clear the specific field that caused the error
        if (errorMessage.includes('username') || errorMessage.includes('Username')) {
            setForm(prev => ({
                ...prev,
                username: ''
            }));
            // Focus the username field
            setTimeout(() => {
                const usernameInput = document.querySelector('input[name="username"]');
                if (usernameInput) usernameInput.focus();
            }, 100);
        } else if (errorMessage.includes('email') || errorMessage.includes('Email')) {
            setForm(prev => ({
                ...prev,
                email: ''
            }));
            // Focus the email field
            setTimeout(() => {
                const emailInput = document.querySelector('input[name="email"]');
                if (emailInput) emailInput.focus();
            }, 100);
        }
    };

    const handleErrorRetry = () => {
        setShowError(false);
        setErrorMessage("");
        // Reset only the password fields for retry
        setForm(prev => ({
            ...prev,
            password: "",
            confirmPassword: ""
        }));
        setErrors(prev => ({
            ...prev,
            password: "",
            confirmPassword: ""
        }));
    };

    return (
        <>
            {!onSuccess && showSuccess && <SignUpSuccess onContinue={handleSuccessContinue} />}
            {showError && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="w-full max-w-md p-6 mx-4 bg-white rounded-lg shadow-xl">
                        <div className="flex items-start">
                            <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-full bg-red-100">
                                <svg className="w-6 h-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </div>
                            <div className="ml-4">
                                <h3 className="text-lg font-medium text-gray-900">Sign Up Failed</h3>
                                <div className="mt-2">
                                    <p className="text-sm text-gray-600">{errorMessage}</p>
                                </div>
                                <div className="flex justify-end mt-4 space-x-3">
                                    <button
                                        type="button"
                                        onClick={handleErrorClose}
                                        className="inline-flex justify-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                                    >
                                        Close
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleErrorRetry}
                                        className="inline-flex justify-center px-4 py-2 text-sm font-medium text-white bg-indigo-600 border border-transparent rounded-md shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                                    >
                                        Try Again
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
            <div className="max-w-sm mx-auto p-6 bg-white rounded-xl shadow-md">
                <h2 className="text-xl font-bold mb-4">Sign Up</h2>
                <form onSubmit={handleSubmit} className="space-y-3">
                {/* Username */}
                <div>
                    <input
                        type="text"
                        name="username"
                        placeholder="Username"
                        value={form.username}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={inputClass("username")}
                    />
                    {touched.username && errors.username && (
                        <p className="text-red-500 text-sm">{errors.username}</p>
                    )}
                </div>

                {/* Email */}
                <div>
                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={form.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={inputClass("email")}
                    />
                    {touched.email && errors.email && (
                        <p className="text-red-500 text-sm">{errors.email}</p>
                    )}
                </div>

                {/* Full Name */}
                <div>
                    <input
                        type="text"
                        name="fullname"
                        placeholder="Full Name"
                        value={form.fullname}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={inputClass("fullname")}
                    />
                    {touched.fullname && errors.fullname && (
                        <p className="text-red-500 text-sm">{errors.fullname}</p>
                    )}
                </div>

                {/* Password */}
                <div>
                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={form.password}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={inputClass("password")}
                    />
                    {touched.password && errors.password && (
                        <p className="text-red-500 text-sm">{errors.password}</p>
                    )}
                    {/* Password Strength Indicator */}
                    {form.password && (
                        <div className="mt-2">
                            <div className="text-xs text-gray-600 mb-1">Password requirements:</div>
                            <div className="space-y-1 text-xs">
                                <div className={`flex items-center ${form.password.length >= 8 ? 'text-green-600' : 'text-gray-400'}`}>
                                    <span className="mr-2">{form.password.length >= 8 ? '✓' : '○'}</span>
                                    At least 8 characters
                                </div>
                                <div className={`flex items-center ${/[a-z]/.test(form.password) ? 'text-green-600' : 'text-gray-400'}`}>
                                    <span className="mr-2">{/[a-z]/.test(form.password) ? '✓' : '○'}</span>
                                    One lowercase letter
                                </div>
                                <div className={`flex items-center ${/[A-Z]/.test(form.password) ? 'text-green-600' : 'text-gray-400'}`}>
                                    <span className="mr-2">{/[A-Z]/.test(form.password) ? '✓' : '○'}</span>
                                    One uppercase letter
                                </div>
                                <div className={`flex items-center ${/\d/.test(form.password) ? 'text-green-600' : 'text-gray-400'}`}>
                                    <span className="mr-2">{/\d/.test(form.password) ? '✓' : '○'}</span>
                                    One number
                                </div>
                                <div className={`flex items-center ${/[@$!%*?&]/.test(form.password) ? 'text-green-600' : 'text-gray-400'}`}>
                                    <span className="mr-2">{/[@$!%*?&]/.test(form.password) ? '✓' : '○'}</span>
                                    One special character (@$!%*?&)
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Confirm Password */}
                <div>
                    <input
                        type="password"
                        name="confirmPassword"
                        placeholder="Confirm Password"
                        value={form.confirmPassword}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={inputClass("confirmPassword")}
                    />
                    {touched.confirmPassword && errors.confirmPassword && (
                        <p className="text-red-500 text-sm">{errors.confirmPassword}</p>
                    )}
                </div>

                {/* Phone */}
                <div>
                    <input
                        type="tel"
                        name="phone"
                        placeholder="Phone"
                        value={form.phone}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={inputClass("phone")}
                    />
                    {touched.phone && errors.phone && (
                        <p className="text-red-500 text-sm">{errors.phone}</p>
                    )}
                </div>

                {/* Address Fields */}
                <div className="space-y-2">
                    <h3 className="text-sm font-medium text-gray-700">Address</h3>
                    
                    <input
                        type="text"
                        name="address.street"
                        placeholder="Street Address"
                        value={form.address.street}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={inputClass("address.street")}
                    />
                    {touched["address.street"] && errors["address.street"] && (
                        <p className="text-red-500 text-sm">{errors["address.street"]}</p>
                    )}

                    <input
                        type="text"
                        name="address.district"
                        placeholder="District"
                        value={form.address.district}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={inputClass("address.district")}
                    />
                    {touched["address.district"] && errors["address.district"] && (
                        <p className="text-red-500 text-sm">{errors["address.district"]}</p>
                    )}

                    <input
                        type="text"
                        name="address.city"
                        placeholder="City"
                        value={form.address.city}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={inputClass("address.city")}
                    />
                    {touched["address.city"] && errors["address.city"] && (
                        <p className="text-red-500 text-sm">{errors["address.city"]}</p>
                    )}

                    <input
                        type="text"
                        name="address.country"
                        placeholder="Country"
                        value={form.address.country}
                        onChange={handleChange}
                        className="w-full border border-black rounded px-3 py-2"
                    />
                </div>

                {/* Role */}
                {!hideRoleSelect ? (
                    <select
                        name="role"
                        value={form.role}
                        onChange={handleChange}
                        className="w-full border border-black rounded px-3 py-2"
                    >
                        <option value="customer">Customer</option>
                        <option value="seller">Seller</option>
                        <option value="shipper">Shipper</option>
                    </select>
                ) : (
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Role</span>
                        <span className="px-2 py-1 text-xs rounded bg-gray-100 text-gray-800 capitalize">
              {form.role}
            </span>
                    </div>
                )}

                {/* Seller fields */}
                {form.role === "seller" && (
                    <div className="space-y-2">
                        <h3 className="text-sm font-medium text-gray-700">Business Information</h3>
                        
                        <input
                            type="text"
                            name="businessName"
                            placeholder="Business Name"
                            value={form.businessName}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            className={inputClass("businessName")}
                        />
                        {touched.businessName && errors.businessName && (
                            <p className="text-red-500 text-sm">{errors.businessName}</p>
                        )}

                        <textarea
                            name="businessDescription"
                            placeholder="Business Description"
                            value={form.businessDescription}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            className={inputClass("businessDescription")}
                            rows="3"
                        />
                        {touched.businessDescription && errors.businessDescription && (
                            <p className="text-red-500 text-sm">{errors.businessDescription}</p>
                        )}
                    </div>
                )}

                {/* Shipper fields */}
                {form.role === "shipper" && (
                    <div className="space-y-2">
                        <h3 className="text-sm font-medium text-gray-700">Shipper Information</h3>
                        
                        <select
                            name="hub"
                            value={form.hub}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            className={inputClass("hub")}
                        >
                            <option value="">Select shipping hub</option>
                            <option value="68ba7ae2e80425da7cfc69c0">District 1 Hub</option>
                            <option value="68ca70d9fb3601d36992633b">District 2 Hub</option>
                            <option value="68ca7125fb3601d36992633e">District 3 Hub</option>
                            <option value="68ca7137fb3601d369926341">District 4 Hub</option>
                            <option value="68ca715dfb3601d369926344">District 5 Hub</option>
                            <option value="68ca7181fb3601d369926347">District 6 Hub</option>
                            <option value="68ca7191fb3601d36992634a">District 7 Hub</option>
                            <option value="68ca71a2fb3601d36992634d">District 8 Hub</option>
                            <option value="68ca721dfb3601d369926359">District 9 Hub</option>
                            <option value="68ca71adfb3601d369926350">District 10 Hub</option>
                            <option value="68ca71bafb3601d369926353">District 11 Hub</option>
                            <option value="68ca71c7fb3601d369926356">District 12 Hub</option>
                            <option value="68ca7258fb3601d36992635c">District Phu Nhuan Hub</option>
                            <option value="68ca726dfb3601d36992635f">District Binh Thanh Hub</option>
                            <option value="68ca7281fb3601d369926362">District Go Vap Hub</option>
                            <option value="68ca7290fb3601d369926365">District Tan Binh Hub</option>
                            <option value="68ca729ffb3601d369926368">District Tan Phu Hub</option>
                        </select>
                        {touched.hub && errors.hub && (
                            <p className="text-red-500 text-sm">{errors.hub}</p>
                        )}

                        <h4 className="text-sm font-medium text-gray-600">Vehicle Information</h4>
                        
                        <select
                            name="vehicleInfo.type"
                            value={form.vehicleInfo.type}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            className={inputClass("vehicleInfo.type")}
                        >
                            <option value="">Select vehicle type</option>
                            <option value="motorcycle">Motorcycle</option>
                            <option value="bicycle">Bicycle</option>
                            <option value="car">Car</option>
                            <option value="truck">Truck</option>
                        </select>
                        {touched["vehicleInfo.type"] && errors["vehicleInfo.type"] && (
                            <p className="text-red-500 text-sm">{errors["vehicleInfo.type"]}</p>
                        )}

                        <input
                            type="text"
                            name="vehicleInfo.plateNumber"
                            placeholder="License Plate Number"
                            value={form.vehicleInfo.plateNumber}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            className={inputClass("vehicleInfo.plateNumber")}
                        />
                        {touched["vehicleInfo.plateNumber"] && errors["vehicleInfo.plateNumber"] && (
                            <p className="text-red-500 text-sm">{errors["vehicleInfo.plateNumber"]}</p>
                        )}
                    </div>
                )}

                <button
                    type="submit"
                    disabled={mutation.isPending}
                    className="w-full bg-green-500 text-white rounded px-3 py-2 hover:bg-green-600 disabled:opacity-50"
                >
                    {mutation.isPending ? "Signing Up..." : "Sign Up"}
                </button>
            </form>
        </div>
        </>
    );
};

export default SignUpForm;
