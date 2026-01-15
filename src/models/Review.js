const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Review = sequelize.define('Review', {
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
    autor_id: {
        type: DataTypes.CHAR(36),
        allowNull: false
    },
    destinatario_id: {
        type: DataTypes.CHAR(36),
        allowNull: false
    },
    calificacion: {
        type: DataTypes.TINYINT,
        allowNull: false,
        validate: {
            min: 1,
            max: 5
        }
    },
    comentario: {
        type: DataTypes.TEXT,
        allowNull: true
    }
}, {
    tableName: 'resenas',
    timestamps: true,
    createdAt: 'creado_en',
    updatedAt: false
});

module.exports = Review;
