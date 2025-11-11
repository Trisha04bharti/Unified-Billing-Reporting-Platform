import Trip from '../models/Trip.js';
import Employee from '../models/Employee.js';
import Vendor from '../models/Vendor.js';

// Get all trips
export const getAllTrips = async (req, res) => {
  try {
    const { clientId, vendorId, employeeId, startDate, endDate, page = 1, limit = 10 } = req.query;
    
    const filter = {};
    if (clientId) filter.clientId = clientId;
    if (vendorId) filter.vendorId = vendorId;
    if (employeeId) filter.employeeId = employeeId;
    
    if (startDate && endDate) {
      filter.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }

    const total = await Trip.countDocuments(filter);
    const trips = await Trip.find(filter)
      .populate('clientId', 'name')
      .populate('vendorId', 'name')
      .populate('employeeId', 'name employeeCode')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ date: -1 });

    res.json({
      trips,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit)
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get trip by ID
export const getTripById = async (req, res) => {
  try {
    const trip = await Trip.findById(req.params.id)
      .populate('clientId')
      .populate('vendorId')
      .populate('employeeId');
      
    if (!trip) {
      return res.status(404).json({ error: 'Trip not found' });
    }
    res.json(trip);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create trip
export const createTrip = async (req, res) => {
  try {
    const { clientId, vendorId, employeeId, date, distance, duration, cost, incentive, remarks } = req.body;

    const trip = await Trip.create({
      clientId,
      vendorId,
      employeeId,
      date,
      distance,
      duration: duration || 0,
      cost: cost || 0,
      incentive: incentive || 0,
      remarks: remarks || '',
      status: 'completed'
    });

    // Update employee stats
    await Employee.findByIdAndUpdate(employeeId, {
      $inc: {
        incentivesEarned: incentive || 0,
        totalTrips: 1,
        totalDistance: distance
      }
    });

    // Update vendor stats
    await Vendor.findByIdAndUpdate(vendorId, {
      $inc: {
        totalTrips: 1,
        totalRevenue: cost || 0
      }
    });

    await trip.populate('clientId vendorId employeeId');
    res.status(201).json(trip);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update trip
export const updateTrip = async (req, res) => {
  try {
    const oldTrip = await Trip.findById(req.params.id);
    
    const trip = await Trip.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: new Date() },
      { new: true, runValidators: true }
    ).populate('clientId vendorId employeeId');

    if (!trip) {
      return res.status(404).json({ error: 'Trip not found' });
    }

    // Update employee incentives if changed
    if (oldTrip.incentive !== trip.incentive) {
      const diff = trip.incentive - oldTrip.incentive;
      await Employee.findByIdAndUpdate(
        trip.employeeId,
        { $inc: { incentivesEarned: diff } }
      );
    }

    // Update vendor revenue if changed
    if (oldTrip.cost !== trip.cost) {
      const diff = trip.cost - oldTrip.cost;
      await Vendor.findByIdAndUpdate(
        trip.vendorId,
        { $inc: { totalRevenue: diff } }
      );
    }

    res.json(trip);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete trip
export const deleteTrip = async (req, res) => {
  try {
    const trip = await Trip.findByIdAndDelete(req.params.id);

    if (!trip) {
      return res.status(404).json({ error: 'Trip not found' });
    }

    // Revert employee stats
    await Employee.findByIdAndUpdate(trip.employeeId, {
      $inc: {
        incentivesEarned: -trip.incentive,
        totalTrips: -1,
        totalDistance: -trip.distance
      }
    });

    // Revert vendor stats
    await Vendor.findByIdAndUpdate(trip.vendorId, {
      $inc: {
        totalTrips: -1,
        totalRevenue: -trip.cost
      }
    });

    res.json({ message: 'Trip deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get trips statistics
export const getTripStats = async (req, res) => {
  try {
    const { clientId, startDate, endDate } = req.query;
    
    const filter = {};
    if (clientId) filter.clientId = clientId;
    if (startDate && endDate) {
      filter.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }

    const trips = await Trip.find(filter);

    const stats = {
      totalTrips: trips.length,
      totalRevenue: trips.reduce((sum, t) => sum + (t.cost || 0), 0),
      totalDistance: trips.reduce((sum, t) => sum + t.distance, 0),
      totalIncentives: trips.reduce((sum, t) => sum + (t.incentive || 0), 0),
      averageCost: trips.length > 0 ? trips.reduce((sum, t) => sum + (t.cost || 0), 0) / trips.length : 0,
      averageDistance: trips.length > 0 ? trips.reduce((sum, t) => sum + t.distance, 0) / trips.length : 0
    };

    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
