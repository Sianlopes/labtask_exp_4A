const express = require('express');
const morgan = require('morgan');

const app = express();
const PORT = 3000;

// Middleware
app.use(morgan('dev')); // Use Morgan to log requests
app.use(express.json()); // Optional: Parse JSON bodies

// Route 1: / | GET | Welcome message
app.get('/', (req, res) => {
    res.send('Welcome to the Student Information Server');
});

// Route 2: /about | GET | Student name, roll number, course
app.get('/about', (req, res) => {
    const studentInfo = `Name: John Doe\nRoll No: 23\nCourse: Computer Engineering`;
    res.type('text/plain');
    res.send(studentInfo);
});

// Route 3: /contact | GET | Email or contact info
app.get('/contact', (req, res) => {
    res.send('Email: john.doe@example.com\nPhone: +1234567890');
});

// Route 4: /register | POST | Return status 201 Created
app.post('/register', (req, res) => {
    res.status(201).send('201 Created');
});

// Route 5: /update | PUT | Return status 200 Updated
app.put('/update', (req, res) => {
    res.status(200).send('200 Updated');
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
