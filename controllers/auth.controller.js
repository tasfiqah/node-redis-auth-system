const { generateAccessToken, generateRefreshToken } = require('../utils/token');

const HARDCODED_USER = {
  username: 'student',
  password: '123456'
};

exports.welcomeAPI = (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to User Session API"
  });
};

exports.loginAPI = (req, res) => {
  const { username, password } = req.body;

  if (username !== HARDCODED_USER.username || password !== HARDCODED_USER.password) {
    return res.status(401).json({ success: false, message: 'Invalid username or password' });
  }

  const accessToken = generateAccessToken({ username: HARDCODED_USER.username });
  const refreshToken = generateRefreshToken({ username: HARDCODED_USER.username });

  res.cookie('refreshToken', refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
  });

  res.status(200).json({
    success: true,
    accessToken
  });
};

exports.logoutAPI = (req, res) => {
  res.clearCookie('refreshToken', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict'
  });

  res.status(200).json({
    success: true,
    message: "Logged out successfully."
  });
};