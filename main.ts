import { run } from './src/index.js';
import { writeFileSync, mkdirSync, readFileSync } from 'fs';

const args = process.argv.slice(2);
const filter = args[0] || '.';
let inputJson = args[1] || '{}';

if (args.includes('--input-file') && args.length >= 4) {
  const idx = args.indexOf('--input-file');
  if (idx + 1 < args.length) {
    inputJson = readFileSync(args[idx + 1], 'utf-8');
  }
}

const result = run(filter, inputJson);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const outputPath = `${outputDir}/entry.txt`;

try {
  mkdirSync(outputDir, { recursive: true });
} catch {}

writeFileSync(outputPath, JSON.stringify(result, null, 2));

console.log(`Output written to ${outputPath}`);
console.log(JSON.stringify(result, null, 2));

if (result.error) {
  process.exit(1);
}