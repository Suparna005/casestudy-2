const express = require('express');
const router = express.Router();
const Employee = require('../Models/employModel');

// Get all employees
router.get('/', async (req, res) => {
    const employees = await Employee.find();
    res.render('home', { employees });
});

// Show add employee form
router.get('/form', (req, res) => {
    res.render('addemployees');
});

// Add new employee
router.post('/add', async (req, res) => {
    const { Name, Designation, Location, Salary} = req.body
    await Employee.create({ Name, Designation, Location, Salary})
    res.redirect('/api');
});

// Show edit form
router.get('/edit/:id', async (req, res) => {
    const employee = await Employee.findById(req.params.id);
    res.render('edit', { employee });
});

// Update employee
router.post('/edit/:id', async (req, res) => {
    const { Name, Designation, Location, Salary} = req.body
    await Employee.findByIdAndUpdate(req.params.id, { Name, Designation, Location, Salary})
    res.redirect('/api');
});

// Delete employee
router.get('/delete/:id', async (req, res) => {
    await Employee.findByIdAndDelete(req.params.id);
    res.redirect('/api')
})

module.exports = router
