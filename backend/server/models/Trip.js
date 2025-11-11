import mongoose from 'mongoose';

const tripSchema = new mongoose.Schema({
  clientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Client',
    required: [true, 'Client is required']
  },
  vendorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Vendor',
    required: [true, 'Vendor is required']
  },
  employeeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Employee',
    required: [true, 'Employee is required']
  },
  date: {
    type: Date,
    required: [true, 'Trip date is required']
  },
  distance: {
    type: Number,
    required: [true, 'Distance is required'],
    min: [0, 'Distance cannot be negative']
  },
  duration: {
    type: Number,
    default: 0
  },
  startLocation: {
    type: String,
    default: ''
  },
  endLocation: {
    type: String,
    default: ''
  },
  cost: {
    type: Number,
    default: 0
  },
  incentive: {
    type: Number,
    default: 0
  },
  status: {
    type: String,
    enum: ['pending', 'completed', 'cancelled'],
    default: 'completed'
  },
  remarks: {
    type: String,
    default: ''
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

// Index for faster queries
tripSchema.index({ clientId: 1, date: -1 });
tripSchema.index({ vendorId: 1, date: -1 });
tripSchema.index({ employeeId: 1, date: -1 });

export default mongoose.model('Trip', tripSchema);
