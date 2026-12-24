const fs = require('fs');
const p = 'index.html';
let s = fs.readFileSync(p, 'utf8');
if (s.includes('0.0026 - rotVel')) {
  console.log('ALREADY_PATCHED');
  process.exit(0);
}
const reps = [
  ['rotVel *= 0.95;', "var frameF = Math.min(2.5, Math.max(0.2, dt * 60));\n        rotVel *= Math.pow(0.95, frameF);"],
  ['rotVel += (0.12 - rotVel) * 0.04;', "rotVel += (0.0026 - rotVel) * (1 - Math.pow(0.96, frameF));"],
  ['rotVel += (handRotVel - rotVel) * 0.08;', "rotVel += (handRotVel - rotVel) * (1 - Math.pow(0.92, frameF));"],
  ['rotYCur += rotVel;', 'rotYCur += rotVel * frameF;']
];
for (const [from, to] of reps) {
  const count = s.split(from).length - 1;
  if (count !== 1) {
    console.error('MATCH_COUNT_ERROR', JSON.stringify(from), count);
    process.exit(2);
  }
  s = s.replace(from, to);
}
fs.writeFileSync(p, s);
console.log('PATCHED', Buffer.byteLength(s, 'utf8'));
