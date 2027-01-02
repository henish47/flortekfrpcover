import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import {
  lightDutySquare,
  lightDutyRect,
  lightDutyRound,
  heavyDutySquareChart,
  heavyDutyRectChart,
  heavyDutyRoundChart,
  recessedCovers,
  gulleyCovers,
  mouldedGratingsSpecs,
  mouldedGratingCloseRibDimensionsMm
} from '../src/data/dimensions.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const outDir = path.join(rootDir, 'public', 'pdfs');
const tmpDir = path.join(rootDir, '.tmp-pdf-html');

fs.mkdirSync(outDir, { recursive: true });
fs.mkdirSync(tmpDir, { recursive: true });

// Remove old separate PDFs if present
for (const oldFile of fs.readdirSync(outDir)) {
  if (oldFile.endsWith('.pdf') && oldFile !== 'flortek-complete-size-chart.pdf') {
    fs.unlinkSync(path.join(outDir, oldFile));
  }
}

const chromePath = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
].find((p) => fs.existsSync(p));

if (!chromePath) {
  throw new Error('Neither Google Chrome nor Microsoft Edge was found for PDF generation.');
}

const fmt = (str = '') => String(str).replace(/\s*x\s*/gi, ' X ');

const styles = `
  @page { size: A4 portrait; margin: 9mm; }
  * { box-sizing: border-box; font-family: Arial, Helvetica, sans-serif; }
  body { margin: 0; color: #111; background: #fff; }
  .page-break { page-break-before: always; }
  .header {
    background: #1B8036;
    color: #fff;
    padding: 11px 16px;
    border-radius: 10px;
    margin-bottom: 8px;
    border-bottom: 4px solid #FFC700;
  }
  .mini-header {
    background: #1B8036;
    color: #fff;
    padding: 9px 14px;
    border-radius: 8px;
    margin-bottom: 10px;
    border-bottom: 3px solid #FFC700;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .mini-header .m-title { font-size: 13px; font-weight: 900; text-transform: uppercase; letter-spacing: 0.4px; }
  .mini-header .m-brand { font-size: 9px; font-weight: 800; color: #FFC700; letter-spacing: 1.5px; text-transform: uppercase; }
  .brand { font-size: 10px; font-weight: 800; letter-spacing: 2px; text-transform: uppercase; color: #FFC700; margin-bottom: 3px; }
  .title { font-size: 19px; font-weight: 900; text-transform: uppercase; margin: 0 0 3px 0; }
  .subtitle { font-size: 10.5px; color: #eaf5ed; margin: 0; }
  h2 {
    font-size: 11.5px;
    font-weight: 900;
    text-transform: uppercase;
    letter-spacing: 0.4px;
    color: #1B8036;
    margin: 7px 0 4px 0;
    padding-left: 8px;
    border-left: 4px solid #1B8036;
  }
  table { width: 100%; border-collapse: collapse; margin-bottom: 5px; font-size: 9.2px; }
  th {
    background: #1B8036;
    color: #fff;
    font-weight: 800;
    text-transform: uppercase;
    padding: 4.5px 5px;
    border: 1px solid #145C27;
    text-align: center;
    font-size: 8.5px;
  }
  th.sub { background: #239642; font-size: 8px; padding: 3px 4px; }
  td {
    border: 1px solid #d4d4d4;
    padding: 3.4px 4px;
    text-align: center;
    font-weight: 600;
  }
  tr:nth-child(even) td { background: #f6f9f6; }
  .bold { font-weight: 800; color: #000; }
  .note { font-size: 9px; color: #444; margin: 6px 0 0 0; line-height: 1.4; }
  .grid {
    display: grid;
    grid-template-columns: repeat(8, 1fr);
    gap: 6px;
    margin-top: 8px;
  }
  .chip {
    border: 1px solid #d4d4d4;
    background: #f6f9f6;
    border-radius: 6px;
    padding: 7px 4px;
    text-align: center;
    font-weight: 800;
    font-size: 10.5px;
  }
  .footer {
    margin-top: 12px;
    padding-top: 7px;
    border-top: 1px solid #d4d4d4;
    font-size: 8.5px;
    color: #555;
    display: flex;
    justify-content: space-between;
  }
`;

const footer = `
  <div class="footer">
    <span>www.flortekfrpcover.com &bull; +91-8000888620 / +91-9724035200</span>
    <span>Radhe Industrial Zone, Veraval Shapar, Rajkot - 360024, Gujarat, India</span>
  </div>
`;

