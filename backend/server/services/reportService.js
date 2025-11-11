// services/reportService.js
const Trip = require('../models/Trip');
const BillingRecord = require('../models/BillingRecord');

exports.generateMonthlyReport = async (month, year) => {
  // Example aggregation: Summarize trips and billing per month
  return Trip.aggregate([
    {
      $match: {
        date: {
          $gte: new Date(year, month - 1, 1),
          $lt: new Date(year, month, 1)
        }
      }
    },
    {
      $group: {
        _id: "$vendor",
        totalTrips: { $sum: 1 },
        totalRevenue: { $sum: "$billingAmount" }
      }
    }
  ]);
};
