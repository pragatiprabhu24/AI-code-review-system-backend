const simpleGit = require('simple-git');

const cloneRepo = async (repoUrl, localPath) => {
  const git = simpleGit();
  await git.clone(repoUrl, localPath);
};

module.exports = {
  cloneRepo
};
