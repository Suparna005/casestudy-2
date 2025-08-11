const express = require('express')
require('dotenv').config()
const bodyParser = require('body-parser');
const methodOverride = require('method-override');
const employeeRoutes = require('./routes/employeeRoutes')
const connectDB = require('./connection')
require('./connection')
const PORT = process.env.PORT || 4500
const app = express();
connectDB()


app.set('view engine', 'ejs');
app.use(bodyParser.urlencoded({ extended: true }));
app.use(methodOverride('_method'));
app.use(express.static('public'));

const navbar = [
    { link: "/api", name: "Home" },
    { link: "/api/add", name: "AddEmployees" },
]
app.use(express.json())
app.use('/api', employeeRoutes)


app.listen(PORT, () =>{
console.log(`Server running on port ${PORT}`)
})
