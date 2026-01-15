const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const CalendarBlock = sequelize.define('CalendarBlock', {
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
    fecha_bloqueada: {
        type: DataTypes.DATEONLY,
        allowNull: false
    },
    motivo: {
        type: DataTypes.STRING(100),
        defaultValue: 'Ocupado',
        allowNull: true
    }
}, {
    tableName: 'bloqueos_calendario',
    timestamps: true,
    createdAt: 'creado_en',
    updatedAt: false
});

module.exports = CalendarBlock;
