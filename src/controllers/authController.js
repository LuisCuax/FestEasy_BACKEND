const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User, ClientProfile, ProviderProfile } = require('../models');

const register = async (req, res) => {
    try {
        const { correo_electronico, contrasena, rol, ...profileData } = req.body;

        // Check if user exists
        const existingUser = await User.findOne({ where: { correo_electronico } });
        if (existingUser) {
            return res.status(400).json({ message: 'El correo electrónico ya está registrado.' });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(contrasena, 10);

        // Create User
        const newUser = await User.create({
            correo_electronico,
            contrasena: hashedPassword,
            rol,
            estado: 'active'
        });

        // Create Profile based on Role
        if (rol === 'client') {
            await ClientProfile.create({
                usuario_id: newUser.id,
                nombre_completo: profileData.nombre_completo || 'Nuevo Cliente',
                telefono: profileData.telefono
            });
        } else if (rol === 'provider') {
            await ProviderProfile.create({
                usuario_id: newUser.id,
                nombre_negocio: profileData.nombre_negocio || 'Nuevo Negocio',
                telefono: profileData.telefono,
                categoria_principal_id: profileData.categoria_principal_id // Optional
            });
        }

        res.status(201).json({ message: 'Usuario registrado exitosamente', userId: newUser.id });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error en el servidor al registrar usuario.' });
    }
};

const login = async (req, res) => {
    try {
        const { correo_electronico, contrasena } = req.body;

        // Find user
        const user = await User.findOne({ where: { correo_electronico } });
        if (!user) {
            return res.status(401).json({ message: 'Credenciales inválidas.' });
        }

        // Check password
        const isMatch = await bcrypt.compare(contrasena, user.contrasena);
        if (!isMatch) {
            return res.status(401).json({ message: 'Credenciales inválidas.' });
        }

        if (user.estado !== 'active') {
            return res.status(403).json({ message: 'Su cuenta está inactiva o bloqueada.' });
        }

        if (!process.env.JWT_SECRET) {
            throw new Error('JWT_SECRET is not defined in environment variables');
        }

        // Generate JWT
        const token = jwt.sign(
            { id: user.id, rol: user.rol, email: user.correo_electronico },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        );

        res.json({
            message: 'Login exitoso',
            token,
            user: {
                id: user.id,
                email: user.correo_electronico,
                rol: user.rol
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error en el servidor durante el login.' });
    }
};

module.exports = {
    register,
    login
};
