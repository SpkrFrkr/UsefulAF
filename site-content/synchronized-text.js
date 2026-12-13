/* Convert directory lettering and actual legacy yellow text; do not recolor artwork, backgrounds,
   links in other colors, flags, or the independently randomized Matrix canvas. */
(()=>{
 'use strict';
 const legacy=new Set(['rgb(245, 245, 0)','rgb(255, 230, 109)','rgb(255, 216, 77)','rgb(255, 223, 54)','rgb(255, 255, 0)','rgb(255, 240, 160)','rgb(249, 213, 141)','rgb(255, 220, 56)']);
 const exclude='script,style,textarea,input,select,option,svg,canvas,noscript,.uaf-rgb-text,.social-rgb-label';
 function isYellow(c){if(legacy.has(c))return true;const m=c.match(/^rgba?\(\s*(\d+),\s*(\d+),\s*(\d+)/);if(!m)return false;const [r,g,b]=m.slice(1).map(Number);return r>=190&&g>=170&&b<=155&&r-g<=85&&g-b>=65;}
 function convert(root){
  if(!root?.isConnected)return;
  if(root.nodeType===1 && root.closest(exclude))return;
  const nodes=[];
  if(root.nodeType===3)nodes.push(root);
  else {const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);while(walker.nextNode())nodes.push(walker.currentNode);}
  const styles=new Map();
  for(const node of nodes){
   const parent=node.parentElement;
   if(!node.textContent.trim()||!parent||parent.closest(exclude))continue;
   if(!styles.has(parent)){
    const s=getComputedStyle(parent);
    styles.set(parent,!!parent.closest('.sidebar')||isYellow(s.color)||isYellow(s.webkitTextFillColor));
   }
   if(!styles.get(parent))continue;
   const span=document.createElement('span');span.className='uaf-rgb-text';
   node.replaceWith(span);span.append(node);
  }
 }
 const observer=new MutationObserver(records=>{
  for(const r of records){
   if(r.type==='characterData')convert(r.target);
   else for(const n of r.addedNodes)convert(n);
  }
 });
 convert(document.body);
 observer.observe(document.body,{subtree:true,childList:true,characterData:true});
 // Handle controls that were yellow only on hover/focus without new clocks.
 for(const event of ['pointerover','focusin'])document.addEventListener(event,e=>{
  const target=e.target.closest?.('button,a');if(target)convert(target);
 },{passive:true});
})();
