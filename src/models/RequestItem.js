const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const RequestItem = sequelize.define('RequestItem', {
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
    paquete_id: {
        type: DataTypes.CHAR(36),
        allowNull: true
    },
    nombre_paquete_snapshot: {
        type: DataTypes.STRING(150),
        allowNull: false
    },
    cantidad: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    precio_unitario: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    }
}, {
    tableName: 'items_solicitud',
    timestamps: false
});

module.exports = RequestItem;
