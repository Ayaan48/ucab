const express = require('express');
const router = express.Router();
const {
  register,
  login,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  getAllBookings,
  updateBookingStatus,
  getDashboardStats,
} = require('../controllers/adminController');
const { adminProtect } = require('../middlewares/authMiddleware');

router.post('/register', register);
router.post('/login', login);

router.get('/stats', adminProtect, getDashboardStats);

router.get('/users', adminProtect, getAllUsers);
router.get('/users/:id', adminProtect, getUserById);
router.put('/users/:id', adminProtect, updateUser);
router.delete('/users/:id', adminProtect, deleteUser);

router.get('/bookings', adminProtect, getAllBookings);
router.put('/bookings/:id', adminProtect, updateBookingStatus);

module.exports = router;
