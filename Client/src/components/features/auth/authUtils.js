// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import { fetchCustomerInfo } from '../customer/customerThunk';
import { fetchSellerInfo } from '../shop/shopThunk';
import { fetchShipperInfo } from '../shipper/shipperThunk';
import { clearCustomer } from '../customer/customerSlice';
import { clearSeller } from '../shop/shopInforSlice';
import { clearShipper } from '../shipper/shipperSlice';

/**
 * Fetch role-specific data based on user role
 * This is used by the useAuthInitialization hook
 */
export const fetchRoleSpecificData = (dispatch, role) => {
    switch (role) {
        case 'customer':
            dispatch(fetchCustomerInfo());
            break;
        case 'seller':
            dispatch(fetchSellerInfo());
            break;
        case 'shipper':
            dispatch(fetchShipperInfo());
            break;
        default:
            console.warn(`Unknown role: ${role}`);
            break;
    }
};

/**
 * Clear all role-specific data when logging out
 */
export const clearRoleSpecificData = (dispatch) => {
    //clear all role-specific slices
    dispatch(clearCustomer());
    dispatch(clearSeller());
    dispatch(clearShipper());
};

/**
 * Handle role-based navigation after successful login
 */
export const handleRoleBasedNavigation = (role, navigate, dispatch) => {
    switch (role) {
        case 'customer':
            // Customer can stay on current page or go to home
            // The SignInForm component will handle hiding the sign-in modal
            break;
        case 'seller':
            navigate('/seller/dashboard');
            break;
        case 'shipper':
            navigate('/shipper/dashboard');
            break;
        default:
            console.warn(`Unknown role for navigation: ${role}`);
            break;
    }
};
