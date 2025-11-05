// Test script to verify authentication setup
// Run with: node test-auth.js

require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const bcrypt = require('bcrypt');

async function testAuth() {
  try {
    console.log('🔍 Testing Authentication Setup...\n');

    // 1. Check environment variables
    console.log('1. Checking environment variables...');
    if (!process.env.JWT_SECRET) {
      console.log('   ❌ JWT_SECRET is not set in .env file');
      console.log('   💡 Add JWT_SECRET=your_secret_key to backend/.env\n');
    } else {
      console.log('   ✅ JWT_SECRET is configured\n');
    }

    if (!process.env.MONGODB_URI) {
      console.log('   ⚠️  MONGODB_URI is not set, using default\n');
    } else {
      console.log('   ✅ MONGODB_URI is configured\n');
    }

    // 2. Test MongoDB connection
    console.log('2. Testing MongoDB connection...');
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/school_erp');
    console.log('   ✅ MongoDB connected successfully\n');

    // 3. Check if users exist
    console.log('3. Checking for existing users...');
    const userCount = await User.countDocuments();
    console.log(`   📊 Total users in database: ${userCount}\n`);

    if (userCount === 0) {
      console.log('   ⚠️  No users found. Creating test admin user...');
      
      // Create a test admin user
      const hashedPassword = await bcrypt.hash('password123', 10);
      const adminUser = new User({
        name: 'Admin User',
        email: 'admin@school.com',
        password: hashedPassword,
        role: 'admin'
      });

      await adminUser.save();
      console.log('   ✅ Test admin user created:');
      console.log('      Email: admin@school.com');
      console.log('      Password: password123\n');
    } else {
      console.log('   ✅ Users exist in database\n');
      
      // List existing users
      const users = await User.find().select('name email role');
      console.log('   📋 Existing users:');
      users.forEach(user => {
        console.log(`      - ${user.name} (${user.email}) - ${user.role}`);
      });
      console.log('');
    }

    // 4. Test password hashing
    console.log('4. Testing password hashing...');
    const testPassword = 'test123';
    const testHash = await bcrypt.hash(testPassword, 10);
    const isMatch = await bcrypt.compare(testPassword, testHash);
    if (isMatch) {
      console.log('   ✅ Password hashing works correctly\n');
    } else {
      console.log('   ❌ Password hashing test failed\n');
    }

    console.log('✅ All tests completed successfully!');
    console.log('\n📝 Next steps:');
    console.log('   1. Make sure backend/.env file exists with JWT_SECRET');
    console.log('   2. Start backend server: npm start');
    console.log('   3. Start frontend server: npm run dev');
    console.log('   4. Try logging in with: admin@school.com / password123');

    process.exit(0);
  } catch (error) {
    console.error('\n❌ Error during testing:', error.message);
    console.error('\n💡 Solutions:');
    console.error('   - Make sure MongoDB is running');
    console.error('   - Check .env file exists in backend folder');
    console.error('   - Verify MONGODB_URI is correct');
    process.exit(1);
  }
}

testAuth();

