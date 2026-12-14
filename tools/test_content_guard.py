"""Regression tests for deletion, movement and cross-archive corruption."""
import importlib.util, json, pathlib, re, shutil, tempfile
ROOT=pathlib.Path(__file__).resolve().parent.parent
spec=importlib.util.spec_from_file_location('guard', ROOT/'tools/verify_content.py')
guard=importlib.util.module_from_spec(spec);spec.loader.exec_module(guard)
def edit_public(root, transform):
    path=root/'site-content/data.json';data=json.loads(path.read_text());transform(data)
    data['contentRows']=sum(len(s['rows']) for s in data['sheets']);path.write_text(json.dumps(data,ensure_ascii=False))
    page=root/'index.html';page.write_text(re.sub(r'(<script\b[^>]*id="embeddedData"[^>]*>).*?(</script>)',lambda m:m[1]+json.dumps(data,ensure_ascii=False)+m[2],page.read_text(),flags=re.S))
def expect_failure(name, mutator, message):
    with tempfile.TemporaryDirectory() as tmp:
        root=pathlib.Path(tmp)/'site';shutil.copytree(ROOT,root,ignore=shutil.ignore_patterns('__pycache__','.git'))
        guard.ROOT=root;guard.LOCK=root/'tools/content-lock.json';mutator(root)
        try:guard.verify(accept_additions=True)
        except ValueError as e:
            assert message in str(e),str(e); print('PASS:',name)
        else:raise AssertionError('Unexpectedly accepted '+name)
def reorder(data):
    rows=data['sheets'][0]['rows'];rows[0],rows[1]=rows[1],rows[0]
expect_failure('protected public row deleted',lambda p:edit_public(p,lambda d:d['sheets'][0]['rows'].pop()),'protected rows missing')
expect_failure('protected public rows reordered',lambda p:edit_public(p,reorder),'protected row order changed')
expect_failure('public data substituted for secret archive',lambda p:(p/'site-content/secret-data.js').write_text('window.UAF_SECRET_ARCHIVE = '+(p/'site-content/data.json').read_text().strip()+';'),'Secret primary and backup copies differ')
expect_failure('local dependency missing',lambda p:(p/'site-content/mobile.js').unlink(),'missing local dependency')
