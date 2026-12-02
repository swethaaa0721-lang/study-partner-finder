
const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');

dotenv.config();

const connectDB = require('./config/db');

const app = express();

app.use(cors());
app.use(express.json());

// Connect MongoDB
connectDB().then(() => {
    app.listen(process.env.PORT || 5000, () => {
        console.log('Server running on port 5000');
    });
});

// User routes
app.use('/api/users', require('./routes/userRoutes'));

app.get('/', (req, res) => {
    res.send('Study Partner Finder Backend Running');
});
