const fs = require('fs');
const data = JSON.parse(fs.readFileSync('questions.json', 'utf-8'));
const html = fs.readFileSync('quiz.html', 'utf-8');

console.log('=== JSON Validation ===');
console.log('Total questions:', data.length);
const catCounts = {};
data.forEach(q => { catCounts[q.cat] = (catCounts[q.cat] || 0) + 1; });
console.log('Category counts:', catCounts);

console.log('\n=== HTML Validation ===');
console.log('HTML lines:', html.split('\n').length);
console.log('Has inline data (should be false):', html.includes('cat:"arch"'));
console.log('Has fetch loading:', html.includes('fetch('));
console.log('Has questionsLoaded:', html.includes('questionsLoaded'));
console.log('Has data ready check:', html.includes('!questionsLoaded'));
console.log('Has allOption:', html.includes('allOption'));
console.log('Has error handling:', html.includes('加载题库失败'));
