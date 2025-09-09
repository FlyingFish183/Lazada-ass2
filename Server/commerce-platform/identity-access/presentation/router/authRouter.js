// routes/authRoutes.js
import express from "express";

import {
    customerRegistrationValidation
    , sellerRegistrationValidation, shipperRegistrationValidation, authenticateToken
} from "../middleware/authMiddleware.js";
import {AuthController} from "../controller/authController.js";

const router = express.Router();

// Public routes
router.post("/login", AuthController.login);
router.post("/refresh-token", AuthController.refreshToken);

// Role-specific registration routes
router.post("/register/customer", customerRegistrationValidation, AuthController.registerCustomer);
router.post("/register/seller", sellerRegistrationValidation, AuthController.registerSeller);
router.post("/register/shipper", shipperRegistrationValidation, AuthController.registerShipper);

// Role-specific information routes (protected)
router.get("/customer", authenticateToken, AuthController.getCustomerInfo);
router.get("/seller", authenticateToken, AuthController.getSellerInfo);
router.get("/shipper", authenticateToken, AuthController.getShipperInfo);









export default router;