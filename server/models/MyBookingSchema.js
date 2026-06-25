const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
  {
    user:     { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    car:      { type: mongoose.Schema.Types.ObjectId, ref: 'Car',  required: true },
    pickup:   { type: String, required: true },
    dropoff:  { type: String, required: true },
    date:     { type: String, default: '' },
    time:     { type: String, default: '' },
    distance: { type: Number, required: true },
    fare:     { type: Number, required: true },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'started', 'completed', 'cancelled'],
      default: 'pending',
    },
    completedAt: { type: Date },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Booking', bookingSchema);
