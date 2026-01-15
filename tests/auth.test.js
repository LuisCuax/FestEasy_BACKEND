const request = require('supertest');
const express = require('express');
const { sequelize } = require('../src/models'); // Make sure this path is correct
const authRoutes = require('../src/routes/authRoutes');

// Since we are mocking the app or importing the real one, let's try to import the app logic.
// However, server.js starts the server immediately.
// Best practice is to separate app definition from app.listen.
// For now, we will create a lightweight app instance for testing routes to avoid port conflicts.
const app = express();
app.use(express.json());
app.use('/api/auth', authRoutes);

// Mock DB connection if possible, or use a test DB.
// For this environment, we might just want to test input validation which doesn't hit DB if it fails early.

describe('Auth API', () => {
    beforeAll(async () => {
        // Connect to DB (maybe use a separate test DB in real scenario)
        // await sequelize.sync({ force: true }); 
    });

    afterAll(async () => {
        await sequelize.close();
    });

    it('should validate registration input', async () => {
        const res = await request(app)
            .post('/api/auth/register')
            .send({
                correo_electronico: 'invalid-email',
                contrasena: '123'
            });

        expect(res.statusCode).toEqual(400);
        expect(res.body.message).toEqual('Error de validación');
    });

    // We can add more tests here
});
