/* ================= loop ================= */
function resize(){const wrap=$('stageWrap'),aw=wrap.clientWidth,ah=wrap.clientHeight,s=Math.min(aw/W,ah/H);
$('stage').style.transform='translate(-50%,-50%) scale('+s+')';
const px=clamp((window.devicePixelRatio||1)*s,1,QUAL.level===0?1.25:1.75);G.px=px;
canvas.width=Math.round(W*px);canvas.height=Math.round(H*px);if(hudCanvas){hudCanvas.width=canvas.width;hudCanvas.height=canvas.height;}vignetteG=null;}
let last=performance.now(),acc=0,errCount=0;
function recoverFromError(err){errCount++;
try{G.cinema=null;G.freeze=null;G.hitstop=0;G.slow=0;
for(const f of G.f){if(!f)continue;
if(f.state==='thrown'||f.state==='throw'){f.state='idle';f.move=null;f.stun=0;f.y=0;f.vy=0;}
if(f.move&&!f.move.pose)f.move=null;
if(!isFinite(f.x)||!isFinite(f.y)){f.x=WORLD/2;f.y=0;f.vx=0;f.vy=0;}}
G.projectiles.length=0;}catch(e){}
if(errCount<=2){console.error('[SF7] recovered:',err);try{sysToast('⚠ 已自动恢复','检测到异常判定，已重置当前动作','#ffb02e');}catch(e){}}}
function logic(){G.frame++;
try{switch(G.screen){
 case 'title':updateFx();break;
case 'fight':if(!G.paused&&!G.guideOpen&&!G.storyOpen)fightSim();else{IN.press.length=0;}break;
case 'vs':G.vsT--;IN.press.length=0;if(G.vsT<=0)beginFight();break;
case 'victory':victorySim();IN.press.length=0;break;
case 'bracket':updateFx();IN.press.length=0;break;
default:IN.press.length=0;}}catch(err){recoverFromError(err);}}
function frame(now){requestAnimationFrame(frame);
const raw=now-last;let dt=Math.min(50,raw);last=now;
QUAL.ms=QUAL.ms*.9+Math.min(raw,80)*.1;
if(QUAL.auto){if(QUAL.ms>27){QUAL.lo++;QUAL.hi=0;}else if(QUAL.ms<17){QUAL.hi++;QUAL.lo=0;}else{QUAL.lo=0;QUAL.hi=0;}
if(QUAL.lo>36&&QUAL.level>0){QUAL.level--;QUAL.lo=0;resize();updateQualLabels();}
if(QUAL.hi>240&&QUAL.level<2){QUAL.level++;QUAL.hi=0;resize();updateQualLabels();}}
const step=1000/60;let speed=1;
if(G.screen==='fight')speed=(G.paused||G.guideOpen||G.storyOpen)?0:(G.turbo?1.28:1)*(G.slow>0?.3:1);
acc+=dt*speed;let n=0;while(acc>=step&&n<4){acc-=step;logic();n++;}if(n>=4)acc=0;
render(now);if(G.screen==='select')renderTiles();}
/* ================= init ================= */
window.SFFX={G,WORLD,GROUND,clamp,lerp,rnd,pick,addP,addMark,addTracer,addRing,addPillar,addDust,addText,sparks,shake,AU,STATS,SEL,MUSIC,BATTLE_TRACKS,WLFX,
  addShock,addArc,addGlyph,addStarBurst,addSmoke,addShard,addFlame,addLeaf,addBolt,addWisp,emitProj,resolveHit,damage,CHARS,SKINS,TIER_OF,skinIdx,skinPal};
if(typeof gl3dInit==='function')gl3dInit(window.SFFX);
buildBG();buildRoster();buildStagePicker();wireGuideTabs();buildCharMoves();buildMechPane();wireUI();IN.init();
updateSoundLabels();updateQualLabels();updatePadLabels();fillStory();
const tl=$('turboPauseLabel');tl.textContent=G.turbo?'ON':'OFF';tl.classList.toggle('off',!G.turbo);
resize();addEventListener('resize',resize);
setScreen('title');requestAnimationFrame(frame);
})();
