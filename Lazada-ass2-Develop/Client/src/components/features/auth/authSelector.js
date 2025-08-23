// Auth selectors for easy access to auth state
export const selectAuth = (state) => state.auth;
export const selectUser = (state) => state.auth.user;
export const selectIsAuthenticated = (state) => state.auth.isAuthenticated;
export const selectUserRole = (state) => state.auth.role;
export const selectAuthToken = (state) => state.auth.token;
export const selectAuthLoading = (state) => state.auth.loading;
export const selectAuthError = (state) => state.auth.error;

// Role-based selectors
export const selectIsCustomer = (state) => state.auth.role === 'customer';
export const selectIsVendor = (state) => state.auth.role === 'vendor';
export const selectIsShipper = (state) => state.auth.role === 'shipper';
