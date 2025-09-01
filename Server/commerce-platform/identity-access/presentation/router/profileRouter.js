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
import { validationResult } from "express-validator";

const router = express.Router();

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, error: errors.array() });
  }
  next();
};

// PUT /updateprofile/customer
router.put(
  "/customer",
  AuthMiddleware.authenticate,
  requireCustomer,
  customerProfileUpdateValidation,
  validate,
  ProfileController.updateCustomer
);

// PUT /updateprofile/seller
router.put(
  "/seller",
  AuthMiddleware.authenticate,
  requireSeller,
  sellerProfileUpdateValidation,
  validate,
  ProfileController.updateSeller
);

// PUT /updateprofile/shipper
router.put(
  "/shipper",
  AuthMiddleware.authenticate,
  requireShipper,
  shipperProfileUpdateValidation,
  validate,
  ProfileController.updateShipper
);

export default router;