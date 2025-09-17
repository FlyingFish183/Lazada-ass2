// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

// identity-access/presentation/middleware/productValidationMiddleware.js
import { body, param } from 'express-validator';
import { PRODUCT_CATEGORIES, PRODUCT_STATUS } from '../../infrastructure/models/productSchema.js';

const isEnum = (values) => (value) => (value === undefined ? true : values.includes(value));

export const addProductValidation = [
  body('productID').isString().trim().notEmpty().withMessage('productID is required'),
  body('name').isString().trim().notEmpty().withMessage('name is required'),
  body('category')
    .isString()
    .custom(isEnum(PRODUCT_CATEGORIES))
    .withMessage(`category must be one of: ${PRODUCT_CATEGORIES.join(', ')}`),
  body('img').optional().isArray().withMessage('img must be an array'),
  body('img.*.url').optional().isString().trim().notEmpty(),
  body('img.*.alt').optional().isString(),
  body('color').optional().isString(),
  body('size').optional().isString(),
  body('rating').optional().isString(),
  body('status')
    .optional()
    .isString()
    .custom(isEnum(PRODUCT_STATUS))
    .withMessage(`status must be one of: ${PRODUCT_STATUS.join(', ')}`),
];

export const updateProductValidation = [
  param('productID').isString().trim().notEmpty(),
  body('name').optional().isString().trim().notEmpty(),
  body('category')
    .optional()
    .isString()
    .custom(isEnum(PRODUCT_CATEGORIES))
    .withMessage(`category must be one of: ${PRODUCT_CATEGORIES.join(', ')}`),
  body('img').optional().isArray(),
  body('img.*.url').optional().isString().trim().notEmpty(),
  body('img.*.alt').optional().isString(),
  body('color').optional().isString(),
  body('size').optional().isString(),
  body('rating').optional().isString(),
  body('status')
    .optional()
    .isString()
    .custom(isEnum(PRODUCT_STATUS))
    .withMessage(`status must be one of: ${PRODUCT_STATUS.join(', ')}`),
];
