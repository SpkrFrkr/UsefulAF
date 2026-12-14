// Exercise the actual archive loader without network or browser dependencies.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root = path.join(__dirname, '..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8');
const html = read('site-content/secret.html');
const backup = html.match(/<script\b[^>]*id="secretArchiveBackup"[^>]*>([\s\S]*?)<\/script>/)[1];
const primaryContext = {window:{}};
vm.runInNewContext(read('site-content/secret-data.js'), primaryContext);
const primary = primaryContext.window.UAF_SECRET_ARCHIVE;
const source = read('site-content/secret.js');
const loader = source.slice(source.indexOf('const SECRET_SHEETS_FINGERPRINT'), source.indexOf('\nstart();'));
function run(label, candidate, embedded, expected) {
  const nodes = Object.fromEntries(['searchInput','sheetNav','tableBody','emptyState'].map(id=>[id,{disabled:false,hidden:true,textContent:'',replaceChildren(){this.cleared=true;}}]));
  let renders = 0;
  const sandbox = {window:{UAF_SECRET_ARCHIVE:candidate}, document:{getElementById:()=>({textContent:embedded})}, $:id=>nodes[id], applyPrefs(){}, openAtFirstDirectory(){renders++;}, console:{warn(){},error(){}}, db:undefined};
  vm.runInNewContext(loader+'\nstart();',sandbox);
  if (expected) {
    assert.deepEqual(JSON.parse(JSON.stringify(sandbox.db)),JSON.parse(JSON.stringify(primary)),label);
    assert.equal(renders,1,label); assert.equal(nodes.searchInput.disabled,false,label);
  } else {
    assert.equal(sandbox.db,undefined,label);assert.equal(renders,0,label);
    assert.equal(nodes.searchInput.disabled,true,label);assert.equal(nodes.emptyState.hidden,false,label);
    assert.match(nodes.emptyState.textContent,/INTEGRITY CHECK FAILED/);
    assert.ok(nodes.sheetNav.cleared && nodes.tableBody.cleared,label);
  }
  console.log('PASS:',label);
}
run('valid primary',primary,'invalid',true);
run('missing primary recovers backup',undefined,backup,true);
run('public data rejected; backup recovered',JSON.parse(read('site-content/data.json')),backup,true);
run('stale primary recovers current backup',{...primary,version:'2.7.66'},backup,true);
const corrupt=JSON.parse(JSON.stringify(primary));corrupt.sheets[0].rows.pop();
run('truncated primary recovers backup',corrupt,backup,true);
run('both copies broken: fail closed',corrupt,'null',false);
run('both copies stale: fail closed',{...primary,version:'old'},JSON.stringify({...primary,version:'old'}),false);