const miniHeader = (sectionTitle) => `
  <div class="mini-header">
    <span class="m-title">${sectionTitle}</span>
    <span class="m-brand">FLORTEK INDUSTRIES</span>
  </div>
`;

const renderStandardTable = (rows) => `
<table>
  <thead>
    <tr>
      <th colspan="2">Frame Outer Size</th>
      <th colspan="2">Frame Inner Clear Opening</th>
    </tr>
    <tr>
      <th class="sub">INCH</th>
      <th class="sub">MM</th>
      <th class="sub">INCH</th>
      <th class="sub">MM</th>
    </tr>
  </thead>
  <tbody>
    ${rows
      .map(
        (r) => `<tr>
          <td>${fmt(r.outerInch)}</td>
          <td class="bold">${fmt(r.outerMm)}</td>
          <td>${fmt(r.innerInch)}</td>
          <td class="bold">${fmt(r.innerMm)}</td>
        </tr>`
      )
      .join('')}
  </tbody>
</table>`;

const renderHeavyTable = (rows) => `
<table>
  <thead>
    <tr>
      <th colspan="2">Frame Outer Size (F)</th>
      <th colspan="2">Frame Opening (O)</th>
      <th rowspan="2">Frame Height (H)</th>
      <th rowspan="2">Cover Size (A x B x T)</th>
      <th rowspan="2">Load Class</th>
    </tr>
    <tr>
      <th class="sub">INCH</th>
      <th class="sub">MM</th>
      <th class="sub">INCH</th>
      <th class="sub">MM</th>
    </tr>
  </thead>
  <tbody>
    ${rows
      .map(
        (r) => `<tr>
          <td>${fmt(r.outerInch)}</td>
          <td class="bold">${fmt(r.outerMm)}</td>
          <td>${fmt(r.innerInch)}</td>
          <td class="bold">${fmt(r.innerMm)}</td>
          <td>${r.frameHeightMm} mm</td>
          <td class="bold">${fmt(r.coverSizeMm)} mm</td>
          <td class="bold">${r.rating}</td>
        </tr>`
      )
      .join('')}
  </tbody>
</table>`;

