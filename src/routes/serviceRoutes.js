const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cartController');
const requestController = require('../controllers/requestController');
const { verifyToken, isClient, isProvider } = require('../middleware/authMiddleware');

// Cart Routes (Clients only)
router.post('/cart', verifyToken, isClient, cartController.addToCart);
router.get('/cart', verifyToken, isClient, cartController.getCart);
router.post('/checkout', verifyToken, isClient, cartController.checkout);

// Request Routes
router.get('/requests/client', verifyToken, isClient, requestController.getClientRequests);
router.get('/requests/provider', verifyToken, isProvider, requestController.getProviderRequests);
router.put('/requests/:id/status', verifyToken, isProvider, requestController.updateRequestStatus);

module.exports = router;
