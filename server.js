const express = require('express');
const mongoose = require('mongoose');
const exphbs = require('express-handlebars');
const path = require('path');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/bmu-clubs';

mongoose.connect(MONGODB_URI)
.then(() => {
    console.log('MongoDB Connected');
    console.log('Database Name:', mongoose.connection.db.databaseName);
    console.log('Connection String:', MONGODB_URI.replace(/:[^:@]+@/, ':****@')); // Hide password
})
.catch(err => {
    console.log('MongoDB Connection Error:', err.message);
    console.log('Server will continue to run, but database features may not work.');
    console.log('Please start MongoDB or update MONGODB_URI in .env file');
});

// Handlebars Setup
app.engine('hbs', exphbs.engine({
    extname: '.hbs',
    defaultLayout: 'main',
    layoutsDir: path.join(__dirname, 'views/layouts'),
    partialsDir: path.join(__dirname, 'views/partials')
}));
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Import Routes
const studentRoutes = require('./routes/students');
const clubRoutes = require('./routes/clubs');
const membershipRoutes = require('./routes/memberships');

// Use Routes
app.use('/api/students', studentRoutes);
app.use('/api/clubs', clubRoutes);
app.use('/api/memberships', membershipRoutes);

// Main Routes - MUST come before static files
app.get('/', (req, res) => {
    res.render('home', { title: 'BML Munjal University Clubs' });
});

app.get('/signup', (req, res) => {
    res.render('signup', { title: 'Sign Up - BMU Clubs' });
});

app.get('/events', (req, res) => {
    res.render('events', { title: 'Events - BMU Clubs' });
});

app.get('/profile', (req, res) => {
    res.render('profile', { title: 'My Profile - BMU Clubs' });
});

// Static files - serve after routes
app.use(express.static(path.join(__dirname)));

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

