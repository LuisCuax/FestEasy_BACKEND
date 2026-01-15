const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const ClientProfile = sequelize.define('ClientProfile', {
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
    nombre_completo: {
        type: DataTypes.STRING(150),
        allowNull: false
    },
    telefono: {
        type: DataTypes.STRING(30),
        allowNull: true
    },
    avatar_url: {
        type: DataTypes.STRING(255),
        allowNull: true
    }
}, {
    tableName: 'perfil_cliente',
    timestamps: true,
    createdAt: 'creado_en',
    updatedAt: false // Schema only shows creado_en, but JSON usually implies updated at sometimes. The JSON for perfil_cliente only shows creado_en but let's check. 
    // Wait, looking at JSON line 181, it only has creado_en. Okay. 
    // Actually line 94 in users has updated_at. 
    // Let's re-check ProfilCliente in JSON. Line 111. 
    // Fields: 115-191. 182 is creado_en. No activo/actualizado.
});

module.exports = ClientProfile;
