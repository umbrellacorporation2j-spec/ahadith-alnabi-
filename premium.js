/* Pointer-based decorative perspective. Never alters reading text or app state. */
(()=>{
 const allowed='.hero,.phero,.tile,.vcard,.vsq,.stc,.npc';
 let current=null;
 const enabled=()=>matchMedia('(hover:hover) and (pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion:reduce)').matches&&!document.documentElement.classList.contains('noanim');
 const reset=()=>{if(current){current.style.removeProperty('--atelier-rx');current.style.removeProperty('--atelier-ry');current=null}};
 document.addEventListener('pointermove',event=>{
  if(!enabled()){reset();return}
  const card=event.target instanceof Element?event.target.closest(allowed):null;
  if(!card||card.closest('.qr')){reset();return}
  if(current!==card){reset();current=card;card.classList.add('atelier-tilt')}
  const rect=card.getBoundingClientRect();
  card.style.setProperty('--atelier-rx',((.5-(event.clientY-rect.top)/rect.height)*4).toFixed(2)+'deg');
  card.style.setProperty('--atelier-ry',(((event.clientX-rect.left)/rect.width-.5)*5).toFixed(2)+'deg');
 },{passive:true});
 document.addEventListener('pointerout',event=>{if(!event.relatedTarget)reset()},{passive:true});
 window.addEventListener('blur',reset);
})();
