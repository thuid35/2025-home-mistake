// 建置前產生 public/sorted 的檔案清單，讓 API 不必在執行期讀取 public/（也避免把圖片打包進 Serverless Function）
import fs from 'node:fs';
import path from 'node:path';

const root = path.join(process.cwd(), 'public', 'sorted');
const out = path.join(process.cwd(), 'data', 'sorted_manifest.json');

const manifest = {};
for (const dirent of fs.readdirSync(root, { withFileTypes: true })) {
  if (!dirent.isDirectory()) continue;
  manifest[dirent.name] = fs
    .readdirSync(path.join(root, dirent.name))
    .filter((file) => !file.startsWith('.') && /\.jpe?g$/i.test(file))
    .sort();
}

fs.writeFileSync(out, JSON.stringify(manifest, null, 2) + '\n');
console.log(`[sorted-manifest] ${Object.entries(manifest).map(([k, v]) => `${k}:${v.length}`).join(' ')}`);
