const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const SubscriptionHistory = sequelize.define('SubscriptionHistory', {
    id: {
        type: DataTypes.CHAR(36),
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4,
        allowNull: false
    },
    proveedor_usuario_id: {
        type: DataTypes.CHAR(36),
        allowNull: false
    },
    plan: {
        type: DataTypes.ENUM('basico', 'plus'),
        allowNull: false
    },
    monto_pagado: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    fecha_inicio: {
        type: DataTypes.DATE,
        allowNull: false
    },
    fecha_fin: {
        type: DataTypes.DATE,
        allowNull: false
    },
    estado_pago: {
        type: DataTypes.ENUM('pagado', 'pendiente', 'fallido'),
        defaultValue: 'pagado',
        allowNull: false
    },
    metodo_pago: {
        type: DataTypes.STRING(50),
        allowNull: true
    },
    referencia_transaccion: {
        type: DataTypes.STRING(255),
        allowNull: true
    }
}, {
    tableName: 'historial_suscripciones',
    timestamps: true,
    createdAt: 'creado_en',
    updatedAt: false
});

module.exports = SubscriptionHistory;
