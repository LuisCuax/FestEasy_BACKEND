const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const PackageItem = sequelize.define('PackageItem', {
    id: {
        type: DataTypes.CHAR(36),
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4,
        allowNull: false
    },
    paquete_id: {
        type: DataTypes.CHAR(36),
        allowNull: false
    },
    nombre_item: {
        type: DataTypes.STRING(150),
        allowNull: false
    },
    cantidad: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    unidad: {
        type: DataTypes.STRING(50),
        allowNull: true
    }
}, {
    tableName: 'items_paquete',
    timestamps: true,
    createdAt: 'creado_en',
    updatedAt: false
});

module.exports = PackageItem;
