const fs = require('fs');
const path = require('path');
const https = require('https');

const SKILLS_DIR = 'd:\\TraeTeam\\test0420\\.trae\\skills';
const API_BASE = 'https://api.github.com/repos/RefoundAI/lenny-skills/contents';

function fetchJSON(url) {
  return new Promise((resolve, reject) => {
    const options = {
      headers: { 'User-Agent': 'node-script', 'Accept': 'application/vnd.github.v3+json' }
    };
    https.get(url, options, (res) => {
      if (res.statusCode === 403 || res.statusCode === 429) {
        reject(new Error(`Rate limited: ${res.statusCode}`));
        return;
      }
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try { resolve(JSON.parse(data)); }
        catch (e) { reject(e); }
      });
    }).on('error', reject);
  });
}

function downloadFile(url) {
  return new Promise((resolve, reject) => {
    const options = { headers: { 'User-Agent': 'node-script' } };
    https.get(url, options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(data));
    }).on('error', reject);
  });
}

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

const FAILED = [
  "post-mortems-retrospectives", "running-decision-processes",
  "running-design-reviews", "running-effective-1-1s",
  "running-effective-meetings", "sales-compensation",
  "sales-qualification", "scoping-cutting", "startup-pivoting"
];

async function main() {
  console.log(`Retrying ${FAILED.length} failed skills with longer delays...\n`);
  let installed = 0, failed = 0;

  for (const skillName of FAILED) {
    const targetDir = path.join(SKILLS_DIR, skillName);
    if (fs.existsSync(path.join(targetDir, 'SKILL.md'))) {
      console.log(`SKIP: ${skillName} (already installed)`);
      continue;
    }
    try {
      await sleep(3000);
      const contents = await fetchJSON(`${API_BASE}/skills/${skillName}`);
      if (!Array.isArray(contents)) {
        console.log(`FAIL: ${skillName} (API returned non-array)`);
        failed++;
        await sleep(5000);
        continue;
      }
      const skillMd = contents.find(f => f.name === 'SKILL.md');
      if (!skillMd) { console.log(`SKIP: ${skillName} (no SKILL.md)`); failed++; continue; }
      const content = await downloadFile(skillMd.download_url);
      fs.mkdirSync(targetDir, { recursive: true });
      fs.writeFileSync(path.join(targetDir, 'SKILL.md'), content, 'utf-8');
      installed++;
      console.log(`OK: ${skillName}`);
    } catch (e) {
      console.log(`FAIL: ${skillName} - ${e.message}`);
      failed++;
      await sleep(5000);
    }
  }
  console.log(`\nDone! Installed: ${installed}, Failed: ${failed}`);
  const all = fs.readdirSync(SKILLS_DIR).filter(d => fs.existsSync(path.join(SKILLS_DIR, d, 'SKILL.md')));
  console.log(`Total installed skills: ${all.length}`);
}

main().catch(e => console.error(e.message));
