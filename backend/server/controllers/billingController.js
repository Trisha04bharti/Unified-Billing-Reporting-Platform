import Trip from '../models/Trip.js';
import Vendor from '../models/Vendor.js';
import BillingRecord from '../models/BillingRecord.js';

// Calculate vendor billing
export const calculateVendorBilling = async (req, res) => {
  try {
    const { vendorId, startDate, endDate } = req.body;

    if (!vendorId || !startDate || !endDate) {
      return res.status(400).json({ error: 'Vendor ID and date range required' });
    }

    const trips = await Trip.find({
      vendorId,
      date: {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      }
    });

    const vendor = await Vendor.findById(vendorId);

    if (!vendor) {
      return res.status(404).json({ error: 'Vendor not found' });
    }

    const tripCount = trips.length;
    const totalKm = trips.reduce((sum, t) => sum + t.distance, 0);
    let totalBilling = 0;
    let breakdown = {};

    switch (vendor.billingModel) {
      case 'package':
        const extraTrips = Math.max(0, tripCount - vendor.tripsIncluded);
        breakdown = {
          packageRate: vendor.packageRate,
          extraTrips,
          extraTripCost: extraTrips * vendor.extraTripRate
        };
        totalBilling = vendor.packageRate + breakdown.extraTripCost;
        break;

      case 'trip':
        breakdown = {
          tripCost: tripCount * vendor.perTripRate,
          kmCost: totalKm * vendor.perKmRate
        };
        totalBilling = breakdown.tripCost + breakdown.kmCost;
        break;

      case 'hybrid':
        breakdown = {
          baseAmount: vendor.baseAmount,
          tripCost: tripCount * vendor.perTripRate,
          kmCost: totalKm * vendor.perKmRate
        };
        totalBilling = breakdown.baseAmount + breakdown.tripCost + breakdown.kmCost;
        break;

      default:
        return res.status(400).json({ error: 'Invalid billing model' });
    }

    // Create billing record
    const billingRecord = await BillingRecord.create({
      vendorId,
      clientId: vendor.clientId,
      billingPeriod: { startDate, endDate },
      totalTrips: tripCount,
      totalDistance: totalKm,
      billingModel: vendor.billingModel,
      breakdown,
      totalAmount: totalBilling,
      status: 'pending'
    });

    res.json({
      vendor: vendor.name,
      billingModel: vendor.billingModel,
      period: { startDate, endDate },
      tripCount,
      totalKm,
      breakdown,
      totalBilling,
      billingRecordId: billingRecord._id
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get billing history
export const getBillingHistory = async (req, res) => {
  try {
    const { vendorId } = req.params;
    const { page = 1, limit = 10 } = req.query;

    const total = await BillingRecord.countDocuments({ vendorId });
    const records = await BillingRecord.find({ vendorId })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    res.json({
      records,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit)
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get billing summary
export const getBillingSummary = async (req, res) => {
  try {
    const { clientId } = req.params;

    const records = await BillingRecord.find({ clientId });

    const summary = {
      totalBillings: records.length,
      totalAmount: records.reduce((sum, r) => sum + r.totalAmount, 0),
      pendingAmount: records
        .filter(r => r.status === 'pending')
        .reduce((sum, r) => sum + r.totalAmount, 0),
      paidAmount: records
        .filter(r => r.status === 'paid')
        .reduce((sum, r) => sum + r.totalAmount, 0),
      byStatus: {
        pending: records.filter(r => r.status === 'pending').length,
        approved: records.filter(r => r.status === 'approved').length,
        paid: records.filter(r => r.status === 'paid').length
      }
    };

    res.json(summary);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
