const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const ProviderProfile = sequelize.define('ProviderProfile', {
    id: {
        type: DataTypes.CHAR(36),
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4,
        allowNull: false
    },
    usuario_id: {
        type: DataTypes.CHAR(36),
        allowNull: false
    },
    nombre_negocio: {
        type: DataTypes.STRING(150),
        allowNull: false
    },
    descripcion: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    telefono: {
        type: DataTypes.STRING(30),
        allowNull: true
    },
    avatar_url: {
        type: DataTypes.STRING(255),
        allowNull: true
    },
    direccion_formato: {
        type: DataTypes.STRING(255),
        allowNull: true
    },
    latitud: {
        type: DataTypes.DECIMAL(10, 8),
        allowNull: true
    },
    longitud: {
        type: DataTypes.DECIMAL(11, 8),
        allowNull: true
    },
    radio_cobertura_km: {
        type: DataTypes.INTEGER,
        defaultValue: 20,
        allowNull: true
    },
    tipo_suscripcion_actual: {
        type: DataTypes.ENUM('basico', 'plus'),
        defaultValue: 'basico',
        allowNull: false
    },
    categoria_principal_id: {
        type: DataTypes.CHAR(36),
        allowNull: true
    }
}, {
    tableName: 'perfil_proveedor',
    timestamps: true,
    createdAt: 'creado_en',
    updatedAt: 'actualizado_en'
});

module.exports = ProviderProfile;
