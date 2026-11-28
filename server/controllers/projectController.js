
const projectService = require('../services/projectService');
const parserService = require('../services/parserService');

// Get all projects
function getProjects(req, res) {
  try {
    const projects = projectService.getAllProjects();

    res.status(200).json({
      success: true,
      count: projects.length,
      projects
    });
  } catch (error) {
    console.error('Get projects error:', error.message);

    res.status(500).json({
      success: false,
      message: 'Unable to load projects'
    });
  }
}

// Get project history
function getHistory(req, res) {
  try {
    const history = projectService.getHistory();

    res.status(200).json({
      success: true,
      count: history.length,
      history
    });
  } catch (error) {
    console.error('Get history error:', error.message);

    res.status(500).json({
      success: false,
      message: 'Unable to load history'
    });
  }
}
// Voice text samajhna (kuch save nahi hota)
function parseVoiceCommand(req, res) {
  const { text, context } = req.body || {};

  if (typeof text !== 'string' || !text.trim()) {
    return res.status(400).json({
      success: false,
      message: 'text is required'
    });
  }

  const result = parserService.resolveCommand(text, context || {});
  res.status(200).json({ success: true, ...result });
}
// Haan ke baad: asli update save karna
function createUpdate(req, res) {
  try {
    const result = projectService.applyUpdate(req.body || {});
    res.status(200).json({ success: true, ...result });
  } catch (error) {
    const code = error.statusCode || 500;
    if (code === 500) console.error('Update error:', error.message);
    res.status(code).json({
      success: false,
      message: code === 500 ? 'Unable to save update' : error.message
    });
  }
}
module.exports = {
  getProjects,
  getHistory,
  parseVoiceCommand,
  createUpdate
};
