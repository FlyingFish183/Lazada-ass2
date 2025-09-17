import { useEffect } from 'react';
import { useAuthInitialization } from './components/features/auth/useAuthInitialization';

const App = () => {
    // Initialize authentication on app start
    const { isLoading, isAuthenticated, user, role } = useAuthInitialization();

    console.log('App - Auth state:', { isLoading, isAuthenticated, user: user?.username, role });

    // You can add a loading screen here if needed
    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                    <p className="text-gray-600">Loading...</p>
                </div>
            </div>
        );
    }

    return null; // The router will handle the actual rendering
};

export default App;
