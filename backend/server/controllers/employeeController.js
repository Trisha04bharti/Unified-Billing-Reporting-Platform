import Employee from '../models/Employee.js';
import Client from '../models/Client.js';

// Get all employees
export const getAllEmployees = async (req, res) => {
  try {
    const { clientId, page = 1, limit = 10 } = req.query;
    
    const filter = { isActive: true };
    if (clientId) filter.clientId = clientId;

    const total = await Employee.countDocuments(filter);
    const employees = await Employee.find(filter)
      .populate('clientId', 'name')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ name: 1 });

    res.json({
      employees,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit)
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get employee by ID
export const getEmployeeById = async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id).populate('clientId');
    if (!employee) {
      return res.status(404).json({ error: 'Employee not found' });
    }
    res.json(employee);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create employee
export const createEmployee = async (req, res) => {
  try {
    const { name, employeeCode, department, clientId } = req.body;

    const client = await Client.findById(clientId);
    if (!client) {
      return res.status(404).json({ error: 'Client not found' });
    }

    const employee = await Employee.create({
      name,
      employeeCode,
      department,
      clientId,
      isActive: true
    });

    // Update client employee count
    client.totalEmployees = (client.totalEmployees || 0) + 1;
    await client.save();

    await employee.populate('clientId', 'name');
    res.status(201).json(employee);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ error: 'Employee code already exists' });
    }
    res.status(500).json({ error: error.message });
  }
};

// Update employee
export const updateEmployee = async (req, res) => {
  try {
    const employee = await Employee.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: new Date() },
      { new: true, runValidators: true }
    ).populate('clientId', 'name');

    if (!employee) {
      return res.status(404).json({ error: 'Employee not found' });
    }

    res.json(employee);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete employee
export const deleteEmployee = async (req, res) => {
  try {
    const employee = await Employee.findByIdAndDelete(req.params.id);
    if (!employee) {
      return res.status(404).json({ error: 'Employee not found' });
    }

    // Update client employee count
    await Client.findByIdAndUpdate(employee.clientId, {
      totalEmployees: Math.max(0, (await Client.findById(employee.clientId)).totalEmployees - 1)
    });

    res.json({ message: 'Employee deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get employee incentives
export const getEmployeeIncentives = async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);
    if (!employee) {
      return res.status(404).json({ error: 'Employee not found' });
    }

    res.json({
      name: employee.name,
      employeeCode: employee.employeeCode,
      incentivesEarned: employee.incentivesEarned,
      totalTrips: employee.totalTrips,
      totalDistance: employee.totalDistance
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
