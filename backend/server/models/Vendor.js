import mongoose from 'mongoose';

const vendorSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Vendor name is required']
  },
  clientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Client',
    required: [true, 'Client is required']
  },
  billingModel: {
    type: String,
    enum: ['package', 'trip', 'hybrid'],
    required: [true, 'Billing model is required']
  },
  
  // Package Model Fields
  packageRate: {
    type: Number,
    default: 0
  },
  tripsIncluded: {
    type: Number,
    default: 0
  },
  extraTripRate: {
    type: Number,
    default: 0
  },
  
  // Trip-Based Model Fields
  perTripRate: {
    type: Number,
    default: 0
  },
  perKmRate: {
    type: Number,
    default: 0
  },
  
  // Hybrid Model Fields
  baseAmount: {
    type: Number,
    default: 0
  },
  
  isActive: {
    type: Boolean,
    default: true
  },
  totalTrips: {
    type: Number,
    default: 0
  },
  totalRevenue: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('Vendor', vendorSchema);
