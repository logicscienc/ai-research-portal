const multer = require("multer");

// store file in memory 
const storage = multer.memoryStorage();

// Allow only PDF files
const fileFilter = (req, file, cb) => {
    if(file.mimetype === "application/pdf")
    {
        cb(null, true);
    }
    else {
        cb(new Error("Only PDF files are allowed"), false);
    }
};


const upload = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 20*1024*1024,
    },
});

module.exports = upload;