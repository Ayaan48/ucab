const express = require('express');
const router = express.Router();
const { getAllCars, getAvailableCars, getCarById, createCar, updateCar, deleteCar } = require('../controllers/carController');
const { adminProtect } = require('../middlewares/authMiddleware');
const upload = require('../middlewares/multer');

router.get('/', getAvailableCars);
router.get('/all', adminProtect, getAllCars);
router.get('/:id', getCarById);
router.post('/', adminProtect, upload.single('image'), createCar);
router.put('/:id', adminProtect, upload.single('image'), updateCar);
router.delete('/:id', adminProtect, deleteCar);

module.exports = router;
