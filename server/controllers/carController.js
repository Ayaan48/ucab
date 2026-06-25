const Car = require('../models/CarSchema');

exports.getAllCars = async (req, res) => {
  try {
    const cars = await Car.find().sort({ createdAt: -1 });
    res.json(cars);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAvailableCars = async (req, res) => {
  try {
    const cars = await Car.find({ available: true }).sort({ createdAt: -1 });
    res.json(cars);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getCarById = async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);
    if (!car) return res.status(404).json({ message: 'Car not found' });
    res.json(car);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createCar = async (req, res) => {
  try {
    const { name, model, type, pricePerKm, capacity, plateNumber, driverName, driverPhone, description } = req.body;
    const image = req.file ? req.file.path.replace(/\\/g, '/') : '';
    const car = await Car.create({ name, model, type, pricePerKm, capacity, plateNumber, driverName, driverPhone, description, image });
    res.status(201).json(car);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateCar = async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);
    if (!car) return res.status(404).json({ message: 'Car not found' });
    const fields = ['name', 'model', 'type', 'pricePerKm', 'capacity', 'plateNumber', 'driverName', 'driverPhone', 'description', 'available'];
    fields.forEach((f) => { if (req.body[f] !== undefined) car[f] = req.body[f]; });
    if (req.file) car.image = req.file.path.replace(/\\/g, '/');
    const updated = await car.save();
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteCar = async (req, res) => {
  try {
    const car = await Car.findByIdAndDelete(req.params.id);
    if (!car) return res.status(404).json({ message: 'Car not found' });
    res.json({ message: 'Car deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
