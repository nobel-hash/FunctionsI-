import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import JSZip from 'jszip';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const distDir = path.join(projectRoot, 'dist');
const outputZipPath = path.join(projectRoot, 'mathplay-scorm-1.2.zip');

function addDirToZip(zip, currentDir, baseDir) {
  const entries = fs.readdirSync(currentDir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(currentDir, entry.name);
    if (entry.isDirectory()) {
      addDirToZip(zip, fullPath, baseDir);
    } else if (entry.isFile()) {
      // Important: relative path directly inside root of ZIP (no dist/ prefix)
      const relPath = path.relative(baseDir, fullPath).split(path.sep).join('/');
      const content = fs.readFileSync(fullPath);
      zip.file(relPath, content);
    }
  }
}

export async function createScormZip(targetDistDir = distDir, targetZipPath = outputZipPath) {
  const manifestPath = path.join(targetDistDir, 'imsmanifest.xml');
  if (!fs.existsSync(manifestPath)) {
    throw new Error('imsmanifest.xml fehlt in dist/. Bitte zuerst npm run build ausführen.');
  }

  const zip = new JSZip();
  addDirToZip(zip, targetDistDir, targetDistDir);

  const buffer = await zip.generateAsync({
    type: 'nodebuffer',
    compression: 'DEFLATE',
    compressionOptions: { level: 9 },
  });

  fs.writeFileSync(targetZipPath, buffer);
  const fileList = Object.keys(zip.files).sort();
  console.log(`[SCORM] Paket erstellt: ${targetZipPath} (${fileList.length} Dateien, ${(buffer.length / 1024).toFixed(1)} KB)`);
  return { targetZipPath, fileList, size: buffer.length };
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  createScormZip().catch((err) => {
    console.error('[SCORM] Fehler beim Erstellen des ZIP-Pakets:', err);
    process.exit(1);
  });
}
