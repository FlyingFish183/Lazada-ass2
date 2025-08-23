import { useState } from "react";
import CustomerSignUpForm from "./CustomerSignUpForm.jsx";
import VendorSignUpForm from "./VendorSignUpForm.jsx";
import ShipperSignUpForm from "./ShipperSignUpForm.jsx";

const UnifiedSignUpForm = ({ onSwitchToSignIn, onClose }) => {
    const [selectedRole, setSelectedRole] = useState('');

    const renderRoleForm = () => {
        switch (selectedRole) {
            case 'customer':
                return <CustomerSignUpForm onSwitchToSignIn={onSwitchToSignIn} onClose={onClose} />;
            case 'vendor':
                return <VendorSignUpForm onSwitchToSignIn={onSwitchToSignIn} onClose={onClose} />;
            case 'shipper':
                return <ShipperSignUpForm onSwitchToSignIn={onSwitchToSignIn} onClose={onClose} />;
            default:
                return <RoleSelection onRoleSelect={setSelectedRole} onSwitchToSignIn={onSwitchToSignIn} />;
        }
    };

    const handleBackToRoleSelection = () => {
        setSelectedRole('');
    };

    return (
        <div className="w-full max-w-md mx-auto">
            {selectedRole && (
                <button
                    onClick={handleBackToRoleSelection}
                    className="mb-4 text-orange-500 hover:text-orange-600 font-medium flex items-center"
                >
                    ← Back to role selection
                </button>
            )}
            {renderRoleForm()}
        </div>
    );
};

// Role selection component
const RoleSelection = ({ onRoleSelect, onSwitchToSignIn }) => {
    const roles = [
        {
            id: 'customer',
            title: 'Customer',
            description: 'Shop and buy products',
            icon: '🛒',
            color: 'bg-blue-500 hover:bg-blue-600'
        },
        {
            id: 'vendor',
            title: 'Vendor',
            description: 'Sell your products',
            icon: '🏪',
            color: 'bg-green-500 hover:bg-green-600'
        },
        {
            id: 'shipper',
            title: 'Shipper',
            description: 'Deliver products to customers',
            icon: '🚚',
            color: 'bg-purple-500 hover:bg-purple-600'
        }
    ];

    return (
        <>
            <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">Create Account</h2>
            <p className="text-center text-gray-600 mb-8">Choose your role to get started</p>

            <div className="space-y-4">
                {roles.map((role) => (
                    <button
                        key={role.id}
                        onClick={() => onRoleSelect(role.id)}
                        className={`w-full p-4 rounded-lg text-white ${role.color} transition-colors focus:ring-2 focus:ring-offset-2 focus:ring-orange-500`}
                    >
                        <div className="flex items-center space-x-4">
                            <span className="text-2xl">{role.icon}</span>
                            <div className="text-left">
                                <h3 className="font-semibold text-lg">{role.title}</h3>
                                <p className="text-sm opacity-90">{role.description}</p>
                            </div>
                        </div>
                    </button>
                ))}
            </div>

            <div className="mt-8 text-center">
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
        </>
    );
};

export default UnifiedSignUpForm;
