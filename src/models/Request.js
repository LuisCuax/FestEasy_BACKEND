const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Request = sequelize.define('Request', {
    id: {
        type: DataTypes.CHAR(36),
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4,
        allowNull: false
    },
    numero_solicitud: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        unique: true
    },
    cliente_usuario_id: {
        type: DataTypes.CHAR(36),
        allowNull: false
    },
    proveedor_usuario_id: {
        type: DataTypes.CHAR(36),
        allowNull: false
    },
    fecha_servicio: {
        type: DataTypes.DATEONLY,
        allowNull: false
    },
    direccion_servicio: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    latitud_servicio: {
        type: DataTypes.DECIMAL(10, 8),
        allowNull: true
    },
    longitud_servicio: {
        type: DataTypes.DECIMAL(11, 8),
        allowNull: true
    },
    titulo_evento: {
        type: DataTypes.STRING(150),
        allowNull: true
    },
    estado: {
        type: DataTypes.ENUM(
            'pendiente_aprobacion',
            'negociacion',
            'aceptada',
            'rechazada',
            'completada',
            'cancelada'
        ),
        defaultValue: 'pendiente_aprobacion',
        allowNull: false
    }
}, {
    tableName: 'solicitudes',
    timestamps: true,
    createdAt: 'creado_en',
    updatedAt: 'actualizado_en'
});

module.exports = Request;
