const express = require('express');
const router = express.Router();
const productController = require('../controller/controllerProduct');
const authMiddleware = require('../middleWares/authMiddleware');
const isAdmin = require('../middleWares/isAdmin');

// Public routes
router.get('/', productController.getAllProduct);
router.get('/:id', productController.getOneProduct);

// Admin-only routes (protected)
router.post('/', authMiddleware, isAdmin, productController.postProduct);
router.put('/:id', authMiddleware, isAdmin, productController.replaceOrPutProduct);
router.patch('/:id', authMiddleware, isAdmin, productController.updateOrPatchProduct);
router.delete('/:id', authMiddleware, isAdmin, productController.deleteOneProduct);

module.exports = router;