const fs = require('fs');
const path = require('path');

const base = __dirname;

// Map staging files to their destinations
const filesToCopy = {
  '_files/demoData.txt':      'src/data/demoData.js',
  '_files/Sidebar.txt':       'src/components/Sidebar.js',
  '_files/Header.txt':        'src/components/Header.js',
  '_files/SourcingView.txt':  'src/components/SourcingView.js',
  '_files/ReportsView.txt':   'src/components/ReportsView.js',
  '_files/App.txt':           'src/App.js',
  '_files/index_css.txt':     'src/index.css',
  '_files/index_js.txt':      'src/index.js',
};

// Delete unused empty files
const toDelete = [
  'src/components/KPICard.js',
  'src/components/OverviewView.js',
  'src/components/RecruitmentView.js',
];

for (const [src, dest] of Object.entries(filesToCopy)) {
  const srcPath = path.join(base, src);
  const destPath = path.join(base, dest);
  
  // Delete destination first if it exists
  if (fs.existsSync(destPath)) {
    fs.unlinkSync(destPath);
    console.log('Deleted: ' + dest);
  }
  
  const content = fs.readFileSync(srcPath, 'utf-8');
  fs.writeFileSync(destPath, content, 'utf-8');
  const stats = fs.statSync(destPath);
  console.log('Wrote: ' + dest + ' (' + stats.size + ' bytes)');
}

for (const f of toDelete) {
  const fp = path.join(base, f);
  if (fs.existsSync(fp)) {
    fs.unlinkSync(fp);
    console.log('Removed unused: ' + f);
  }
}

console.log('\nAll done! All files deployed successfully.');
