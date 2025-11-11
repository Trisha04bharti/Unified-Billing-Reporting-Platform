// services/tripService.js
const Trip = require('../models/Trip');
const BillingRecord = require('../models/BillingRecord');

exports.createTrip = async (tripData) => {
  // Save trip
  const trip = new Trip(tripData);
  await trip.save();
  // Additional logic: create billing record here if needed
  return trip;
};

exports.getTripsByVendor = async (vendorId) =>
  Trip.find({ vendor: vendorId });

exports.getTripsByEmployee = async (employeeId) =>
  Trip.find({ employee: employeeId });

exports.calculateDistance = (start, end) => {
  // Placeholder: calculate based on coordinates or addresses
  return Math.round(Math.random() * 20 + 5); // Dummy distance in km
};
