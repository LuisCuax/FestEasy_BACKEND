const models = require('../models');

console.log('Successfully loaded all models:');
Object.keys(models).forEach(modelName => {
    if (modelName !== 'sequelize' && modelName !== 'Sequelize') {
        console.log(`- ${modelName}`);
    }
});

console.log('Verifying associations...');
// Simple check if associations are defined (not exhaustive)
try {
    const { User, Request } = models;
    if (User.associations.clientRequests && Request.associations.client) {
        console.log('Associations look correct.');
    } else {
        console.warn('Some associations might be missing.');
    }
} catch (error) {
    console.error('Error checking associations:', error);
}
