const fs = require('fs');
const path = require('path');
const https = require('https');

const SKILLS_DIR = 'd:\\TraeTeam\\test0420\\.trae\\skills';
const API_BASE = 'https://api.github.com/repos/RefoundAI/lenny-skills/contents';

function fetchJSON(url) {
  return new Promise((resolve, reject) => {
    const options = {
      headers: { 'User-Agent': 'node-script' }
    };
    https.get(url, options, (res) => {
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
    const options = {
      headers: { 'User-Agent': 'node-script' }
    };
    https.get(url, options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(data));
    }).on('error', reject);
  });
}

async function main() {
  console.log('Fetching skill list from GitHub API...');
  const skillsList = await fetchJSON(`${API_BASE}/skills`);
  
  const skillDirs = skillsList.filter(item => item.type === 'dir');
  console.log(`Found ${skillDirs.length} skills to install.\n`);

  let installed = 0;
  let failed = 0;

  for (const skillDir of skillDirs) {
    const skillName = skillDir.name;
    const targetDir = path.join(SKILLS_DIR, skillName);
    
    try {
      const contents = await fetchJSON(`${API_BASE}/skills/${skillName}`);
      const skillMd = contents.find(f => f.name === 'SKILL.md');
      
      if (!skillMd) {
        console.log(`SKIP: ${skillName} (no SKILL.md found)`);
        failed++;
        continue;
      }

      const content = await downloadFile(skillMd.download_url);
      
      fs.mkdirSync(targetDir, { recursive: true });
      fs.writeFileSync(path.join(targetDir, 'SKILL.md'), content, 'utf-8');
      
      installed++;
      if (installed % 10 === 0) {
        console.log(`Progress: ${installed}/${skillDirs.length} installed...`);
      }
    } catch (e) {
      console.log(`FAIL: ${skillName} - ${e.message}`);
      failed++;
    }
  }

  console.log(`\nDone! Installed: ${installed}, Failed/Skipped: ${failed}`);
}

main().catch(e => console.error('Fatal error:', e.message));
