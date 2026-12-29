// the following 3 packages are needed in order for cloudinary to run
const cloudinary = require("cloudinary").v2;
const env = require("../config/env");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const multer = require("multer");

// your three cloudinary keys will be passed here from your .env file
cloudinary.config({
  cloud_name: env.cloudinary.cloudName,
  api_key: env.cloudinary.apiKey,
  api_secret: env.cloudinary.apiSecret,
});

const storage = new CloudinaryStorage({
  cloudinary,
  folder: "plantastic", // The name of the folder in cloudinary . You can name this whatever you want
  allowedFormats: ["jpg", "png"],
  // params: { resource_type: 'raw' }, => add this is in case you want to upload other type of files, not just images
  filename: function (req, res, cb) {
    cb(null, res.originalname); // The file on cloudinary will have the same name as the original file name
  },
});

module.exports = multer({ storage });
