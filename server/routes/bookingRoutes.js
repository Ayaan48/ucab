const express = require('express');
const router = express.Router();
const { bookRide, getUserBookings, getBookingById, cancelBooking } = require('../controllers/bookingController');
const { protect } = require('../middlewares/authMiddleware');

router.post('/book', protect, bookRide);
router.get('/mybookings', protect, getUserBookings);
router.get('/:id', protect, getBookingById);
router.delete('/:id', protect, cancelBooking);

module.exports = router;
