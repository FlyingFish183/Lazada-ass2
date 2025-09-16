import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/App.css";
import { RouterProvider } from "react-router-dom";
import router from "./routes/router.jsx";
import { Provider } from "react-redux";
import store from "./app/store.js";
import { initializeAuth } from "./components/features/auth/authSlice.js";
import { fetchRoleSpecificData } from "./components/features/auth/authUtils.js";

// ⬇️ import React Query
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// ⬇️ create a client
const queryClient = new QueryClient();

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <Provider store={store}>
            {/* Wrap Router with QueryClientProvider */}
            <QueryClientProvider client={queryClient}>
                <RouterProvider router={router} />
            </QueryClientProvider>
        </Provider>
    </StrictMode>
);

// Hydrate auth and fetch role data on app start
try {
    store.dispatch(initializeAuth());
    const state = store.getState();
    if (state.auth?.isAuthenticated && state.auth?.role) {
        fetchRoleSpecificData(store.dispatch, state.auth.role);
    }
} catch {}
