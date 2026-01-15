const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Payment = sequelize.define('Payment', {
    id: {
        type: DataTypes.CHAR(36),
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4,
        allowNull: false
    },
    cotizacion_id: {
        type: DataTypes.CHAR(36),
        allowNull: false
    },
    cliente_usuario_id: {
        type: DataTypes.CHAR(36),
        allowNull: false
    },
    proveedor_usuario_id: {
        type: DataTypes.CHAR(36),
        allowNull: false
    },
    monto: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    metodo_pago: {
        type: DataTypes.ENUM('transferencia', 'efectivo', 'deposito_oxxo'),
        allowNull: false
    },
    comprobante_url: {
        type: DataTypes.STRING(255),
        allowNull: true
    },
    estado: {
        type: DataTypes.ENUM('esperando_comprobante', 'en_revision', 'aprobado', 'rechazado'),
        defaultValue: 'esperando_comprobante',
        allowNull: false
    },
    motivo_rechazo: {
        type: DataTypes.STRING(255),
        allowNull: true
    }
}, {
    tableName: 'pagos',
    timestamps: true,
    createdAt: 'creado_en',
    updatedAt: 'actualizado_en'
});

module.exports = Payment;
