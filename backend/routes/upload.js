const express = require('express');
const multer = require('multer');
const uploadController = require('../controllers/uploadController');
const { verifyAuth } = require('../utils/auth');

const router = express.Router();
const upload = multer({ 
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  }
});

// POST /api/upload - Upload image and extract text
router.post('/', verifyAuth, upload.single('image'), uploadController.uploadImage);

module.exports = router;
