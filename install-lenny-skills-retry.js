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
        try {
          const parsed = JSON.parse(data);
          if (Array.isArray(parsed) || (parsed && !parsed.message)) {
            resolve(parsed);
          } else if (parsed && parsed.message) {
            reject(new Error(`API Error: ${parsed.message}`));
          } else {
            resolve(parsed);
          }
        } catch (e) { reject(e); }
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

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

const FAILED_SKILLS = [
  "post-mortems-retrospectives", "pricing-strategy", "prioritizing-roadmap",
  "problem-definition", "product-led-sales", "product-operations",
  "product-taste-intuition", "retention-engagement", "running-decision-processes",
  "running-design-reviews", "running-effective-1-1s", "running-effective-meetings",
  "running-offsites", "sales-compensation", "sales-qualification",
  "scoping-cutting", "setting-okrs-goals", "shipping-products",
  "stakeholder-alignment", "startup-ideation", "startup-pivoting",
  "systems-thinking", "team-rituals", "technical-roadmaps",
  "usability-testing", "user-onboarding", "vibe-coding",
  "working-backwards", "writing-job-descriptions", "writing-north-star-metrics",
  "writing-prds", "writing-specs-designs", "written-communication",
  "ai-evals"
];

async function main() {
  console.log(`Retrying ${FAILED_SKILLS.length} failed skills...\n`);

  let installed = 0;
  let failed = 0;

  for (const skillName of FAILED_SKILLS) {
    const targetDir = path.join(SKILLS_DIR, skillName);
    
    if (fs.existsSync(path.join(targetDir, 'SKILL.md'))) {
      console.log(`SKIP: ${skillName} (already installed)`);
      continue;
    }

    try {
      await sleep(500);
      const contents = await fetchJSON(`${API_BASE}/skills/${skillName}`);
      
      if (!Array.isArray(contents)) {
        console.log(`FAIL: ${skillName} (API returned non-array, likely rate limited)`);
        failed++;
        await sleep(2000);
        continue;
      }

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
      console.log(`OK: ${skillName}`);
    } catch (e) {
      console.log(`FAIL: ${skillName} - ${e.message}`);
      failed++;
      if (e.message.includes('Rate') || e.message.includes('limit')) {
        console.log('Waiting 5s for rate limit reset...');
        await sleep(5000);
      }
    }
  }

  console.log(`\nRetry done! Installed: ${installed}, Failed: ${failed}`);
  
  const allSkills = fs.readdirSync(SKILLS_DIR).filter(d => 
    fs.existsSync(path.join(SKILLS_DIR, d, 'SKILL.md'))
  );
  console.log(`Total installed skills: ${allSkills.length}`);
}

main().catch(e => console.error('Fatal error:', e.message));
