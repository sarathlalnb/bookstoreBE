const multer = require("multer");

const storage = multer.diskStorage({
  // storage
  // - destination :- tto specify the folder location
  // - fileName :- to provide new name to that file
  destination: (req, file, cb) => {
    cb(null, "./uploads");
  },
  filename: (req, file, cb) => {
    let date = Date.now();
    cb(null, `bookstore-${date}-${file.originalname}`);
  },
});

const FileFilter = (req, file, cb) => {
  if (
    file.mimetype == "image/png" ||
    file.mimetype == "image/jpeg" ||
    file.mimetype == "image/jpg"
  ) {
    cb(null, true);
  } else {
    cb(null, false);
  }
};

// file filter

const multerConfig = multer({ storage, FileFilter });

module.exports = multerConfig;
