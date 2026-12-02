import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const distDir = path.join(projectRoot, 'dist');

function walkFiles(dir, baseDir) {
  const results = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(fullPath, baseDir));
    } else if (entry.isFile()) {
      const relPath = path.relative(baseDir, fullPath).split(path.sep).join('/');
      if (relPath !== 'imsmanifest.xml') {
        results.push(relPath);
      }
    }
  }
  return results.sort();
}

function escapeXml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function generateManifest(targetDistDir = distDir) {
  if (!fs.existsSync(targetDistDir)) {
    throw new Error(`Build-Verzeichnis nicht gefunden: ${targetDistDir}`);
  }

  const indexPath = path.join(targetDistDir, 'index.html');
  if (!fs.existsSync(indexPath)) {
    throw new Error(`Startdatei index.html fehlt in ${targetDistDir}`);
  }

  const files = walkFiles(targetDistDir, targetDistDir);
  const fileEntries = files
    .map((filePath) => `      <file href="${escapeXml(filePath)}" />`)
    .join('\n');

  const manifestXml = `<?xml version="1.0" encoding="UTF-8"?>
<manifest identifier="com.mathplay.scorm12.manifest"
          version="1.0"
          xmlns="http://www.imsproject.org/xsd/imscp_rootv1p1p2"
          xmlns:adlcp="http://www.adlnet.org/xsd/adlcp_rootv1p2"
          xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
          xsi:schemaLocation="http://www.imsproject.org/xsd/imscp_rootv1p1p2 imscp_rootv1p1p2.xsd
                              http://www.imsglobal.org/xsd/imsmd_rootv1p2p1 imsmd_rootv1p2p1.xsd
                              http://www.adlnet.org/xsd/adlcp_rootv1p2 adlcp_rootv1p2.xsd">
  <metadata>
    <schema>ADL SCORM</schema>
    <schemaversion>1.2</schemaversion>
  </metadata>
  <organizations default="ORG_MATHPLAY">
    <organization identifier="ORG_MATHPLAY">
      <title>MathPlay – Interaktive Mathematik-Lernplattform</title>
      <item identifier="ITEM_MATHPLAY_SCO" identifierref="RES_MATHPLAY_SCO" isvisible="true">
        <title>MathPlay: Funktionstypen, Verschiebung und Spiegelung</title>
        <adlcp:masteryscore>60</adlcp:masteryscore>
      </item>
    </organization>
  </organizations>
  <resources>
    <resource identifier="RES_MATHPLAY_SCO"
              type="webcontent"
              adlcp:scormtype="sco"
              href="index.html">
${fileEntries}
    </resource>
  </resources>
</manifest>
`;

  const manifestPath = path.join(targetDistDir, 'imsmanifest.xml');
  fs.writeFileSync(manifestPath, manifestXml, 'utf8');
  console.log(`[SCORM] imsmanifest.xml erzeugt (${files.length} Assets referenziert): ${manifestPath}`);
  return { manifestPath, files, manifestXml };
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  generateManifest();
}
