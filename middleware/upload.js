const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname).toLowerCase());
  }
});

const fileFilter = (req, file, cb) => {
  // Only restrict video field — accept all image types without strict filtering
  if (file.fieldname === 'video') {
    const ext = path.extname(file.originalname).toLowerCase();
    const allowed = ['.mp4', '.webm', '.ogg', '.mov'];
    if (allowed.includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error("Only mp4, webm, ogg, mov videos are allowed"));
    }
  } else {
    // Accept any image — browser already restricts via accept="image/*"
    cb(null, true);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 50 * 1024 * 1024 }
});

module.exports = upload;
