// Script to check all users in database
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const bcrypt = require('bcrypt');

async function checkUsers() {
  try {
    console.log('🔍 Checking users in database...\n');
    
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/school_erp');
    console.log('✅ Connected to MongoDB\n');

    const users = await User.find().select('name email role createdAt');
    
    if (users.length === 0) {
      console.log('❌ No users found in database!\n');
      console.log('💡 Creating admin user...\n');
      
      const adminUser = new User({
        name: 'Admin User',
        email: 'admin@school.com',
        password: 'password123',
        role: 'admin'
      });
      
      await adminUser.save();
      console.log('✅ Admin user created!\n');
      console.log('📝 Login credentials:');
      console.log('   Email: admin@school.com');
      console.log('   Password: password123\n');
    } else {
      console.log(`📊 Found ${users.length} user(s):\n`);
      users.forEach((user, index) => {
        console.log(`${index + 1}. ${user.name}`);
        console.log(`   Email: ${user.email}`);
        console.log(`   Role: ${user.role}`);
        console.log(`   Created: ${user.createdAt}\n`);
      });
      
      // Test password for admin user
      const adminUser = await User.findOne({ email: 'admin@school.com' });
      if (adminUser) {
        console.log('🔐 Testing password for admin@school.com...');
        const testPassword = 'password123';
        const isMatch = await adminUser.comparePassword(testPassword);
        if (isMatch) {
          console.log('✅ Password "password123" is correct!\n');
        } else {
          console.log('❌ Password "password123" does NOT match!\n');
          console.log('💡 Recreating admin user with correct password...\n');
          
          // Delete old user
          await User.deleteOne({ email: 'admin@school.com' });
          
          // Create new user
          const newAdmin = new User({
            name: 'Admin User',
            email: 'admin@school.com',
            password: 'password123',
            role: 'admin'
          });
          
          await newAdmin.save();
          console.log('✅ Admin user recreated with correct password!\n');
        }
      }
    }
    
    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

checkUsers();

