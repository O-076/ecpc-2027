// Stops a deploy if the data files have a mistake. Run it yourself with: node scripts/check-data.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const dir = path.join(__dirname, '..', 'site', 'data'), box = {window: {}};
vm.createContext(box);
for (const f of fs.readdirSync(dir)) vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8'), box, {filename: f});
const {TOPICS, PROBLEMS, PAST, MOCKS, TRAINING, PHASES} = box.window, errors = [], ids = new Set();
const topics = new Set(TOPICS.map(t => t.id));
for (const x of [...PROBLEMS, ...PAST, ...MOCKS, ...TRAINING]) {
  if (!x.id || ids.has(x.id)) errors.push(`Missing or repeated id: ${x.id} (${x.name})`);
  ids.add(x.id);
  if (!x.name) errors.push(`No name: ${x.id}`);
  if (!/^https?:\/\/\S+$/.test(x.url || '')) errors.push(`Bad link: ${x.id}`);
}
for (const p of PROBLEMS) {
  if (!topics.has(p.topic)) errors.push(`Unknown topic "${p.topic}": ${p.id}`);
  if (![1, 2, 3, 4, 5].includes(p.level)) errors.push(`Level must be 1 to 5: ${p.id}`);
}
PHASES.forEach((p, i) => { if (!(p.start < p.end) || (i && PHASES[i - 1].end >= p.start)) errors.push(`Dates out of order: phase ${p.n}`); });
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`OK: ${PROBLEMS.length} problems, ${TOPICS.length} topics, ${PAST.length} past problems, ${MOCKS.length} mocks, ${TRAINING.length} training items.`);
