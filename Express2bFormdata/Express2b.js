const express = require('express');
const path = require('path');
const app = express();

// Set EJS as view engine
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// Middleware to read form data
app.use(express.urlencoded({ extended: true }));

// Display registration form
app.get('/', (req, res) => {
    res.render('register');
});

// Process form data
app.post('/register', (req, res) => {

    const { name, email, age } = req.body;

    // Simple validation
    if (!name || !email || !age) {
        return res.send("<h2>All fields are required!</h2><a href='/'>Go Back</a>");
    }

    // Display submitted data
    res.render('success', {
        name,
        email,
        age
    });
});

// Start server
app.listen(3001, () => {
    console.log("Server running at http://localhost:3001");
});