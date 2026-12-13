/* One shared hue clock for all RGB accents, on both directory pages. */
(()=>{
 'use strict';
 const root=document.documentElement, key='usefulaf.appearance.v1';
 const defaults={enabled:true,speed:.25,shift:0};
 const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
 function clean(raw){return {enabled:raw?.enabled!==false,speed:Number.isFinite(raw?.speed)?clamp(raw.speed,.25,4):defaults.speed,shift:Number.isFinite(raw?.shift)?clamp(raw.shift,0,360):0};}
 let prefs={...defaults};try{prefs=clean(JSON.parse(localStorage.getItem(key)));}catch{}
 let phase=0,virtualTime=0,last=performance.now();
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 // Hue shift is an absolute angular offset to the shared palette, not a speed change.
 const wrapHue=h=>((h%360)+360)%360;
 const hue=()=>wrapHue(190+phase+prefs.shift);
 function advance(now){const dt=Math.max(0,now-last);last=now;if(prefs.enabled&&!reduced.matches){virtualTime+=dt*prefs.speed;phase=(phase+dt*prefs.speed*360/12000)%360;}}
 function paint(){root.dataset.uaRgb=prefs.enabled?'on':'off';root.style.setProperty('--ua-frame-hue',String(hue()));root.style.setProperty('--ua-hue-shift',String(prefs.shift));}
 function tick(now){advance(now);if(prefs.enabled&&!reduced.matches)paint();requestAnimationFrame(tick);}
 function update(next,{save=true}={}){advance(performance.now());prefs=clean(next);paint();if(save)try{localStorage.setItem(key,JSON.stringify(prefs));}catch{};sync();window.dispatchEvent(new Event('uaf:rgb-change'));}
 window.UAFRGB=Object.freeze({matrixColor(base){return prefs.enabled?`hsl(${wrapHue(base+phase+prefs.shift)} 96% 61%)`:'#ffffff';},elapsed(){return virtualTime;},get preferences(){return {...prefs};}});
 paint();requestAnimationFrame(tick);
 function sync(){const on=document.getElementById('uaRGBToggle');if(!on)return;const speed=document.getElementById('uaRGBSpeed'),shift=document.getElementById('uaRGBShift');on.checked=prefs.enabled;document.getElementById('uaRGBModeLabel').textContent=prefs.enabled?'RGB':'WHITE';speed.value=prefs.speed;shift.value=prefs.shift;speed.disabled=shift.disabled=!prefs.enabled;document.getElementById('uaSpeedValue').textContent=`${prefs.speed}×`;document.getElementById('uaShiftValue').textContent=`${prefs.shift}°`;}
 function mount(){const button=document.getElementById('uaSettingsButton'),panel=document.getElementById('uaSettingsPanel');if(!button||!panel)return;
  const open=(show,focus=false)=>{panel.hidden=!show;button.setAttribute('aria-expanded',String(show));if(focus)button.focus();};
  button.addEventListener('click',()=>open(panel.hidden));document.getElementById('uaSettingsClose').addEventListener('click',()=>open(false,true));
  document.addEventListener('pointerdown',e=>{if(!panel.hidden&&!panel.contains(e.target)&&!button.contains(e.target))open(false);});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){e.preventDefault();open(false,true);}});
  document.getElementById('uaRGBToggle').addEventListener('change',e=>update({...prefs,enabled:e.target.checked}));
  document.getElementById('uaRGBSpeed').addEventListener('input',e=>update({...prefs,speed:Number(e.target.value)}));
  for(const event of ['input','change'])document.getElementById('uaRGBShift').addEventListener(event,e=>update({...prefs,shift:Number(e.target.value)}));
  document.getElementById('uaSettingsReset').addEventListener('click',()=>update(defaults));sync();
 }
 document.addEventListener('DOMContentLoaded',mount,{once:true});
 window.addEventListener('storage',e=>{if(e.key===key){try{update(clean(JSON.parse(e.newValue)),{save:false});}catch{}}});
 reduced.addEventListener?.('change',()=>{last=performance.now();paint();window.dispatchEvent(new Event('uaf:rgb-change'));});
})();
