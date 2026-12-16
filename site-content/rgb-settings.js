/* One shared hue clock for all RGB accents, on both directory pages. */
(()=>{
 'use strict';
 const root=document.documentElement, key='usefulaf.appearance.v1';
 const defaults={enabled:false,speed:4,staticColor:0};
 const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
 function clean(raw){return {enabled:raw?.enabled===true,speed:Number.isFinite(raw?.speed)?clamp(raw.speed,.25,4):defaults.speed,staticColor:Number.isFinite(raw?.staticColor)?Math.round(clamp(raw.staticColor,0,360)):0};}
 // Every document starts white; remember only the preferred RGB speed.
 let prefs={...defaults};try{prefs.speed=clean(JSON.parse(localStorage.getItem(key))).speed;}catch{}
 let phase=0,virtualTime=0,last=performance.now();
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const wrapHue=h=>((h%360)+360)%360;
 const hue=()=>wrapHue(190+phase);
 function advance(now){const dt=Math.max(0,now-last);last=now;if(prefs.enabled&&!reduced.matches){virtualTime+=dt*prefs.speed;phase=(phase+dt*prefs.speed*360/12000)%360;}}
 const staticHue=()=>prefs.staticColor-1;
 const staticColor=()=>prefs.staticColor===0?'#ffffff':`hsl(${staticHue()} 96% 61%)`;
 function paint(){root.dataset.uaRgb=prefs.enabled?'on':'off';root.dataset.uaStatic=prefs.staticColor===0?'white':'color';root.style.setProperty('--ua-static-color',staticColor());root.style.setProperty('--ua-frame-hue',String(prefs.enabled?hue():staticHue()));}
 function tick(now){advance(now);if(prefs.enabled&&!reduced.matches)paint();requestAnimationFrame(tick);}
 function update(next,{save=true}={}){advance(performance.now());prefs=clean(next);paint();if(save)try{localStorage.setItem(key,JSON.stringify({speed:prefs.speed}));}catch{};sync();window.dispatchEvent(new Event('uaf:rgb-change'));}
 window.UAFRGB=Object.freeze({matrixColor(base){return prefs.enabled?`hsl(${wrapHue(base+phase)} 96% 61%)`:staticColor();},elapsed(){return virtualTime;},get preferences(){return {...prefs};}});
 paint();requestAnimationFrame(tick);
 function sync(){const on=document.getElementById('uaRGBToggle');if(!on)return;const speed=document.getElementById('uaRGBSpeed');on.checked=prefs.enabled;document.getElementById('uaRGBModeLabel').textContent=prefs.enabled?'RGB':prefs.staticColor===0?'WHITE':'COLOR';speed.value=prefs.speed;speed.disabled=!prefs.enabled;document.getElementById('uaSpeedValue').textContent=`${prefs.speed}×`;const color=document.getElementById('uaStaticColor');color.value=prefs.staticColor;color.disabled=prefs.enabled;document.getElementById('uaStaticValue').textContent=prefs.staticColor===0?'White':`${staticHue()}°`;color.setAttribute('aria-valuetext',prefs.staticColor===0?'White':`${staticHue()} degrees hue`);}
 function mount(){const button=document.getElementById('uaSettingsButton'),panel=document.getElementById('uaSettingsPanel');if(!button||!panel)return;
  const open=(show,focus=false)=>{panel.hidden=!show;button.setAttribute('aria-expanded',String(show));if(focus)button.focus();};
  button.addEventListener('click',()=>open(panel.hidden));document.getElementById('uaSettingsClose').addEventListener('click',()=>open(false,true));
  document.addEventListener('pointerdown',e=>{if(!panel.hidden&&!panel.contains(e.target)&&!button.contains(e.target))open(false);});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){e.preventDefault();open(false,true);}});
  document.getElementById('uaRGBToggle').addEventListener('change',e=>update({...prefs,enabled:e.target.checked}));
  document.getElementById('uaRGBSpeed').addEventListener('input',e=>update({...prefs,speed:Number(e.target.value)}));
  document.getElementById('uaStaticColor').addEventListener('input',e=>update({...prefs,staticColor:Number(e.target.value)}));
  document.getElementById('uaSettingsReset').addEventListener('click',()=>update(defaults));sync();
 }
 document.addEventListener('DOMContentLoaded',mount,{once:true});
 window.addEventListener('storage',e=>{if(e.key===key){try{update({...prefs,speed:clean(JSON.parse(e.newValue)).speed},{save:false});}catch{}}});
 reduced.addEventListener?.('change',()=>{last=performance.now();paint();window.dispatchEvent(new Event('uaf:rgb-change'));});
})();
