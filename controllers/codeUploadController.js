const { cloneRepo } = require('../services/gitService');
const path = require('path');
const fs = require('fs');

const uploadRepo = async (req, res) => {
  const { repoUrl } = req.body;

  if (!repoUrl) {
    return res.status(400).json({ message: 'Repository URL is required' });
  }

  try {
    const projectName = path.basename(repoUrl, '.git');
    const projectPath = path.join(__dirname, '..', 'projects', projectName);

    // If folder already exists, delete it first (optional)
    if (fs.existsSync(projectPath)) {
      fs.rmSync(projectPath, { recursive: true, force: true });
    }

    await cloneRepo(repoUrl, projectPath);

    res.json({
      message: 'Repository cloned successfully',
      project: projectName,
      path: projectPath
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to clone repository', error: err.toString() });
  }
};

module.exports = {
  uploadRepo
};
