// routes/authRoutes.js
import express from "express";

import {
    customerRegistrationValidation
    , sellerRegistrationValidation, shipperRegistrationValidation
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




// Account management
router.delete("/deactivate", AuthController.deactivateAccount);







export default router;