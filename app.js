const env = require('dotenv').config();
const express = require ('express');
const app = express();
const mongoose = require('mongoose');
const path = require('path');
const db = require('./config/db');
db();

// Route imports
const landingRoutes = require('./routes/user/landingRoutes');

app.use (express.json());
app.use(express.urlencoded({extended: true}));
app.use(express.static("public"));

app.set ('view engine', 'ejs');

// User routes
app.use('/', landingRoutes);

// Server test
app.get('/test', (req, res) => {
    try {
        res.send ('Server running');
    } catch (error) {
        console.error ('Some error occurred: ', error);
    }
});

const port = process.env.PORT;
app.listen (port, () => {
    try {
        console.log (`Server running successfully on http://localhost:${port}`);
    } catch (error) {
        console.error ('Server crashed: ', error);
    }
});
