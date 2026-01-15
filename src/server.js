const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const dotenv = require('dotenv');

dotenv.config();
const { connectDB } = require('./config/db');

// Connect to Database
connectDB();

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(morgan('dev'));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
const authRoutes = require('./routes/authRoutes');
const providerRoutes = require('./routes/providerRoutes');
const serviceRoutes = require('./routes/serviceRoutes');

app.use('/api/auth', authRoutes);
app.use('/api/provider', providerRoutes);
app.use('/api', serviceRoutes);

app.use('/api', serviceRoutes);

// Error Middleware
const errorHandler = require('./middleware/errorMiddleware');
app.use(errorHandler);

app.get('/', (req, res) => {
    res.json({ message: 'Welcome to FestEasy API' });
});

// Start server
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
