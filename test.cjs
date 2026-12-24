const fs=require('node:fs'),vm=require('node:vm');
const html=fs.readFileSync(__dirname+'/dist/index.html','utf8');
let code=html.match(/<script>([\s\S]*?)<\/script>/)[1];
const gradient={addColorStop(){}};
const ctx=new Proxy({createImageData(w,h){return {data:new Uint8ClampedArray(w*h*4)}},createRadialGradient(){return gradient},createLinearGradient(){return gradient}},{get(t,k){return k in t?t[k]:()=>{}},set(t,k,v){t[k]=v;return true}});
const elements=new Map();const el=id=>{if(!elements.has(id))elements.set(id,{style:{},textContent:'',getContext:()=>ctx,querySelectorAll:()=>[],setPointerCapture(){},addEventListener(){},closest(){return null}});return elements.get(id)};
const document={getElementById:el,createElement:()=>({getContext:()=>ctx})};
const box={document,performance:{now:()=>0},requestAnimationFrame(){},console,window:{addEventListener(){}}};
code=code.replace(/\}\)\(\);\s*$/,`
function tap(t,x=20,y=20,pointerControl=false,remaining=0,changed=1){
 let cancelled=false;
 const touches=Array(remaining).fill({clientX:x,clientY:y});
 const changedTouches=Array(changed).fill({clientX:x,clientY:y});
 guardTouchEnd({touches,changedTouches,timeStamp:t,cancelable:true,target:{closest:()=>pointerControl},preventDefault(){cancelled=true}});
 return cancelled;
}
lastTap=null;
if(tap(100))throw Error('First menu tap blocked');
if(!tap(250))throw Error('Double tap zoom not prevented');
if(tap(800)||tap(1200))throw Error('Slow taps blocked');
lastTap=null;
if(tap(1300,20,20)||tap(1420,200,200))throw Error('Separate taps blocked');
if(!tap(2000,15,15,true))throw Error('Canvas/control tap was not protected');
lastTap=null;
if(tap(2100,20,20,false,1)||tap(2200,20,20,false,0,2))throw Error('Multitouch gesture unexpectedly cancelled');
let blocked=false;preventNativeZoom({cancelable:true,preventDefault(){blocked=true}});if(!blocked)throw Error('Gesture zoom not prevented');
console.log('PASS: double tap, canvas tap, menu click, multitouch and native gesture guards.');
for(let j=1;j<=3;j++){level=j;for(let test=0;test<12;test++){
 init();let {seen}=path(1,1);
 for(let o of [...items,exit])if(!seen.has(Math.floor(o.x)+','+Math.floor(o.y))||!padAt(o.x,o.y))throw Error('Unreachable');
 if(new Set(items.map(o=>o.x+','+o.y)).size!==items.length)throw Error('Duplicate fuse');
 playing=true;grace=-1;m.x=p.x;m.y=p.y;p.h=PL;update(.02);if(!playing)throw Error('Unsafe platform');
 p.h=0;p.ground=true;update(.02);if(playing)throw Error('Water capture failed');
 init();playing=true;grace=9999;jump();if(p.ground||p.vy<=0)throw Error('Jump did not start');for(let k=0;k<100;k++)update(.01);if(!p.ground||p.h!==PL)throw Error('Jump landing failed');
 for(let o of items){p.x=o.x;p.y=o.y;update(.02);if(!o.done)throw Error('Fuse collection failed')}
 p.x=exit.x;p.y=exit.y;update(.02);if(playing||action!==(j===3?'reset':'next'))throw Error('Win state failed');
 }render()
}
console.log('PASS: 36 generated mazes, platforms safe, water capture, jump, fuse collection and level completion. Mock canvas renders.');
})();`);
vm.runInNewContext(code,box);