const renderGulleySection = (dutyLabel, matchPrefix) => {
  const rows = gulleyCovers.filter((g) => g.duty.startsWith(matchPrefix));
  return `
  <h2>${dutyLabel}</h2>
  <table>
    <thead>
      <tr>
        <th rowspan="2">Shape</th>
        <th colspan="2">Frame Outer Size</th>
        <th colspan="2">Frame Inner Opening</th>
        <th colspan="2">Cover Size</th>
      </tr>
      <tr>
        <th class="sub">MM</th>
        <th class="sub">INCH</th>
        <th class="sub">MM</th>
        <th class="sub">INCH</th>
        <th class="sub">MM</th>
        <th class="sub">INCH</th>
      </tr>
    </thead>
    <tbody>
      ${rows
        .map(
          (r) => `<tr>
            <td class="bold">${r.shape}</td>
            <td class="bold">${fmt(r.outerMm)}</td>
            <td>${fmt(r.outerInch)}</td>
            <td class="bold">${fmt(r.innerMm)}</td>
            <td>${fmt(r.innerInch)}</td>
            <td class="bold">${fmt(r.coverMm)}</td>
            <td>${fmt(r.coverInch)}</td>
          </tr>`
        )
        .join('')}
    </tbody>
  </table>`;
};

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>FLORTEK Complete Size Chart</title>
<style>${styles}</style>
</head>
<body>
  <!-- PAGE 1: Light & Medium Duty (Square & Rectangle) -->
  <div class="header">
    <div class="brand">FLORTEK INDUSTRIES PVT. LTD. &bull; Rajkot, Gujarat, India</div>
    <h1 class="title">Complete FRP / GRP Size Chart</h1>
    <p class="subtitle">Light &amp; Medium Duty &bull; Heavy Duty (B125/C250/D400) &bull; Recessed Covers &bull; Water Gulley Covers &bull; Moulded Gratings</p>
  </div>

  <h2>1. Light &amp; Medium Duty (2.5T &amp; 5.0T) &mdash; Square Series (14 Sizes)</h2>
  ${renderStandardTable(lightDutySquare)}

  <h2>Light &amp; Medium Duty (2.5T &amp; 5.0T) &mdash; Rectangle Series (12 Sizes)</h2>
  ${renderStandardTable(lightDutyRect)}

  <h2>Light &amp; Medium Duty (2.5T &amp; 5.0T) &mdash; Round Series (5 Sizes)</h2>
  ${renderStandardTable(lightDutyRound)}
  ${footer}

  <!-- PAGE 2: Heavy Duty -->
  <div class="page-break"></div>
  ${miniHeader('2. Heavy Duty Size Chart (B125 / C250 / D400)')}
  <h2>Square Series</h2>
  ${renderHeavyTable(heavyDutySquareChart)}
  <h2>Rectangle Series</h2>
  ${renderHeavyTable(heavyDutyRectChart)}
  <h2>Round Series</h2>
  ${renderHeavyTable(heavyDutyRoundChart)}
  <p class="note">* T = cover thickness. For round covers, Cover Size indicates diameter X thickness. Frame height (H) and Cover Size (A X B X T) are for reference &mdash; confirm with Flortek before ordering.</p>
  ${footer}

  <!-- PAGE 3: Water Gulley Covers -->
  <div class="page-break"></div>
  ${miniHeader('3. Water Gulley Cover Size Chart')}
  ${renderGulleySection('Pedestrian / Light Duty', 'Pedestrian')}
  ${renderGulleySection('2.5 Ton (Light Duty)', '2.5')}
  ${renderGulleySection('5.0 Ton (Medium Duty)', '5.0')}
  ${renderGulleySection('Class B125 (12.5 Ton)', 'B125')}
  ${footer}

  <!-- PAGE 4: Recessed Covers & Moulded Gratings -->
  <div class="page-break"></div>
  ${miniHeader('4. Recessed Covers &amp; 5. Moulded Gratings')}
  <h2>4. Recessed Manhole Covers (2.5T &amp; 5.0T &mdash; 35 MM &amp; 65 MM Depths)</h2>
  <table>
    <thead>
      <tr>
        <th rowspan="2">Depth</th>
        <th colspan="2">Frame Outer Size</th>
        <th colspan="2">Frame Inner Clear Opening</th>
      </tr>
      <tr>
        <th class="sub">INCH</th>
        <th class="sub">MM</th>
        <th class="sub">MM</th>
        <th class="sub">INCH</th>
      </tr>
    </thead>
    <tbody>
      ${recessedCovers
        .map(
          (r) => `<tr>
            <td class="bold">${r.depth}</td>
            <td>${fmt(r.outerInch)}</td>
            <td class="bold">${fmt(r.outerMm)}</td>
            <td class="bold">${fmt(r.innerMm)}</td>
            <td>${fmt(r.innerInch)}</td>
          </tr>`
        )
        .join('')}
    </tbody>
  </table>
  <p class="note">* 750 X 750 mm (30 X 30 inch) clear opening is available in 35 MM depth only.</p>

  <h2 style="margin-top: 18px;">5. FRP / GRP Moulded Gratings &mdash; Panel Specifications</h2>
  <table>
    <thead>
      <tr>
        <th>Thickness (MM)</th>
        <th>Bar Thickness (Top / Bottom)</th>
        <th>Mesh Size (MM)</th>
        <th>Panel Size (MM)</th>
      </tr>
    </thead>
    <tbody>
      ${mouldedGratingsSpecs
        .map(
          (r) => `<tr>
            <td class="bold">${r.thicknessMm} mm</td>
            <td>${r.barThicknessMm} mm</td>
            <td class="bold">${fmt(r.meshSizeMm)}</td>
            <td class="bold">${fmt(r.panelSizeMm)}</td>
          </tr>`
        )
        .join('')}
    </tbody>
  </table>

  <h2>Available Dimensions in Close Rib (MM) &mdash; 38 mm Pitch Series</h2>
  <div class="grid">
    ${mouldedGratingCloseRibDimensionsMm.map((d) => `<div class="chip">${d}</div>`).join('')}
  </div>
  <p class="note">* Custom dimensions available on request. Corrosion resistant, non-conductive, fire retardant, UV stabilized, and 4x lighter than steel.</p>
  ${footer}
</body>
</html>`;

const htmlPath = path.join(tmpDir, 'flortek-complete-size-chart.html');
const pdfPath = path.join(outDir, 'flortek-complete-size-chart.pdf');
fs.writeFileSync(htmlPath, html, 'utf8');

execFileSync(
  chromePath,
  [
    '--headless=new',
    '--disable-gpu',
    '--no-pdf-header-footer',
    `--print-to-pdf=${pdfPath}`,
    'file:///' + htmlPath.replace(/\\/g, '/')
  ],
  { stdio: 'pipe' }
);

console.log(`Generated flortek-complete-size-chart.pdf (${fs.statSync(pdfPath).size} bytes)`);
fs.rmSync(tmpDir, { recursive: true, force: true });
