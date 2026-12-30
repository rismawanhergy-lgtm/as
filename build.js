// Menyiapkan folder www: library CDN disalin ke dalam APK agar bisa dipakai offline.
const fs = require('fs');

fs.mkdirSync('www/vendor', { recursive: true });
const copy = (from, to) => fs.copyFileSync(from, 'www/vendor/' + to);
copy('node_modules/lucide/dist/umd/lucide.min.js', 'lucide.js');
copy('node_modules/html2canvas/dist/html2canvas.min.js', 'html2canvas.js');
copy('node_modules/jspdf/dist/jspdf.umd.min.js', 'jspdf.js');
copy('tailwind.js', 'tailwind.js'); // diunduh oleh GitHub Actions
fs.copyFileSync('native.js', 'www/native.js');

let html = fs.readFileSync('index.html', 'utf8');
function swap(url, local) {
  const re = new RegExp('<script src="' + url + '[^"]*"></script>');
  if (!re.test(html)) throw new Error('Tag script tidak ditemukan: ' + url);
  html = html.replace(re, () => '<script src="' + local + '"></script>');
}
swap('https://cdn.tailwindcss.com', 'vendor/tailwind.js');
swap('https://unpkg.com/lucide', 'vendor/lucide.js');
swap('https://cdnjs.cloudflare.com/ajax/libs/html2canvas', 'vendor/html2canvas.js');
swap('https://cdnjs.cloudflare.com/ajax/libs/jspdf', 'vendor/jspdf.js');

const end = html.lastIndexOf('</body>');
if (end < 0) throw new Error('</body> tidak ditemukan');
html = html.slice(0, end) + '<script src="native.js"></script>\n' + html.slice(end);
fs.writeFileSync('www/index.html', html);
console.log('www/ siap');
