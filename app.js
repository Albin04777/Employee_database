const express = require("express");
require('dotenv').config();
const path = require('path');

const app = express();
const port = process.env.PORT || 3000;


app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static('public'));


const navbar = [
  { link: '/basic', name: 'Home' },
  { link: '/basic/form', name: 'Add Employee' }
];

const connectDB = require('./connection');
const employeeModel = require('./Models/employeeModel');


const basicroutes = require("./routes/basicRoute")(navbar);
app.use('/basic', basicroutes);


connectDB();
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
