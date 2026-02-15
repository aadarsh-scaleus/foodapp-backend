const { body, query, param, validationResult } = require('express-validator');


const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array().map(err => ({
        field: err.path,
        message: err.msg
      }))
    });
  }
  next();
};


const createProductValidator = [
  body('name')
    .trim()
    .notEmpty().withMessage('Product name is required')
    .isLength({ min: 3, max: 100 }).withMessage('Product name must be between 3 and 100 characters'),
  
  body('description')
    .trim()
    .notEmpty().withMessage('Product description is required')
    .isLength({ min: 10, max: 500 }).withMessage('Description must be between 10 and 500 characters'),
  
  body('price')
    .notEmpty().withMessage('Price is required')
    .isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  
  body('category')
    .notEmpty().withMessage('Category is required')
    .isIn(['Pizza', 'Burger', 'Pasta', 'Salad', 'Dessert', 'Beverage', 'Other'])
    .withMessage('Invalid category'),
  
  body('image')
    .optional()
    .trim()
    .isURL().withMessage('Image must be a valid URL'),
  
  body('rating')
    .optional()
    .isFloat({ min: 0, max: 5 }).withMessage('Rating must be between 0 and 5'),
  
  body('preparationTime')
    .optional()
    .isInt({ min: 1 }).withMessage('Preparation time must be a positive integer'),
  
  body('isVegetarian')
    .optional()
    .isBoolean().withMessage('isVegetarian must be a boolean'),
  
  body('isVegan')
    .optional()
    .isBoolean().withMessage('isVegan must be a boolean'),
  
  body('inStock')
    .optional()
    .isBoolean().withMessage('inStock must be a boolean'),
  
  body('spiceLevel')
    .optional()
    .isIn(['Mild', 'Medium', 'Hot', 'Extra Hot', 'None'])
    .withMessage('Invalid spice level'),
  
  handleValidationErrors
];

const updateProductValidator = [
  param('id')
    .isMongoId().withMessage('Invalid product ID'),
  
  body('name')
    .optional()
    .trim()
    .isLength({ min: 3, max: 100 }).withMessage('Product name must be between 3 and 100 characters'),
  
  body('description')
    .optional()
    .trim()
    .isLength({ min: 10, max: 500 }).withMessage('Description must be between 10 and 500 characters'),
  
  body('price')
    .optional()
    .isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  
  body('category')
    .optional()
    .isIn(['Pizza', 'Burger', 'Pasta', 'Salad', 'Dessert', 'Beverage', 'Other'])
    .withMessage('Invalid category'),
  
  body('image')
    .optional()
    .trim()
    .isURL().withMessage('Image must be a valid URL'),
  
  body('rating')
    .optional()
    .isFloat({ min: 0, max: 5 }).withMessage('Rating must be between 0 and 5'),
  
  body('preparationTime')
    .optional()
    .isInt({ min: 1 }).withMessage('Preparation time must be a positive integer'),
  
  body('isVegetarian')
    .optional()
    .isBoolean().withMessage('isVegetarian must be a boolean'),
  
  body('isVegan')
    .optional()
    .isBoolean().withMessage('isVegan must be a boolean'),
  
  body('inStock')
    .optional()
    .isBoolean().withMessage('inStock must be a boolean'),
  
  body('spiceLevel')
    .optional()
    .isIn(['Mild', 'Medium', 'Hot', 'Extra Hot', 'None'])
    .withMessage('Invalid spice level'),
  
  handleValidationErrors
];


const getProductByIdValidator = [
  param('id')
    .isMongoId().withMessage('Invalid product ID'),
  
  handleValidationErrors
];


const deleteProductValidator = [
  param('id')
    .isMongoId().withMessage('Invalid product ID'),
  
  handleValidationErrors
];


const queryProductsValidator = [
  query('category')
    .optional()
    .isIn(['Pizza', 'Burger', 'Pasta', 'Salad', 'Dessert', 'Beverage', 'Other'])
    .withMessage('Invalid category'),
  
  query('minPrice')
    .optional()
    .isFloat({ min: 0 }).withMessage('Minimum price must be a positive number'),
  
  query('maxPrice')
    .optional()
    .isFloat({ min: 0 }).withMessage('Maximum price must be a positive number')
    .custom((value, { req }) => {
      if (req.query.minPrice && parseFloat(value) < parseFloat(req.query.minPrice)) {
        throw new Error('Maximum price must be greater than minimum price');
      }
      return true;
    }),
  
  query('sort')
    .optional()
    .isIn(['price_asc', 'price_desc', 'rating'])
    .withMessage('Invalid sort option'),
  
  query('page')
    .optional()
    .isInt({ min: 1 }).withMessage('Page must be a positive integer'),
  
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100'),
  
  query('search')
    .optional()
    .trim()
    .isLength({ min: 2 }).withMessage('Search term must be at least 2 characters'),
  
  handleValidationErrors
];

module.exports = {
  createProductValidator,
  updateProductValidator,
  getProductByIdValidator,
  deleteProductValidator,
  queryProductsValidator
};
