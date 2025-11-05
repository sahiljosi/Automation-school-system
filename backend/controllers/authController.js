const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Student = require('../models/Student');
const Teacher = require('../models/Teacher');

// Generate JWT Token
const generateToken = (id) => {
  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET is not configured. Please set it in .env file');
  }
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

// Register User
exports.register = async (req, res) => {
  try {
    const { name, email, password, role, studentId, teacherId } = req.body;

    // Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists with this email' });
    }

    // Validate role-based IDs
    if (role === 'student' && studentId) {
      const student = await Student.findById(studentId);
      if (!student) {
        return res.status(400).json({ message: 'Student ID not found' });
      }
    }

    if (role === 'teacher' && teacherId) {
      const teacher = await Teacher.findById(teacherId);
      if (!teacher) {
        return res.status(400).json({ message: 'Teacher ID not found' });
      }
    }

    const user = new User({
      name,
      email,
      password,
      role,
      studentId: role === 'student' ? studentId : null,
      teacherId: role === 'teacher' ? teacherId : null
    });

    await user.save();

    const token = generateToken(user._id);

    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Login User
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    console.log('=== LOGIN ATTEMPT ===');
    console.log('Email received:', email);
    console.log('Password received:', password ? '***' : 'missing');

    // Validate input
    if (!email || !password) {
      console.log('Validation failed: Missing email or password');
      return res.status(400).json({ 
        success: false,
        message: 'Please provide email and password' 
      });
    }

    // Check if JWT_SECRET is configured
    if (!process.env.JWT_SECRET) {
      console.error('JWT_SECRET is not defined in environment variables');
      return res.status(500).json({ 
        success: false,
        message: 'Server configuration error. Please contact administrator.' 
      });
    }

    // Find user by email - try multiple ways
    const normalizedEmail = email.toLowerCase().trim();
    console.log('Normalized email:', normalizedEmail);
    
    // Try exact match first
    let user = await User.findOne({ email: normalizedEmail });
    
    // If not found, try case-insensitive search
    if (!user) {
      console.log('Exact match not found, trying case-insensitive search...');
      user = await User.findOne({ 
        email: { $regex: new RegExp(`^${normalizedEmail}$`, 'i') } 
      });
    }
    
    // If still not found, list all emails for debugging
    if (!user) {
      console.log('User not found. Checking all users in database...');
      const allUsers = await User.find().select('email');
      console.log('All emails in database:', allUsers.map(u => u.email));
      return res.status(401).json({ 
        success: false,
        message: `Invalid email or password. User not found with email: ${normalizedEmail}` 
      });
    }

    console.log('User found:', user.email, 'Role:', user.role);

    // Compare password
    console.log('Comparing password...');
    const isMatch = await user.comparePassword(password);
    console.log('Password match result:', isMatch);
    
    if (!isMatch) {
      console.log(`Password mismatch for user: ${user.email}`);
      return res.status(401).json({ 
        success: false,
        message: 'Invalid email or password. Please check your credentials.' 
      });
    }

    console.log('Password verified successfully!');

    // Generate token
    const token = generateToken(user._id);
    console.log('Token generated successfully');

    // Return success response
    console.log('Login successful for:', user.email);
    console.log('=== LOGIN SUCCESS ===\n');
    
    res.json({
      success: true,
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        studentId: user.studentId,
        teacherId: user.teacherId
      }
    });
  } catch (error) {
    console.error('=== LOGIN ERROR ===');
    console.error('Error:', error);
    console.error('Stack:', error.stack);
    console.error('==================\n');
    res.status(500).json({ 
      success: false,
      message: error.message || 'Internal server error' 
    });
  }
};

// Get Current User
exports.getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
      .select('-password')
      .populate('studentId', 'name class section rollNo')
      .populate('teacherId', 'name subject classes');

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

