import puppeteer from 'puppeteer-core';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const HTML_PATH = path.join(__dirname, 'swimlane.html');
const OUTPUT_DIR = __dirname;

const DIAGRAM_NAMES = [
  '扫胶机任务流程',
  '倒片机任务流程',
  '清洗机任务流程',
  '倒片机-溅射机搬运',
];

const PDF_PAGE_WIDTH_MM = 297;
const PDF_PAGE_HEIGHT_MM = 210;

function buildRotatedPageHTML(imgDataURL, imgW, imgH) {
  return `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  html, body {
    width: 100%;
    height: 100%;
    overflow: hidden;
    background: #fff;
  }
  .wrapper {
    width: 100vw;
    height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  img {
    transform: rotate(90deg);
    transform-origin: center center;
    max-width: none;
    max-height: none;
    object-fit: contain;
  }
</style>
</head>
<body>
<div class="wrapper">
  <img id="diagram" src="${imgDataURL}">
</div>
<script>
  var img = document.getElementById('diagram');
  img.onload = function() {
    var vw = window.innerWidth;
    var vh = window.innerHeight;
    var iw = img.naturalWidth;
    var ih = img.naturalHeight;
    var rotatedW = ih;
    var rotatedH = iw;
    var scale = Math.min(vw / rotatedW, vh / rotatedH);
    img.style.width = (iw * scale) + 'px';
    img.style.height = (ih * scale) + 'px';
  };
  if (img.complete) img.onload();
</script>
</body>
</html>`;
}

async function generatePDFs() {
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'],
  });

  try {
    const sourcePage = await browser.newPage();
    const fileUrl = 'file:///' + HTML_PATH.replace(/\\/g, '/');
    await sourcePage.goto(fileUrl, { waitUntil: 'networkidle0' });
    await sourcePage.waitForFunction('window.__diagramsReady === true', { timeout: 10000 });

    const count = await sourcePage.evaluate(() => window.__getDiagramCount());
    console.log(`共检测到 ${count} 个流程图，开始生成 PDF...`);

    for (let i = 0; i < count; i++) {
      const pdfFileName = `${DIAGRAM_NAMES[i]}.pdf`;
      const pdfPath = path.join(OUTPUT_DIR, pdfFileName);

      const { dataURL, width, height } = await sourcePage.evaluate((idx) => {
        var d = window.diagrams[idx];
        return {
          dataURL: window.__getDiagramPNG(idx, 2),
          width: d.canvasW,
          height: d.canvasH,
        };
      }, i);

      const rotatedHTML = buildRotatedPageHTML(dataURL, width, height);

      const pdfPage = await browser.newPage();
      await pdfPage.setContent(rotatedHTML, { waitUntil: 'networkidle0' });
      await pdfPage.waitForSelector('img', { timeout: 5000 });
      await pdfPage.waitForFunction(
        `document.getElementById('diagram').style.width !== ''`,
        { timeout: 5000 }
      );
      await new Promise(r => setTimeout(r, 300));

      const pdfBuffer = await pdfPage.pdf({
        width: PDF_PAGE_WIDTH_MM + 'mm',
        height: PDF_PAGE_HEIGHT_MM + 'mm',
        printBackground: true,
        margin: { top: '0', right: '0', bottom: '0', left: '0' },
        displayHeaderFooter: false,
        landscape: false,
      });

      fs.writeFileSync(pdfPath, pdfBuffer);
      await pdfPage.close();
      console.log(`✅ 已生成: ${pdfFileName}`);
    }

    console.log('\n🎉 全部 PDF 生成完成！');
  } catch (err) {
    console.error('生成 PDF 时出错:', err);
  } finally {
    await browser.close();
  }
}

generatePDFs();
