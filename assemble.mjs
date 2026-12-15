/* Puts the publication of akmeon.net together (etalii.adp spec 104, contracts/site-layout.md):
   node assemble.mjs [--akmeon <folder>] [--out <folder>]

   The built site (`dist/` of a clone of etalii.adp.ide.akmeon, `akmeon/` by default) is copied to the output folder
   (`site/`) with this repository's `CNAME`, and `version.json` says which commits of the two repositories the
   publication is of. Then every address the site must answer is checked: the start page, the documentation, the tool
   catalogue, the reference and the schema of every language, and the not-found page. Anything missing ends the run with
   a code other than 0, so nothing is published (FR-007, FR-008). */
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const option = (name, otherwise) => {
  const at = process.argv.indexOf(name);
  return at > 0 && process.argv[at + 1] ? process.argv[at + 1] : otherwise;
};
const akmeon = resolve(option('--akmeon', join(here, 'akmeon')));
const out = resolve(option('--out', join(here, 'site')));
const built = join(akmeon, 'dist');

function files(folder, under = '') {
  const found = [];
  for (const entry of readdirSync(join(folder, under), { withFileTypes: true })) {
    const path = under ? `${under}/${entry.name}` : entry.name;
    if (entry.isDirectory()) found.push(...files(folder, path));
    else found.push(path);
  }
  return found;
}

/* the commit a folder's clone is at, or the one the workflow names in an environment variable */
function commitOf(folder, variable) {
  if (process.env[variable]) return process.env[variable];
  try {
    return execFileSync('git', ['rev-parse', 'HEAD'], { cwd: folder, encoding: 'utf8' }).trim();
  } catch {
    return 'unknown';
  }
}

if (!existsSync(join(built, 'index.html'))) {
  console.error(`No built site in ${built}: run npm ci and npm run build in ${akmeon} first.`);
  process.exit(1);
}

/* the languages the reference publishes, from the site's own list */
const languages = JSON.parse(readFileSync(join(akmeon, 'src', 'content', 'reference', 'languages.json'), 'utf8'));
const languageList = Array.isArray(languages) ? languages : languages.languages;
const languageIds = languageList.map(language => language.id);
/* a language that moved into another publishes no schema of its own */
const publishedIds = languageList.filter(language => language.publish !== false).map(language => language.id);

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
cpSync(built, out, { recursive: true });
if (existsSync(join(out, 'CNAME'))) {
  console.error('The built site has a CNAME of its own; the domain is this repository\'s to set.');
  process.exit(1);
}
cpSync(join(here, 'CNAME'), join(out, 'CNAME'));
/* the IndexNow key, at the root of the host (etalii.adp spec 118, FR-020, FR-021) */
const KEY = '93d88117416318240588b2ebb1c09a41.txt';
if (!existsSync(join(here, KEY)) || existsSync(join(out, KEY))) {
  console.error(`The IndexNow key ${KEY} is missing here, or the built site has one of its own.`);
  process.exit(1);
}
cpSync(join(here, KEY), join(out, KEY));
writeFileSync(
  join(out, 'version.json'),
  JSON.stringify({ akmeon: commitOf(akmeon, 'COMMIT_AKMEON'), site: commitOf(here, 'COMMIT_SITE'), built: new Date().toISOString() }, null, 2) + '\n',
);

const problems = [];
const required = ['index.html', 'docs/index.html', 'tools/index.html', '404.html', ...languageIds.map(id => `${id}/index.html`)];
for (const path of required) {
  const file = join(out, ...path.split('/'));
  if (!existsSync(file) || statSync(file).size === 0) problems.push(`/${path} is missing or empty`);
}
/* every language publishes at least one schema at /<language>/schema/<version>/<file> (FR-033) */
for (const id of publishedIds) {
  const folder = join(out, id, 'schema');
  const schemas = existsSync(folder) ? files(folder).filter(path => path.endsWith('.json')) : [];
  if (!schemas.length) problems.push(`/${id}/schema/ holds no schema`);
}
/* the site lives at the root of akmeon.net: a page under /adp/ means the old base is still in the build (FR-010) */
if (existsSync(join(out, 'adp'))) problems.push('/adp/ is in the build; the site must be built for the root of akmeon.net');

if (problems.length) {
  console.error(`The website of akmeon.net cannot be published:\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
console.log(`The website is in ${relative(process.cwd(), out) || '.'}${sep}: ${files(out).length} files, ${readFileSync(join(out, 'version.json'), 'utf8').trim().replace(/\s+/g, ' ')}`);
