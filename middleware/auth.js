const ApiKey = require('../models/ApiKey');

const authenticateApiKey = async (req, res, next) => {
  try {
    const apiKey = req.query.apiKey;

    if (!apiKey) {
      return res.status(401).json({
        success: false,
        message: 'ApiKey không được cung cấp. Vui lòng đăng nhập để lấy apiKey.',
      });
    }

    const apiKeyDoc = await ApiKey.findOne({ apiKey });

    if (!apiKeyDoc) {
      return res.status(401).json({
        success: false,
        message: 'ApiKey không hợp lệ hoặc không tồn tại.',
      });
    }

    req.user = {
      userId: apiKeyDoc.userId,
      email: apiKeyDoc.email,
    };

    next();
  } catch (error) {
    console.error('Error in authenticateApiKey:', error);
    return res.status(500).json({
      success: false,
      message: 'Lỗi xác thực apiKey.',
      error: error.message,
    });
  }
};

module.exports = authenticateApiKey;