import {createBrowserRouter} from "react-router-dom";
import MainLayout from "../components/layouts/MainLayout.jsx";
import LandingPage from "../pages/LandingPage.jsx";
import SearchPage from "../pages/SearchPage.jsx";

const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout />,
        children : [
            { path: "/", element: <LandingPage /> },
        ]
    },
    {
        path : "/customer",
        element: <MainLayout/>,
        children: [
            { path: "/customer" , element: <SearchPage />}
        ]

    }
])
export default router