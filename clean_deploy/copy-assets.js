const fs = require('fs');
const path = require('path');

// Helper to copy directory recursively
function copyDir(src, dest) {
  if (!fs.existsSync(src)) {
    console.warn(`Warning: Source path ${src} does not exist. Skipping copy.`);
    return;
  }
  fs.mkdirSync(dest, { recursive: true });
  fs.cpSync(src, dest, { recursive: true, force: true });
  console.log(`Successfully copied ${src} to ${dest}`);
}

try {
  copyDir('.next/static', '.next/standalone/.next/static');
  copyDir('public', '.next/standalone/public');
  console.log('All build assets copied successfully!');
} catch (err) {
  console.error('Error copying build assets:', err);
  process.exit(1);
}
