const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
    const token = req.headers['authorization']?.split(' ')[1]; // "Bearer TOKEN"

    if (!token) {
        return res.status(403).json({ message: 'Se requiere un token de autenticación.' });
    }

    try {
        if (!process.env.JWT_SECRET) {
            console.error('JWT_SECRET missing');
            return res.status(500).json({ message: 'Error de configuración del servidor.' });
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(401).json({ message: 'Token inválido o expirado.' });
    }
};

const isProvider = (req, res, next) => {
    if (req.user && req.user.rol === 'provider') {
        next();
    } else {
        res.status(403).json({ message: 'Acceso denegado. Se requiere rol de proveedor.' });
    }
};

const isClient = (req, res, next) => {
    if (req.user && req.user.rol === 'client') {
        next();
    } else {
        res.status(403).json({ message: 'Acceso denegado. Se requiere rol de cliente.' });
    }
};

module.exports = {
    verifyToken,
    isProvider,
    isClient
};
