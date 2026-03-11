const fs = require('fs');
const path = require('path');

const base = __dirname;

const html = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="theme-color" content="#1e308a" />
    <meta name="description" content="COMRISE HR Dashboard" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
    <title>COMRISE Dashboard</title>
  </head>
  <body>
    <noscript>You need to enable JavaScript to run this app.</noscript>
    <div id="root"></div>
  </body>
</html>
`;

const destPath = path.join(base, 'public', 'index.html');
if (fs.existsSync(destPath)) fs.unlinkSync(destPath);
fs.writeFileSync(destPath, html, 'utf-8');
console.log('Wrote: public/index.html (' + fs.statSync(destPath).size + ' bytes)');
