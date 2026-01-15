const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const CartItem = sequelize.define('CartItem', {
    id: {
        type: DataTypes.CHAR(36),
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4,
        allowNull: false
    },
    carrito_id: {
        type: DataTypes.CHAR(36),
        allowNull: false
    },
    paquete_id: {
        type: DataTypes.CHAR(36),
        allowNull: false
    },
    cantidad: {
        type: DataTypes.INTEGER,
        defaultValue: 1,
        allowNull: false
    },
    precio_unitario_momento: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    }
}, {
    tableName: 'items_carrito',
    timestamps: true,
    createdAt: 'creado_en',
    updatedAt: false
});

module.exports = CartItem;
