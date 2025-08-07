const express = require('express');
const router = express.Router();
const { uploadRepo } = require('../controllers/codeUploadController');

// POST /api/code/upload-repo
router.post('/upload-repo', uploadRepo);

module.exports = router;
