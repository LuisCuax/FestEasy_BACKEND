const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const ServiceCategory = sequelize.define('ServiceCategory', {
    id: {
        type: DataTypes.CHAR(36),
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4,
        allowNull: false
    },
    nombre: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    descripcion: {
        type: DataTypes.STRING(255),
        allowNull: true
    },
    icono: {
        type: DataTypes.STRING(100),
        allowNull: true
    },
    activa: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
        allowNull: false
    }
}, {
    tableName: 'categorias_servicio',
    timestamps: false
});

module.exports = ServiceCategory;
