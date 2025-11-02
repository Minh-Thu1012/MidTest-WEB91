const express = require('express');
const dotenv = require('dotenv');
dotenv.config();

const connectDB = require('./config/database');
const userRoutes = require('./routes/userRoutes');
const postRoutes = require('./routes/postRoutes');

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/users', userRoutes);
app.use('/posts', postRoutes);

app.get('/', (req, res) => {
  res.json({
    message: 'Midtest Web91 API',
    endpoints: {
      register: 'POST /users/register',
      login: 'POST /users/login',
      createPost: 'POST /posts?apiKey=...',
      updatePost: 'PUT /posts/:id?apiKey=...'
    }
  });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: 'Lỗi server', error: err.message });
});

app.use((req, res) => {
  res.status(404).json({ success: false, message: 'API endpoint không tồn tại' });
});

const PORT = process.env.PORT || 3000;

async function start() {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`🚀 Server đang chạy tại http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('❌ Mongo connect failed:', err.message);
    process.exit(1);
  }
}

start();

module.exports = app;