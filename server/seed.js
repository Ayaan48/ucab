const mongoose = require('mongoose');
const Admin = require('./models/AdminSchema');
const Car = require('./models/CarSchema');
require('dotenv').config();

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB');

  await Admin.deleteMany({});
  await Car.deleteMany({});

  await Admin.create({ name: 'Admin User', email: 'admin@ucab.com', password: 'admin123' });

  await Car.insertMany([
    { name: 'Toyota Yaris',    model: '2022', type: 'Mini',    pricePerKm: 1.2, capacity: 4, plateNumber: 'ABC-001', driverName: 'Ali Hassan',   driverPhone: '+923001234567', available: true },
    { name: 'Honda Civic',     model: '2023', type: 'Sedan',   pricePerKm: 1.8, capacity: 4, plateNumber: 'XYZ-002', driverName: 'Ahmed Raza',   driverPhone: '+923001234568', available: true },
    { name: 'Toyota Fortuner', model: '2023', type: 'SUV',     pricePerKm: 2.5, capacity: 7, plateNumber: 'LMN-003', driverName: 'Usman Khan',   driverPhone: '+923001234569', available: true },
    { name: 'BMW 5 Series',    model: '2024', type: 'Premium', pricePerKm: 3.5, capacity: 4, plateNumber: 'BMW-004', driverName: 'Farhan Ali',   driverPhone: '+923001234570', available: true },
    { name: 'Suzuki Alto',     model: '2022', type: 'Mini',    pricePerKm: 1.0, capacity: 4, plateNumber: 'SZK-005', driverName: 'Bilal Ahmed',  driverPhone: '+923001234571', available: true },
  ]);

  console.log('Seed complete!');
  console.log('Admin login -> admin@ucab.com / admin123');
  mongoose.disconnect();
}

seed().catch(console.error);
