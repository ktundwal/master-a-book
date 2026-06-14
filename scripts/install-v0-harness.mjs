import { mkdir, readdir, readFile, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';

const args = process.argv.slice(2);
const targetIndex = args.indexOf('--target');
const target = targetIndex >= 0 ? args[targetIndex + 1] : null;
const apply = args.includes('--apply');
const forceSkills = args.includes('--force-skills');
const forceInstructions = args.includes('--force-instructions');

if (!target) {
  console.error('Usage: node scripts/install-v0-harness.mjs --target <workspace> [--dry-run] [--apply] [--force-skills] [--force-instructions]');
  process.exit(1);
}

const root = path.resolve(new URL('..', import.meta.url).pathname);
const templateRoot = path.join(root, 'templates', 'vscode-copilot-workspace');
const targetRoot = path.resolve(target);
const actions = [];
const compatibility = await readCompatibility();

async function readCompatibility() {
  const markerPath = path.join(targetRoot, '.master-a-book', 'harness.json');
  if (!await exists(markerPath)) return null;
  try {
    const marker = JSON.parse(await readFile(markerPath, 'utf8'));
    return marker.compatibility ?? null;
  } catch (error) {
    console.warn(`warning: could not read ${markerPath}: ${error.message}`);
    return null;
  }
}

async function exists(filePath) {
  try {
    await stat(filePath);
    return true;
  } catch {
    return false;
  }
}

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...await walk(fullPath));
    else files.push(fullPath);
  }
  return files;
}

function relativeToTemplate(filePath) {
  return path.relative(templateRoot, filePath);
}

function mapCustomerPath(relativePath) {
  if (!compatibility) return relativePath;

  const normalized = relativePath.split(path.sep).join('/');
  const directMappings = new Map([
    ['book-study/manifest.json', compatibility.manifest_file],
    ['book-study/concepts.json', compatibility.concepts_file],
    ['book-study/progress.json', compatibility.progress_file],
    ['book-study/quiz_system.json', compatibility.quiz_file]
  ]);

  if (directMappings.has(normalized)) return directMappings.get(normalized);

  if (normalized.startsWith('book-study/') && compatibility.study_root) {
    return path.join(compatibility.study_root, normalized.slice('book-study/'.length));
  }

  return relativePath;
}

function policyFor(relativePath) {
  if (relativePath.startsWith(`.github${path.sep}skills${path.sep}`)) return forceSkills ? 'overwrite' : 'create-or-skip';
  if (relativePath === path.join('.github', 'copilot-instructions.md')) return forceInstructions ? 'overwrite' : 'create-or-skip';
  return 'create-or-skip';
}

async function planFile(sourcePath) {
  const relativePath = relativeToTemplate(sourcePath);
  const mappedPath = mapCustomerPath(relativePath);
  const destinationPath = path.join(targetRoot, mappedPath);
  const destinationExists = await exists(destinationPath);
  const policy = policyFor(relativePath);

  if (path.basename(relativePath) === '.gitkeep' && await exists(path.dirname(destinationPath))) {
    actions.push({ type: 'skip', relativePath: mappedPath, reason: 'directory exists' });
    return;
  }

  if (destinationExists && policy === 'create-or-skip') {
    actions.push({ type: 'skip', relativePath: mappedPath, reason: 'exists' });
    return;
  }

  const sourceContent = await readFile(sourcePath);
  if (destinationExists) {
    const destinationContent = await readFile(destinationPath);
    if (Buffer.compare(sourceContent, destinationContent) === 0) {
      actions.push({ type: 'same', relativePath: mappedPath });
      return;
    }
  }

  actions.push({
    type: destinationExists ? 'overwrite' : 'create',
    relativePath: mappedPath,
    sourcePath,
    destinationPath
  });
}

for (const file of await walk(templateRoot)) {
  await planFile(file);
}

for (const action of actions) {
  if (action.type === 'create') console.log(`CREATE ${action.relativePath}`);
  if (action.type === 'overwrite') console.log(`OVERWRITE ${action.relativePath}`);
  if (action.type === 'skip') console.log(`SKIP ${action.relativePath} (${action.reason})`);
  if (action.type === 'same') console.log(`SAME ${action.relativePath}`);
}

if (!apply) {
  console.log('dry run only; pass --apply to write changes');
  process.exit(0);
}

for (const action of actions) {
  if (action.type !== 'create' && action.type !== 'overwrite') continue;
  await mkdir(path.dirname(action.destinationPath), { recursive: true });
  await writeFile(action.destinationPath, await readFile(action.sourcePath));
}

console.log('install complete');
