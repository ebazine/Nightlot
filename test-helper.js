const { JSDOM } = require('jsdom');
const fs = require('fs');
const html = fs.readFileSync('./math-game-v12.html', 'utf8');

function setupDom() {
  const dom = new JSDOM(html, { runScripts: "dangerously" });
  return dom;
}

module.exports = { setupDom };
