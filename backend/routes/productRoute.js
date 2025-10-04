const express = require('express');
const router = express.Router();
const productController = require("../Controllers/productController")

// Tüm itemleri listeleme
router.get('/getAll', productController.getAllProducts);

// ID'ye göre bir item getirme
router.post('/getById', productController.getProductById);


module.exports = router;