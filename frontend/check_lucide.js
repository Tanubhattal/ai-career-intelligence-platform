const fs = require('fs');
const path = require('path');
const lucide = require('lucide-react');

function checkDir(dir) {
  fs.readdirSync(dir).forEach(f => {
    const p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) {
      checkDir(p);
    } else if (p.endsWith('.js')) {
      const content = fs.readFileSync(p, 'utf8');
      const matches = content.matchAll(/import\s+\{([^}]+)\}\s+from\s+['"]lucide-react['"]/g);
      for (const match of matches) {
        match[1].split(',').map(s => s.trim()).filter(Boolean).forEach(icon => {
          const name = icon.split(/\s+as\s+/)[0].trim();
          if (typeof lucide[name] === 'undefined') {
            console.log('UNDEFINED ICON:', name, 'in file:', p);
          }
        });
      }
    }
  });
}

checkDir('./src');
