import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const errors = [];
const textExtensions = new Set(['.md', '.json', '.mjs', '.js', '.yml', '.yaml', '.txt']);
const conflictMarkers = ['<' + '<<<<<<', '===' + '====', '>>>' + '>>>>'];

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    if (entry.name === 'node_modules' || entry.name === '.git') continue;
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...await walk(fullPath));
    else files.push(fullPath);
  }
  return files;
}

function rel(filePath) {
  return path.relative(root, filePath);
}

async function validateJson(filePath) {
  try {
    JSON.parse(await readFile(filePath, 'utf8'));
  } catch (error) {
    errors.push(`${rel(filePath)}: invalid JSON: ${error.message}`);
  }
}

async function validateSkill(filePath) {
  const content = await readFile(filePath, 'utf8');
  const folder = path.basename(path.dirname(filePath));
  if (!content.startsWith('---\n')) {
    errors.push(`${rel(filePath)}: missing YAML frontmatter`);
    return;
  }
  const frontmatterEnd = content.indexOf('\n---\n', 4);
  if (frontmatterEnd === -1) {
    errors.push(`${rel(filePath)}: unterminated YAML frontmatter`);
    return;
  }
  const frontmatter = content.slice(4, frontmatterEnd);
  const name = frontmatter.match(/^name:\s*(.+)$/m)?.[1]?.trim().replace(/^['"]|['"]$/g, '');
  const description = frontmatter.match(/^description:\s*(.+)$/m)?.[1]?.trim();
  if (name !== folder) errors.push(`${rel(filePath)}: name '${name}' does not match folder '${folder}'`);
  if (!description) errors.push(`${rel(filePath)}: missing description`);
}

async function validateText(filePath) {
  const content = await readFile(filePath, 'utf8');
  const lines = content.split('\n');
  lines.forEach((line, index) => {
    if (/[ \t]$/.test(line)) errors.push(`${rel(filePath)}:${index + 1}: trailing whitespace`);
    if (conflictMarkers.some(marker => line.includes(marker))) errors.push(`${rel(filePath)}:${index + 1}: conflict marker`);
  });
}

async function main() {
  const files = await walk(root);
  for (const file of files) {
    const ext = path.extname(file);
    if (ext === '.json') await validateJson(file);
    if (file.endsWith(path.join('SKILL.md'))) await validateSkill(file);
    if (textExtensions.has(ext) || file.endsWith('SKILL.md')) await validateText(file);
  }

  const templateFiles = files.filter(file => rel(file).startsWith(`templates${path.sep}vscode-copilot-workspace${path.sep}`));
  const forbidden = /DDIA|ddia-study|block_id|blocks\.json|Designing[ .]Data[ .]Intensive/;
  for (const file of templateFiles) {
    const ext = path.extname(file);
    if (!textExtensions.has(ext) && !file.endsWith('SKILL.md')) continue;
    const content = await readFile(file, 'utf8');
    if (forbidden.test(content)) errors.push(`${rel(file)}: template contains customer-zero-specific wording`);
  }

  for (const required of [
    'templates/vscode-copilot-workspace/.github/copilot-instructions.md',
    'templates/vscode-copilot-workspace/.github/skills/book-to-learn/SKILL.md',
    'templates/vscode-copilot-workspace/book-study/manifest.json',
    'schemas/manifest.schema.json'
  ]) {
    try {
      await stat(path.join(root, required));
    } catch {
      errors.push(`${required}: missing required file`);
    }
  }

  if (errors.length > 0) {
    console.error(errors.join('\n'));
    process.exit(1);
  }

  console.log('validation ok');
}

await main();
