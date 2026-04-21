const Tesseract = require('tesseract.js');

const extractTextFromImage = async (fileBuffer) => {
  try {
    console.log('Starting OCR process...');
    
    const result = await Tesseract.recognize(fileBuffer, 'eng');
    
    const extractedText = result.data.text.trim();
    
    if (!extractedText) {
      throw new Error('No text could be extracted from the image');
    }

    console.log('OCR completed successfully');
    
    return extractedText;
  } catch (error) {
    throw new Error(`OCR failed: ${error.message}`);
  }
};

module.exports = {
  extractTextFromImage
};
