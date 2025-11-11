import Trip from '../models/Trip.js';
import BillingRecord from '../models/BillingRecord.js';
import Employee from '../models/Employee.js';
import Vendor from '../models/Vendor.js';

// Get client billing report
export const getClientBillingReport = async (req, res) => {
  try {
    const { clientId, startDate, endDate } = req.query;

    const filter = { clientId };
    if (startDate && endDate) {
      filter['billingPeriod.startDate'] = { $gte: new Date(startDate) };
      filter['billingPeriod.endDate'] = { $lte: new Date(endDate) };
    }

    const records = await BillingRecord.find(filter)
      .populate('vendorId', 'name')
      .sort({ 'billingPeriod.startDate': -1 });

    const summary = {
      totalRecords: records.length,
      totalAmount: records.reduce((sum, r) => sum + r.totalAmount, 0),
      records
    };

    res.json(summary);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get vendor billing report
export const getVendorBillingReport = async (req, res) => {
  try {
    const { vendorId } = req.params;
    const { startDate, endDate } = req.query;

    const filter = { vendorId };
    if (startDate && endDate) {
      filter.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }

    const trips = await Trip.find(filter).sort({ date: -1 });
    const vendor = await Vendor.findById(vendorId);

    const summary = {
      vendor: vendor.name,
      totalTrips: trips.length,
      totalDistance: trips.reduce((sum, t) => sum + t.distance, 0),
      totalCost: trips.reduce((sum, t) => sum + (t.cost || 0), 0),
      trips
    };

    res.json(summary);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get employee incentive report
export const getEmployeeIncentiveReport = async (req, res) => {
  try {
    const { employeeId } = req.params;
    const { startDate, endDate } = req.query;

    const filter = { employeeId };
    if (startDate && endDate) {
      filter.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }

    const trips = await Trip.find(filter).sort({ date: -1 });
    const employee = await Employee.findById(employeeId);

    const summary = {
      employee: employee.name,
      employeeCode: employee.employeeCode,
      totalTrips: trips.length,
      totalDistance: trips.reduce((sum, t) => sum + t.distance, 0),
      totalIncentives: trips.reduce((sum, t) => sum + (t.incentive || 0), 0),
      averageIncentivePerTrip: trips.length > 0 ? trips.reduce((sum, t) => sum + (t.incentive || 0), 0) / trips.length : 0,
      trips
    };

    res.json(summary);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get monthly analytics
export const getMonthlyAnalytics = async (req, res) => {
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

    const monthlyData = {};
    trips.forEach(trip => {
      const month = trip.date.toISOString().split('T').substring(0, 7);
      if (!monthlyData[month]) {
        monthlyData[month] = {
          month,
          trips: 0,
          revenue: 0,
          distance: 0,
          incentives: 0
        };
      }
      monthlyData[month].trips++;
      monthlyData[month].revenue += trip.cost || 0;
      monthlyData[month].distance += trip.distance;
      monthlyData[month].incentives += trip.incentive || 0;
    });

    const result = Object.values(monthlyData).sort((a, b) => a.month.localeCompare(b.month));

    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Export report
export const exportReport = async (req, res) => {
  try {
    const { type, format = 'json', clientId, vendorId, startDate, endDate } = req.query;

    let data = [];

    if (type === 'trips') {
      const filter = {};
      if (clientId) filter.clientId = clientId;
      if (vendorId) filter.vendorId = vendorId;
      if (startDate && endDate) {
        filter.date = {
          $gte: new Date(startDate),
          $lte: new Date(endDate)
        };
      }
      data = await Trip.find(filter).populate('clientId vendorId employeeId');
    } else if (type === 'billing') {
      const filter = {};
      if (clientId) filter.clientId = clientId;
      if (vendorId) filter.vendorId = vendorId;
      data = await BillingRecord.find(filter).populate('vendorId');
    }

    if (format === 'json') {
      res.json(data);
    } else if (format === 'csv') {
      // Convert to CSV
      const csv = convertToCSV(data);
      res.setHeader('Content-Type', 'text/csv');
      res.setHeader('Content-Disposition', 'attachment; filename="report.csv"');
      res.send(csv);
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Helper function to convert to CSV
const convertToCSV = (data) => {
  if (!data || data.length === 0) return '';

  const keys = Object.keys(data);
  const header = keys.join(',');
  const rows = data.map(item =>
    keys.map(key => {
      const value = item[key];
      if (typeof value === 'string' && value.includes(',')) {
        return `"${value}"`;
      }
      return value;
    }).join(',')
  );

  return [header, ...rows].join('\n');
};
