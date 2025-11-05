// Script to create a test admin user
// Run with: node create-user.js

require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

async function createUser() {
  try {
    console.log('🔧 Creating test admin user...\n');

    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/school_erp');
    console.log('✅ Connected to MongoDB\n');

    // Check if user already exists
    const existingUser = await User.findOne({ email: 'admin@school.com' });
    if (existingUser) {
      console.log('⚠️  User already exists with email: admin@school.com');
      console.log('   You can use this user to login:');
      console.log('   Email: admin@school.com');
      console.log('   Password: password123\n');
      
      // List all users
      const users = await User.find().select('name email role');
      console.log('📋 All users in database:');
      users.forEach(user => {
        console.log(`   - ${user.name} (${user.email}) - ${user.role}`);
      });
      
      await mongoose.connection.close();
      process.exit(0);
    }

    // Create new admin user
    // Password will be hashed automatically by the User model pre-save hook
    const adminUser = new User({
      name: 'Admin User',
      email: 'admin@school.com',
      password: 'password123', // Will be hashed automatically
      role: 'admin'
    });

    await adminUser.save();
    console.log('✅ Admin user created successfully!\n');
    console.log('📝 Login credentials:');
    console.log('   Email: admin@school.com');
    console.log('   Password: password123\n');
    console.log('🚀 You can now login with these credentials\n');

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('\n❌ Error creating user:', error.message);
    
    if (error.code === 11000) {
      console.error('   💡 User with this email already exists');
    }
    
    console.error('\n💡 Solutions:');
    console.error('   - Make sure MongoDB is running');
    console.error('   - Check .env file exists with MONGODB_URI');
    console.error('   - Verify database connection');
    
    process.exit(1);
  }
}

createUser();

