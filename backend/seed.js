const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Product = require('./models/Product');

async function seedData() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/quickmart');

    const existingUser = await User.findOne({ username: 'admin' });
    if (!existingUser) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash('admin123', salt);
      const user = new User({
        username: 'admin',
        password: hashedPassword,
        role: 'admin'
      });
      await user.save();
      console.log('Default user created: admin / admin123');
    }

    const existingProducts = await Product.countDocuments();
    if (existingProducts === 0) {
      const products = [
        { name: 'Coca Cola 330ml', barcode: '123456789', price: 10000, cost: 8000, stock: 50, category: 'Đồ uống' },
        { name: 'Bánh mì sandwich', barcode: '987654321', price: 25000, cost: 20000, stock: 20, category: 'Đồ ăn' },
        { name: 'Thuốc lá 555', barcode: '555666777', price: 35000, cost: 30000, stock: 10, category: 'Thuốc lá' },
        { name: 'Kẹo cao su', barcode: '111222333', price: 5000, cost: 3000, stock: 100, category: 'Kẹo' },
        { name: 'Nước khoáng', barcode: '444555666', price: 8000, cost: 5000, stock: 30, category: 'Đồ uống' }
      ];

      await Product.insertMany(products);
      console.log('Sample products created');
    }

    console.log('Seeding completed');
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
}

seedData();