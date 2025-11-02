const User = require('../models/User');
const ApiKey = require('../models/ApiKey');
const generateApiKey = require('../utils/generateApiKey');

const register = async (req, res) => {
  try {
    const { userName, email, password } = req.body;

    if (!userName || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Vui lòng cung cấp đầy đủ thông tin: userName, email, password',
      });
    }

    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'Email đã được sử dụng. Vui lòng chọn email khác.',
      });
    }

    const user = await User.create({
      userName,
      email: email.toLowerCase(),
      password,
    });

    const userResponse = {
      _id: user._id,
      userName: user.userName,
      email: user.email,
      createdAt: user.createdAt,
    };

    res.status(201).json({
      success: true,
      message: 'Đăng ký thành công',
      data: userResponse,
    });
  } catch (error) {
    console.error('Error in register:', error);

    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: 'Lỗi validation',
        errors,
      });
    }

    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'Email đã được sử dụng. Vui lòng chọn email khác.',
      });
    }

    res.status(500).json({
      success: false,
      message: 'Lỗi server khi đăng ký',
      error: error.message,
    });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Vui lòng cung cấp đầy đủ email và password',
      });
    }

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Email hoặc mật khẩu không đúng',
      });
    }

    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Email hoặc mật khẩu không đúng',
      });
    }

    const apiKeyValue = generateApiKey(user._id.toString(), user.email);

    await ApiKey.findOneAndUpdate(
      { userId: user._id.toString() },
      {
        userId: user._id.toString(),
        email: user.email,
        apiKey: apiKeyValue,
        createdAt: new Date(),
      },
      {
        upsert: true,
        new: true,
      }
    );

    res.status(200).json({
      success: true,
      message: 'Đăng nhập thành công',
      data: {
        userId: user._id,
        userName: user.userName,
        email: user.email,
        apiKey: apiKeyValue,
      },
    });
  } catch (error) {
    console.error('Error in login:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi server khi đăng nhập',
      error: error.message,
    });
  }
};

module.exports = {
  register,
  login,
};