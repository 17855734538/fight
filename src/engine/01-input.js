/* ================= input（Q/E 已移除） ================= */
const KEYMAP1={KeyA:'left',KeyD:'right',KeyW:'up',KeyS:'down',KeyJ:'lp',KeyK:'mk',KeyL:'hk',KeyU:'proj',KeyI:'ex',KeyO:'impact',KeyP:'super'};
const ARROWS={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down'};
const KEYMAP2={Digit1:'lp',Digit2:'mk',Digit3:'hk',Digit4:'proj',Digit5:'ex',Digit6:'impact',Digit7:'super',Numpad1:'lp',Numpad2:'mk',Numpad3:'hk'};
const PAD2ROW={Numpad4:'proj',Numpad5:'ex',Numpad6:'impact',Numpad7:'super'};
const PAD2FULL={Numpad8:'up',Numpad4:'left',Numpad5:'down',Numpad6:'right',Numpad7:'proj',Numpad9:'ex',NumpadAdd:'impact',NumpadEnter:'super'};
const BLOCK_KEYS=['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Space','Slash','F11','Tab','NumpadAdd','NumpadEnter','NumpadDecimal'];
const IN={down:new Set(),press:[],kd(c){return this.down.has(c);},clearAll(){this.down.clear();this.press.length=0;},
init(){addEventListener('keydown',e=>{AU.unlock();if(BLOCK_KEYS.includes(e.code))e.preventDefault();
if(e.code==='F11'){if(!e.repeat)toggleFullscreen();return;}
if(!e.repeat){this.press.push(e.code);handleUIKey(e);}this.down.add(e.code);},{passive:false});
addEventListener('keyup',e=>{if(BLOCK_KEYS.includes(e.code))e.preventDefault();this.down.delete(e.code);},{passive:false});
addEventListener('blur',()=>{this.clearAll();autoPause();});
document.addEventListener('visibilitychange',()=>{if(document.hidden){this.clearAll();autoPause();}});
addEventListener('pointerdown',()=>AU.unlock(),{passive:true});
addEventListener('contextmenu',e=>{if(G.screen==='fight')e.preventDefault();});}};
function p2map(){return CFG.p2pad?PAD2FULL:PAD2ROW;}
function buildCtrls(){const solo=G.mode!=='versus';
const c1={left:false,right:false,up:false,down:false,guard:false,run:false,e:{}};
const c2={left:false,right:false,up:false,down:false,guard:false,run:false,e:{}};
const pm=p2map();
for(const code of IN.down){const a=KEYMAP1[code];if(a)c1[a]=true;const ar=ARROWS[code];
if(solo){if(ar)c1[ar]=true;}else{if(ar)c2[ar]=true;const b=KEYMAP2[code];if(b)c2[b]=true;const c=pm[code];if(c)c2[c]=true;}}
for(const code of IN.press){const a=KEYMAP1[code];if(a)c1.e[a]=true;const ar=ARROWS[code];
if(solo){if(ar)c1.e[ar]=true;}else{if(ar)c2.e[ar]=true;const b=KEYMAP2[code];if(b)c2.e[b]=true;const c=pm[code];if(c)c2.e[c]=true;}}
IN.press.length=0;return [c1,c2];}
let lastFsExit=-9999;
function fsElement(){return document.fullscreenElement||document.webkitFullscreenElement||null;}
function toggleFullscreen(){const el=document.documentElement;
try{if(fsElement()){const ex=document.exitFullscreen||document.webkitExitFullscreen;if(ex){const p=ex.call(document);if(p&&p.catch)p.catch(()=>{});}}
else{const rq=el.requestFullscreen||el.webkitRequestFullscreen;if(rq){const p=rq.call(el,{navigationUI:'hide'});if(p&&p.catch)p.catch(()=>{});}else sysToast('此浏览器不支持全屏','请使用浏览器菜单的全屏功能');}}catch(e){}
setTimeout(resize,120);setTimeout(resize,420);}
function onFsChange(){if(!fsElement())lastFsExit=performance.now();const b=$('btnFull');if(b)b.innerHTML=fsElement()?'⛶ 退出全屏 <em>F11</em>':'⛶ 全屏 <em>F11</em>';resize();}
