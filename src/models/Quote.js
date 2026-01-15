const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Quote = sequelize.define('Quote', {
    id: {
        type: DataTypes.CHAR(36),
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4,
        allowNull: false
    },
    solicitud_id: {
        type: DataTypes.CHAR(36),
        allowNull: false
    },
    proveedor_usuario_id: {
        type: DataTypes.CHAR(36),
        allowNull: false
    },
    precio_total_propuesto: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    desglose_json: {
        type: DataTypes.JSON,
        allowNull: true
    },
    notas: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    estado: {
        type: DataTypes.ENUM('pendiente', 'aceptada_cliente', 'rechazada_cliente'),
        defaultValue: 'pendiente',
        allowNull: false
    }
}, {
    tableName: 'cotizaciones',
    timestamps: true,
    createdAt: 'creado_en',
    updatedAt: false
});

module.exports = Quote;
