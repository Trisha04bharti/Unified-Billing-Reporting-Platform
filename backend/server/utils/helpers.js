// utils/helpers.js

exports.calculateTripCost = (distance, model, rates) => {
    // Example calculation logic
    if (model === 'Package') return rates.packageFlat;
    if (model === 'Trip') return distance * rates.tripRate;
    if (model === 'Hybrid') return rates.packageFlat + distance * rates.tripRate * 0.5;
    return 0;
  };
  
  exports.formatDate = (date) =>
    date ? new Date(date).toISOString().split('T')[0] : '';
  
  exports.capitalize = (str) =>
    str.charAt(0).toUpperCase() + str.slice(1);
  