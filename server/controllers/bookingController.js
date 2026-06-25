const Booking = require('../models/MyBookingSchema');
const Car = require('../models/CarSchema');

exports.bookRide = async (req, res) => {
  try {
    const { carId, pickup, dropoff, distance, date, time } = req.body;

    const car = await Car.findById(carId);
    if (!car) return res.status(404).json({ message: 'Car not found' });
    if (!car.available) return res.status(400).json({ message: 'This cab is not available' });

    const fare = Math.round(parseFloat(distance) * car.pricePerKm * 100) / 100;

    const booking = await Booking.create({
      user: req.user._id,
      car: carId,
      pickup,
      dropoff,
      distance: parseFloat(distance),
      fare,
      date: date || '',
      time: time || '',
      status: 'confirmed',
    });

    await booking.populate([
      { path: 'user', select: 'name email' },
      { path: 'car', select: 'name type driverName' },
    ]);

    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getUserBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate('car', 'name type image pricePerKm driverName driverPhone')
      .sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('user', 'name email phone')
      .populate('car', 'name type image driverName driverPhone pricePerKm');
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    if (booking.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to cancel this booking' });
    }
    if (['completed', 'started'].includes(booking.status)) {
      return res.status(400).json({ message: 'Cannot cancel an active or completed booking' });
    }
    booking.status = 'cancelled';
    await booking.save();
    res.json({ message: 'Booking cancelled successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
