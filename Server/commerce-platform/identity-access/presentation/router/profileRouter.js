// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

// identity-access/presentation/router/profileRouter.js
import express from "express";
import ProfileController from "../controller/profileController.js";
import {
  AuthMiddleware,
  requireCustomer,
  requireSeller,
  requireShipper,
} from "../middleware/authMiddleware.js";
import {
  customerProfileUpdateValidation,
  sellerProfileUpdateValidation,
  shipperProfileUpdateValidation,
} from "../middleware/profileMiddleware.js";
import { uploadSingleImage } from "../middleware/uploadMiddleware.js";
import { parseFormDataFields } from "../middleware/parseFormDataMiddleware.js";
import { validationResult } from "express-validator";

const router = express.Router();

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    console.log('Validation errors:', errors.array());
    console.log('Request body that failed validation:', JSON.stringify(req.body, null, 2));
    return res.status(400).json({ success: false, error: errors.array() });
  }
  next();
};

// PUT /profile/customer
router.put(
  "/customer",
  AuthMiddleware.authenticate,
  requireCustomer,
  uploadSingleImage,
  parseFormDataFields,
  customerProfileUpdateValidation,
  validate,
  ProfileController.updateCustomer
);

// PUT /profile/seller
router.put(
  "/seller",
  AuthMiddleware.authenticate,
  requireSeller,
  uploadSingleImage,
  parseFormDataFields,
  sellerProfileUpdateValidation,
  validate,
  ProfileController.updateSeller
);

// PUT /profile/shipper
router.put(
  "/shipper",
  AuthMiddleware.authenticate,
  requireShipper,
  uploadSingleImage,
  parseFormDataFields,
  shipperProfileUpdateValidation,
  validate,
  ProfileController.updateShipper
);

// PUT /profile/customer/password
router.put(
  "/customer/password",
  AuthMiddleware.authenticate,
  requireCustomer,
  ProfileController.updateCustomerPassword
);

// PUT /profile/shipper/password
router.put(
  "/shipper/password",
  AuthMiddleware.authenticate,
  requireShipper,
  ProfileController.updateShipperPassword
);

// PUT /profile/seller/password
router.put(
  "/seller/password",
  AuthMiddleware.authenticate,
  requireSeller,
  ProfileController.updateSellerPassword
);

export default router;