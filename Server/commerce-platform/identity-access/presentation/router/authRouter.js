// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

// routes/authRoutes.js
import express from "express";

import {
    customerRegistrationValidation
    , sellerRegistrationValidation, shipperRegistrationValidation, AuthMiddleware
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
router.get("/customer", AuthMiddleware.authenticate, AuthController.getCustomerInfo);
router.get("/seller", AuthMiddleware.authenticate, AuthController.getSellerInfo);
router.get("/shipper", AuthMiddleware.authenticate, AuthController.getShipperInfo);









export default router;