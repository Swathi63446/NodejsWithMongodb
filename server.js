// -----------------------------


// -----------------------------
// Imports
// -----------------------------
const express = require('express');
const db = require('./db'); // Database connection file
const personRoutes = require('./routes/personroutes');
const menuRoutes = require('./routes/menuroutes');

// -----------------------------
// Express app setup
// -----------------------------
const app = express();

// Middleware to parse JSON requests
app.use(express.json());

// -----------------------------
// Routes
// -----------------------------
app.use('/person', personRoutes);
app.use('/menu', menuRoutes);

// -----------------------------
// Default route
// -----------------------------
app.get('/', (req, res) => {
    res.send('Welcome to the API');
});

// -----------------------------
// Server start
// -----------------------------
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`✅ Server is running on port ${PORT}`);
});
