const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Cart = sequelize.define('Cart', {
    id: {
        type: DataTypes.CHAR(36),
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4,
        allowNull: false
    },
    cliente_usuario_id: {
        type: DataTypes.CHAR(36),
        allowNull: false
    },
    fecha_servicio_deseada: {
        type: DataTypes.DATEONLY,
        allowNull: true
    },
    direccion_servicio: {
        type: DataTypes.STRING(255),
        allowNull: true
    },
    latitud_servicio: {
        type: DataTypes.DECIMAL(10, 8),
        allowNull: true
    },
    longitud_servicio: {
        type: DataTypes.DECIMAL(11, 8),
        allowNull: true
    },
    estado: {
        type: DataTypes.ENUM('activo', 'abandonado', 'convertido'),
        defaultValue: 'activo',
        allowNull: false
    }
}, {
    tableName: 'carrito',
    timestamps: true,
    createdAt: 'creado_en',
    updatedAt: 'actualizado_en'
});

module.exports = Cart;
