const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const EventCategory = sequelize.define('EventCategory', {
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
    icono: {
        type: DataTypes.STRING(100),
        allowNull: true
    }
}, {
    tableName: 'categorias_evento',
    timestamps: false
});

module.exports = EventCategory;
