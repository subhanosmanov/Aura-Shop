const multer = require('multer');

// Şəkilləri diskə yox, müvəqqəti yaddaşa (RAM) yazırıq
const storage = multer.memoryStorage();

// Yalnız şəkil fayllarına icazə vermək üçün filter
const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith('image/')) {
    cb(null, true);
  } else {
    cb(new Error('Yalnız şəkil faylları yüklənə bilər!'), false);
  }
};

const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 } // Maksimum 5MB
});

module.exports = upload;