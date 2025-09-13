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
  body('color').optional().isArray({ min: 0 }).withMessage('color must be an array of strings'),
  body('color.*').optional().isString(),
  body('size').optional().isArray({ min: 0 }).withMessage('size must be an array of strings'),
  body('size.*').optional().isString(),
  body('rating').optional().isNumeric(),
  body('quantity').optional().isInt({ min: 0 }).withMessage('quantity must be a non-negative integer'),
  body('status')
    .optional()
    .isString()
    .custom(isEnum(PRODUCT_STATUS))
    .withMessage(`status must be one of: ${PRODUCT_STATUS.join(', ')}`),
];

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
