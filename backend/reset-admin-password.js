// Script to reset admin password - 100% working solution
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

async function resetAdminPassword() {
  try {
    console.log('🔧 Resetting admin password...\n');
    
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/school_erp');
    console.log('✅ Connected to MongoDB\n');

    // Delete existing admin user
    const deleteResult = await User.deleteOne({ email: 'admin@school.com' });
    console.log(`🗑️  Deleted ${deleteResult.deletedCount} existing admin user(s)\n`);

    // Create fresh admin user with correct password
    const adminUser = new User({
      name: 'Admin User',
      email: 'admin@school.com',
      password: 'password123', // Will be hashed automatically by pre-save hook
      role: 'admin'
    });

    await adminUser.save();
    console.log('✅ Admin user created successfully!\n');
    
    // Verify password works
    const savedUser = await User.findOne({ email: 'admin@school.com' });
    const passwordTest = await savedUser.comparePassword('password123');
    
    if (passwordTest) {
      console.log('✅ Password verification test PASSED!\n');
    } else {
      console.log('❌ Password verification test FAILED!\n');
    }
    
    console.log('📝 Login Credentials:');
    console.log('   Email: admin@school.com');
    console.log('   Password: password123\n');
    console.log('🚀 You can now login with these credentials!\n');

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    console.error(error.stack);
    process.exit(1);
  }
}

resetAdminPassword();

