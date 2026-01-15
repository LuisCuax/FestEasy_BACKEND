const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const authController = require('../controllers/authController');
const validate = require('../middleware/validationMiddleware');

router.post('/register',
    [
        body('correo_electronico').isEmail().withMessage('Debe ser un email válido'),
        body('contrasena').isLength({ min: 6 }).withMessage('La contraseña debe tener al menos 6 caracteres'),
        body('rol').isIn(['client', 'provider']).withMessage('El rol debe ser cliente o proveedor'),
        // Validate profile data if needed
        validate
    ],
    authController.register
);

router.post('/login',
    [
        body('correo_electronico').isEmail().withMessage('Email inválido'),
        body('contrasena').exists().withMessage('Contraseña requerida'),
        validate
    ],
    authController.login
);

module.exports = router;
