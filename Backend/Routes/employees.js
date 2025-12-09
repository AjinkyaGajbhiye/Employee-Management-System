const express = require('express');
const router = express.Router();
const Employee = require('../Models/Employee');

// get all employees
router.get('/', async (req, res, next) => {
  try {
    const employees = await Employee.find().sort({ createdAt: -1 });
    res.json(employees);
  } catch (err) {
    next(err);
  }
});

// get single employee
router.get('/:id', async (req, res, next) => {
  try {
    const emp = await Employee.findById(req.params.id);
    if (!emp) return res.status(404).json({ message: 'Employee not found' });
    res.json(emp);
  } catch (err) {
    next(err);
  }
});

// create
router.post('/', async (req, res, next) => {
  try {
    const { name, role, email, salary } = req.body;
    const emp = new Employee({ name, role, email, salary });
    await emp.save();
    res.status(201).json(emp);
  } catch (err) {
    next(err);
  }
});

// update
router.put('/:id', async (req, res, next) => {
  try {
    const { name, role, email, salary } = req.body;
    const emp = await Employee.findByIdAndUpdate(
      req.params.id,
      { name, role, email, salary },
      { new: true, runValidators: true }
    );
    if (!emp) return res.status(404).json({ message: 'Employee not found' });
    res.json(emp);
  } catch (err) {
    next(err);
  }
});

// delete
router.delete('/:id', async (req, res, next) => {
  try {
    const emp = await Employee.findByIdAndDelete(req.params.id);
    if (!emp) return res.status(404).json({ message: 'Employee not found' });
    res.json({ message: 'Employee deleted' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
