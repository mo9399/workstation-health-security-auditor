import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';

const allow = fs.readFileSync('publication-files.txt','utf8').trim().split(/\r?\n/).sort();
const disk = [];
const samePaths = (paths) => paths.length === allow.length && paths.sort().every((p, i) => p === allow[i]);
function walk(dir) {
  for (const entry of fs.readdirSync(dir,{withFileTypes:true})) {
    const file = path.posix.join(dir,entry.name);
    if(file === '.git') continue;
    assert(!entry.isSymbolicLink(), 'Unexpected symbolic link');
    if(entry.isDirectory()) {
      assert(allow.some(p=>p.startsWith(file+'/')), 'Unexpected directory');
      walk(file);
    } else {
      assert(entry.isFile(), 'Unexpected special file');
      disk.push(file);
    }
  }
}
walk('.');
assert(samePaths(disk),'Unexpected or missing publication paths');
const git = (...args)=>execFileSync('git',args,{maxBuffer:8*1024*1024});
const staged = !process.argv.includes('--worktree');
if(staged) {
  const rows=git('ls-files','--stage').toString().trim().split('\n');
  assert(rows.every(r=>/^100644 [a-f0-9]+ 0\t/.test(r)),'Unexpected index mode');
  assert(samePaths(rows.map(r=>r.split('\t')[1])),'Unexpected index paths');
}
const prohibited = /(?:gh[pousr]_[a-zA-Z0-9]{20,}|github_pat_[a-zA-Z0-9_]{20,}|AKIA[A-Z0-9]{16}|sk-[a-zA-Z0-9_-]{20,}|-----BEGIN (?:RSA |OPENSSH |EC )?PRIVATE KEY-----|[A-Z]:[\\/]Users[\\/][^\\/\s]+|file:\/\/|S-1-5-21-\d+|(?:\d{6}-){7}\d{6}|\b(?:[0-9a-f]{2}:){5}[0-9a-f]{2}\b|\b(?:\d{1,3}\.){3}\d{1,3}\b|[\w.+-]+@[\w.-]+\.[a-z]{2,}|(?:postgres(?:ql)?|mysql|mongodb):\/\/|(?:password|api_key|access_token)\s*[:=]\s*["'][^"']{4,})/i;
assert(prohibited.test('gh'+'p_'+'a'.repeat(30)));
assert(!prohibited.test('DEMO-WORKSTATION'));
for(const file of allow) {
  const bytes=fs.readFileSync(file);
  if(staged) assert(bytes.equals(git('show',':'+file)), 'Staged bytes differ from working copy');
  { const data = bytes;
    if(file==='assets/dashboard-preview.png') {
      assert.equal(createHash('sha256').update(data).digest('hex'),'e490c11a7f0da150fa8c3af693ad00150954a8ec682b9e16790b3085777a9bd9');
      continue;
    }
    const s=data.toString('utf8');
    assert(!s.includes('\0')&&!s.includes('\uFFFD'),'Unexpected binary: '+file);
    assert(!prohibited.test(s),'Sensitive pattern: '+file);
    if(file.startsWith('demo/')) {
      assert(s.includes('SYNTHETIC DEMONSTRATION DATA'),'Classification: '+file);
      if(file.endsWith('.json')) {
        const j=JSON.parse(s);
        assert(j.data_classification==='synthetic' && j.contains_real_endpoint_data===false && j.source==='fictional demonstration');
      }
    }
    if(file.endsWith('.svg')||file.endsWith('.html')) {
      assert(!/<(?:script|iframe|image|object|embed|link|foreignObject)\b|\b(?:src|href|on\w+)\s*=|url\s*\(|@import/i.test(s),'Active/external asset: '+file);
    }
    if(file.endsWith('.md')) for(const match of s.matchAll(/\]\(([^)#]+)\)/g)) {
      assert(allow.includes(path.posix.normalize(path.posix.join(path.posix.dirname(file),match[1]))),'Broken local link: '+file);
    }
  }
}
const json=name=>JSON.parse(fs.readFileSync('demo/synthetic-'+name+'.json','utf8'));
const score=json('health-scorecard');
const known=score.categories.filter(v=>v.points!==null);
assert.equal(score.categories.length,10);
assert.equal(known.reduce((v,c)=>v+c.points,0),score.earned);
assert.equal(known.length*10,score.assessedMaximum);
assert.equal(known.length*10,score.coveragePercent);
assert.equal(Number((100*score.earned/score.assessedMaximum).toFixed(1)),score.normalizedPercent);
const baseline=json('performance-baseline'), inventory=json('system-inventory');
assert.equal(inventory.modulesGiB.reduce((a,b)=>a+b,0),baseline.capacityGiB);
assert(baseline.samples.every(x=>x.usedMemoryGiB<=inventory.memoryGiB));
const html=fs.readFileSync('demo/dashboard.html','utf8');
assert(html.includes(score.earned+'/'+score.assessedMaximum));
for(const id of fs.readFileSync('demo/synthetic-risk-register.csv','utf8').matchAll(/"([A-Z]+-DEMO-\d+)"/g)) assert(html.includes(id[1]));
console.log('Passed publication checks for '+allow.length+' paths ('+(staged?'index and worktree':'worktree')+').');
