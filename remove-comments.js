const fs = require('fs');
const path = require('path');

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory() && !file.includes('node_modules') && !file.includes('.git') && !file.includes('dist')) { 
      results = results.concat(walk(file));
    } else { 
      if ((file.endsWith('.js') || file.endsWith('.jsx') || file.endsWith('.css')) && !file.includes('node_modules')) {
        results.push(file);
      }
    }
  });
  return results;
}

const files = walk('./');
files.forEach(file => {
  if (file === 'remove-comments.js') return;
  const code = fs.readFileSync(file, 'utf8');
  try {
    // remove /* ... */
    let stripped = code.replace(/\/\*[\s\S]*?\*\//gm, '');
    
    // remove // ... (but be careful not to remove urls like http://)
    // we can use a lookbehind for `http:` or `https:` to prevent this, or just split by lines and replace.
    // A simpler regex: /(?<!https?:)\/\/.*$/gm
    stripped = stripped.replace(/(?<!https?:)\/\/.*$/gm, '');
    
    // remove empty lines
    const cleaned = stripped.replace(/^\s*[\r\n]/gm, '');

    fs.writeFileSync(file, cleaned);
  } catch (e) {
    console.error('Failed to strip comments from:', file, e);
  }
});
console.log('Comments removed.');
