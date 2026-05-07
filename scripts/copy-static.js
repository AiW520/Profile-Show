const fs = require('fs');
const path = require('path');

function copyDir(src, dest) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });
  const items = fs.readdirSync(src);
  for (const item of items) {
    const srcPath = path.join(src, item);
    const destPath = path.join(dest, item);
    const stat = fs.statSync(srcPath);
    if (stat.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

const root = process.cwd();
const out = path.join(root, 'out');

console.log('Copying 静态资源 to out/ ...');
copyDir(path.join(root, '背景'), path.join(out, '背景'));
copyDir(path.join(root, '证书'), path.join(out, '证书'));
console.log('Done.');
