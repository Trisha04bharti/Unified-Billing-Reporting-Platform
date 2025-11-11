import Vendor from '../models/Vendor.js';
import Trip from '../models/Trip.js';

export class BillingService {
  async calculateVendorBilling(vendorId, startDate, endDate) {
    const trips = await Trip.find({
      vendorId,
      date: {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      }
    });

    const vendor = await Vendor.findById(vendorId);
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
    }

    return {
      vendor: vendor.name,
      billingModel: vendor.billingModel,
      period: { startDate, endDate },
      tripCount,
      totalKm,
      breakdown,
      totalBilling
    };
  }

  async generateMonthlyReport(clientId) {
    const trips = await Trip.find({ clientId }).populate('vendorId');

    const monthlyData = {};
    trips.forEach(trip => {
      const month = trip.date.toISOString().split('T').substring(0, 7);
      if (!monthlyData[month]) {
        monthlyData[month] = { trips: 0, revenue: 0, distance: 0 };
      }
      monthlyData[month].trips++;
      monthlyData[month].revenue += trip.cost || 0;
      monthlyData[month].distance += trip.distance;
    });

    return Object.keys(monthlyData)
      .map(month => ({ month, ...monthlyData[month] }))
      .sort((a, b) => b.month.localeCompare(a.month));
  }
}

export default new BillingService();
