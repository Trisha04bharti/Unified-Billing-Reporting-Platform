import Client from '../models/Client.js';

// Get all clients
export const getAllClients = async (req, res) => {
  try {
    const { search, page = 1, limit = 10 } = req.query;
    
    const filter = { isActive: true };
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { contactEmail: { $regex: search, $options: 'i' } }
      ];
    }

    const total = await Client.countDocuments(filter);
    const clients = await Client.find(filter)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ name: 1 });

    res.json({
      clients,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit)
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get client by ID
export const getClientById = async (req, res) => {
  try {
    const client = await Client.findById(req.params.id);
    if (!client) {
      return res.status(404).json({ error: 'Client not found' });
    }
    res.json(client);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create client
export const createClient = async (req, res) => {
  try {
    const { name, contactEmail, contactPhone, address } = req.body;

    const client = await Client.create({
      name,
      contactEmail,
      contactPhone,
      address,
      isActive: true
    });

    res.status(201).json(client);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ error: 'Client name already exists' });
    }
    res.status(500).json({ error: error.message });
  }
};

// Update client
export const updateClient = async (req, res) => {
  try {
    const { name, contactEmail, contactPhone, address, isActive } = req.body;

    const client = await Client.findByIdAndUpdate(
      req.params.id,
      { name, contactEmail, contactPhone, address, isActive, updatedAt: new Date() },
      { new: true, runValidators: true }
    );

    if (!client) {
      return res.status(404).json({ error: 'Client not found' });
    }

    res.json(client);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete client
export const deleteClient = async (req, res) => {
  try {
    const client = await Client.findByIdAndDelete(req.params.id);
    if (!client) {
      return res.status(404).json({ error: 'Client not found' });
    }
    res.json({ message: 'Client deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get client stats
export const getClientStats = async (req, res) => {
  try {
    const { clientId } = req.params;
    const client = await Client.findById(clientId);
    
    if (!client) {
      return res.status(404).json({ error: 'Client not found' });
    }

    res.json({
      name: client.name,
      activeVendors: client.activeVendors,
      totalEmployees: client.totalEmployees,
      isActive: client.isActive
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
