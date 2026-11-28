
const express = require('express');
const router = express.Router();

const projectController = require('../controllers/projectController');

// Get all projects
router.get('/projects', projectController.getProjects);

// Get project history
router.get('/history', projectController.getHistory);
// Voice command samajhna
router.post('/parse', projectController.parseVoiceCommand);
// Confirm hone ke baad update save karna
router.post('/updates', projectController.createUpdate);

module.exports = router;
