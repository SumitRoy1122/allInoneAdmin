const express = require('express');

const router = express.Router();

const {
    getProducts,
    getProduct,
    createProduct,
    updateProduct,
    deleteProduct,
    uploadProductImage
} = require('../controllers/productController');

const productUpload = require('../middleware/productUpload');
router.get('/', getProducts);

router.get('/:id', getProduct);

router.post('/', createProduct);

router.put('/:id', updateProduct);

router.delete('/:id', deleteProduct);
router.post(
    '/upload-image',
    productUpload.single('image'),
    uploadProductImage
);

module.exports = router;