const { sequelize } = require('../models');

const syncDatabase = async () => {
    try {
        await sequelize.authenticate();
        console.log('Connection has been established successfully.');

        // Force: true drops tables if they exist. Alter: true updates them. 
        // For dev, alter is usually safer to keep data, or force for clean slate.
        // Let's use alter for now.
        await sequelize.sync({ alter: true });
        console.log('All models were synchronized successfully.');
    } catch (error) {
        console.error('Unable to connect to the database:', error);
    } finally {
        await sequelize.close();
    }
};

syncDatabase();
