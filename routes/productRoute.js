const express = require('express');
const router = express.Router();

const upload = require('../middleware/upload');
const productController = require('../controllers/productController');

// create product with images
router.post(
  '/add',
  upload.fields([
    { name: 'pic1', maxCount: 1 },
    { name: 'pic2', maxCount: 1 },
    { name: 'pic3', maxCount: 1 },
    { name: 'pic4', maxCount: 1 },
    { name: 'pic5', maxCount: 1 },
    { name: 'video', maxCount: 1 },
  ]),
  productController.addProduct
);

// get all products
router.get('/all', productController.getAllProducts);

// get single product
router.get('/get/:id', productController.getProductById);

// update product (images optional)
router.put(
  '/update/:id',
  upload.fields([
    { name: 'pic1', maxCount: 1 },
    { name: 'pic2', maxCount: 1 },
    { name: 'pic3', maxCount: 1 },
    { name: 'pic4', maxCount: 1 },
    { name: 'pic5', maxCount: 1 },
    { name: 'video', maxCount: 1 },
  ]),
  productController.updateProduct
);

// delete product
router.delete('/delete/:id', productController.deleteProduct);

module.exports = router;

