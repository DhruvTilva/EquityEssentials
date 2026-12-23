/* Moves the whole site to another address:

     node tools/address.js https://www.example.com/

   It changes the address in every file, writes CNAME for a domain of its own, and then all pages are written again.
   Do this only when the new address already opens this site. */
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const DIR = path.join(__dirname, '..'), SET = path.join(DIR, 'content/site.json'), old = JSON.parse(fs.readFileSync(SET, 'utf8')).address, to = process.argv[2];
if (!/^https:\/\/[a-z0-9.-]+\/([\w-]+\/)?$/.test(to || '')) { console.error('Give the full new address, such as https://www.example.com/'); process.exit(1); }
const files = execFileSync('git', ['ls-files', '-z'], { cwd: DIR, encoding: 'utf8' }).split('\0').filter((f) => /\.(html|js|json|xml|md|txt|webmanifest|yml|py|sh)$/.test(f) && fs.existsSync(path.join(DIR, f)));
let n = 0;
for (const f of files) { const p = path.join(DIR, f), s = fs.readFileSync(p, 'utf8'); if (s.includes(old)) { fs.writeFileSync(p, s.replaceAll(old, to)); n++; } }
const host = new URL(to).hostname, cname = path.join(DIR, 'CNAME');
if (host.endsWith('github.io')) fs.rmSync(cname, { force: true }); else fs.writeFileSync(cname, host + '\n');
execFileSync('python3', ['tools/stamp.py'], { cwd: DIR, stdio: 'inherit' });
console.log(`${n} files now use ${to}`);
