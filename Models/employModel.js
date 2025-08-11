const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema({
    Name: { type: String, required: true },
    Designation: { type: String, required: true },
    Location: { type: String, required: true },
    Salary: { type: Number, required: true },
    
});

module.exports = mongoose.model('employees', employeeSchema);
