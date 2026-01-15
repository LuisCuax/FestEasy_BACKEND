const express = require('express');
const router = express.Router();
const providerController = require('../controllers/providerController');
const { verifyToken, isProvider } = require('../middleware/authMiddleware');

// All routes require token and Provider role
router.use(verifyToken, isProvider);

// Profile
router.get('/profile', providerController.getProfile);
router.put('/profile', providerController.updateProfile);

// Packages
router.post('/packages', providerController.createPackage);
router.get('/packages', providerController.getMyPackages);
router.put('/packages/:id', providerController.updatePackage);
router.delete('/packages/:id', providerController.deletePackage);

module.exports = router;
