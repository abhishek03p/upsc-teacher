const ocrService = require('../services/ocrService');

const uploadImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No image file provided' });
    }

    const userId = req.user.id;
    const fileBuffer = req.file.buffer;
    const fileName = req.file.originalname;

    // Extract text using OCR
    const extractedText = await ocrService.extractTextFromImage(fileBuffer);

    // TODO: Upload image to Supabase Storage (optional)
    // const imageUrl = await supabaseService.uploadImageFile(userId, fileBuffer, fileName);

    res.json({
      fileName,
      extractedText,
      // imageUrl: imageUrl (if storage is implemented)
    });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  uploadImage
};
