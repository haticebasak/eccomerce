const express = require('express');
const router = express.Router();
const userController = require("../Controllers/userController")
const User = require('../models/User'); 
const Product = require('../models/Product'); 

// Tüm itemleri listeleme
router.post('/register', userController.register); 

// ID'ye göre bir item getirme
router.post('/login', userController.login);
// ID'ye göre bir item getirme
router.post('/addbasket', userController.addBasket);
// ID'ye göre bir item getirme
router.post('/getbasket', userController.getBasket);
// ID'ye göre bir item getirme
router.post('/removebasket', userController.removeBasket);

router.post('/getuserinfo', userController.getUserInfo);
router.post('/baskettoorder', userController.moveBasketToOrders);
router.post('/getorders', userController.getOrders);



module.exports = router;