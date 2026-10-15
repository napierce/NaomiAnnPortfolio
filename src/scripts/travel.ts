import { createSceneMotion } from './scene-motion';
export function flightPosition(progress: number) {
  const t = Math.max(0,Math.min(1,progress)); const u = 1-t;
  const x = u*u*u*72 + 3*u*u*t*180 + 3*u*t*t*386 + t*t*t*536;
  const y = u*u*u*192 + 3*u*u*t*8 + 3*u*t*t*252 + t*t*t*68;
  const dx = 3*u*u*(180-72)+6*u*t*(386-180)+3*t*t*(536-386);
  const dy = 3*u*u*(8-192)+6*u*t*(252-8)+3*t*t*(68-252);
  return {x,y,angle:Math.atan2(dy,dx)*180/Math.PI};
}
export function initTravelScenes() {
  document.querySelectorAll<HTMLElement>('[data-travel]').forEach(scene => {
    const plane=scene.querySelector<SVGElement>('[data-travel-plane]');
    let progress=0;
    function place(value:number) { const p=flightPosition(value); plane?.setAttribute('transform',`translate(${p.x.toFixed(2)} ${p.y.toFixed(2)}) rotate(${p.angle.toFixed(2)})`); }
    const motion=createSceneMotion(scene,delta=>{
      if(scene.dataset.mapOpen!=='true')return false;
      progress=Math.min(1,progress+delta/2200);place(progress);return progress<1;
    },()=>{progress=scene.dataset.mapOpen==='true'?1:0;place(progress);});
    scene.querySelectorAll<HTMLButtonElement>('[data-travel-control]').forEach(button=>{
      button.disabled=false;
      button.addEventListener('click',()=>{
        if(button.dataset.travelControl==='map'){
          const open=scene.dataset.mapOpen!=='true';scene.dataset.mapOpen=String(open);button.setAttribute('aria-pressed',String(open));progress=0;place(0);motion.request();
        }else{scene.dataset.postcardBack=String(scene.dataset.postcardBack!=='true');button.setAttribute('aria-pressed',scene.dataset.postcardBack);}
      });
    });
  });
}
