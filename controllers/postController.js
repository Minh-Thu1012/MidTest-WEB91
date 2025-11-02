const Post = require('../models/Post');
const User = require('../models/User');

const createPost = async (req, res) => {
  try {
    const { content } = req.body;
    const userId = req.user.userId;

    if (!content || content.trim() === '') {
      return res.status(400).json({
        success: false,
        message: 'Nội dung bài post là bắt buộc',
      });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Người dùng không tồn tại',
      });
    }

    const post = await Post.create({
      userId,
      content: content.trim(),
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    res.status(201).json({
      success: true,
      message: 'Tạo bài post thành công',
      data: post,
    });
  } catch (error) {
    console.error('Error in createPost:', error);

    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: 'Lỗi validation',
        errors,
      });
    }

    res.status(500).json({
      success: false,
      message: 'Lỗi server khi tạo bài post',
      error: error.message,
    });
  }
};

const updatePost = async (req, res) => {
  try {
    const { id } = req.params;
    const { content } = req.body;
    const userId = req.user.userId;

    if (!content || content.trim() === '') {
      return res.status(400).json({
        success: false,
        message: 'Nội dung bài post là bắt buộc',
      });
    }

    const post = await Post.findById(id);
    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Bài post không tồn tại',
      });
    }

    if (post.userId !== userId) {
      return res.status(403).json({
        success: false,
        message: 'Bạn không có quyền cập nhật bài post này',
      });
    }

    post.content = content.trim();
    post.updatedAt = new Date();
    await post.save();

    res.status(200).json({
      success: true,
      message: 'Cập nhật bài post thành công',
      data: post,
    });
  } catch (error) {
    console.error('Error in updatePost:', error);

    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'ID bài post không hợp lệ',
      });
    }

    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: 'Lỗi validation',
        errors,
      });
    }

    res.status(500).json({
      success: false,
      message: 'Lỗi server khi cập nhật bài post',
      error: error.message,
    });
  }
};

module.exports = {
  createPost,
  updatePost,
};