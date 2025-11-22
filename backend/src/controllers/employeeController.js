// src/controllers/employeeController.js
const { Employee, Log, Team } = require('../models');

// POST /api/employees (Protected)
exports.createEmployee = async (req, res) => {
  const { first_name, last_name, email, phone } = req.body;
  const { userId, orgId } = req.user;

  if (!first_name || !last_name) {
    return res.status(400).json({ message: 'First name and last name are required.' });
  }

  try {
    const employee = await Employee.create({ 
      organisation_id: orgId,
      first_name, 
      last_name, 
      email, 
      phone 
    });

    // Log Creation
    await Log.create({
      organisation_id: orgId,
      user_id: userId,
      action: 'employee_created',
      meta: { employeeId: employee.id, name: `${first_name} ${last_name}` }
    });

    return res.status(201).json(employee);
  } catch (error) {
    console.error('Create Employee Error:', error);
    return res.status(500).json({ message: 'Failed to create employee.' });
  }
};

// GET /api/employees (Protected)
exports.listEmployees = async (req, res) => {
  const { orgId } = req.user;
  try {
    // Retrieve all employees for the authenticated organisation only
    const employees = await Employee.findAll({ 
      where: { organisation_id: orgId },
      include: [{ model: Team, through: { attributes: [] } }] // Include associated teams
    });
    return res.status(200).json(employees);
  } catch (error) {
    console.error('List Employees Error:', error);
    return res.status(500).json({ message: 'Failed to retrieve employees.' });
  }
};
// ... (Implement getEmployee, updateEmployee, deleteEmployee following this pattern)