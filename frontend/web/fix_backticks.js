const fs = require('fs');
const file = 'C:/lms/frontend/web/app/marketplace/page.tsx';
let content = fs.readFileSync(file, 'utf8');

const lines = content.split('\n');

for (let i = 5036; i < lines.length - 8; i++) {
  if (lines[i].includes('`') || lines[i].includes('$')) {
    lines[i] = lines[i].replace(/(?<!\\)`/g, '\\`');
    lines[i] = lines[i].replace(/(?<!\\)\$/g, '\\$');
  }
}

fs.writeFileSync(file, lines.join('\n'), 'utf8');
console.log('Fixed backticks and dollars!');
