import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/App.css";
import { RouterProvider } from "react-router-dom";
import router from "./routes/router.jsx";
import { Provider } from "react-redux";
import store from "./app/store.js";
import App from "./App.jsx";

// ⬇️ import React Query
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// ⬇️ create a client
const queryClient = new QueryClient();

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <Provider store={store}>
            {/* Wrap Router with QueryClientProvider */}
            <QueryClientProvider client={queryClient}>
                <App />
                <RouterProvider router={router} />
            </QueryClientProvider>
        </Provider>
    </StrictMode>
);
