const fs = require('fs');
const path = require('path');

const base = __dirname;

const tailwindConfig = `/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        comrise: {
          50: '#eff4ff',
          100: '#dbe6fe',
          200: '#bfd3fe',
          300: '#93b4fd',
          400: '#6090fa',
          500: '#3b6ef6',
          600: '#254eeb',
          700: '#1d3dd8',
          800: '#1e33af',
          900: '#1e308a',
        },
      },
    },
  },
  plugins: [],
};
`;

const postcssConfig = `module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
`;

// Write tailwind config
const twPath = path.join(base, 'tailwind.config.js');
if (fs.existsSync(twPath)) fs.unlinkSync(twPath);
fs.writeFileSync(twPath, tailwindConfig, 'utf-8');
console.log('Wrote: tailwind.config.js (' + fs.statSync(twPath).size + ' bytes)');

// Write postcss config
const pcPath = path.join(base, 'postcss.config.js');
if (fs.existsSync(pcPath)) fs.unlinkSync(pcPath);
fs.writeFileSync(pcPath, postcssConfig, 'utf-8');
console.log('Wrote: postcss.config.js (' + fs.statSync(pcPath).size + ' bytes)');

console.log('Config files restored!');
