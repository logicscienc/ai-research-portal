const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload");
const {analyzeDocument} = require("../controllers/Analyze");


// POST route for document analysis
router.post(
    "/analyze",
    upload.single("file"),

    analyzeDocument
);

module.exports = router;