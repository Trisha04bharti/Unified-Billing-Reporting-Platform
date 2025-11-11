import mongoose from 'mongoose';

const billingRecordSchema = new mongoose.Schema({
  vendorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Vendor',
    required: true
  },
  clientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Client',
    required: true
  },
  billingPeriod: {
    startDate: {
      type: Date,
      required: true
    },
    endDate: {
      type: Date,
      required: true
    }
  },
  totalTrips: {
    type: Number,
    default: 0
  },
  totalDistance: {
    type: Number,
    default: 0
  },
  billingModel: {
    type: String,
    enum: ['package', 'trip', 'hybrid']
  },
  breakdown: {
    baseAmount: { type: Number, default: 0 },
    tripCost: { type: Number, default: 0 },
    kmCost: { type: Number, default: 0 },
    packageRate: { type: Number, default: 0 },
    extraTrips: { type: Number, default: 0 },
    extraTripCost: { type: Number, default: 0 }
  },
  totalAmount: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'paid'],
    default: 'pending'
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

export default mongoose.model('BillingRecord', billingRecordSchema);
