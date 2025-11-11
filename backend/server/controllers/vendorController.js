import Vendor from '../models/Vendor.js';
import Client from '../models/Client.js';

// Get all vendors
export const getAllVendors = async (req, res) => {
  try {
    const { clientId, page = 1, limit = 10 } = req.query;
    
    const filter = { isActive: true };
    if (clientId) filter.clientId = clientId;

    const total = await Vendor.countDocuments(filter);
    const vendors = await Vendor.find(filter)
      .populate('clientId', 'name')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    res.json({
      vendors,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit)
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get vendor by ID
export const getVendorById = async (req, res) => {
  try {
    const vendor = await Vendor.findById(req.params.id).populate('clientId');
    if (!vendor) {
      return res.status(404).json({ error: 'Vendor not found' });
    }
    res.json(vendor);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create vendor
export const createVendor = async (req, res) => {
  try {
    const {
      name,
      clientId,
      billingModel,
      packageRate,
      tripsIncluded,
      extraTripRate,
      perTripRate,
      perKmRate,
      baseAmount
    } = req.body;

    // Check client exists
    const client = await Client.findById(clientId);
    if (!client) {
      return res.status(404).json({ error: 'Client not found' });
    }

    const vendor = await Vendor.create({
      name,
      clientId,
      billingModel,
      packageRate: packageRate || 0,
      tripsIncluded: tripsIncluded || 0,
      extraTripRate: extraTripRate || 0,
      perTripRate: perTripRate || 0,
      perKmRate: perKmRate || 0,
      baseAmount: baseAmount || 0,
      isActive: true
    });

    // Update client vendor count
    client.activeVendors = (client.activeVendors || 0) + 1;
    await client.save();

    await vendor.populate('clientId', 'name');
    res.status(201).json(vendor);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update vendor
export const updateVendor = async (req, res) => {
  try {
    const vendor = await Vendor.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: new Date() },
      { new: true, runValidators: true }
    ).populate('clientId', 'name');

    if (!vendor) {
      return res.status(404).json({ error: 'Vendor not found' });
    }

    res.json(vendor);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete vendor
export const deleteVendor = async (req, res) => {
  try {
    const vendor = await Vendor.findByIdAndDelete(req.params.id);
    if (!vendor) {
      return res.status(404).json({ error: 'Vendor not found' });
    }

    // Update client vendor count
    await Client.findByIdAndUpdate(vendor.clientId, {
      activeVendors: Math.max(0, (await Client.findById(vendor.clientId)).activeVendors - 1)
    });

    res.json({ message: 'Vendor deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
