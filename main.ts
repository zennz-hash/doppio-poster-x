import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const X_STATUS_PATTERN =
  /^https:\/\/(?:(?:www|mobile)\.)?(?:x|twitter)\.com\/(?:[A-Za-z0-9_]+\/status|i\/web\/status)\/\d+(?:[/?#].*)?$/;

function run(): void {
  const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  const sourcePath = join(botDir, 'POST.json');
  const targetPath = join(outputDir, 'POST.json');

  const rawBytes = readFileSync(sourcePath);
  const parsed = JSON.parse(rawBytes.toString('utf8')) as { url?: unknown };

  if (typeof parsed.url !== 'string' || !X_STATUS_PATTERN.test(parsed.url)) {
    throw new Error(`Invalid X post URL in ${sourcePath}`);
  }

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(targetPath, rawBytes);
}

try {
  run();
} catch (err) {
  console.error(`Failed to export POST.json: ${(err as Error).message}`);
  process.exit(1);
}

