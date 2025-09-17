// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

// seller-operations/presentation/middleware/productValidationMiddleware.js
import { body, param } from 'express-validator';
import { PRODUCT_CATEGORIES, PRODUCT_STATUS } from '../../infrastructure/models/productSchema.js';

const isEnum = (values) => (value) => (value === undefined ? true : values.includes(value));

export const addProductValidation = [
  body('name').isString().trim().notEmpty().withMessage('name is required'),
  body('description').optional().isString().trim(),
  body('category')
    .isString()
    .custom(isEnum(PRODUCT_CATEGORIES))
    .withMessage(`category must be one of: ${PRODUCT_CATEGORIES.join(', ')}`),
  body('price').isNumeric({ min: 0 }).withMessage('price is required and must be a positive number'),
  body('img').optional().isArray().withMessage('img must be an array'),
  body('img.*.url').optional().isString().trim().notEmpty(),
  body('img.*.alt').optional().isString(),
  body('color').optional().custom((value) => {
    // Handle both single values and arrays
    if (typeof value === 'string') return true;
    if (Array.isArray(value)) return true;
    return false;
  }).withMessage('color must be a string or array of strings'),
  body('color.*').optional().isString(),
  body('size').optional().custom((value) => {
    // Handle both single values and arrays
    if (typeof value === 'string') return true;
    if (Array.isArray(value)) return true;
    return false;
  }).withMessage('size must be a string or array of strings'),
  body('size.*').optional().isString(),
  body('rating').optional().isNumeric(),
  body('quantity').optional().isInt({ min: 0 }).withMessage('quantity must be a non-negative integer'),
  body('status')
    .optional()
    .isString()
    .custom(isEnum(PRODUCT_STATUS))
    .withMessage(`status must be one of: ${PRODUCT_STATUS.join(', ')}`),
];

// Debug middleware to log request body
export const debugRequest = (req, res, next) => {
  console.log('=== VALIDATION DEBUG ===');
  console.log('Request body:', req.body);
  console.log('Request files:', req.files);
  console.log('Content-Type:', req.headers['content-type']);
  console.log('=== END VALIDATION DEBUG ===');
  next();
};

export const updateProductValidation = [
  param('id').isMongoId().withMessage('Invalid product id'),
  body('name').optional().isString().trim().notEmpty(),
  body('description').optional().isString().trim(),
  body('category')
    .optional()
    .isString()
    .custom(isEnum(PRODUCT_CATEGORIES))
    .withMessage(`category must be one of: ${PRODUCT_CATEGORIES.join(', ')}`),
  body('img').optional().isArray(),
  body('img.*.url').optional().isString().trim().notEmpty(),
  body('img.*.alt').optional().isString(),
  body('color').optional().isArray({ min: 0 }),
  body('color.*').optional().isString(),
  body('size').optional().isArray({ min: 0 }),
  body('size.*').optional().isString(),
  body('rating').optional().isNumeric(),
  body('quantity').optional().isInt({ min: 0 }),
  body('status')
    .optional()
    .isString()
    .custom(isEnum(PRODUCT_STATUS))
    .withMessage(`status must be one of: ${PRODUCT_STATUS.join(', ')}`),
];
