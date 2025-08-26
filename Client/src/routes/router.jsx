import {createBrowserRouter} from "react-router-dom";
import MainLayout from "../components/layouts/MainLayout.jsx";
import LandingPage from "../pages/LandingPage.jsx";
import SearchPage from "../pages/SearchPage.jsx";
import GuessLayout from "../components/layouts/GuessLayout.jsx";
import SellerLayout from "../components/layouts/SellerLayout.jsx";
import SellerLog from "../components/commons/seller/SellerLog.jsx";
import ShipperLogLayout from "../components/layouts/ShipperLogLayout.jsx";
import ShipperLogPage from "../pages/ShipperLogPage.jsx";
import ShipperMainLayout from "../components/layouts/ShipperMainLayout.jsx";
import ShipperMain from "../pages/ShipperMain.jsx";
import OrderDetailPage from "../pages/OrderDetailPage.jsx";
import ShipperHistoryPage from "../pages/ShipperHistoryPage.jsx";
import ShipperAccountPage from "../pages/ShipperAccountPage.jsx";


const router = createBrowserRouter([
  {
    path: "/",
    element: <GuessLayout />,
    children : [
      { path: "/", element: <LandingPage /> },
    ]
  },
  {
    path : "/customer",
    element: <GuessLayout/>,
    children: [
      { path: "", element: <SearchPage /> }   // relative path thay vì "/customer"
    ]
  },
  {
    path: "/seller",
    element: <SellerLayout />,
    children : [
      { path: "log", element: <SellerLog /> },   // relative path thay vì "/seller/log"
    ]
  },

  {
    path: "/shipper/log",
    element: <ShipperLogLayout />,
    children: [
      { path: "", element: <ShipperLogPage /> }  // /shipper/log
    ]
  },

  {
    path: "/shipper",
    element: <ShipperMainLayout />,
    children: [
      { path: "main", element: <ShipperMain /> },  // /shipper/main
    { path: "order/:id", element: <OrderDetailPage /> },
    { path: "history", element: <ShipperHistoryPage /> },
      { path: "account", element: <ShipperAccountPage /> },
    ]
  },


]);

export default router;
