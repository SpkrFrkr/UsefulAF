// Responsive navigation and scroll hints, shared by both archives.
(()=>{
 const mq=matchMedia('(max-width: 900px)');
 const side=document.querySelector('.sidebar'), toggle=document.getElementById('mobileDirectoryToggle'), nav=document.getElementById('sheetNav'), current=document.getElementById('mobileDirectoryCurrent'), scroll=document.querySelector('.table-scroll'), table=document.getElementById('resourceTable'), hint=document.getElementById('mobileScrollHint');
 if(!side||!toggle||!nav||!table||!scroll)return;
 const setOpen=open=>{side.classList.toggle('mobile-directory-open',open);toggle.setAttribute('aria-expanded',String(open))};
 const sync=()=>{const active=nav.querySelector('.nav-item.active span:first-child');current.textContent=active?.textContent||'';const count=table.querySelectorAll('colgroup col').length||2;table.style.setProperty('--mobile-column-count',count);table.dataset.mobileColumns=String(count);hint.hidden=!mq.matches||scroll.scrollWidth<=scroll.clientWidth+2;};
 toggle.addEventListener('click',()=>setOpen(toggle.getAttribute('aria-expanded')!=='true'));
 nav.addEventListener('click',e=>{if(mq.matches&&e.target.closest('.nav-item')){setOpen(false);toggle.focus({preventScroll:true});}});
 nav.addEventListener('keydown',e=>{if(mq.matches&&e.key==='Escape'){setOpen(false);toggle.focus();}});
 const onLayout=()=>{setOpen(!mq.matches);sync();};
 mq.addEventListener('change',onLayout);onLayout();
 new MutationObserver(sync).observe(nav,{childList:true,subtree:true});
 new MutationObserver(sync).observe(table.querySelector('colgroup'),{childList:true});
 if(typeof ResizeObserver==='function'){const ro=new ResizeObserver(sync);ro.observe(scroll);ro.observe(table);}
 // The existing keyboard sequence remains unchanged. Touch-only equivalent:
 // ten quick taps on the curator tagline on the public archive.
 if(document.getElementById('gameControls')){
  const tagline=document.querySelector('.brand-tagline');let taps=0,last=0;
  tagline?.addEventListener('pointerup',e=>{if(e.pointerType!=='touch')return;const now=performance.now();taps=now-last>900?1:taps+1;last=now;if(taps===10){sessionStorage.setItem('ua-secret','1');location.href='./site-content/secret.html';}});
 }
})();
