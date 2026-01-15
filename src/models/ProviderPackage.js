const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const ProviderPackage = sequelize.define('ProviderPackage', {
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
    categoria_servicio_id: {
        type: DataTypes.CHAR(36),
        allowNull: false
    },
    nombre: {
        type: DataTypes.STRING(150),
        allowNull: false
    },
    descripcion: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    precio_base: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    estado: {
        type: DataTypes.ENUM('borrador', 'publicado', 'archivado'),
        defaultValue: 'borrador',
        allowNull: false
    }
}, {
    tableName: 'paquetes_proveedor',
    timestamps: true,
    createdAt: 'creado_en',
    updatedAt: 'actualizado_en'
});

module.exports = ProviderPackage;
