const bcrypt = require('bcrypt');
const User = require('../Models/users');
const jwt = require('jsonwebtoken');

const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // 1. Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({
        message: 'User already exists with this email',
        success: false,
      });
    }

    // 2. Hash the password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // 3. Create and save the new user
    const newUser = new User({
      name,
      email,
      password: hashedPassword,
    });
    await newUser.save();

    res.status(201).json({
      message: 'Signup successful',
      success: true,
    });
  } catch (err) {
    console.error('Signup error:', err);
    res.status(500).json({
      message: 'Internal server error',
      success: false,
    });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Check if user already exists
    const existingUser = await User.findOne({ email });
    const errorMsg = 'Email or password is wrong';
    if (!existingUser) {
      return res.status(403).json({
        message: errorMsg,
        success: false,
      });
    }

    const isPassEqual = await bcrypt.compare(password,existingUser.password);
    if(!isPassEqual){
        return res.status(403).json({
            message: errorMsg,
            success: false,
          });
        }     
    
        const JwtToken = jwt.sign(
            {email:existingUser.email,_id:existingUser._id},
            process.env.JWT_SECRET,
            {expiresIn:'24h'}
        )

    res.status(200).json({
      message: 'Login successful',
      success: true,
      JwtToken,
      email,
      name:existingUser.name
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({
      message: 'Internal server error',
      success: false,
    });
  }
};

module.exports = { signup , login };












