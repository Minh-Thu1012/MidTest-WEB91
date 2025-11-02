const express = require('express');
const router = express.Router();
const { createPost, updatePost } = require('../controllers/postController');
const authenticateApiKey = require('../middleware/auth');

router.post('/', authenticateApiKey, createPost);
router.put('/:id', authenticateApiKey, updatePost);

module.exports = router;