const mongoose = require('mongoose');

const carSchema = new mongoose.Schema(
  {
    name:        { type: String, required: true },
    model:       { type: String, default: '' },
    type:        { type: String, enum: ['Mini', 'Sedan', 'SUV', 'Premium'], required: true },
    image:       { type: String, default: '' },
    pricePerKm:  { type: Number, required: true },
    capacity:    { type: Number, required: true },
    plateNumber: { type: String, default: '' },
    available:   { type: Boolean, default: true },
    driverName:  { type: String, default: '' },
    driverPhone: { type: String, default: '' },
    description: { type: String, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Car', carSchema);
