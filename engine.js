/* engine.js · VER 6.2 · 完整替换
主体引擎（输入/物理/判定/渲染/主循环）
本版更新：① 女性体态绘制分支（长发及腰飘动 / 腰身曲线 / 裙摆 / 柔和面部）——由角色数据 female:true 启用
② 奥义通用扩展钩子：sup.unblockable / reach / box / cinemaDur / onTick / onHit（供 data.js 配置，无需再改引擎）
③ 其余逻辑与 VER6.1 完全一致：锦标赛 / 空格暂停 / 地图 / 招式表 */
(function(){'use strict';
/* ================= utils ================= */
const W=1280,H=720,GROUND=600,WORLD=1600,FONT='"Arial Black","Microsoft YaHei",sans-serif';
const $=id=>document.getElementById(id);
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const lerp=(a,b,t)=>a+(b-a)*t;
const rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
const ease=t=>t*t*(3-2*t);
const pick=a=>a[Math.floor(Math.random()*a.length)];
function rr(c,x,y,w,h,r){r=Math.min(r,w/2,h/2);c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
function loadJSON(k,d){try{const v=localStorage.getItem(k);return v?Object.assign({},d,JSON.parse(v)):Object.assign({},d);}catch(e){return Object.assign({},d);}}
function saveJSON(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
function mkCanvas(w,h){const cv=document.createElement('canvas');cv.width=w;cv.height=h;return cv;}
/* ================= baked sprite cache ================= */
const glowCache=new Map(),coilCache=new Map(),haloCache=new Map();
const GSIZES=[8,12,16,24,32,48,64,96,128,192,256];
function qsize(r){for(const s of GSIZES)if(r<=s)return s;return 256;}
function glowSprite(col,size){const k=col+'|'+size;let v=glowCache.get(k);
if(!v){v=mkCanvas(size*2,size*2);const c=v.getContext('2d');const g=c.createRadialGradient(size,size,0,size,size,size);
g.addColorStop(0,'#ffffff');g.addColorStop(.26,col);g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(0,0,size*2,size*2);glowCache.set(k,v);}return v;}
function glowDot(c,x,y,r,col,alpha){const s=qsize(r),img=glowSprite(col,s);c.globalAlpha=alpha===undefined?1:alpha;c.globalCompositeOperation='lighter';c.drawImage(img,x-r,y-r,r*2,r*2);c.globalCompositeOperation='source-over';c.globalAlpha=1;}
function glowEllipse(c,x,y,rx,ry,col,alpha){const s=qsize(Math.max(rx,ry)),img=glowSprite(col,s);c.globalAlpha=alpha;c.globalCompositeOperation='lighter';c.drawImage(img,x-rx,y-ry,rx*2,ry*2);c.globalCompositeOperation='source-over';c.globalAlpha=1;}
function drawCoilFrame(c,ox,oy,phase,col,col2,front){const n=30,pts=[];
for(let i=0;i<n;i++){const a=phase-i*.24;pts.push({x:Math.cos(a)*80*(1-i*.006),y:-72-i*3.4+Math.sin(a)*26,d:Math.sin(a),s:1-i/n*.72});}
c.save();c.translate(ox,oy);c.lineCap='round';c.lineJoin='round';
if(front){c.globalCompositeOperation='lighter';c.shadowColor=col;c.shadowBlur=9;}
for(let i=n-1;i>0;i--){const p=pts[i],q=pts[i-1];if((p.d>=0)!==front)continue;
c.globalAlpha=front?.92:.42;c.strokeStyle=front?col:col2;c.lineWidth=13*p.s;c.beginPath();c.moveTo(p.x,p.y);c.lineTo(q.x,q.y);c.stroke();
if(i%3===0){c.globalAlpha=front?.7:.25;c.fillStyle=col2;c.beginPath();c.moveTo(p.x,p.y-6*p.s);c.lineTo(p.x+3,p.y-13*p.s);c.lineTo(p.x+6*p.s,p.y-5*p.s);c.closePath();c.fill();}}
const h=pts[0],h2=pts[1];
if((h.d>=0)===front){const ang=Math.atan2(h.y-h2.y,h.x-h2.x);c.save();c.translate(h.x,h.y);c.rotate(ang);
c.globalAlpha=front?1:.5;c.fillStyle=col;c.beginPath();c.ellipse(0,0,17,10,0,0,7);c.fill();
c.beginPath();c.moveTo(12,-4);c.lineTo(24,-2);c.lineTo(24,3);c.lineTo(12,5);c.closePath();c.fill();
c.strokeStyle=col2;c.lineWidth=3;c.beginPath();c.moveTo(-4,-8);c.quadraticCurveTo(-14,-20,-2,-26);c.stroke();
c.beginPath();c.moveTo(4,-8);c.quadraticCurveTo(-4,-22,8,-27);c.stroke();
c.lineWidth=1.6;c.globalAlpha=front?.8:.35;c.beginPath();c.moveTo(22,0);c.quadraticCurveTo(34,5,42,3);c.stroke();
c.beginPath();c.moveTo(22,3);c.quadraticCurveTo(32,11,40,12);c.stroke();
c.fillStyle='#fff';c.beginPath();c.arc(8,-3,2.6,0,7);c.fill();
c.fillStyle=col2;for(let i=0;i<4;i++){c.beginPath();c.moveTo(-8-i*3,-6);c.lineTo(-14-i*4,-14-i*2);c.lineTo(-4-i*3,-8);c.closePath();c.fill();}
c.restore();}
c.restore();c.globalAlpha=1;c.globalCompositeOperation='source-over';c.shadowBlur=0;}
function coilSheet(col,col2){const k=col+'|'+col2;let sh=coilCache.get(k);if(sh)return sh;
const N=16,tw=190,th=240,cols=8,rows=2;const back=mkCanvas(tw*cols,th*rows),front=mkCanvas(tw*cols,th*rows);
const bc=back.getContext('2d'),fc=front.getContext('2d');
for(let f=0;f<N;f++){const ph=f*(Math.PI*2/N),ox=(f%cols)*tw+95,oy=Math.floor(f/cols)*th+228;drawCoilFrame(bc,ox,oy,ph,col,col2,false);drawCoilFrame(fc,ox,oy,ph,col,col2,true);}
sh={back,front,tw,th,N,cols};if(coilCache.size>=3){const first=coilCache.keys().next().value;coilCache.delete(first);}coilCache.set(k,sh);return sh;}
function drawCoil(c,f,layer,pal,gy){const sh=coilSheet(pal.fx,pal.fx2);const idx=Math.floor(G.frame/8)%sh.N;
const sx=(idx%sh.cols)*sh.tw,sy=Math.floor(idx/sh.cols)*sh.th;const s=f.CH.scale*(f.pscale||1);
c.drawImage(layer==='front'?sh.front:sh.back,sx,sy,sh.tw,sh.th,f.x-95*s,gy+f.y-228*s,sh.tw*s,sh.th*s);}
function haloSprite(pal){const k=pal.fx;let h=haloCache.get(k);if(h)return h;
const ring=mkCanvas(220,220),rc=ring.getContext('2d');rc.translate(110,110);rc.globalCompositeOperation='lighter';
rc.strokeStyle=pal.fx;rc.lineWidth=2;rc.globalAlpha=.75;rc.beginPath();rc.arc(0,0,66,0,7);rc.stroke();rc.beginPath();rc.arc(0,0,42,0,7);rc.stroke();
for(let i=0;i<12;i++){const a=i*Math.PI/6;rc.beginPath();rc.moveTo(Math.cos(a)*60,Math.sin(a)*60);rc.lineTo(Math.cos(a)*72,Math.sin(a)*72);rc.stroke();}
rc.fillStyle=pal.fx2;rc.font='900 13px '+FONT;rc.textAlign='center';rc.textBaseline='middle';
for(let i=0;i<4;i++){const a=i*Math.PI/2;rc.fillText('龍',Math.cos(a)*54,Math.sin(a)*54);}
const pillar=mkCanvas(120,324),pc=pillar.getContext('2d');const pg=pc.createLinearGradient(0,0,0,324);
pg.addColorStop(0,'rgba(0,0,0,0)');pg.addColorStop(.55,pal.fx+'33');pg.addColorStop(1,pal.fx+'66');pc.fillStyle=pg;pc.fillRect(0,0,120,324);
h={ring,pillar};haloCache.set(k,h);return h;}
function drawHalo(c,f,gy){const h=haloSprite(f.pal),s=f.CH.scale,cx=f.x,cy=gy+f.y-64;
if(QUAL.level>0){c.globalCompositeOperation='lighter';c.globalAlpha=.4+.14*Math.sin(f.animT*.05);c.drawImage(h.pillar,cx-60*s,cy-250*s,120*s,314*s);c.globalAlpha=1;c.globalCompositeOperation='source-over';}
c.save();c.translate(cx,cy);c.rotate(f.animT*.006);c.scale(s,s);c.globalCompositeOperation='lighter';c.globalAlpha=.55;c.drawImage(h.ring,-110,-110);c.restore();c.globalAlpha=1;c.globalCompositeOperation='source-over';}
/* ================= state ================= */
const STATS=loadJSON('sf5_stats',{wins:0,maxCombo:0,points:0,throws:0,just:0,used:[],ach:{},tourWins:0,stages:[]});
const CFG=loadJSON('sf5_cfg',{sound:true,turbo:false,diff:2,mode:'single',qual:-1,p2pad:false,hud:true,stage:-1,tourSize:8});
const QUAL={level:2,auto:CFG.qual<0,manual:CFG.qual,ms:16,hi:0,lo:0};
if(!QUAL.auto)QUAL.level=clamp(CFG.qual,0,2);
const G={screen:'title',demo:true,mode:CFG.mode,diff:CFG.diff,turbo:CFG.turbo,paused:false,guideOpen:false,storyOpen:false,
frame:0,px:1,round:1,wins:[0,0],timer:99,timerF:0,phase:'intro',phaseT:0,hitstop:0,slow:0,shakeT:0,shakeAmp:0,flash:0,flashColor:'#fff',
freeze:null,cinema:null,koWinner:0,f:[],projectiles:[],particles:[],announce:[],amb:[],marks:[],stageIdx:0,stageSel:CFG.stage,
combo:[{n:0,t:0,counter:false},{n:0,t:0,counter:false}],cam:{x:WORLD/2,z:1},matchMaxCombo:0,perfect:false,vsT:0,victoryShown:false,
counters:[0,0],lastHitSuper:[false,false],lastArch:'',teams:null,teamIdx:[0,0],gauntlet:null,bossUnlocked:false,victoryChar:0,
matchWinner:0,pendingRestore:null,watch:null,demoAIs:null};
G.bossUnlocked=!!STATS.ach.gauntlet;
/* ================= audio ================= */
const MUSIC={
menu:{bpm:96,kick:[1,0,0,0,0,0,0,0,1,0,0,0,0,0,1,0],snare:[0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0],hat:[0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,0],cut:520,lg:.026,bg:.16,bass:[55,0,0,0,82.4,0,0,0,65.4,0,0,0,73.4,0,0,0],lead:[220,0,261.6,0,329.6,0,261.6,0,392,0,329.6,0,261.6,0,220,0],chord:[110,130.8,164.8]},
battle:{bpm:132,kick:[1,0,0,0,0,0,1,0,1,0,0,0,0,0,0,0],snare:[0,0,0,0,1,0,0,0,0,0,1,0,1,0,0,1],hat:[1,0,1,1,1,0,1,0,1,1,1,0,1,0,1,1],cut:900,lg:.05,bg:.24,bass:[55,55,0,55,0,82.4,0,55,65.4,0,65.4,0,73.4,0,49,0],lead:[440,0,523.3,0,659.3,0,523.3,587.3,0,440,0,392,0,523.3,0,0],chord:[110,130.8,164.8]},
tour:{bpm:140,kick:[1,0,0,1,0,0,1,0,1,0,0,0,1,0,0,0],snare:[0,0,0,0,1,0,0,1,0,0,1,0,1,0,1,0],hat:[1,1,1,0,1,1,1,0,1,1,1,0,1,1,1,1],cut:1050,lg:.055,bg:.26,bass:[55,0,55,82.4,0,55,0,65.4,73.4,0,73.4,0,82.4,0,98,0],lead:[440,523.3,659.3,0,587.3,523.3,440,0,392,440,523.3,0,659.3,0,587.3,0],chord:[110,164.8,220]},
boss:{bpm:148,kick:[1,0,0,1,0,1,0,0,1,0,0,1,0,1,0,0],snare:[0,0,0,0,1,0,0,0,0,0,1,0,1,0,1,1],hat:[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],cut:1300,lg:.06,bg:.28,bass:[49,49,58.3,49,73.4,49,65.4,58.3,49,49,58.3,49,82.4,73.4,65.4,58.3],lead:[392,466.2,523.3,0,622.3,523.3,466.2,0,392,0,349.2,392,466.2,0,523.3,0],chord:[98,116.5,146.8]},
final:{bpm:156,kick:[1,0,1,0,0,1,0,1,1,0,1,0,0,1,0,1],snare:[0,0,0,0,1,0,0,1,0,0,1,0,1,1,1,1],hat:[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],cut:1500,lg:.065,bg:.3,bass:[49,49,49,73.4,58.3,58.3,65.4,49,49,49,82.4,73.4,65.4,65.4,58.3,49],lead:[523.3,622.3,698.5,784,698.5,622.3,523.3,0,466.2,523.3,622.3,0,784,0,698.5,622.3],chord:[98,146.8,196]},
victory:{bpm:118,kick:[1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0],snare:[0,0,0,0,1,0,0,0,0,0,0,0,1,0,1,0],hat:[0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,0],cut:1100,lg:.05,bg:.2,bass:[65.4,0,0,0,98,0,0,0,87.3,0,0,0,110,0,0,0],lead:[523.3,659.3,784,0,1046.5,0,784,0,659.3,0,523.3,0,784,0,0,0],chord:[130.8,164.8,196]}};
const AU={ctx:null,on:CFG.sound,master:null,sfxG:null,musG:null,noiseBuf:null,intensity:'menu',nextNote:0,step:0,energy:0,last:{},
unlock(){if(this.ctx){if(this.ctx.state==='suspended')this.ctx.resume();return;}
try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;const ctx=this.ctx=new AC();
this.master=ctx.createGain();this.master.gain.value=this.on?.85:0;
const comp=ctx.createDynamicsCompressor();comp.threshold.value=-15;comp.knee.value=24;comp.ratio.value=6;comp.attack.value=.003;comp.release.value=.2;
this.master.connect(comp);comp.connect(ctx.destination);
this.sfxG=ctx.createGain();this.sfxG.gain.value=1;this.sfxG.connect(this.master);
this.musG=ctx.createGain();this.musG.gain.value=.24;this.musG.connect(this.master);
const len=Math.floor(ctx.sampleRate*1.2),ir=ctx.createBuffer(2,len,ctx.sampleRate);
for(let ch=0;ch<2;ch++){const d=ir.getChannelData(ch);for(let i=0;i<len;i++){const t=i/len;d[i]=(Math.random()*2-1)*Math.pow(1-t,2.6)*(1-t*.2);}}
this.rev=ctx.createConvolver();this.rev.buffer=ir;this.revG=ctx.createGain();this.revG.gain.value=.3;this.rev.connect(this.revG);this.revG.connect(this.master);
this.send=ctx.createGain();this.send.gain.value=.17;this.sfxG.connect(this.send);this.send.connect(this.rev);
const nl=ctx.sampleRate;this.noiseBuf=ctx.createBuffer(1,nl,ctx.sampleRate);const nd=this.noiseBuf.getChannelData(0);for(let i=0;i<nl;i++)nd[i]=Math.random()*2-1;
this.nextNote=ctx.currentTime+.08;this.step=0;setInterval(()=>this.schedule(),100);}catch(e){}},
setOn(v){this.on=v;CFG.sound=v;saveJSON('sf5_cfg',CFG);if(this.ctx)this.master.gain.setTargetAtTime(v?.85:0,this.ctx.currentTime,.03);updateSoundLabels();},
duck(v){if(this.ctx)this.musG.gain.setTargetAtTime(v?.06:.24,this.ctx.currentTime,.15);},
setIntensity(n){if(this.intensity===n)return;this.intensity=n;this.step=0;if(this.ctx)this.nextNote=Math.max(this.nextNote,this.ctx.currentTime+.05);},
setEnergy(v){this.energy=clamp(v,0,1);},
tone(f0,f1,dur,type,vol,when){if(!this.ctx||!this.on)return;const t=when||this.ctx.currentTime;const o=this.ctx.createOscillator(),g=this.ctx.createGain();o.type=type;
o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);
g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(this.sfxG);o.start(t);o.stop(t+dur+.02);},
noise(dur,vol,f0,f1,q,when,type){if(!this.ctx||!this.on)return;const t=when||this.ctx.currentTime;const s=this.ctx.createBufferSource();s.buffer=this.noiseBuf;s.loop=true;
const f=this.ctx.createBiquadFilter();f.type=type||'bandpass';f.Q.value=q||1;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(Math.max(40,f1||f0),t+dur);
const g=this.ctx.createGain();g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(f);f.connect(g);g.connect(this.sfxG);s.start(t);s.stop(t+dur+.02);},
thump(f0,f1,dur,vol,when){if(!this.ctx||!this.on)return;const t=when||this.ctx.currentTime;const o=this.ctx.createOscillator(),g=this.ctx.createGain();o.type='sine';
o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(18,f1),t+dur);
g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(this.sfxG);o.start(t);o.stop(t+dur+.02);},
crack(vol,f,when){this.noise(.035,vol,f,f*.5,1.2,when,'highpass');},
sfx(n){if(!this.ctx||!this.on)return;const now=this.ctx.currentTime,prev=this.last[n]||0;if(now-prev<.022)return;this.last[n]=now;const t=now,v=rnd(.94,1.07);
switch(n){
case 'hover':this.tone(880,880,.04,'square',.03);break;
case 'select':this.tone(660,690,.06,'square',.09);break;
case 'confirm':this.tone(520,780,.09,'square',.12);this.tone(780,1040,.1,'square',.09,t+.07);break;
case 'deny':this.tone(220,130,.14,'sawtooth',.1);this.noise(.08,.06,400,180,1);break;
case 'whoosh':this.noise(.1,.1,500,1700,1.5);break;
case 'swingH':this.noise(.17,.15,300,2400,2);this.thump(120,60,.1,.08);break;
case 'jump':this.noise(.09,.06,700,1800,1);this.tone(300,520,.09,'sine',.05);break;
case 'dash':this.noise(.14,.12,400,2400,2);this.thump(150,70,.09,.1);break;
case 'hitL':this.crack(.2,4200*v);this.noise(.06,.2,2200*v,700,1);this.tone(280*v,130,.06,'square',.15);this.thump(150,60,.07,.16);break;
case 'hitM':this.crack(.26,3400*v);this.noise(.1,.28,1500*v,340,1);this.tone(210*v,80,.1,'square',.2);this.thump(130,44,.14,.32);break;
case 'hitH':this.crack(.34,2800*v);this.noise(.19,.36,1100*v,170,1);this.tone(170*v,44,.19,'square',.26);this.thump(115,30,.26,.46);this.noise(.06,.18,4600,2200,3,t+.02);this.tone(760,300,.1,'triangle',.08,t+.01);break;
case 'block':this.tone(880,260,.08,'triangle',.15);this.noise(.07,.13,3200,1200,3);this.tone(1500,900,.05,'square',.06);break;
case 'just':this.tone(1560,2100,.1,'sine',.17);this.tone(2100,2800,.14,'sine',.11,t+.05);this.noise(.1,.13,5200,3000,5);this.thump(180,90,.1,.14);break;
case 'crush':this.noise(.28,.32,900,140,1);this.tone(320,55,.32,'sawtooth',.24);this.thump(90,26,.4,.42);break;
case 'counter':this.tone(1250,1250,.07,'sine',.17);this.tone(1680,1680,.11,'sine',.14,t+.06);this.crack(.16,5000);break;
case 'charge':this.noise(.22,.1,300,1500,2);this.tone(150,340,.2,'sawtooth',.08);break;
case 'fire':this.noise(.26,.19,1200,300,1);this.tone(330,90,.26,'sawtooth',.14);this.thump(120,50,.16,.2);break;
case 'exfire':this.noise(.32,.24,1700,240,1);this.tone(430,80,.32,'sawtooth',.17);this.tone(210,58,.34,'square',.1);this.thump(110,34,.3,.34);break;
case 'gun':this.crack(.3,5200);this.noise(.08,.26,3500,500,1);this.tone(950,150,.07,'square',.18);this.thump(150,50,.08,.2);break;
case 'slash':this.noise(.15,.22,2900,900,3);this.tone(1900,600,.11,'sawtooth',.08);this.crack(.14,6000);break;
case 'ice':this.tone(1900,2700,.13,'sine',.11);this.noise(.15,.16,5200,2400,4);this.tone(2600,3400,.1,'sine',.06,t+.05);break;
case 'clash':this.tone(1000,300,.13,'triangle',.16);this.noise(.11,.16,2600,800,2);this.crack(.2,5200);break;
case 'impact':this.tone(72,44,.32,'sawtooth',.3);this.noise(.22,.28,620,120,1);this.thump(95,26,.4,.5);break;
case 'quake':this.tone(62,26,.5,'sine',.46);this.noise(.4,.3,320,55,1);this.thump(80,22,.55,.55);this.crack(.2,2200);break;
case 'armor':this.tone(520,300,.1,'triangle',.16);this.noise(.08,.14,2300,900,4);break;
case 'grab':this.noise(.1,.16,900,400,1);this.tone(300,180,.1,'square',.1);break;
case 'slam':this.tone(125,33,.32,'sine',.44);this.noise(.24,.34,520,100,1);this.thump(85,24,.42,.5);break;
case 'super':this.tone(100,950,.5,'sawtooth',.2);this.noise(.55,.17,400,3200,1);this.tone(60,48,.55,'sine',.26);this.thump(70,26,.7,.4);break;
case 'roar':this.tone(92,44,.95,'sawtooth',.33);this.tone(142,58,.85,'square',.18,t+.05);this.noise(.9,.22,260,85,1);this.thump(60,22,1.1,.5);break;
case 'swordthrow':this.noise(.3,.22,1200,3800,2);this.tone(520,1500,.26,'sawtooth',.1);break;
case 'meteorfall':this.noise(.42,.2,2400,280,1);this.tone(820,110,.42,'sawtooth',.14);this.thump(90,30,.4,.3);break;
case 'warn':this.tone(1400,1400,.06,'square',.07);this.tone(1400,1400,.06,'square',.07,t+.1);break;
case 'ko':this.tone(170,30,.85,'sine',.5);this.noise(.7,.42,820,70,1);this.tone(120,38,.55,'sawtooth',.2,t+.1);this.thump(70,20,1.2,.6);this.sfx('cheer');break;
case 'cheer':{const s2=this.ctx.createBufferSource();s2.buffer=this.noiseBuf;s2.loop=true;const f=this.ctx.createBiquadFilter();f.type='bandpass';f.frequency.value=1100;f.Q.value=.7;
const g=this.ctx.createGain();g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(.13,t+.25);g.gain.exponentialRampToValueAtTime(.001,t+1.5);
s2.connect(f);f.connect(g);g.connect(this.sfxG);s2.start(t);s2.stop(t+1.6);break;}
case 'burnout':this.tone(420,85,.42,'sawtooth',.18);this.noise(.3,.1,900,200,1);break;
case 'recover':this.tone(400,950,.22,'sine',.12);break;
case 'ready':this.tone(1040,1560,.18,'sine',.12);this.tone(1560,2080,.2,'sine',.08,t+.1);break;
case 'round':this.tone(220,220,.28,'sawtooth',.14);this.tone(330,330,.28,'sawtooth',.11);this.tone(440,440,.3,'sawtooth',.09);this.thump(90,40,.3,.24);break;
case 'fight':this.tone(440,440,.16,'sawtooth',.18);this.tone(660,660,.2,'sawtooth',.14,t+.05);this.tone(880,880,.26,'square',.1,t+.1);this.thump(110,40,.35,.3);break;
case 'tick':this.tone(1100,1100,.05,'square',.07);break;
case 'ach':[784,988,1175,1568].forEach((f,i)=>this.tone(f,f,.18,'sine',.11,t+i*.09));break;
case 'win':[523,659,784,1046].forEach((f,i)=>this.tone(f,f,.22,'square',.12,t+i*.12));this.sfx('cheer');break;
case 'champ':[523,659,784,1046,1318].forEach((f,i)=>{this.tone(f,f,.3,'square',.13,t+i*.13);this.tone(f*2,f*2,.3,'sine',.05,t+i*.13);});this.sfx('cheer');break;
case 'lose':this.tone(330,165,.5,'sawtooth',.14);this.tone(220,110,.6,'sawtooth',.12,t+.25);break;
case 'advance':[659,880,1046].forEach((f,i)=>this.tone(f,f,.16,'triangle',.1,t+i*.08));break;
case 'eliminate':this.tone(300,120,.4,'sawtooth',.14);this.tone(180,70,.5,'sine',.14,t+.12);break;
case 'bracket':this.tone(880,1320,.08,'triangle',.07);break;
case 'dive':this.noise(.2,.16,1800,400,1.4);this.tone(700,180,.2,'sawtooth',.1);break;
case 'pop':this.noise(.15,.09,1500,400,1);this.tone(600,200,.12,'sine',.06);break;}},
mKick(t,g){const o=this.ctx.createOscillator(),gn=this.ctx.createGain();o.type='sine';o.frequency.setValueAtTime(170,t);o.frequency.exponentialRampToValueAtTime(38,t+.1);
gn.gain.setValueAtTime(0,t);gn.gain.linearRampToValueAtTime(g,t+.004);gn.gain.exponentialRampToValueAtTime(.001,t+.16);o.connect(gn);gn.connect(this.musG);o.start(t);o.stop(t+.18);this.mNoise(t,.055,.02,3000,1200,'highpass');},
mNoise(t,g,dur,f0,f1,type,q){const s2=this.ctx.createBufferSource();s2.buffer=this.noiseBuf;s2.loop=true;const f=this.ctx.createBiquadFilter();f.type=type||'bandpass';f.Q.value=q||1;
f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(Math.max(60,f1||f0),t+dur);const gn=this.ctx.createGain();gn.gain.setValueAtTime(g,t);gn.gain.exponentialRampToValueAtTime(.001,t+dur);
s2.connect(f);f.connect(gn);gn.connect(this.musG);s2.start(t);s2.stop(t+dur+.02);},
mBass(t,f,dur,g,cut){const o=this.ctx.createOscillator(),o2=this.ctx.createOscillator(),gn=this.ctx.createGain(),fl=this.ctx.createBiquadFilter();
o.type='sawtooth';o2.type='square';o.frequency.value=f;o2.frequency.value=f*.5;fl.type='lowpass';fl.frequency.setValueAtTime(cut*1.6,t);fl.frequency.exponentialRampToValueAtTime(cut*.6,t+dur);fl.Q.value=6;
gn.gain.setValueAtTime(0,t);gn.gain.linearRampToValueAtTime(g,t+.008);gn.gain.exponentialRampToValueAtTime(.001,t+dur);
o.connect(fl);o2.connect(fl);fl.connect(gn);gn.connect(this.musG);o.start(t);o2.start(t);o.stop(t+dur+.02);o2.stop(t+dur+.02);},
mLead(t,f,dur,g,type){const o=this.ctx.createOscillator(),gn=this.ctx.createGain(),fl=this.ctx.createBiquadFilter();o.type=type||'square';o.frequency.value=f;fl.type='lowpass';fl.frequency.value=3200;
gn.gain.setValueAtTime(0,t);gn.gain.linearRampToValueAtTime(g,t+.01);gn.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(fl);fl.connect(gn);gn.connect(this.musG);o.start(t);o.stop(t+dur+.02);
const o2=this.ctx.createOscillator(),g2=this.ctx.createGain();o2.type='triangle';o2.frequency.value=f*2;g2.gain.setValueAtTime(0,t+.09);g2.gain.linearRampToValueAtTime(g*.34,t+.1);g2.gain.exponentialRampToValueAtTime(.001,t+dur+.12);
o2.connect(g2);g2.connect(this.musG);o2.start(t+.09);o2.stop(t+dur+.14);},
schedule(){if(!this.ctx)return;const M=this.intensity,P=MUSIC[M]||MUSIC.menu;const battle=M!=='menu',stepDur=60/P.bpm/4,e=this.energy;
if(this.nextNote<this.ctx.currentTime-.4)this.nextNote=this.ctx.currentTime+.05;
while(this.nextNote<this.ctx.currentTime+.3){const s=this.step,t=this.nextNote,i=s%16,bar=Math.floor(s/16);
if(this.on){
if(P.kick[i])this.mKick(t,(battle?.52:.34)*(1+e*.12));
if(P.snare[i]){this.mNoise(t,battle?.2:.11,.13,1900,700,'bandpass',1.1);const o=this.ctx.createOscillator(),g=this.ctx.createGain();o.type='triangle';o.frequency.setValueAtTime(210,t);o.frequency.exponentialRampToValueAtTime(140,t+.08);g.gain.setValueAtTime(battle?.14:.07,t);g.gain.exponentialRampToValueAtTime(.001,t+.1);o.connect(g);g.connect(this.musG);o.start(t);o.stop(t+.12);}
if(P.hat[i])this.mNoise(t,(battle?.07:.04)*(1+e*.5),i%4===2?.1:.032,9000,7000,'highpass');
if(battle&&i===0&&bar%4===0)this.mNoise(t,.13,.7,7000,2200,'highpass');
if(battle&&bar%8===7&&i>=12)this.mNoise(t,.13,.12,900+i*120,300,'bandpass',1.4);
const bf=P.bass[i];if(bf)this.mBass(t,bf,stepDur*(P.bass[(i+1)%16]?1.1:2.1),P.bg*(1+e*.15),P.cut*(1+e*.35));
if(battle){const lf=P.lead[i];if(lf)this.mLead(t,lf*(bar%4===3?1.5:1),stepDur*1.6,P.lg*(1+e*.7),M==='boss'||M==='final'?'sawtooth':'square');}
else if(i%4===0&&P.lead[i])this.mLead(t,P.lead[i]*.5,stepDur*3,P.lg,'triangle');
if(i===0&&bar%2===0){P.chord.forEach(fr=>{const o=this.ctx.createOscillator(),g=this.ctx.createGain(),f=this.ctx.createBiquadFilter();o.type='sawtooth';o.frequency.value=fr;o.detune.value=rnd(-9,9);f.type='lowpass';f.frequency.value=battle?900:640;
g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(battle?.055:.05,t+.35);g.gain.linearRampToValueAtTime(.001,t+stepDur*30);o.connect(f);f.connect(g);g.connect(this.musG);o.start(t);o.stop(t+stepDur*32);});}}
this.nextNote+=stepDur;this.step++;}}};
/* ================= input ================= */
const KEYMAP1={KeyA:'left',KeyD:'right',KeyW:'up',KeyS:'down',KeyJ:'lp',KeyK:'mk',KeyL:'hk',KeyU:'proj',KeyI:'ex',KeyO:'impact',KeyP:'super',KeyQ:'guard',KeyE:'run',ShiftLeft:'run'};
const ARROWS={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down'};
const KEYMAP2={Digit1:'lp',Digit2:'mk',Digit3:'hk',Digit4:'proj',Digit5:'ex',Digit6:'impact',Digit7:'super',Digit0:'guard',ShiftRight:'run',Numpad1:'lp',Numpad2:'mk',Numpad3:'hk',Numpad0:'guard',NumpadDecimal:'run'};
const PAD2ROW={Numpad4:'proj',Numpad5:'ex',Numpad6:'impact',Numpad7:'super'};
const PAD2FULL={Numpad8:'up',Numpad4:'left',Numpad5:'down',Numpad6:'right',Numpad7:'proj',Numpad9:'ex',NumpadAdd:'impact',NumpadEnter:'super'};
const BLOCK_KEYS=['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Space','Slash','F11','Tab','NumpadAdd','NumpadEnter','NumpadDecimal','ShiftLeft','ShiftRight'];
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
function fsElement(){return document.fullscreenElement||document.webkitFullscreenElement||document.mozFullScreenElement||document.msFullscreenElement||null;}
function toggleFullscreen(){const el=document.documentElement;
try{if(fsElement()){const ex=document.exitFullscreen||document.webkitExitFullscreen||document.mozCancelFullScreen||document.msExitFullscreen;if(ex){const p=ex.call(document);if(p&&p.catch)p.catch(()=>{});}}
else{const rq=el.requestFullscreen||el.webkitRequestFullscreen||el.mozRequestFullScreen||el.msRequestFullscreen;if(rq){const p=rq.call(el,{navigationUI:'hide'});if(p&&p.catch)p.catch(()=>{});}else sysToast('此浏览器不支持全屏','请使用浏览器菜单的全屏功能');}}catch(e){}
setTimeout(resize,120);setTimeout(resize,420);}
function onFsChange(){if(!fsElement())lastFsExit=performance.now();const b=$('btnFull');if(b)b.innerHTML=fsElement()?'⛶ 退出全屏 <em>F11</em>':'⛶ 全屏 <em>F11</em>';resize();}
/* ================= poses & moves ================= */
const POSES={
idle:[-52,0,.08,-10,-72,18,-80,-13,0,15,0,0,0],crouch:[-30,0,.22,-8,-52,18,-56,-16,0,18,0,0,0],
jump:[-58,0,.10,-16,-80,20,-88,-10,-22,16,-16,0,0],fall:[-56,0,.02,-14,-84,18,-90,-12,-12,14,-6,0,0],
jab:[-52,0,.30,-14,-72,48,-82,-14,0,18,0,0,0],jabW:[-52,0,.12,-12,-74,6,-78,-13,0,15,0,0,0],
frontkick:[-56,0,-.12,-18,-84,10,-70,-10,0,50,-58,0,0],frontkickW:[-52,0,.05,-12,-76,14,-78,-12,0,10,-30,0,0],
roundhouse:[-58,0,-.28,-24,-64,6,-88,-8,0,52,-84,0,0],roundhouseW:[-52,0,-.10,-16,-70,12,-84,-14,0,8,-20,0,0],
cjab:[-30,0,.30,-10,-52,42,-54,-16,0,18,0,0,0],ckick:[-30,0,.18,-10,-54,14,-56,-14,0,44,-8,0,0],ckickW:[-30,0,.24,-8,-52,16,-56,-16,0,12,-14,0,0],
sweep:[-26,0,.35,-16,-40,12,-46,-14,0,52,-4,0,0],sweepW:[-30,0,.30,-12,-46,10,-50,-16,0,10,-8,0,0],
airkick:[-58,0,.25,-18,-86,14,-72,-12,-26,42,-34,0,0],airkickW:[-58,0,.12,-16,-82,16,-80,-10,-24,12,-20,0,0],
hadouken:[-50,0,.24,36,-74,42,-70,-18,0,20,0,0,0],hadoukenW:[-52,0,-.06,-24,-64,-18,-58,-16,0,14,0,0,0],
slash:[-50,0,.34,-18,-68,52,-64,-18,0,24,0,0,0],slashW:[-52,0,-.12,-14,-88,10,-96,-16,0,12,0,0,0],
overhead:[-50,0,.36,-18,-58,46,-30,-18,0,24,0,0,0],overheadW:[-54,0,-.14,-12,-96,14,-112,-16,0,12,0,0,0],
shoot:[-52,0,.14,-12,-74,44,-80,-16,0,16,0,0,0],shootW:[-52,0,.06,-12,-74,20,-78,-14,0,14,0,0,0],
impact:[-50,0,.50,-26,-60,24,-88,-20,0,26,0,0,0],impactW:[-52,0,-.15,-20,-70,-6,-76,-18,0,12,0,0,0],
quake:[-28,0,.42,20,-20,26,-16,-18,0,20,0,0,0],quakeW:[-54,0,-.10,-16,-100,14,-104,-16,0,14,0,0,0],
rise:[-56,0,-.18,-16,-60,20,-116,-12,0,14,-4,0,0],riseW:[-32,0,.30,-14,-40,16,-44,-16,0,18,0,0,0],
reach:[-52,0,.20,30,-78,36,-70,-14,0,18,0,0,0],slam:[-40,0,.45,26,-34,32,-28,-16,0,20,0,0,0],
hitHigh:[-50,0,-.30,-20,-60,8,-66,-16,0,10,0,-4,0],hitLow:[-40,0,-.20,-14,-50,10,-56,-14,0,12,0,-3,0],
hitAir:[-56,0,-.50,-24,-70,0,-84,-16,-14,6,-2,-4,0],block:[-52,0,-.04,-2,-84,14,-72,-14,0,12,0,0,0],
blockCrouch:[-30,0,.10,-2,-60,14,-50,-16,0,18,0,0,0],down:[-9,-6,-1.30,-20,-12,-4,-8,18,-2,34,-5,0,0],
win:[-54,0,-.06,-14,-118,16,-120,-13,0,15,0,0,0],intro:[-52,0,.15,6,-76,14,-78,-13,0,15,0,0,0],
superW:[-36,0,.10,-26,-46,-20,-40,-18,0,16,0,0,0],superRush:[-50,0,.40,-20,-66,56,-80,-20,0,24,0,0,0],
dash:[-48,0,.45,-22,-64,18,-74,-22,0,26,-6,0,0],backdash:[-54,0,-.25,-14,-78,16,-84,-18,-8,10,-4,0,0]};
function lerpPose(a,b,t){const o=[];for(let i=0;i<13;i++)o[i]=a[i]+(b[i]-a[i])*t;return o;}
function breath(p,a){const o=p.slice();o[0]+=a*.5;o[4]+=a;o[6]+=a;return o;}
const MOVES={
lp:{chain:1,startup:4,active:3,recovery:8,total:15,dmg:40,hs:14,bs:9,push:2.5,level:'mid',box:[18,60,-90,-70],pose:'jab',hitstop:5,shake:2,sfx:'hitL'},
mk:{chain:2,startup:7,active:4,recovery:12,total:23,dmg:68,hs:18,bs:12,push:4.5,level:'mid',box:[22,74,-72,-44],pose:'frontkick',hitstop:7,shake:4,sfx:'hitM'},
hk:{chain:3,startup:11,active:4,recovery:18,total:33,dmg:104,hs:24,bs:16,push:8,level:'mid',box:[24,80,-98,-60],pose:'roundhouse',hitstop:11,shake:7,sfx:'hitH'},
clp:{chain:1,crouch:true,startup:4,active:3,recovery:8,total:15,dmg:35,hs:13,bs:9,push:2,level:'mid',box:[16,56,-60,-42],pose:'cjab',hitstop:5,shake:2,sfx:'hitL'},
cmk:{chain:2,crouch:true,startup:6,active:4,recovery:11,total:21,dmg:58,hs:17,bs:11,push:4,level:'low',box:[20,66,-20,-2],pose:'ckick',hitstop:7,shake:4,sfx:'hitM'},
chk:{chain:3,crouch:true,startup:9,active:4,recovery:20,total:33,dmg:88,hs:26,bs:14,push:6,level:'low',box:[22,80,-16,0],pose:'sweep',knockdown:true,hitstop:10,shake:6,sfx:'hitH'},
aj:{air:true,chain:0,startup:5,active:8,recovery:40,total:53,dmg:58,hs:18,bs:11,push:3.5,level:'high',box:[14,60,-56,-20],pose:'airkick',hitstop:6,shake:3,sfx:'hitM'},
ak:{air:true,chain:0,startup:7,active:8,recovery:40,total:55,dmg:76,hs:21,bs:13,push:5,level:'high',box:[14,62,-58,-20],pose:'airkick',hitstop:8,shake:5,sfx:'hitM'},
al:{air:true,chain:0,startup:9,active:8,recovery:40,total:57,dmg:94,hs:24,bs:15,push:7,level:'high',box:[14,64,-60,-18],pose:'airkick',hitstop:10,shake:7,sfx:'hitH'},
proj:{chain:4,special:true,startup:14,active:0,recovery:22,total:36,spawn:14,pose:'hadouken'},
ex:{chain:4,special:true,ex:true,cost:200,startup:12,active:0,recovery:20,total:32,spawn:12,pose:'hadouken'},
impact:{special:true,cost:100,chain:3.5,startup:13,active:5,recovery:22,total:40,dmg:112,hs:32,bs:14,push:10,level:'mid',box:[16,68,-94,-46],pose:'impact',armor:[3,24],lunge:[5,24,12],guardcrush:true,knockdown:true,hitstop:12,shake:9,sfx:'hitH'},
throw:{throw:true,chain:0,startup:5,active:0,recovery:20,total:25,pose:'reach',range:70},
dashatk:{chain:3,startup:8,active:5,recovery:19,total:32,dmg:88,hs:22,bs:15,push:9,level:'mid',box:[14,86,-92,-40],pose:'impact',lunge:[1,15,9],hitstop:9,shake:6,sfx:'hitH'},
slide:{chain:2,startup:7,active:5,recovery:16,total:28,dmg:62,hs:19,bs:12,push:6,level:'low',box:[16,80,-26,-2],pose:'sweep',lunge:[1,14,8],hitstop:7,shake:4,sfx:'hitM'},
super:{super:true,special:true,chain:0,startup:14,active:6,recovery:34,total:54,dmg:0,hs:0,bs:16,push:10,level:'mid',box:[10,66,-98,-38],pose:'superRush',lunge:[10,26,11],chip:30}};
const EMPTY={left:false,right:false,up:false,down:false,guard:false,run:false,e:{}};
const JUST_WINDOW=12;
const MVT=[];
function mvTable(ch){return MVT[ch]||(MVT[ch]=buildMoveTable(ch));}
function buildMoveTable(ch){const C=CHARS[ch],T={};
for(const k in MOVES)T[k]=Object.assign({},MOVES[k]);
const pw=1+(C.stats[0]-3.5)*.055,sp=1-(C.stats[1]-3.5)*.04;
const tune=m=>{if(m.dmg)m.dmg=Math.round(m.dmg*pw);m.startup=Math.max(3,Math.round(m.startup*sp));m.recovery=Math.max(4,Math.round(m.recovery*sp));};
['lp','mk','hk','clp','cmk','chk','aj','ak','al','dashatk','slide'].forEach(k=>tune(T[k]));
T.hk.pose=C.heavyPose||'roundhouse';
const w=C.weapon;
const projPose=(w==='sword'||w==='fan'||w==='claw'||w==='chain'||w==='dragonclaw'||w==='greatsword')?'slash':(w==='gun')?'shoot':'hadouken';
T.proj.pose=projPose;T.ex.pose=(C.ex&&C.ex.shape==='gsword')?'slash':projPose;
const o=C.o,I=T.impact;
I.quakeFx=false;I.spinFx=false;I.rise=null;I.teleport=false;I.meteor=false;I.invuln=0;I.armor=[3,24];I.guardcrush=true;I.knockdown=true;I.lunge=null;I.level='mid';
if(o.kind==='rush'){I.pose='impact';I.startup=13;I.active=5;I.recovery=22;I.box=[14,70,-96,-44];I.lunge=[5,24,12];I.dmg=o.dmg||112;I.armor=o.armor?[2,26]:[3,22];}
else if(o.kind==='pass'){I.pose='slash';I.startup=10;I.active=13;I.recovery=20;I.box=[0,74,-100,-24];I.lunge=[3,28,13];I.dmg=o.dmg||110;I.armor=[2,18];if(o.low){I.level='low';I.box=[0,76,-40,-2];I.pose='sweep';}}
else if(o.kind==='spin'){I.pose='roundhouse';I.startup=10;I.active=9;I.recovery=22;I.box=[-74,80,-106,-14];I.dmg=o.dmg||115;I.armor=[3,20];I.spinFx=true;}
else if(o.kind==='rise'){I.pose='rise';I.startup=8;I.active=9;I.recovery=26;I.box=[0,54,-128,-28];I.dmg=o.dmg||112;I.armor=null;I.invuln=o.invuln||12;I.rise=-12.5;}
else if(o.kind==='meteor'){I.pose='quake';I.startup=19;I.active=6;I.recovery=26;I.box=[-100,100,-76,0];I.dmg=o.dmg||140;I.armor=null;I.meteor=true;I.invuln=34;}
else if(o.kind==='drush'){I.pose='impact';I.startup=9;I.active=8;I.recovery=20;I.box=[10,78,-104,-34];I.dmg=o.dmg||126;I.armor=[2,26];I.teleport=true;I.invuln=10;I.lunge=[4,22,11];}
else{I.pose='dash';I.startup=8;I.active=7;I.recovery=18;I.box=[10,64,-98,-38];I.dmg=o.dmg||104;I.armor=null;I.teleport=true;I.invuln=8;}
T.cmd={chain:3,startup:12,active:5,recovery:20,dmg:96,hs:26,bs:16,push:9,level:'high',box:[16,84,-104,-46],pose:'overhead',lunge:[4,16,10],hitstop:10,shake:7,sfx:'hitH'};
T.aa={chain:3,startup:6,active:8,recovery:26,dmg:92,hs:28,bs:14,push:6,level:'mid',box:[-8,54,-132,-28],pose:'rise',rise:-11.5,invuln:10,knockdown:true,hitstop:10,shake:7,sfx:'hitH'};
T.lowu={chain:4,special:true,startup:13,active:0,recovery:22,spawn:13,pose:'sweep',lowProj:true};
T.exlow={chain:4,special:true,ex:true,cost:200,startup:12,active:0,recovery:22,spawn:12,pose:'sweep',lowProj:true};
T.quake={chain:4,special:true,cost:150,startup:16,active:6,recovery:26,dmg:104,hs:30,bs:16,push:8,level:'low',box:[-86,92,-42,0],pose:'quake',knockdown:true,quakeFx:true,hitstop:12,shake:11,sfx:'hitH'};
T.airu={air:true,chain:0,special:true,startup:10,active:0,recovery:26,spawn:10,pose:projPose,airProj:true};
T.dive={air:true,chain:0,special:true,cost:100,startup:8,active:16,recovery:16,dmg:88,hs:24,bs:14,push:5,level:'high',box:[8,58,-66,-4],pose:'airkick',dive:true,hitstop:9,shake:6,sfx:'hitH'};
['cmd','aa','quake','dive'].forEach(k=>tune(T[k]));
if(C.stats[0]>=4.5&&!T.cmd.armor)T.cmd.armor=[4,16];
const ov=C.mv||{};for(const k in ov){T[k]=Object.assign(T[k]||{},ov[k]);}
for(const k in T){const m=T[k];m.total=m.startup+(m.active||0)+m.recovery;if(C.sig[k])m.cname=C.sig[k];}
T.throw.range=70+(C.scale-1)*40;return T;}
/* ================= fx ================= */
function pcap(){return QUAL.level===2?300:QUAL.level===1?200:120;}
function addP(p){if(G.particles.length<pcap())G.particles.push(p);}
function sparks(x,y,col,n,pow){const q=QUAL.level===2?1:QUAL.level===1?.7:.45;n=Math.max(3,Math.round(n*q));
for(let i=0;i<n;i++){const a=rnd(Math.PI*2),s=rnd(2,pow||8);addP({type:'spark',x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-2,life:rnd(12,24),max:24,size:rnd(1.5,3.2),col,grav:.3});}
addP({type:'flash',x,y,life:7,max:7,size:rnd(24,40),col});}
function addRing(x,y,col,size){addP({type:'ring',x,y,life:15,max:15,size:size||50,col});}
function addText(x,y,text,col,size){addP({type:'text',x,y,vy:-1.1,life:52,max:52,text,col,size:size||20});}
function addDust(x,y,n){const q=QUAL.level===2?1:.5;n=Math.max(2,Math.round((n||5)*q));
for(let i=0;i<n;i++)addP({type:'dust',x:x+rnd(-16,16),y:y+rnd(-4,2),vx:rnd(-1.6,1.6),vy:rnd(-1.8,-.3),life:rnd(16,28),max:28,size:rnd(4,9),col:'#6a5a8a'});}
function addTracer(x1,y1,x2,y2,col){addP({type:'tracer',x:x1,y:y1,x2,y2,life:7,max:7,col,size:2.4});}
function addPillar(x,col,w){addP({type:'pillar',x,y:GROUND,life:20,max:20,col,size:w||26});}
function addWisp(x,y,vx,vy,col){addP({type:'wisp',x,y,vx,vy,life:24,max:24,col,size:9});}
function addMeteor(x,y,col){addP({type:'meteor',x,y,vx:rnd(-1,1),vy:30,life:12,max:12,col,size:10});}
function addMark(x,col,dur){G.marks.push({x,col,t:0,dur:dur||30});}
function addFirework(x,y){const col=pick(['#ff2d78','#22e6ff','#ffd166','#3bff9e','#8b5cff','#ff5a1f']);
for(let i=0;i<(QUAL.level===2?24:12);i++){const a=rnd(Math.PI*2),s=rnd(1.5,6.5);addP({type:'spark',x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:rnd(24,46),max:46,size:rnd(1.5,3),col,grav:.12});}
addRing(x,y,col,70);AU.sfx('pop');}
function shake(a){G.shakeAmp=Math.max(G.shakeAmp,a);G.shakeT=Math.max(G.shakeT,13);}
function pushAnnounce(text,sub,color,size,dur){if(G.demo)return;G.announce.push({text,sub,color,size,dur,t:0});}
function updateFx(){
for(let i=G.particles.length-1;i>=0;i--){const p=G.particles[i];p.life--;
if(p.type==='spark'||p.type==='dust'){p.x+=p.vx;p.y+=p.vy;p.vy+=(p.grav||0);p.vx*=.96;}
else if(p.type==='ember'||p.type==='petal'){p.x+=p.vx+Math.sin(p.life*.1)*.4;p.y+=p.vy;}
else if(p.type==='text')p.y+=p.vy;
else if(p.type==='wisp'){p.x+=p.vx;p.y+=p.vy+Math.sin(p.life*.3)*.6;}
else if(p.type==='meteor'){p.x+=p.vx;p.y+=p.vy;}
if(p.life<=0)G.particles.splice(i,1);}
for(let i=G.marks.length-1;i>=0;i--){const m=G.marks[i];m.t++;if(m.t>=m.dur)G.marks.splice(i,1);}
updateAmb();
const amb=QUAL.level===2?7:QUAL.level===1?11:16;
if(G.frame%amb===0){const x=rnd(60,WORLD-60);addP({type:'ember',x,y:GROUND+rnd(-6,4),vx:rnd(-.3,.3),vy:rnd(-1.2,-.5),life:rnd(60,120),max:120,size:rnd(1,2.4),col:Math.random()<.5?'#ff9a1f':'#22e6ff'});}
for(const f of G.f){
if(f.meter>=100&&G.frame%12===0&&f.state!=='ko')addP({type:'ember',x:f.x+rnd(-24,24),y:GROUND+f.y-rnd(0,90),vx:0,vy:rnd(-1.8,-.8),life:24,max:24,size:rnd(1.5,3),col:f.pal.aura});
if(f.CH.aura==='petal'&&G.frame%18===0)addP({type:'petal',x:f.x+rnd(-30,30),y:GROUND+f.y-rnd(20,100),vx:rnd(-.6,.2),vy:rnd(.2,.7),life:46,max:46,size:rnd(2,3.5),col:f.pal.fx});
if(f.CH.perfect&&QUAL.level>0){if(G.frame%9===0)addP({type:'ember',x:f.x+rnd(-55,55),y:GROUND+f.y-rnd(0,20),vx:rnd(-.2,.2),vy:rnd(-2.2,-1),life:36,max:36,size:rnd(1.5,3),col:'#ffd166'});
if(G.frame%130===0&&f.state!=='ko')addRing(f.x,GROUND-70,f.pal.fx,110);}}
for(let i=G.announce.length-1;i>=0;i--){const a=G.announce[i];a.t++;if(a.t>=a.dur)G.announce.splice(i,1);}
if(G.shakeT>0){G.shakeT--;G.shakeAmp*=.86;}
if(G.flash>0)G.flash-=.045;
if(G.slow>0)G.slow--;}
function drawParticles(c){
for(const p of G.particles){const a=clamp(p.life/p.max,0,1);
if(p.type==='spark'){c.globalAlpha=a;c.strokeStyle=p.col;c.lineWidth=p.size;c.lineCap='round';c.beginPath();c.moveTo(p.x,p.y);c.lineTo(p.x-p.vx*2.2,p.y-p.vy*2.2);c.stroke();c.globalAlpha=1;}
else if(p.type==='flash')glowDot(c,p.x,p.y,p.size,p.col,a*.85);
else if(p.type==='ring'){c.globalAlpha=a;c.strokeStyle=p.col;c.lineWidth=3*a+1;c.beginPath();c.arc(p.x,p.y,p.size*(1-a)+8,0,7);c.stroke();c.globalAlpha=1;}
else if(p.type==='dust'){c.globalAlpha=a*.4;c.fillStyle=p.col;c.beginPath();c.arc(p.x,p.y,p.size*(1.4-a),0,7);c.fill();c.globalAlpha=1;}
else if(p.type==='ember')glowDot(c,p.x,p.y,p.size*2.4,p.col,a*.6);
else if(p.type==='petal'){c.globalAlpha=a*.8;c.fillStyle=p.col;c.save();c.translate(p.x,p.y);c.rotate(p.life*.1);c.beginPath();c.ellipse(0,0,p.size,p.size*.5,0,0,7);c.fill();c.restore();c.globalAlpha=1;}
else if(p.type==='tracer'){c.globalAlpha=a;c.globalCompositeOperation='lighter';c.strokeStyle=p.col;c.lineWidth=p.size*a+1;c.beginPath();c.moveTo(p.x,p.y);c.lineTo(p.x2,p.y2);c.stroke();c.globalCompositeOperation='source-over';c.globalAlpha=1;}
else if(p.type==='pillar'){const h=170*(1-a*.4),w=p.size*(.6+a*.6);c.globalAlpha=a*.7;c.globalCompositeOperation='lighter';c.fillStyle=p.col;c.fillRect(p.x-w/2,p.y-h,w,h);c.fillStyle='#fff';c.fillRect(p.x-w*.18,p.y-h,w*.36,h);c.globalCompositeOperation='source-over';c.globalAlpha=1;}
else if(p.type==='wisp'){glowDot(c,p.x,p.y,p.size*2,p.col,a*.85);c.globalAlpha=a*.7;c.strokeStyle=p.col;c.lineWidth=3;c.beginPath();c.moveTo(p.x,p.y);c.lineTo(p.x-p.vx*3,p.y-p.vy*3+Math.sin(p.life*.4)*4);c.stroke();c.globalAlpha=1;}
else if(p.type==='meteor'){glowDot(c,p.x,p.y,20,p.col,a);c.globalAlpha=a;c.fillStyle='#fff';c.save();c.translate(p.x,p.y);c.rotate(p.life*.3);c.beginPath();
for(let i=0;i<5;i++){const an=i*Math.PI*2/5-Math.PI/2;c.lineTo(Math.cos(an)*p.size,Math.sin(an)*p.size);const an2=an+Math.PI/5;c.lineTo(Math.cos(an2)*p.size*.45,Math.sin(an2)*p.size*.45);}
c.closePath();c.fill();c.restore();c.globalAlpha=1;}
else if(p.type==='text'){c.globalAlpha=Math.min(1,a*1.6);c.font='900 '+p.size+'px '+FONT;c.textAlign='center';c.fillStyle=p.col;c.shadowColor=p.col;c.shadowBlur=10;c.fillText(p.text,p.x,p.y);c.shadowBlur=0;c.globalAlpha=1;}}
c.globalAlpha=1;}
function drawMarks(c){for(const m of G.marks){const p=m.t/m.dur,a=.35+.4*Math.sin(m.t*.5);c.globalAlpha=a;c.strokeStyle=m.col;c.lineWidth=3;
c.beginPath();c.ellipse(m.x,GROUND+4,44*(1-p*.3),11*(1-p*.3),0,0,7);c.stroke();c.globalAlpha=a*.5;c.beginPath();c.ellipse(m.x,GROUND+4,20,5,0,0,7);c.stroke();c.globalAlpha=1;}}
/* ================= stages ================= */
let skyC,farC,nearC,floorC,vignetteG,CURSTAGE=null;let SIGNS=[];
function skyGrad(c,stops){const g=c.createLinearGradient(0,0,0,720);stops.forEach(([p,col])=>g.addColorStop(p,col));c.fillStyle=g;c.fillRect(0,0,1600,720);}
function starField(c,n,ymax,cols){for(let i=0;i<n;i++){c.globalAlpha=rnd(.15,.9);c.fillStyle=pick(cols||['#fff','#9ecfff']);const r=rnd(.7,2.1);c.fillRect(rnd(0,1600),rnd(0,ymax),r,r);}c.globalAlpha=1;}
function orb(c,x,y,r,cols,glow){const g=c.createLinearGradient(0,y-r,0,y+r);cols.forEach(([p,cl])=>g.addColorStop(p,cl));
c.save();c.beginPath();c.arc(x,y,r,0,7);c.clip();c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);c.restore();
if(glow){c.globalCompositeOperation='lighter';const rg=c.createRadialGradient(x,y,r*.4,x,y,r*2.6);rg.addColorStop(0,glow);rg.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=rg;c.fillRect(x-r*2.6,y-r*2.6,r*5.2,r*5.2);c.globalCompositeOperation='source-over';}}
function ridge(c,col,base,hmin,hmax,step,snow){c.fillStyle=col;c.beginPath();c.moveTo(-40,720);let x=-40,y=base-rnd(hmin,hmax);c.lineTo(x,y);
while(x<1660){const nx=x+rnd(step*.6,step*1.4),ny=base-rnd(hmin,hmax);c.lineTo((x+nx)/2,Math.min(y,ny)-rnd(10,40));c.lineTo(nx,ny);x=nx;y=ny;}
c.lineTo(1660,720);c.closePath();c.fill();
if(snow){c.fillStyle=snow;c.globalAlpha=.5;c.fillRect(0,base-6,1600,6);c.globalAlpha=1;}}
function floorBase(fl,c0,c1,c2){const g=fl.createLinearGradient(0,0,0,220);g.addColorStop(0,c0);g.addColorStop(.16,c1);g.addColorStop(1,c2);fl.fillStyle=g;fl.fillRect(0,0,1600,220);}
function floorSheen(fl,col,a){fl.fillStyle=col;fl.globalAlpha=a;fl.fillRect(0,0,1600,2);fl.globalAlpha=1;}
function floorCracks(fl,col,n,alpha){fl.strokeStyle=col;fl.globalAlpha=alpha;fl.lineWidth=1;
for(let i=0;i<n;i++){const yy=rnd(12,200);fl.beginPath();fl.moveTo(rnd(0,1400),yy);fl.lineTo(rnd(0,1600),yy+rnd(-9,9));fl.stroke();}fl.globalAlpha=1;}
function reflStrips(fl,signs){for(const sg of signs){const rg=fl.createLinearGradient(0,0,0,rnd(70,150));rg.addColorStop(0,sg.col+'44');rg.addColorStop(1,sg.col+'00');fl.fillStyle=rg;fl.fillRect(sg.x-sg.w*.7,4,sg.w*1.4,150);}}
const STAGES=[
{name:'霓虹雨夜',en:'NEON RAIN',amb:'rain',tint:'#8b5cff',
paint(S){const s=S.sky.getContext('2d');skyGrad(s,[[0,'#05030f'],[.45,'#1a0b33'],[.78,'#3d1050'],[1,'#2a0c38']]);starField(s,120,380);
const sx=830,sy=330,sr=150;s.save();s.beginPath();s.arc(sx,sy,sr,0,7);s.clip();
const g=s.createLinearGradient(0,sy-sr,0,sy+sr);g.addColorStop(0,'#ffd166');g.addColorStop(.55,'#ff7a1f');g.addColorStop(1,'#ff2d78');
s.fillStyle=g;s.fillRect(sx-sr,sy-sr,sr*2,sr*2);s.fillStyle='#05030f';for(let i=0;i<7;i++)s.fillRect(sx-sr,sy+8+i*20,sr*2,3+i*1.6);s.restore();
s.globalCompositeOperation='lighter';const rg=s.createRadialGradient(sx,sy,sr*.4,sx,sy,sr*2.4);rg.addColorStop(0,'rgba(255,90,60,.28)');rg.addColorStop(1,'rgba(255,45,120,0)');
s.fillStyle=rg;s.fillRect(sx-sr*2.4,sy-sr*2.4,sr*4.8,sr*4.8);s.globalCompositeOperation='source-over';
const f=S.far.getContext('2d');let x=0;
while(x<1600){const bw=rnd(70,150),bh=rnd(180,360);f.fillStyle='#120a26';f.fillRect(x,600-bh,bw,bh);
if(Math.random()<.4)f.fillRect(x+bw*.4,600-bh-24,3,24);
for(let wy=600-bh+12;wy<586;wy+=16)for(let wx=x+7;wx<x+bw-8;wx+=13)if(Math.random()<.16){f.fillStyle=pick(['rgba(34,230,255,.5)','rgba(255,45,120,.45)','rgba(255,209,102,.5)']);f.fillRect(wx,wy,4,6);}
x+=bw+rnd(4,26);}
const n=S.near.getContext('2d');x=-30;const signTexts=['烈拳','龍','电玩','拉面','酒','霓虹','拳','皇'];let si=0;
while(x<1650){const bw=rnd(120,220),bh=rnd(260,430);n.fillStyle='#1b0f33';n.fillRect(x,600-bh,bw,bh);n.fillStyle='#241546';n.fillRect(x,600-bh,bw,8);
for(let wy=600-bh+20;wy<570;wy+=24)for(let wx=x+10;wx<x+bw-14;wx+=20){if(Math.random()<.22){n.fillStyle=pick(['rgba(34,230,255,.55)','rgba(255,45,120,.5)','rgba(255,209,102,.55)','rgba(139,92,255,.5)']);n.fillRect(wx,wy,7,10);}else{n.fillStyle='rgba(10,5,20,.8)';n.fillRect(wx,wy,7,10);}}
if(Math.random()<.75&&si<signTexts.length){const txt=signTexts[si++],col=pick(['#ff2d78','#22e6ff','#ffb02e','#8b5cff','#3bff9e']);
const sx2=x+bw-rnd(16,40),sy2=600-bh+rnd(20,60),vert=txt.length>1&&Math.random()<.7;const sw=vert?30:txt.length*22+16,sh=vert?txt.length*26+14:36;
n.fillStyle='rgba(8,4,16,.92)';rr(n,sx2-sw/2,sy2,sw,sh,5);n.fill();n.strokeStyle=col;n.lineWidth=2;n.shadowColor=col;n.shadowBlur=14;rr(n,sx2-sw/2,sy2,sw,sh,5);n.stroke();
n.fillStyle=col;n.font='900 '+(vert?19:17)+'px '+FONT;n.textAlign='center';
if(vert){for(let k=0;k<txt.length;k++)n.fillText(txt[k],sx2,sy2+26+k*26);}else n.fillText(txt,sx2,sy2+25);
n.shadowBlur=0;S.signs.push({x:sx2,y:sy2+sh/2,w:sw,h:sh,col,seed:rnd(0,9),flick:0});}
x+=bw+rnd(10,40);}
n.strokeStyle='rgba(6,3,12,.9)';n.lineWidth=2;
for(let i=0;i<6;i++){const x1=rnd(0,1200),x2=x1+rnd(200,420),y1=rnd(120,260);n.beginPath();n.moveTo(x1,y1);n.quadraticCurveTo((x1+x2)/2,y1+rnd(30,70),x2,y1+rnd(-20,20));n.stroke();}
for(const lx of[260,760,1260]){n.fillStyle='#0a0518';n.fillRect(lx-3,430,6,170);n.fillRect(lx-22,428,44,7);
n.fillStyle='#ffd166';n.shadowColor='#ffd166';n.shadowBlur=16;n.fillRect(lx-16,435,10,4);n.fillRect(lx+7,435,10,4);n.shadowBlur=0;
S.signs.push({x:lx,y:437,w:44,h:10,col:'#ffd166',seed:rnd(0,9),flick:0});}
const fl=S.floor.getContext('2d');floorBase(fl,'#1a0f2e','#120a22','#08040f');floorSheen(fl,'rgba(34,230,255,.22)',1);fl.fillStyle='rgba(255,45,120,.1)';fl.fillRect(0,2,1600,2);reflStrips(fl,S.signs);floorCracks(fl,'rgba(60,40,100,.35)',24);}},
{name:'龙皇神殿',en:'DRAGON SHRINE',amb:'ember',tint:'#ffd166',
paint(S){const s=S.sky.getContext('2d');skyGrad(s,[[0,'#160a06'],[.4,'#3a1608'],[.72,'#7a3a10'],[1,'#3a1a08']]);starField(s,50,300,['#ffe9a8','#fff']);
orb(s,800,300,190,[[0,'#fff2c8'],[.5,'#ffc23f'],[1,'#b0620f']],'rgba(255,180,60,.30)');
s.strokeStyle='rgba(60,20,6,.55)';s.lineWidth=6;for(let i=0;i<5;i++){s.beginPath();s.arc(800,300,60+i*30,0,7);s.stroke();}
s.fillStyle='rgba(70,26,8,.5)';s.font='900 190px '+FONT;s.textAlign='center';s.fillText('龍',800,370);
const f=S.far.getContext('2d');ridge(f,'#2a1206',600,120,240,220);
for(const px of[180,520,1080,1420]){const h=rnd(150,230);f.fillStyle='#1e0d04';f.fillRect(px-40,600-h,80,h);
for(let k=0;k<3;k++){const w=70+k*22,yy=600-h+k*46;f.beginPath();f.moveTo(px-w,yy);f.lineTo(px+w,yy);f.lineTo(px+w-16,yy-16);f.lineTo(px-w+16,yy-16);f.closePath();f.fill();}}
const n=S.near.getContext('2d');n.fillStyle='#160a03';n.fillRect(0,560,1600,40);
for(const px of[210,1390]){const g=n.createLinearGradient(px-34,0,px+34,0);g.addColorStop(0,'#6a4210');g.addColorStop(.4,'#d9a520');g.addColorStop(1,'#5a3a0c');
n.fillStyle=g;n.fillRect(px-34,180,68,420);n.fillStyle='#ffe9a8';n.fillRect(px-40,172,80,14);n.fillRect(px-42,592,84,12);
n.strokeStyle='rgba(60,26,4,.75)';n.lineWidth=5;n.lineCap='round';
for(let i=0;i<9;i++){const yy=210+i*42;n.beginPath();n.moveTo(px-24,yy);n.quadraticCurveTo(px+26,yy+14,px-18,yy+30);n.stroke();}
n.fillStyle='#ffd166';n.beginPath();n.arc(px,196,13,0,7);n.fill();S.signs.push({x:px,y:380,w:70,h:400,col:'#ffb02e',seed:rnd(0,9),flick:0});}
n.fillStyle='#8a1a1a';n.fillRect(600,150,400,26);n.fillRect(620,196,360,16);n.fillStyle='#a8241f';n.fillRect(636,176,26,240);n.fillRect(938,176,26,240);
n.fillStyle='#ffd166';n.font='900 30px '+FONT;n.textAlign='center';n.fillText('龍 皇 殿',800,172);
for(let i=0;i<9;i++){const lx=120+i*175,ly=250+Math.sin(i)*16;n.strokeStyle='#3a1a08';n.lineWidth=2;n.beginPath();n.moveTo(lx,120);n.lineTo(lx,ly-16);n.stroke();
n.fillStyle='#d8241f';n.beginPath();n.ellipse(lx,ly,15,19,0,0,7);n.fill();n.fillStyle='#ffd166';n.fillRect(lx-15,ly-3,30,4);n.fillRect(lx-4,ly+18,8,8);
S.signs.push({x:lx,y:ly,w:34,h:40,col:'#ff5a1f',seed:rnd(0,9),flick:0});}
const fl=S.floor.getContext('2d');floorBase(fl,'#3a2410','#241608','#0e0803');floorSheen(fl,'rgba(255,209,102,.35)',1);
fl.strokeStyle='rgba(255,209,102,.18)';fl.lineWidth=2;for(let i=0;i<9;i++){fl.beginPath();fl.moveTo(i*200,0);fl.lineTo(i*200-40,220);fl.stroke();}
fl.strokeStyle='rgba(255,209,102,.22)';fl.lineWidth=3;fl.beginPath();fl.ellipse(800,60,300,44,0,0,7);fl.stroke();reflStrips(fl,S.signs);floorCracks(fl,'rgba(120,80,30,.3)',18);}},
{name:'极北雪原',en:'FROZEN NORTH',amb:'snow',tint:'#8fd0ff',
paint(S){const s=S.sky.getContext('2d');skyGrad(s,[[0,'#03060f'],[.4,'#0a1830'],[.75,'#12304f'],[1,'#1c4258']]);starField(s,180,420,['#fff','#bfe8ff']);
s.globalCompositeOperation='lighter';
for(let i=0;i<4;i++){const col=['rgba(59,255,158,.16)','rgba(34,230,255,.14)','rgba(139,92,255,.12)','rgba(59,255,158,.1)'][i];
s.fillStyle=col;s.beginPath();s.moveTo(-50,120+i*40);
for(let x=-50;x<1660;x+=60)s.lineTo(x,120+i*40+Math.sin(x*.006+i)*46);
for(let x=1660;x>-50;x-=60)s.lineTo(x,190+i*44+Math.sin(x*.006+i)*46);s.closePath();s.fill();}
s.globalCompositeOperation='source-over';orb(s,1250,180,74,[[0,'#ffffff'],[.7,'#dff2ff'],[1,'#9ec4e0']],'rgba(180,220,255,.22)');
const f=S.far.getContext('2d');ridge(f,'#16283f',600,200,330,260);ridge(f,'#20374f',600,120,220,180);
f.fillStyle='rgba(220,240,255,.5)';for(let i=0;i<26;i++){const x=rnd(0,1600),y=rnd(300,430);f.beginPath();f.moveTo(x,y);f.lineTo(x+rnd(14,34),y+rnd(10,26));f.lineTo(x-rnd(10,26),y+rnd(12,24));f.closePath();f.fill();}
const n=S.near.getContext('2d');
for(let i=0;i<22;i++){const x=rnd(-20,1620),h=rnd(120,260),w=h*.34;n.fillStyle='#0d1c2c';
for(let k=0;k<4;k++){const yy=600-h+k*h*.24,ww=w*(.4+k*.22);n.beginPath();n.moveTo(x,yy-h*.16);n.lineTo(x+ww,yy+h*.14);n.lineTo(x-ww,yy+h*.14);n.closePath();n.fill();}
n.fillStyle='rgba(230,245,255,.55)';for(let k=0;k<4;k++){const yy=600-h+k*h*.24,ww=w*(.4+k*.22);n.beginPath();n.moveTo(x,yy-h*.16);n.lineTo(x+ww*.55,yy+h*.02);n.lineTo(x-ww*.55,yy+h*.02);n.closePath();n.fill();}
n.fillStyle='#0a1420';n.fillRect(x-3,590,6,14);}
for(const cxp of[150,470,1130,1450]){const h=rnd(60,120);n.fillStyle='rgba(160,220,255,.35)';n.beginPath();n.moveTo(cxp,600-h);n.lineTo(cxp+18,600);n.lineTo(cxp-18,600);n.closePath();n.fill();
n.fillStyle='rgba(220,245,255,.5)';n.beginPath();n.moveTo(cxp,600-h);n.lineTo(cxp+7,600);n.lineTo(cxp-3,600);n.closePath();n.fill();
S.signs.push({x:cxp,y:600-h/2,w:36,h:h,col:'#8fd0ff',seed:rnd(0,9),flick:0});}
const fl=S.floor.getContext('2d');floorBase(fl,'#d8ecf8','#9fc4dc','#41627e');floorSheen(fl,'rgba(255,255,255,.7)',1);
fl.strokeStyle='rgba(90,140,180,.4)';fl.lineWidth=1.4;
for(let i=0;i<20;i++){const x=rnd(0,1600),y=rnd(10,200);fl.beginPath();fl.moveTo(x,y);fl.lineTo(x+rnd(-70,70),y+rnd(-16,16));fl.lineTo(x+rnd(-110,110),y+rnd(-24,24));fl.stroke();}
reflStrips(fl,S.signs);}},
{name:'熔岩炼狱',en:'MAGMA PURGATORY',amb:'ash',tint:'#ff5a1f',
paint(S){const s=S.sky.getContext('2d');skyGrad(s,[[0,'#0d0403'],[.35,'#2a0a06'],[.7,'#6a1c08'],[1,'#3a1005']]);
s.globalCompositeOperation='lighter';const rg=s.createRadialGradient(800,560,40,800,560,620);rg.addColorStop(0,'rgba(255,120,30,.35)');rg.addColorStop(1,'rgba(255,60,0,0)');s.fillStyle=rg;s.fillRect(0,0,1600,720);s.globalCompositeOperation='source-over';
for(let i=0;i<16;i++){s.fillStyle='rgba(30,14,10,'+rnd(.2,.5).toFixed(2)+')';s.beginPath();s.ellipse(rnd(0,1600),rnd(60,340),rnd(90,240),rnd(30,70),0,0,7);s.fill();}
const f=S.far.getContext('2d');f.fillStyle='#1a0a06';f.beginPath();f.moveTo(420,600);f.lineTo(700,220);f.lineTo(760,240);f.lineTo(830,210);f.lineTo(1180,600);f.closePath();f.fill();
f.fillStyle='#ff5a1f';f.beginPath();f.moveTo(700,222);f.lineTo(760,242);f.lineTo(830,212);f.lineTo(800,250);f.lineTo(740,262);f.closePath();f.fill();
f.strokeStyle='rgba(255,110,30,.85)';f.lineWidth=5;
for(let i=0;i<4;i++){f.beginPath();f.moveTo(740+i*22,250);let x=740+i*22,y=250;for(let k=0;k<7;k++){x+=rnd(-26,30);y+=48;f.lineTo(x,y);}f.stroke();}
f.globalCompositeOperation='lighter';const eg=f.createRadialGradient(766,236,10,766,236,180);eg.addColorStop(0,'rgba(255,160,50,.5)');eg.addColorStop(1,'rgba(255,80,0,0)');f.fillStyle=eg;f.fillRect(560,60,420,360);f.globalCompositeOperation='source-over';
ridge(f,'#140705',600,90,180,150);
const n=S.near.getContext('2d');
for(let i=0;i<16;i++){const x=rnd(-30,1630),w=rnd(28,58),h=rnd(90,300);n.fillStyle='#1c0c07';n.beginPath();n.moveTo(x,600);n.lineTo(x,600-h);n.lineTo(x+w*.5,600-h-rnd(6,20));n.lineTo(x+w,600-h);n.lineTo(x+w,600);n.closePath();n.fill();
n.fillStyle='rgba(255,110,30,.25)';n.fillRect(x+w-4,600-h,4,h);}
n.fillStyle='#2a1008';n.fillRect(0,566,1600,34);n.globalCompositeOperation='lighter';
for(let i=0;i<26;i++){const x=rnd(0,1600);n.fillStyle='rgba(255,'+Math.floor(rnd(90,170))+',30,.55)';n.fillRect(x,566+rnd(0,26),rnd(20,90),rnd(2,5));}
n.globalCompositeOperation='source-over';
for(const cxp of[300,980]){n.strokeStyle='#3a241a';n.lineWidth=4;for(let i=0;i<7;i++){n.beginPath();n.arc(cxp,150+i*26,9,0,7);n.stroke();}}
S.signs.push({x:766,y:250,w:180,h:80,col:'#ff7a1f',seed:rnd(0,9),flick:0});
const fl=S.floor.getContext('2d');floorBase(fl,'#2a1108','#1a0a05','#0a0403');floorSheen(fl,'rgba(255,120,30,.4)',1);
fl.strokeStyle='rgba(255,110,30,.75)';fl.lineWidth=3;
for(let i=0;i<14;i++){let x=rnd(0,1600),y=rnd(8,200);fl.beginPath();fl.moveTo(x,y);for(let k=0;k<4;k++){x+=rnd(-60,60);y+=rnd(-14,14);fl.lineTo(x,y);}fl.stroke();}
fl.strokeStyle='rgba(255,200,90,.35)';fl.lineWidth=1;
for(let i=0;i<14;i++){let x=rnd(0,1600),y=rnd(8,200);fl.beginPath();fl.moveTo(x,y);for(let k=0;k<3;k++){x+=rnd(-50,50);y+=rnd(-12,12);fl.lineTo(x,y);}fl.stroke();}
reflStrips(fl,S.signs);}},
{name:'星穹祭坛',en:'ASTRAL ALTAR',amb:'star',tint:'#a87fff',
paint(S){const s=S.sky.getContext('2d');skyGrad(s,[[0,'#04030f'],[.45,'#0d0824'],[.8,'#1a1040'],[1,'#0a0620']]);
s.globalCompositeOperation='lighter';
for(const nb of[[420,260,320,'rgba(139,92,255,.22)'],[1120,330,380,'rgba(34,230,255,.16)'],[800,180,260,'rgba(255,45,120,.14)']]){
const g=s.createRadialGradient(nb[0],nb[1],10,nb[0],nb[1],nb[2]);g.addColorStop(0,nb[3]);g.addColorStop(1,'rgba(0,0,0,0)');s.fillStyle=g;s.fillRect(nb[0]-nb[2],nb[1]-nb[2],nb[2]*2,nb[2]*2);}
s.globalCompositeOperation='source-over';starField(s,320,600,['#fff','#c8a8ff','#9ecfff','#ffe9a8']);
orb(s,1180,220,96,[[0,'#ffe9a8'],[.5,'#c88fff'],[1,'#4a2a8a']],'rgba(160,120,255,.22)');
s.strokeStyle='rgba(255,233,168,.5)';s.lineWidth=5;s.save();s.translate(1180,220);s.rotate(-.35);s.beginPath();s.ellipse(0,0,168,34,0,0,7);s.stroke();s.restore();
const f=S.far.getContext('2d');
for(let i=0;i<9;i++){const x=rnd(0,1600),y=rnd(380,520),w=rnd(60,180);f.fillStyle='#150e30';f.beginPath();f.moveTo(x-w/2,y);f.lineTo(x+w/2,y);f.lineTo(x+w*.2,y+rnd(30,70));f.lineTo(x-w*.25,y+rnd(24,60));f.closePath();f.fill();
f.fillStyle='rgba(168,127,255,.3)';f.fillRect(x-w/2,y-3,w,3);}
f.strokeStyle='rgba(200,168,255,.28)';f.lineWidth=1;
for(let i=0;i<7;i++){const x1=rnd(0,1500),y1=rnd(120,380);f.beginPath();f.moveTo(x1,y1);let x=x1,y=y1;for(let k=0;k<3;k++){x+=rnd(-90,90);y+=rnd(-60,60);f.lineTo(x,y);f.fillStyle='rgba(255,255,255,.6)';f.fillRect(x-1.5,y-1.5,3,3);}f.stroke();}
const n=S.near.getContext('2d');
for(const px of[180,560,1040,1420]){const h=rnd(150,260);n.fillStyle='#1a1240';n.fillRect(px-22,600-h,44,h);n.fillStyle='#2a1e5c';n.fillRect(px-30,600-h-12,60,14);
n.strokeStyle='rgba(200,168,255,.65)';n.lineWidth=2;for(let k=0;k<4;k++){n.beginPath();n.arc(px,600-h+30+k*46,10,0,7);n.stroke();}
n.fillStyle='#c8a8ff';n.font='900 15px '+FONT;n.textAlign='center';n.fillText('星',px,600-h+34);
S.signs.push({x:px,y:600-h/2,w:48,h:h,col:'#a87fff',seed:rnd(0,9),flick:0});}
n.strokeStyle='rgba(255,233,168,.35)';n.lineWidth=2;n.beginPath();n.ellipse(800,470,300,60,0,0,7);n.stroke();n.beginPath();n.ellipse(800,470,220,44,0,0,7);n.stroke();
const fl=S.floor.getContext('2d');floorBase(fl,'#1c1444','#120c30','#060418');floorSheen(fl,'rgba(200,168,255,.45)',1);
fl.strokeStyle='rgba(168,127,255,.2)';fl.lineWidth=1;for(let i=0;i<20;i++){fl.beginPath();fl.moveTo(i*90-40,0);fl.lineTo(i*90-120,220);fl.stroke();}
for(let i=0;i<6;i++){fl.beginPath();fl.moveTo(0,20+i*36);fl.lineTo(1600,20+i*36);fl.stroke();}
for(let i=0;i<70;i++){fl.fillStyle='rgba(255,255,255,'+rnd(.15,.7).toFixed(2)+')';fl.fillRect(rnd(0,1600),rnd(4,210),1.6,1.6);}
reflStrips(fl,S.signs);}},
{name:'竹林月夜',en:'MOONLIT BAMBOO',amb:'petal',tint:'#7dffd4',
paint(S){const s=S.sky.getContext('2d');skyGrad(s,[[0,'#050a14'],[.4,'#0b1a2a'],[.75,'#12303a'],[1,'#0a1c22']]);starField(s,140,400,['#fff','#d8ffe8']);
orb(s,980,220,120,[[0,'#ffffff'],[.6,'#e8fff4'],[1,'#a8d8c8']],'rgba(180,255,220,.20)');
s.fillStyle='rgba(200,230,220,.10)';for(let i=0;i<5;i++){s.beginPath();s.ellipse(rnd(200,1400),rnd(140,300),rnd(160,320),rnd(14,30),0,0,7);s.fill();}
const f=S.far.getContext('2d');
for(let i=0;i<70;i++){const x=rnd(-20,1620),w=rnd(5,11),h=rnd(300,560);f.fillStyle='rgba(12,32,30,.9)';f.fillRect(x,600-h,w,h);f.fillStyle='rgba(30,60,52,.6)';for(let k=0;k<8;k++)f.fillRect(x,600-h+k*h/8,w,2);}
const n=S.near.getContext('2d');
for(let i=0;i<26;i++){const x=rnd(-30,1630),w=rnd(12,22),h=rnd(380,640),lean=rnd(-.05,.05);n.save();n.translate(x,600);n.rotate(lean);
const g=n.createLinearGradient(-w/2,0,w/2,0);g.addColorStop(0,'#14382c');g.addColorStop(.45,'#2e6b4a');g.addColorStop(1,'#0e2a20');n.fillStyle=g;n.fillRect(-w/2,-h,w,h);
n.fillStyle='#0a2018';for(let k=1;k<9;k++)n.fillRect(-w/2,-h+k*h/9,w,3);
n.strokeStyle='#2e6b4a';n.lineWidth=2;
for(let k=0;k<5;k++){const yy=-h+k*h/5;for(const sgn of[-1,1]){n.beginPath();n.moveTo(0,yy);n.quadraticCurveTo(sgn*30,yy-14,sgn*54,yy-4);n.stroke();
n.fillStyle='rgba(60,140,90,.75)';for(let q=0;q<3;q++){n.beginPath();n.ellipse(sgn*(24+q*14),yy-8+q*3,12,3.4,sgn*.4,0,7);n.fill();}}}
n.restore();}
for(const lx of[300,1240]){n.fillStyle='#1a2a26';n.fillRect(lx-16,520,32,80);n.fillStyle='#243a34';n.fillRect(lx-26,500,52,22);n.fillRect(lx-22,470,44,30);
n.fillStyle='#ffe9a8';n.fillRect(lx-12,478,24,16);n.fillStyle='#1a2a26';n.beginPath();n.moveTo(lx-34,470);n.lineTo(lx+34,470);n.lineTo(lx+22,452);n.lineTo(lx-22,452);n.closePath();n.fill();
S.signs.push({x:lx,y:486,w:40,h:34,col:'#ffd97f',seed:rnd(0,9),flick:0});}
const fl=S.floor.getContext('2d');floorBase(fl,'#1c3028','#132420','#080f0d');floorSheen(fl,'rgba(125,255,212,.25)',1);
fl.fillStyle='rgba(60,110,80,.25)';for(let i=0;i<40;i++)fl.fillRect(rnd(0,1600),rnd(6,200),rnd(20,70),rnd(2,5));
fl.strokeStyle='rgba(20,50,40,.6)';fl.lineWidth=1.4;for(let i=0;i<16;i++){const y=rnd(10,200);fl.beginPath();fl.moveTo(0,y);fl.lineTo(1600,y+rnd(-6,6));fl.stroke();}
reflStrips(fl,S.signs);}},
{name:'废墟工厂',en:'RUINED FOUNDRY',amb:'spark',tint:'#ffb02e',
paint(S){const s=S.sky.getContext('2d');skyGrad(s,[[0,'#120c0a'],[.4,'#2a1c14'],[.75,'#4a3018'],[1,'#241810']]);
for(let i=0;i<14;i++){s.fillStyle='rgba(60,44,32,'+rnd(.15,.4).toFixed(2)+')';s.beginPath();s.ellipse(rnd(0,1600),rnd(40,300),rnd(120,300),rnd(26,60),0,0,7);s.fill();}
s.globalCompositeOperation='lighter';const rg=s.createRadialGradient(1150,420,20,1150,420,420);rg.addColorStop(0,'rgba(255,150,40,.22)');rg.addColorStop(1,'rgba(255,120,0,0)');s.fillStyle=rg;s.fillRect(700,60,900,720);s.globalCompositeOperation='source-over';
const f=S.far.getContext('2d');let x=0;
while(x<1600){const bw=rnd(80,170),bh=rnd(150,320);f.fillStyle='#1a120c';f.fillRect(x,600-bh,bw,bh);
if(Math.random()<.55){const cx2=x+bw*.5;f.fillRect(cx2-9,600-bh-rnd(60,140),18,rnd(60,140));}
for(let wy=600-bh+14;wy<586;wy+=18)for(let wx=x+8;wx<x+bw-10;wx+=15)if(Math.random()<.2){f.fillStyle='rgba(255,176,46,.45)';f.fillRect(wx,wy,5,7);}
x+=bw+rnd(6,24);}
f.strokeStyle='#241810';f.lineWidth=6;f.beginPath();f.moveTo(120,330);f.lineTo(430,300);f.lineTo(430,340);f.stroke();f.beginPath();f.moveTo(1200,290);f.lineTo(1520,320);f.stroke();
const n=S.near.getContext('2d');n.fillStyle='#20160f';n.fillRect(0,540,1600,60);
for(let i=0;i<10;i++){const px=rnd(0,1600),py=rnd(200,470),w=rnd(120,300);n.strokeStyle='#3a2a1a';n.lineWidth=rnd(10,20);n.lineCap='round';n.beginPath();n.moveTo(px,py);n.lineTo(px+w,py+rnd(-30,30));n.stroke();
n.strokeStyle='#4a3620';n.lineWidth=3;n.beginPath();n.moveTo(px,py-6);n.lineTo(px+w,py+rnd(-30,30)-6);n.stroke();}
for(const gx of[240,880,1400]){n.save();n.translate(gx,300);n.strokeStyle='#3a2c1c';n.lineWidth=8;n.beginPath();n.arc(0,0,54,0,7);n.stroke();
for(let k=0;k<10;k++){const a=k*Math.PI/5;n.beginPath();n.moveTo(Math.cos(a)*54,Math.sin(a)*54);n.lineTo(Math.cos(a)*70,Math.sin(a)*70);n.stroke();}
n.beginPath();n.arc(0,0,18,0,7);n.stroke();n.restore();}
for(let i=0;i<8;i++){const cxp=rnd(0,1600);n.strokeStyle='#2a1e14';n.lineWidth=3;for(let k=0;k<6;k++){n.beginPath();n.arc(cxp,120+k*22,7,0,7);n.stroke();}}
n.fillStyle='#ffb02e';n.globalAlpha=.5;for(let i=0;i<28;i++)n.fillRect(i*60,556,30,8);n.globalAlpha=1;
S.signs.push({x:1150,y:430,w:120,h:60,col:'#ff8a1f',seed:rnd(0,9),flick:0});
const fl=S.floor.getContext('2d');floorBase(fl,'#2e2318','#1e1610','#0c0806');floorSheen(fl,'rgba(255,176,46,.3)',1);
fl.strokeStyle='rgba(90,70,44,.5)';fl.lineWidth=1.5;for(let i=0;i<40;i++){fl.beginPath();fl.moveTo(i*42,0);fl.lineTo(i*42-30,220);fl.stroke();}
for(let i=0;i<7;i++){fl.beginPath();fl.moveTo(0,14+i*30);fl.lineTo(1600,14+i*30);fl.stroke();}
fl.fillStyle='rgba(255,176,46,.16)';for(let i=0;i<26;i++)fl.fillRect(i*64,4,34,7);reflStrips(fl,S.signs);}},
{name:'天台夕阳',en:'ROOFTOP DUSK',amb:'dust',tint:'#ff8ab4',
paint(S){const s=S.sky.getContext('2d');skyGrad(s,[[0,'#2a1440'],[.32,'#7a2a56'],[.6,'#e0603a'],[.82,'#ffb02e'],[1,'#ffd98a']]);
orb(s,760,470,140,[[0,'#fff6d8'],[.5,'#ffd166'],[1,'#ff6a3f']],'rgba(255,150,60,.30)');
for(let i=0;i<9;i++){const y=rnd(120,430),w=rnd(200,520),x=rnd(-100,1500);s.fillStyle='rgba(255,190,150,'+rnd(.1,.28).toFixed(2)+')';s.beginPath();s.ellipse(x,y,w,rnd(8,20),0,0,7);s.fill();
s.fillStyle='rgba(90,40,70,'+rnd(.1,.25).toFixed(2)+')';s.beginPath();s.ellipse(x+40,y+8,w*.7,rnd(5,12),0,0,7);s.fill();}
s.strokeStyle='rgba(60,26,50,.6)';s.lineWidth=2;for(let i=0;i<9;i++){const x=rnd(200,1400),y=rnd(120,280);s.beginPath();s.moveTo(x-8,y);s.quadraticCurveTo(x-4,y-5,x,y);s.quadraticCurveTo(x+4,y-5,x+8,y);s.stroke();}
const f=S.far.getContext('2d');let x=0;
while(x<1600){const bw=rnd(60,140),bh=rnd(120,300);f.fillStyle='rgba(60,28,54,.92)';f.fillRect(x,600-bh,bw,bh);
for(let wy=600-bh+12;wy<586;wy+=16)for(let wx=x+6;wx<x+bw-8;wx+=12)if(Math.random()<.18){f.fillStyle='rgba(255,210,140,.55)';f.fillRect(wx,wy,4,6);}
x+=bw+rnd(4,20);}
const n=S.near.getContext('2d');n.fillStyle='#2a1830';n.fillRect(0,556,1600,44);n.fillStyle='#3a2242';n.fillRect(0,548,1600,10);
for(const tx of[190,1330]){n.fillStyle='#241430';n.fillRect(tx-46,430,92,120);n.fillStyle='#34203e';n.beginPath();n.ellipse(tx,430,46,16,0,0,7);n.fill();n.fillStyle='#1c1026';n.fillRect(tx-40,540,10,20);n.fillRect(tx+30,540,10,20);}
for(const ax of[430,620,1010,1180]){n.strokeStyle='#1c1026';n.lineWidth=3;n.beginPath();n.moveTo(ax,556);n.lineTo(ax,556-rnd(90,190));n.stroke();
for(let k=0;k<3;k++){const yy=556-60-k*40;n.beginPath();n.moveTo(ax-16,yy);n.lineTo(ax+16,yy);n.stroke();}}
n.strokeStyle='rgba(30,16,38,.9)';n.lineWidth=2;for(let i=0;i<64;i++){const fx2=i*26;n.beginPath();n.moveTo(fx2,470);n.lineTo(fx2,556);n.stroke();}
n.beginPath();n.moveTo(0,470);n.lineTo(1600,470);n.stroke();
for(const bx of[760]){n.fillStyle='#1c1026';n.fillRect(bx-90,330,180,110);n.fillStyle='#ffb02e';n.globalAlpha=.35;n.fillRect(bx-82,338,164,94);n.globalAlpha=1;
n.fillStyle='#2a1430';n.font='900 40px '+FONT;n.textAlign='center';n.fillText('烈拳',bx,398);S.signs.push({x:bx,y:385,w:180,h:110,col:'#ffb02e',seed:rnd(0,9),flick:0});}
const fl=S.floor.getContext('2d');floorBase(fl,'#3a2440','#241630','#100a18');floorSheen(fl,'rgba(255,176,46,.35)',1);
for(let i=0;i<12;i++){const px=rnd(0,1600),py=rnd(20,190),rw=rnd(40,140);const g=fl.createLinearGradient(px,py-10,px,py+10);g.addColorStop(0,'rgba(255,180,90,.28)');g.addColorStop(1,'rgba(255,90,60,.06)');fl.fillStyle=g;fl.beginPath();fl.ellipse(px,py,rw,rnd(5,12),0,0,7);fl.fill();}
floorCracks(fl,'rgba(80,50,90,.4)',20);reflStrips(fl,S.signs);}}];
const stageCache=new Map();
function buildStage(i){const d=STAGES[i];const S={def:d,idx:i,signs:[],sky:mkCanvas(1600,720),far:mkCanvas(1600,720),near:mkCanvas(1600,720),floor:mkCanvas(1600,220)};d.paint(S);return S;}
function setStage(i){if(i===undefined||i===null||i<0)i=Math.floor(rnd(STAGES.length));i=clamp(i,0,STAGES.length-1);G.stageIdx=i;
if(!stageCache.has(i)){if(stageCache.size>=3){const k0=stageCache.keys().next().value;stageCache.delete(k0);}stageCache.set(i,buildStage(i));}
CURSTAGE=stageCache.get(i);skyC=CURSTAGE.sky;farC=CURSTAGE.far;nearC=CURSTAGE.near;floorC=CURSTAGE.floor;SIGNS=CURSTAGE.signs;vignetteG=null;initAmb(CURSTAGE.def.amb);}
function stageName(){return CURSTAGE?CURSTAGE.def.name:'';}
function initAmb(type){G.amb.length=0;const n=QUAL.level===2?90:QUAL.level===1?56:32;for(let i=0;i<n;i++)G.amb.push(newAmb(type,true));}
function newAmb(type,init){const a={type,x:rnd(-80,WORLD+160),y:rnd(-140,GROUND),ph:rnd(0,9),size:rnd(1,3)};
if(type==='rain'){a.spd=rnd(10,16);a.len=rnd(11,22);a.y=init?rnd(-140,GROUND):rnd(-160,-10);}
else if(type==='snow'){a.spd=rnd(.9,2.2);a.size=rnd(1.4,3.4);a.y=init?rnd(-100,GROUND):rnd(-60,-6);}
else if(type==='ember'){a.spd=rnd(.5,1.5);a.size=rnd(1.2,2.8);a.y=init?rnd(120,GROUND):GROUND+rnd(-6,8);}
else if(type==='ash'){a.spd=rnd(.7,1.8);a.size=rnd(1.2,3);a.y=init?rnd(-100,GROUND):rnd(-60,-6);}
else if(type==='star'){a.spd=rnd(.05,.3);a.size=rnd(.8,2.2);a.y=rnd(0,GROUND);}
else if(type==='petal'){a.spd=rnd(.7,1.7);a.size=rnd(2,4);a.y=init?rnd(-100,GROUND):rnd(-60,-6);}
else if(type==='spark'){a.spd=rnd(1.4,3.2);a.size=rnd(1,2.4);a.y=init?rnd(300,GROUND):GROUND+rnd(-4,4);}
else{a.spd=rnd(.15,.6);a.size=rnd(1,2.6);a.y=rnd(60,GROUND);}return a;}
function updateAmb(){const type=CURSTAGE?CURSTAGE.def.amb:'rain';const n=QUAL.level===2?90:QUAL.level===1?56:32;
while(G.amb.length<n)G.amb.push(newAmb(type,true));
for(let i=0;i<n&&i<G.amb.length;i++){const a=G.amb[i];a.ph+=.05;
if(type==='rain'){a.y+=a.spd;a.x-=a.spd*.24;if(a.y>GROUND+10){a.y=rnd(-160,-10);a.x=rnd(-80,WORLD+160);}}
else if(type==='snow'||type==='ash'||type==='petal'){a.y+=a.spd;a.x+=Math.sin(a.ph)*.9-.25;if(a.y>GROUND+8){a.y=rnd(-70,-6);a.x=rnd(-80,WORLD+160);}}
else if(type==='ember'||type==='spark'){a.y-=a.spd;a.x+=Math.sin(a.ph*1.4)*.5;if(a.y<80){a.y=GROUND+rnd(-6,8);a.x=rnd(-80,WORLD+160);}}
else if(type==='star'){a.y-=a.spd;if(a.y<0)a.y=GROUND;}
else{a.y-=a.spd;a.x+=Math.sin(a.ph*.6)*.4;if(a.y<40){a.y=GROUND+rnd(-10,10);a.x=rnd(-80,WORLD+160);}}}}
function drawAmb(c){if(!CURSTAGE)return;const type=CURSTAGE.def.amb;const n=Math.min(G.amb.length,QUAL.level===2?90:QUAL.level===1?56:32);
if(type==='rain'){c.strokeStyle='rgba(150,200,255,.22)';c.lineWidth=1;c.beginPath();for(let i=0;i<n;i++){const a=G.amb[i];c.moveTo(a.x,a.y);c.lineTo(a.x-a.len*.22,a.y+a.len);}c.stroke();return;}
if(type==='snow'){for(let i=0;i<n;i++){const a=G.amb[i];c.globalAlpha=.55+.35*Math.sin(a.ph);c.fillStyle='#eaf6ff';c.beginPath();c.arc(a.x,a.y,a.size,0,7);c.fill();}c.globalAlpha=1;return;}
if(type==='petal'){for(let i=0;i<n;i++){const a=G.amb[i];c.globalAlpha=.7;c.fillStyle=i%3?'#c8ffe0':'#ffd8e8';c.save();c.translate(a.x,a.y);c.rotate(a.ph);c.beginPath();c.ellipse(0,0,a.size*1.6,a.size*.6,0,0,7);c.fill();c.restore();}c.globalAlpha=1;return;}
if(type==='ember'||type==='spark'){const col=type==='spark'?'#ffb02e':(CURSTAGE.def.tint||'#ff9a1f');for(let i=0;i<n;i++){const a=G.amb[i];glowDot(c,a.x,a.y,a.size*2.6,col,.5+.3*Math.sin(a.ph*2));}return;}
if(type==='ash'){for(let i=0;i<n;i++){const a=G.amb[i];if(i%4===0)glowDot(c,a.x,a.y,a.size*2.4,'#ff7a1f',.45);else{c.globalAlpha=.4;c.fillStyle='#6a5a52';c.fillRect(a.x,a.y,a.size,a.size);c.globalAlpha=1;}}return;}
if(type==='star'){for(let i=0;i<n;i++){const a=G.amb[i];c.globalAlpha=.35+.5*Math.abs(Math.sin(a.ph*.7));c.fillStyle=i%5?'#fff':'#ffe9a8';c.fillRect(a.x,a.y,a.size,a.size);}c.globalAlpha=1;return;}
for(let i=0;i<n;i++){const a=G.amb[i];glowDot(c,a.x,a.y,a.size*2.2,'#ffd9a8',.28+.2*Math.sin(a.ph));}}
function drawStageFX(c,now){if(!CURSTAGE)return;const id=CURSTAGE.idx,t=now*.001;c.globalCompositeOperation='lighter';
if(id===0){for(const sg of SIGNS){if(sg.flick>0)sg.flick--;else if(Math.random()<.003)sg.flick=rnd(3,9);if(sg.flick>0)continue;
c.globalAlpha=.05+.045*Math.sin(now*.002+sg.seed);c.fillStyle=sg.col;c.fillRect(sg.x-CURSTAGE.parallax-sg.w*.9,sg.y-sg.h*.8,sg.w*1.8,sg.h*1.6);}c.globalAlpha=1;}
else if(id===1){c.globalAlpha=.07+.03*Math.sin(t*1.6);const g=c.createLinearGradient(0,120,0,620);g.addColorStop(0,'rgba(255,209,102,.5)');g.addColorStop(1,'rgba(255,120,20,0)');c.fillStyle=g;c.fillRect(0,120,W,500);c.globalAlpha=1;}
else if(id===2){c.globalAlpha=.05+.03*Math.sin(t*.9);c.fillStyle='#7dffd4';c.beginPath();c.moveTo(0,120+Math.sin(t*.6)*20);
for(let x=0;x<=W;x+=80)c.lineTo(x,120+Math.sin(x*.005+t*.6)*40);for(let x=W;x>=0;x-=80)c.lineTo(x,190+Math.sin(x*.005+t*.6)*40);c.closePath();c.fill();c.globalAlpha=1;}
else if(id===3){c.globalAlpha=.08+.05*Math.sin(t*2.4);const g=c.createLinearGradient(0,470,0,700);g.addColorStop(0,'rgba(255,90,20,0)');g.addColorStop(1,'rgba(255,140,40,.75)');c.fillStyle=g;c.fillRect(0,470,W,230);c.globalAlpha=1;}
else if(id===4){c.globalAlpha=.05+.035*Math.sin(t*.8);const g=c.createRadialGradient(W*.62,260,20,W*.62,260,420);g.addColorStop(0,'rgba(168,127,255,.6)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(0,0,W,620);c.globalAlpha=1;}
else if(id===5){c.globalAlpha=.06+.03*Math.sin(t*1.1);c.fillStyle='#c8ffe0';c.fillRect(0,0,W,620);c.globalAlpha=1;}
else if(id===6){if(G.frame%40<3){c.globalAlpha=.25;c.fillStyle='#ffb02e';const sx2=rnd(100,W-100);c.fillRect(sx2,rnd(300,520),rnd(20,60),3);c.globalAlpha=1;}}
else{c.globalAlpha=.07+.03*Math.sin(t*.7);const g=c.createLinearGradient(0,300,0,700);g.addColorStop(0,'rgba(255,170,80,0)');g.addColorStop(1,'rgba(255,150,60,.55)');c.fillStyle=g;c.fillRect(0,300,W,400);c.globalAlpha=1;}
c.globalCompositeOperation='source-over';c.globalAlpha=1;}
function buildBG(){setStage(0);const nc=mkCanvas(128,128),nx=nc.getContext('2d'),im=nx.createImageData(128,128);
for(let i=0;i<im.data.length;i+=4){const v=Math.random()*255;im.data[i]=v;im.data[i+1]=v;im.data[i+2]=v;im.data[i+3]=255;}
nx.putImageData(im,0,0);$('grain').style.backgroundImage='url('+nc.toDataURL()+')';}
function drawBG(c,now){const cx=G.cam.x-WORLD/2;c.drawImage(skyC,-cx*.1-160,0);c.drawImage(farC,-cx*.25-160,0);
const ndx=-cx*.5-160;CURSTAGE.parallax=ndx;c.drawImage(nearC,ndx,0);if(QUAL.level>0)drawStageFX(c,now);}
/* ================= fighter ================= */
function getPal(char,isP2){const same=G.f.length===2&&G.f[0].char===G.f[1].char;return (same&&isP2)?CHARS[char].alt:CHARS[char].pal;}
class Fighter{
constructor(id,char,x,ai){this.id=id;this.char=char;this.CH=CHARS[char];this.MV=mvTable(char);this.PS=CHARS[char].passive||{};this.maxHp=this.CH.hp;this.pal=getPal(char,id===1);this.ai=ai||null;this.meter=0;this.meterLock=0;this.resetRound(x);}
resetRound(x){this.x=x;this.y=0;this.vx=0;this.vy=0;this.facing=x<WORLD/2?1:-1;
this.hp=this.maxHp;this.ghostHp=this.maxHp;this.ghostDelay=0;this.drive=600;this.burnout=false;
this.state='intro';this.stateT=0;this.animT=rnd(0,99);this.move=null;this.moveKey='';this.moveT=0;this.hitDone=false;this.connected=false;
this.stun=0;this.stunType='';this.hitLevel='mid';this.blockLow=false;this.invuln=0;this.flashT=0;this.buf=null;this.bufT=0;
this.airUsed=false;this.airDashed=false;this.airDashes=0;this.downPending=false;this.ctrl=EMPTY;this.lastTap={d:0,t:-99};
this.runT=0;this.dashHold=0;this.guarding=false;this.prevGuard=false;this.guardFlash=0;this.justCount=0;this.frozen=0;this.guardTap=-99;this.prevBack=false;this.meterLock=0;}
gainDrive(n){if(!this.burnout)this.drive=Math.min(600,this.drive+n);}
gainMeter(n){n*=(this.PS.meterMul||1);if(this.meterLock>0)n*=.3;const was=this.meter;this.meter=Math.min(100,this.meter+n);
if(was<100&&this.meter>=100){AU.sfx('ready');if(!G.demo&&!G.watch)addText(this.x,GROUND-150,'奥义 READY!',this.pal.fx,17);}}
runSpeed(){return Math.max(6.4,(this.CH.walk||3.5)*1.95);}
airDashMax(){return this.CH.agile?2:1;}
tap(d){if(this.lastTap.d===d&&G.frame-this.lastTap.t<=16){
if(this.y===0&&!this.move&&this.stun<=0&&this.state!=='dash'&&this.state!=='backdash'){this.tryDash(d===this.facing?1:-1,true);this.lastTap={d:0,t:-99};return;}
if(this.y<0&&d===this.facing&&this.stun<=0&&this.airDashes<this.airDashMax()){this.airDashes++;this.airDashed=true;this.vx=this.facing*(this.CH.agile?13.2:11.4);this.vy=-1.5;
this.move=null;this.state='jump';this.airUsed=false;AU.sfx('dash');sparks(this.x,GROUND+this.y-50,this.pal.fx,8,5);addRing(this.x,GROUND+this.y-50,this.pal.fx,36);
addTracer(this.x-this.facing*46,GROUND+this.y-50,this.x,GROUND+this.y-50,this.pal.fx);this.lastTap={d:0,t:-99};return;}}
this.lastTap={d,t:G.frame};}
tryDash(dir,fromTap){const sp=this.CH.dash||11;
if(dir===1){this.state='dash';this.stateT=18;this.vx=this.facing*sp;this.dashHold=fromTap?1:0;addTracer(this.x-this.facing*54,GROUND-56,this.x,GROUND-56,this.pal.fx);}
else{this.state='backdash';this.stateT=18;this.vx=-this.facing*(sp*.8);this.invuln=12;this.dashHold=0;}
AU.sfx('dash');addDust(this.x,GROUND,4);}
startRun(){if(this.state==='run')return;this.state='run';this.runT=0;this.vx=this.facing*this.runSpeed();AU.sfx('dash');addDust(this.x,GROUND,5);}
pickAttack(ctrl,opp){const e=ctrl.e,g=this.y===0;
const fwd=(ctrl.right&&this.facing===1)||(ctrl.left&&this.facing===-1);
const back=(ctrl.left&&this.facing===1)||(ctrl.right&&this.facing===-1);
if(!g){if(e.impact&&!this.burnout&&this.drive>=(this.MV.dive.cost||100))return 'dive';if(e.proj)return 'airu';if(this.airUsed)return null;return e.lp?'aj':e.mk?'ak':e.hk?'al':null;}
if(this.state==='dash'||this.state==='run'){if(e.hk)return 'dashatk';if(e.mk&&ctrl.down)return 'slide';}
if(e.super)return 'super';
if(e.impact)return ctrl.down?'quake':'impact';
if(e.ex)return ctrl.down?'exlow':'ex';
if(e.proj)return ctrl.down?'lowu':'proj';
const down=ctrl.down;
if(e.hk)return down?'chk':fwd?'cmd':back?'aa':'hk';
if(e.mk)return down?'cmk':'mk';
if(e.lp){if(!down&&fwd&&opp.y===0&&opp.stun<=0&&opp.invuln<=0&&!['down','getup','ko','thrown'].includes(opp.state)&&Math.abs(opp.x-this.x)<this.MV.throw.range+14)return 'throw';return down?'clp':'lp';}
return null;}
cancelPick(ctrl){const e=ctrl.e,d=ctrl.down;
const fwd=(ctrl.right&&this.facing===1)||(ctrl.left&&this.facing===-1);
const back=(ctrl.left&&this.facing===1)||(ctrl.right&&this.facing===-1);
if(e.super)return 'super';if(e.ex)return d?'exlow':'ex';if(e.proj)return d?'lowu':'proj';if(e.impact)return d?'quake':'impact';
if(e.hk)return d?'chk':fwd?'cmd':back?'aa':'hk';if(e.mk)return d?'cmk':'mk';return null;}
startMove(k){const m=this.MV[k];if(!m)return;
if(k==='super'){if(this.meter<100||this.y<0||this.meterLock>0)return;this.meter=0;this.meterLock=540;this.move=null;this.state='super';this.vx=0;startSuperFreeze(this);return;}
if(m.spawn&&G.projectiles.some(p=>p.owner===this.id&&!p.dead&&p.t>=0&&!p.superArch))return;
if(m.cost){if(this.burnout||this.drive<m.cost){AU.sfx('deny');return;}this.drive-=m.cost;if(this.drive<=0){this.drive=0;this.burnout=true;if(!G.demo)addText(this.x,GROUND-140,'BURNOUT!','#ff3b3b',22);AU.sfx('burnout');}}
const wasDash=this.state==='dash',wasRun=this.state==='run';
this.move=Object.assign({},m);this.moveKey=k;this.moveT=0;this.hitDone=false;this.connected=false;this.state='attack';this.buf=null;this.dashHold=0;
if(!this.move.lunge&&!this.move.air)this.vx=wasRun?this.facing*this.runSpeed()*.8:wasDash?this.facing*(this.CH.dash||11)*.72:0;
if((wasRun||wasDash)&&(k==='dashatk'||k==='slide'))addDust(this.x,GROUND,6);
if(this.move.air)this.airUsed=true;
if(this.move.invuln)this.invuln=Math.max(this.invuln,this.move.invuln);
if(k==='impact'){AU.sfx('charge');
if(this.move.teleport){const opp=G.f[1-this.id];sparks(this.x,GROUND-60,this.pal.fx,7,5);this.x=clamp(opp.x-Math.sign(opp.x-this.x||1)*74,70,WORLD-70);this.facing=opp.x>this.x?1:-1;sparks(this.x,GROUND-60,this.pal.fx,7,5);this.vx=this.facing*11;AU.sfx('dash');}
if(this.move.meteor)AU.sfx('meteorfall');if(this.move.spinFx)AU.sfx('swingH');}
else if(k==='hk'||k==='al'||k==='cmd')AU.sfx(this.CH.weapon==='sword'||this.CH.weapon==='greatsword'?'slash':'swingH');
else if(k==='aa'){AU.sfx('swingH');sparks(this.x,GROUND-40,this.pal.fx,7,6);}
else if(k==='quake')AU.sfx('charge');
else if(k==='dive'){AU.sfx('dash');addTracer(this.x,GROUND+this.y-60,this.x+this.facing*40,GROUND+this.y-20,this.pal.fx);}
else if(!m.spawn)AU.sfx('whoosh');
if(m.cname&&!G.demo&&this.id===0)addText(this.x,GROUND-172,m.cname,this.pal.fx2,14);}
physics(){if(this.y<0||this.vy<0){this.vy+=this.CH.grav;this.y+=this.vy;if(this.y>=0){this.y=0;this.vy=0;this.land();}}this.x=clamp(this.x+this.vx,70,WORLD-70);}
land(){this.airDashed=false;this.airDashes=0;this.runT=0;
if(this.state==='ko'){this.vx*=.4;addDust(this.x,GROUND,7);return;}
if(this.move&&this.move.meteor){this.moveT=this.move.startup;this.vx=0;this.airUsed=false;shake(15);AU.sfx('quake');AU.sfx('slam');addRing(this.x,GROUND-8,this.pal.fx,130);addRing(this.x,GROUND-8,'#fff',70);addPillar(this.x,this.pal.fx,60);addDust(this.x,GROUND,12);sparks(this.x,GROUND-20,this.pal.fx,16,10);return;}
if(this.downPending){this.downPending=false;this.state='down';this.stateT=48;this.stun=0;this.move=null;addDust(this.x,GROUND,6);AU.sfx('slam');shake(4);return;}
if(this.move&&this.move.dive){this.move=null;this.state='land';this.stateT=10;addDust(this.x,GROUND,6);AU.sfx('slam');shake(4);addRing(this.x,GROUND-6,this.pal.fx,54);return;}
if(this.move&&this.move.air){this.move=null;this.state='land';this.stateT=5;addDust(this.x,GROUND,3);return;}
if(this.move&&this.move.rise){this.move=null;this.state='land';this.stateT=12;addDust(this.x,GROUND,4);return;}
if(this.state==='jump'){this.state='idle';addDust(this.x,GROUND,3);}this.airUsed=false;}
moveStep(ctrl,opp){const m=this.move;this.moveT++;
if(m.meteor){if(this.moveT===2){this.vy=-19;this.y=-.01;this.invuln=Math.max(this.invuln,30);addDust(this.x,GROUND,5);}
if(this.moveT===18){this.x=clamp(opp.x,90,WORLD-90);this.y=-300;this.vy=26;this.vx=0;addMark(this.x,this.pal.fx,14);addTracer(this.x,GROUND-320,this.x,GROUND-60,this.pal.fx);AU.sfx('meteorfall');}
if(this.moveT>18&&this.y<0)this.moveT=18;}
if(m.lunge){const[a,b,s]=m.lunge;this.vx=(this.moveT>=a&&this.moveT<=b)?this.facing*s:this.vx*.8;}
else if(!m.air)this.vx*=.8;
if(m.spawn&&this.moveT===m.spawn)spawnProjectile(this,m);
if(m.quakeFx&&this.moveT===m.startup){shake(11);AU.sfx('quake');addRing(this.x,GROUND-6,this.pal.fx,120);addRing(this.x,GROUND-6,'#fff',60);addPillar(this.x-this.facing*30,this.pal.fx,44);addPillar(this.x+this.facing*46,this.pal.fx2,30);addDust(this.x,GROUND,12);sparks(this.x,GROUND-14,this.pal.fx,14,9);}
if(m.dive&&this.moveT===m.startup){this.vy=11.5;this.vx=this.facing*9.6;addTracer(this.x-this.facing*30,GROUND+this.y-70,this.x,GROUND+this.y-30,this.pal.fx);}
if(m.spinFx&&this.moveT===m.startup){addRing(this.x,GROUND-60,this.pal.fx,80);AU.sfx('swingH');}
if(m.rise&&this.moveT===m.startup){this.vy=m.rise;this.y=-.01;AU.sfx('swingH');sparks(this.x,GROUND-40,this.pal.fx,9,7);}
if(m.throw&&this.moveT===m.startup)tryThrow(this,opp);
const target=this.cancelPick(ctrl);
if(target){const tm=this.MV[target];if(this.connected&&m.chain&&tm.chain>m.chain&&!m.air&&!m.throw){this.startMove(target);return;}else if(!this.buf){this.buf=target;this.bufT=10;}}
if(this.move&&this.moveT>=m.total){if(m.special&&!this.connected)this.gainMeter(2);this.move=null;this.state='idle';if(this.buf&&this.bufT>0){const b=this.buf;this.buf=null;this.startMove(b);}}}
update(ctrl,opp){this.ctrl=ctrl;this.animT++;
if(this.flashT>0)this.flashT--;if(this.invuln>0)this.invuln--;if(this.frozen>0)this.frozen--;if(this.guardFlash>0)this.guardFlash--;if(this.meterLock>0)this.meterLock--;
if(this.bufT>0)this.bufT--;else this.buf=null;
if(this.ghostDelay>0)this.ghostDelay--;else if(this.ghostHp>this.hp)this.ghostHp=Math.max(this.hp,this.ghostHp-3.2);
const back=(ctrl.left&&this.facing===1)||(ctrl.right&&this.facing===-1);
const guarding=back||!!ctrl.guard;
if(guarding&&!this.prevGuard)this.guardTap=G.frame;
if(ctrl.e&&ctrl.e.guard)this.guardTap=G.frame;
this.prevBack=back;this.prevGuard=guarding;this.guarding=guarding;
if(guarding)this.blockLow=!!ctrl.down;
if(this.state==='ko'||this.state==='win'||this.state==='intro'){this.physics();return;}
if(!this.burnout)this.drive=Math.min(600,this.drive+(this.PS.dregen||.26));
else{this.drive=Math.min(600,this.drive+.7);if(this.drive>=600){this.burnout=false;AU.sfx('recover');if(!G.demo)addText(this.x,GROUND-140,'斗气回复','#22e6ff',16);}}
if(this.state==='down'){this.stateT--;this.physics();if(this.stateT<=0){this.state='getup';this.stateT=18;this.invuln=26;}return;}
if(this.state==='getup'){this.stateT--;if(this.stateT<=0)this.state='idle';return;}
if(this.state==='land'){this.stateT--;if(this.stateT<=0)this.state='idle';return;}
if(this.stun>0){this.stun--;this.vx*=.86;this.physics();if(this.stun<=0&&this.y===0&&!this.downPending)this.state='idle';return;}
if(this.state==='dash'||this.state==='backdash'){this.stateT--;
if(this.stateT<15){const atk=this.pickAttack(ctrl,opp);if(atk){this.startMove(atk);this.physics();return;}}
if(this.state==='dash'&&ctrl.e.up){this.vy=this.CH.jump;this.vx=this.facing*7.6;this.state='jump';this.airUsed=false;this.airDashed=false;this.airDashes=0;AU.sfx('jump');this.physics();return;}
if(this.stateT<=0){const fwdHeld=this.facing===1?ctrl.right:ctrl.left;
if(this.state==='dash'&&this.dashHold&&(fwdHeld||ctrl.run)&&!ctrl.down){this.startRun();}else{this.state='idle';this.vx*=.4;}}
this.physics();return;}
if(this.state==='run'){this.runT++;
const fwdHeld=(this.facing===1?ctrl.right:ctrl.left)||ctrl.run;
const atk=this.pickAttack(ctrl,opp);if(atk){this.startMove(atk);this.physics();return;}
if(ctrl.e.up){this.vy=this.CH.jump;this.vx=this.facing*7.8;this.state='jump';this.airUsed=false;this.airDashed=false;this.airDashes=0;AU.sfx('jump');this.physics();return;}
if(!fwdHeld||ctrl.down||back){this.state='idle';this.vx*=.45;}
else{this.vx=this.facing*this.runSpeed();
if(this.runT%4===0){addDust(this.x-this.facing*10,GROUND,2);addP({type:'ember',x:this.x-this.facing*18,y:GROUND-rnd(20,90),vx:-this.facing*1.4,vy:rnd(-.6,.2),life:12,max:12,size:rnd(1.6,3),col:this.pal.fx});}
if(this.runT%9===0)addTracer(this.x-this.facing*60,GROUND-58,this.x-this.facing*10,GROUND-58,this.pal.fx);}
this.physics();return;}
if(this.move){this.moveStep(ctrl,opp);this.physics();return;}
if(this.y===0&&opp.x!==this.x)this.facing=opp.x>this.x?1:-1;
const e=ctrl.e,dir=(ctrl.right?1:0)-(ctrl.left?1:0),g=this.y===0;
if(e.left)this.tap(-1);if(e.right)this.tap(1);
if(this.state==='dash'||this.state==='backdash'||this.state==='run'){this.physics();return;}
if(g&&ctrl.run&&!ctrl.down&&!back&&!this.move)this.startRun();
if(this.state==='run'){this.physics();return;}
const atk=this.pickAttack(ctrl,opp);if(atk)this.startMove(atk);
if(!this.move){
if(e.up&&g){this.vy=this.CH.jump;this.vx=dir*5.4;this.state='jump';this.airUsed=false;this.airDashed=false;this.airDashes=0;AU.sfx('jump');}
else if(ctrl.down&&g){this.state=guarding?'guard':'crouch';this.blockLow=true;this.vx=0;}
else if(dir&&g){this.vx=dir*this.CH.walk*(dir===-this.facing?(guarding?.7:.82):1);this.state=(guarding&&dir===-this.facing)?'guard':'walk';}
else if(g){this.state=guarding?'guard':'idle';this.vx*=.7;}
else if(this.airDashed)this.vx*=.94;}
this.physics();}}
/* ================= drawing ================= */
function attackPose(f){const m=f.move,t=f.moveT;const base=POSES[m.crouch?'crouch':(m.air?'jump':'idle')],act=POSES[m.pose]||POSES.idle,wind=POSES[m.pose+'W']||base;
const su=m.startup,ac=m.active||0,tot=m.total;
if(t<su*.55)return lerpPose(base,wind,ease(clamp(t/(su*.55),0,1)));
if(t<su)return lerpPose(wind,act,ease(clamp((t-su*.55)/(su*.45),0,1)));
if(t<su+ac)return act;
return lerpPose(act,base,ease(clamp((t-su-ac)/Math.max(1,tot-su-ac),0,1)));}
function getPose(f){const t=f.animT;
if(f.state==='intro')return breath(POSES.intro,Math.sin(t*.06)*1.5);
if(f.state==='win'){const p=POSES.win.slice();p[0]+=Math.abs(Math.sin(t*.12))*-5;return p;}
if(f.state==='ko'||f.state==='down')return POSES.down;
if(f.state==='getup')return lerpPose(POSES.down,POSES.crouch,ease(1-f.stateT/18));
if(f.state==='land')return lerpPose(POSES.crouch,POSES.idle,1-f.stateT/5);
if(f.state==='throw'){const ct=G.cinema?G.cinema.t:0;return ct<20?POSES.reach:POSES.slam;}
if(f.state==='thrown'){const ct=G.cinema?G.cinema.t:0;if(G.cinema&&G.cinema.type==='throw')return ct<=8?POSES.hitHigh:ct<=26?POSES.hitAir:POSES.down;return POSES.hitHigh;}
if(f.stun>0){if(f.stunType==='block')return f.blockLow?POSES.blockCrouch:POSES.block;
const p=f.y<0?POSES.hitAir.slice():(f.hitLevel==='low'?POSES.hitLow.slice():POSES.hitHigh.slice());p[2]+=Math.sin(t*.9)*(f.stunType==='crush'?.12:.05);return p;}
if(f.move)return attackPose(f);
if(f.state==='guard')return breath(f.blockLow?POSES.blockCrouch:POSES.block,Math.sin(t*.07)*.8);
if(f.state==='run'){const c=t*.42,s1=Math.sin(c),s2=Math.sin(c+Math.PI),p=POSES.dash.slice();p[7]=-16+s1*22;p[8]=-Math.max(0,s1)*14;p[9]=16+s2*22;p[10]=-Math.max(0,s2)*14;p[0]=-50+Math.abs(Math.cos(c))*2.4;return p;}
if(f.state==='dash')return POSES.dash;if(f.state==='backdash')return POSES.backdash;if(f.state==='super')return POSES.superW;
if(f.y<0)return f.vy<0?POSES.jump:POSES.fall;
if(f.state==='crouch')return breath(POSES.crouch,Math.sin(t*.06)*1.2);
if(f.state==='walk'){const c=t*.28,s1=Math.sin(c),s2=Math.sin(c+Math.PI),p=POSES.idle.slice();p[7]=-13+s1*16;p[8]=-Math.max(0,s1)*9;p[9]=13+s2*16;p[10]=-Math.max(0,s2)*9;p[0]=-52+Math.abs(Math.cos(c))*2;p[3]+=s2*3;p[5]+=s1*3;return p;}
return breath(POSES.idle,Math.sin(t*.06)*1.8);}
function limb(c,rx,ry,tx,ty,l1,l2,bend,w,col){let dx=tx-rx,dy=ty-ry,dist=Math.hypot(dx,dy)||.001;const max=l1+l2-.5;
if(dist>max){tx=rx+dx/dist*max;ty=ry+dy/dist*max;dist=max;}
const a=Math.atan2(ty-ry,tx-rx),cos=clamp((l1*l1+dist*dist-l2*l2)/(2*l1*dist),-1,1),ang=a+bend*Math.acos(cos);
const jx=rx+Math.cos(ang)*l1,jy=ry+Math.sin(ang)*l1;c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';
c.beginPath();c.moveTo(rx,ry);c.lineTo(jx,jy);c.lineTo(tx,ty);c.stroke();return [tx,ty];}
function drawGreatsword(c,pal,t,swing,glow){c.rotate(swing?.45:-1.05);
c.strokeStyle='#5a1a1a';c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(-16,0);c.lineTo(0,0);c.stroke();
c.fillStyle=pal.fx;c.beginPath();c.arc(-17,0,3,0,7);c.fill();c.fillStyle=pal.metal;c.beginPath();c.arc(3,0,5.5,0,7);c.fill();
c.strokeStyle=pal.metal;c.lineWidth=2.4;c.beginPath();c.moveTo(1,-4);c.quadraticCurveTo(-4,-11,2,-14);c.stroke();c.beginPath();c.moveTo(6,-4);c.quadraticCurveTo(11,-11,5,-14);c.stroke();
c.fillStyle=pal.fx;c.beginPath();c.arc(5,-1,1.6,0,7);c.fill();c.fillStyle=pal.metal;
c.beginPath();c.moveTo(7,-4.5);c.lineTo(64,-3.2);c.lineTo(74,0);c.lineTo(64,3.2);c.lineTo(7,4.5);c.closePath();c.fill();
c.fillStyle='#fff';c.globalAlpha=.75;c.beginPath();c.moveTo(9,-2.2);c.lineTo(62,-1.4);c.lineTo(68,0);c.lineTo(62,.4);c.lineTo(9,-.2);c.closePath();c.fill();c.globalAlpha=1;
c.strokeStyle=pal.fx;c.lineWidth=1.6;c.globalAlpha=.9;c.beginPath();c.moveTo(10,1);c.lineTo(62,1);c.stroke();c.globalAlpha=1;
if(glow)glowDot(c,40,0,26,pal.fx,.35);}
function drawWeapon(c,f,hx2,hy2,pal,t,glow){const w=f.CH.weapon,atk=f.move&&f.moveT>(f.move.startup||0);c.save();c.translate(hx2,hy2);
switch(w){
case 'greatsword':drawGreatsword(c,pal,t,atk,glow);break;
case 'sword':{c.rotate(atk?-.15:-.9);c.fillStyle=pal.metal;c.beginPath();c.moveTo(2,-2.5);c.lineTo(44,-1.5);c.lineTo(50,0);c.lineTo(44,1.5);c.lineTo(2,2.5);c.closePath();c.fill();c.fillStyle=pal.trim;c.fillRect(-1,-5,3,10);if(glow)glowDot(c,26,0,18,pal.fx,.3);break;}
case 'hammer':{c.rotate(atk?.5:-1.1);c.strokeStyle='#6a4a2a';c.lineWidth=4;c.beginPath();c.moveTo(0,0);c.lineTo(34,0);c.stroke();c.fillStyle=pal.metal;rr(c,28,-11,16,22,3);c.fill();c.fillStyle=pal.trim;c.fillRect(30,-11,3,22);break;}
case 'gun':{c.fillStyle=pal.metal;rr(c,-2,-4,20,7,2);c.fill();c.fillRect(2,2,5,8);
if(f.move&&f.moveKey==='proj'&&f.moveT>=f.move.startup&&f.moveT<f.move.startup+5){c.fillStyle='#fff';c.beginPath();c.moveTo(20,0);c.lineTo(32,-5);c.lineTo(28,0);c.lineTo(32,5);c.closePath();c.fill();if(glow)glowDot(c,26,0,20,pal.fx,.6);}break;}
case 'fan':{c.rotate(atk?.2:-.4);c.fillStyle=pal.fx;c.beginPath();c.moveTo(0,0);c.arc(0,0,22,-.7,.7);c.closePath();c.fill();c.strokeStyle=pal.metal;c.lineWidth=1;for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(i*.3)*22,Math.sin(i*.3)*22);c.stroke();}break;}
case 'claw':{c.strokeStyle=pal.metal;c.lineWidth=2;for(let i=-1;i<=1;i++){c.beginPath();c.moveTo(2,i*3);c.lineTo(14,i*4.5);c.stroke();}break;}
case 'chain':{c.strokeStyle=pal.metal;c.lineWidth=2.5;c.beginPath();c.moveTo(0,0);for(let i=1;i<=4;i++)c.lineTo(i*7,Math.sin(t*.2+i)*4+i*2);c.stroke();c.fillStyle=pal.fx;c.beginPath();c.arc(30,Math.sin(t*.2+4)*4+9,4,0,7);c.fill();break;}
case 'talisman':{c.rotate(Math.sin(t*.1)*.2);c.fillStyle='#fff8e0';c.fillRect(-3,-14,10,20);c.fillStyle=pal.fx;c.font='900 9px '+FONT;c.textAlign='center';c.fillText('封',2,-1);break;}
case 'orbstaff':{c.rotate(atk?.3:-.5);c.strokeStyle=pal.metal;c.lineWidth=3;c.beginPath();c.moveTo(-8,8);c.lineTo(22,-12);c.stroke();c.fillStyle=pal.fx;c.beginPath();c.arc(24,-14,5+Math.sin(t*.15)*1.2,0,7);c.fill();if(glow)glowDot(c,24,-14,16,pal.fx,.45);break;}
case 'ice':{c.fillStyle=pal.fx2;c.globalAlpha=.85;for(let i=-1;i<=1;i++){c.beginPath();c.moveTo(i*5,2);c.lineTo(i*6+2,-10);c.lineTo(i*5+4,2);c.closePath();c.fill();}c.globalAlpha=1;break;}
case 'dragonclaw':{c.strokeStyle=pal.metal;c.lineWidth=2.6;for(let i=-1;i<=1;i++){c.beginPath();c.moveTo(2,i*3);c.quadraticCurveTo(10,i*5,17,i*6.5);c.stroke();}if(glow)glowDot(c,4,0,16,pal.fx,.5);break;}}
c.restore();}
/* ===== VER6.2 · 女性体态部件（female:true 角色专用）===== */
function drawFemaleHairBack(c,f,pal,hcx,hcy,nx,ny,t){
 const sway=Math.sin(t*.085)*4.5,sway2=Math.sin(t*.06+1.3)*6.5;
 const flow=clamp(-(f.vx||0)*(f.facing||1)*1.4,-15,15);       /* 跑动时头发向后飘 */
 const lift=clamp((f.vy||0)*1.2,-11,11);                     /* 跳跃时发梢上扬 */
 const endY=Math.min(ny+36-lift,hy0(f)+30);                  /* 长发及腰 */
 c.fillStyle=pal.hair;c.globalAlpha=.9;
 c.beginPath();
 c.moveTo(hcx-10,hcy-9);
 c.quadraticCurveTo(hcx-21-flow*.4,hcy+14,hcx-19-flow+sway,(hcy+endY)/2);
 c.quadraticCurveTo(hcx-17-flow*1.2+sway2,endY-6,hcx-10-flow*1.3+sway2,endY);
 c.quadraticCurveTo(hcx-2-flow*.8+sway,endY+4,hcx+3-flow*.5+sway,endY-3);
 c.quadraticCurveTo(hcx+8,hcy+22,hcx+9,hcy-2);
 c.closePath();c.fill();c.globalAlpha=1;
 c.strokeStyle=pal.fx2;c.globalAlpha=.3;c.lineWidth=1.6;c.lineCap='round';
 c.beginPath();c.moveTo(hcx-12,hcy-2);
 c.quadraticCurveTo(hcx-16-flow*.6+sway*.6,(hcy+endY)/2,hcx-9-flow+sway2,endY-4);c.stroke();
 c.beginPath();c.moveTo(hcx-6,hcy+2);
 c.quadraticCurveTo(hcx-9-flow*.4+sway*.4,(hcy+endY)/2+6,hcx-3-flow*.7+sway,endY-2);c.stroke();
 c.globalAlpha=1;}
function hy0(f){return -52;}                                  /* 髋部基准高度（姿态近似） */
function drawFemaleTorso(c,pal,hx,hy,nx,ny,lean){
 const mx=(hx+nx)/2+Math.sin(lean)*4,my=(hy+ny)/2;           /* 收腰控制点 */
 c.strokeStyle=pal.suit;c.lineWidth=13;c.lineCap='round';
 c.beginPath();c.moveTo(hx,hy);c.quadraticCurveTo(mx,my,nx,ny);c.stroke();
 c.strokeStyle=pal.vest2;c.lineWidth=9.5;
 c.beginPath();c.moveTo(hx+Math.sin(lean)*5,hy-Math.cos(lean)*5);c.quadraticCurveTo(mx,my,nx,ny);c.stroke();
 c.strokeStyle=pal.vest;c.lineWidth=6;
 c.beginPath();c.moveTo(hx+Math.sin(lean)*9,hy-Math.cos(lean)*9);c.quadraticCurveTo(mx+1,my,nx,ny);c.stroke();
 c.fillStyle=pal.vest;c.beginPath();c.arc(nx+4,ny+9,5.2,0,7);c.fill();   /* 胸部曲线 */
 c.fillStyle=pal.trim;c.globalAlpha=.85;c.fillRect(mx-6,my-1,12,3);c.globalAlpha=1; /* 腰带 */
 c.fillStyle=pal.head;c.globalAlpha=.5;c.beginPath();c.arc(hx,hy+1,8.5,0,7);c.fill();c.globalAlpha=1;}
function drawFemaleSkirt(c,f,pal,hx,hy,t){
 const flow=clamp(-(f.vx||0)*(f.facing||1)*1.6,-13,13);
 const air=f.y<0?7:0;
 const sway=Math.sin(t*.12)*3+flow;
 const hemY=hy+27+air;
 c.fillStyle=pal.vest2;c.globalAlpha=.95;
 c.beginPath();
 c.moveTo(hx-9,hy-3);
 c.quadraticCurveTo(hx-17-sway*.5,hy+12,hx-16-sway,hemY);
 c.quadraticCurveTo(hx-8-sway*.6,hemY+4,hx-sway*.3,hemY+1);
 c.quadraticCurveTo(hx+8-sway*.2,hemY+4,hx+15-sway*.4,hemY-1);
 c.quadraticCurveTo(hx+14,hy+10,hx+9,hy-3);
 c.closePath();c.fill();
 c.strokeStyle=pal.trim;c.lineWidth=1.6;c.globalAlpha=.8;
 c.beginPath();c.moveTo(hx-16-sway,hemY);
 c.quadraticCurveTo(hx-8-sway*.6,hemY+4,hx-sway*.3,hemY+1);
 c.quadraticCurveTo(hx+8-sway*.2,hemY+4,hx+15-sway*.4,hemY-1);c.stroke();
 c.globalAlpha=.35;c.strokeStyle=pal.fx2;c.lineWidth=1;
 c.beginPath();c.moveTo(hx-4,hy+2);c.quadraticCurveTo(hx-6-sway*.4,hy+15,hx-7-sway*.7,hemY-2);c.stroke();
 c.beginPath();c.moveTo(hx+4,hy+2);c.quadraticCurveTo(hx+5-sway*.3,hy+15,hx+6-sway*.5,hemY-2);c.stroke();
 c.globalAlpha=1;}
function drawFemaleFace(c,f,pal,hcx,hcy,t,simple){
 c.fillStyle=pal.hair;                                        /* 刘海 + 侧发 */
 c.beginPath();c.arc(hcx,hcy-3.5,11,Math.PI*.95,Math.PI*2.05);c.fill();
 c.beginPath();c.moveTo(hcx-10,hcy-5);c.quadraticCurveTo(hcx-12,hcy+4,hcx-9,hcy+9);c.lineTo(hcx-6,hcy-2);c.closePath();c.fill();
 c.strokeStyle=pal.hair;c.lineWidth=2.4;c.lineCap='round';    /* 呆毛 */
 c.beginPath();c.moveTo(hcx+1,hcy-12);c.quadraticCurveTo(hcx+5+Math.sin(t*.1)*2,hcy-19,hcx+9,hcy-16);c.stroke();
 c.fillStyle=pal.fx2;                                          /* 星形发饰 */
 c.save();c.translate(hcx-8,hcy-8);c.rotate(t*.02);c.beginPath();
 for(let i=0;i<5;i++){const a=i*Math.PI*2/5-Math.PI/2;c.lineTo(Math.cos(a)*3.4,Math.sin(a)*3.4);const a2=a+Math.PI/5;c.lineTo(Math.cos(a2)*1.5,Math.sin(a2)*1.5);}
 c.closePath();c.fill();c.restore();
 c.fillStyle=pal.eye;c.beginPath();c.ellipse(hcx+5,hcy-1,3.2,2.5,0,0,7);c.fill();  /* 大眼 */
 c.fillStyle='#fff';c.beginPath();c.arc(hcx+6,hcy-2,1.1,0,7);c.fill();
 c.strokeStyle=pal.eye;c.lineWidth=1.2;c.beginPath();c.moveTo(hcx+2,hcy-4);c.lineTo(hcx+8.5,hcy-3.4);c.stroke(); /* 睫毛 */
 c.fillStyle='#ff8ab4';c.globalAlpha=.3;c.beginPath();c.arc(hcx+3,hcy+4,2.4,0,7);c.fill();c.globalAlpha=1;      /* 腮红 */
 c.fillStyle='#e88aa0';c.globalAlpha=.8;c.fillRect(hcx+7,hcy+4.5,2.6,1.2);c.globalAlpha=1;                      /* 唇 */
 if(!simple)glowDot(c,hcx+5,hcy-1,8,pal.eye,.4);}
function drawFighter(c,f,gy,simple){const p=getPose(f),pal=f.burnout?BURNPAL:f.pal,sc=f.CH.scale*(f.pscale||1);
const [hy,hx,lean,bhx,bhy,fhx,fhy,bfx,bfy,ffx,ffy,hdx,hdy]=p;
const nx=hx+Math.sin(lean)*40,ny=hy-Math.cos(lean)*40;const hcx=nx+Math.sin(lean)*13+hdx,hcy=ny-Math.cos(lean)*13+hdy;
const fem=!!f.CH.female&&!f.burnout;const t=f.animT;
c.save();c.translate(f.x,gy+f.y);c.scale(f.facing*sc,sc);
if(fem)drawFemaleHairBack(c,f,pal,hcx,hcy,nx,ny,t);            /* 后层长发（及腰飘动） */
if(f.CH.cape){c.fillStyle=pal.scarf;c.globalAlpha=.85;c.beginPath();c.moveTo(nx-4,ny+2);c.quadraticCurveTo(nx-26+Math.sin(f.animT*.1)*4,ny+34,nx-20+Math.sin(f.animT*.13)*6,hy+30);c.lineTo(hx-6,hy+8);c.closePath();c.fill();c.globalAlpha=1;}
if(!simple&&f.meter>=100&&!f.burnout)glowEllipse(c,0,hy+20,44,66,pal.aura,.14+.06*Math.sin(f.animT*.15));
if(!simple&&f.CH.boss&&!f.burnout){c.globalAlpha=.12;c.strokeStyle=pal.fx;c.lineWidth=2;c.beginPath();c.arc(0,-58,58+Math.sin(f.animT*.1)*5,0,7);c.stroke();c.globalAlpha=1;}
if(f.move&&f.move.armor&&f.moveT>=f.move.armor[0]&&f.moveT<=f.move.armor[1]){c.globalAlpha=.45;c.strokeStyle=pal.trim;c.lineWidth=3;c.beginPath();c.arc(0,-55,52+Math.sin(f.animT*.5)*4,0,7);c.stroke();c.globalAlpha=1;}
const armW=fem?5.5:7,legW=fem?7.5:9;
const bHand=limb(c,nx-3,ny+4,bhx,bhy,20,20,1,armW,pal.arm);
const bFoot=limb(c,hx-3,hy,bfx,bfy,27,27,-1,legW,pal.leg);
c.strokeStyle=pal.boot;c.lineWidth=fem?6.5:8;c.lineCap='round';c.beginPath();c.moveTo(bFoot[0]-2,bFoot[1]);c.lineTo(bFoot[0]+8,bFoot[1]);c.stroke();
if(fem){drawFemaleTorso(c,pal,hx,hy,nx,ny,lean);drawFemaleSkirt(c,f,pal,hx,hy,t);}
else{
c.strokeStyle=pal.suit;c.lineWidth=17;c.lineCap='round';c.beginPath();c.moveTo(hx,hy);c.lineTo(nx,ny);c.stroke();
c.strokeStyle=pal.vest2;c.lineWidth=12;c.beginPath();c.moveTo(hx+Math.sin(lean)*6,hy-Math.cos(lean)*6);c.lineTo(nx,ny);c.stroke();
c.strokeStyle=pal.vest;c.lineWidth=7;c.beginPath();c.moveTo(hx+Math.sin(lean)*10,hy-Math.cos(lean)*10);c.lineTo(nx,ny);c.stroke();
if(f.CH.perfect){c.strokeStyle=pal.trim;c.lineWidth=2;c.globalAlpha=.8;c.beginPath();c.moveTo(hx-6,hy-8);c.lineTo(nx-4,ny+4);c.stroke();c.beginPath();c.moveTo(hx+6,hy-8);c.lineTo(nx+4,ny+4);c.stroke();c.globalAlpha=1;}
c.fillStyle=pal.trim;c.fillRect(hx-8,hy-3,16,5);}
c.fillStyle=pal.head;c.beginPath();c.arc(hcx,hcy,fem?10.5:11,0,7);c.fill();
const hr=f.CH.hair;
if(fem){drawFemaleFace(c,f,pal,hcx,hcy,t,simple);}
else{
c.fillStyle=pal.hair;
if(hr==='flame'||hr==='wild'){for(let i=0;i<(hr==='wild'?6:4);i++){const bx=hcx-9+i*(hr==='wild'?3.6:5),fh=(hr==='wild'?12:8)+Math.sin(t*.3+i*2)*3.5;c.beginPath();c.moveTo(bx,hcy-6);c.lineTo(bx+2.5,hcy-6-fh);c.lineTo(bx+5,hcy-6);c.closePath();c.fill();}if(!simple)glowDot(c,hcx,hcy-14,20,pal.hair,.3);}
else if(hr==='pony'){c.beginPath();c.arc(hcx,hcy-4,10,Math.PI,0);c.fill();c.strokeStyle=pal.hair;c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(hcx-8,hcy-6);c.quadraticCurveTo(hcx-20,hcy+2+Math.sin(t*.15)*3,hcx-24,hcy+16+Math.sin(t*.12)*4);c.stroke();}
else if(hr==='long'){c.beginPath();c.arc(hcx,hcy-3,11,Math.PI,0);c.fill();c.fillRect(hcx-11,hcy-3,5,22+Math.sin(t*.1)*2);c.fillRect(hcx+7,hcy-3,4,18);}
else if(hr==='buns'){c.beginPath();c.arc(hcx,hcy-4,10,Math.PI,0);c.fill();c.beginPath();c.arc(hcx-9,hcy-9,5,0,7);c.arc(hcx+9,hcy-9,5,0,7);c.fill();}
else if(hr==='mohawk'){c.beginPath();c.moveTo(hcx-3,hcy-8);c.lineTo(hcx,hcy-20);c.lineTo(hcx+4,hcy-8);c.closePath();c.fill();}
else if(hr==='hood'){c.fillStyle=pal.vest2;c.beginPath();c.arc(hcx,hcy-1,13,Math.PI*.9,Math.PI*2.15);c.fill();c.fillRect(hcx-13,hcy-2,4,12);}
else if(hr==='twintail'){c.beginPath();c.arc(hcx,hcy-4,10,Math.PI,0);c.fill();c.strokeStyle=pal.hair;c.lineWidth=4;c.lineCap='round';
for(const s of[-1,1]){c.beginPath();c.moveTo(hcx+s*9,hcy-5);c.quadraticCurveTo(hcx+s*18,hcy+8+Math.sin(t*.14+s)*3,hcx+s*15,hcy+24+Math.sin(t*.11)*3);c.stroke();}}
else if(hr==='dragonhorn'){c.beginPath();c.arc(hcx,hcy-4,10,Math.PI,0);c.fill();c.strokeStyle=pal.metal;c.lineWidth=3.4;c.lineCap='round';
for(const s of[-1,1]){c.beginPath();c.moveTo(hcx+s*6,hcy-8);c.quadraticCurveTo(hcx+s*13,hcy-18,hcx+s*9,hcy-26);c.stroke();c.beginPath();c.moveTo(hcx+s*10,hcy-16);c.lineTo(hcx+s*16,hcy-20);c.stroke();}
if(!simple)glowDot(c,hcx,hcy-20,22,pal.fx,.3);}
else if(hr==='crown'){c.fillStyle=pal.hair;c.beginPath();c.arc(hcx,hcy-4,10,Math.PI,0);c.fill();c.fillStyle=pal.metal;
c.beginPath();c.moveTo(hcx-11,hcy-8);c.lineTo(hcx-11,hcy-15);c.lineTo(hcx-6,hcy-11);c.lineTo(hcx-3,hcy-20);c.lineTo(hcx,hcy-12);c.lineTo(hcx+3,hcy-20);c.lineTo(hcx+6,hcy-11);c.lineTo(hcx+11,hcy-15);c.lineTo(hcx+11,hcy-8);c.closePath();c.fill();
c.fillStyle='#ff2d78';c.beginPath();c.arc(hcx,hcy-11,2.2,0,7);c.fill();c.fillStyle='#22e6ff';c.beginPath();c.arc(hcx-7,hcy-10,1.4,0,7);c.arc(hcx+7,hcy-10,1.4,0,7);c.fill();if(!simple)glowDot(c,hcx,hcy-14,26,pal.fx,.4);}
if(f.CH.scarf){c.strokeStyle=pal.scarf;c.lineWidth=6;c.lineCap='round';c.globalAlpha=.92;c.beginPath();c.moveTo(nx-2,ny+2);for(let i=1;i<=4;i++)c.lineTo(nx-2-i*9,ny+2+Math.sin(t*.18+i)*4+i*1.5);c.stroke();c.globalAlpha=1;}
if(f.CH.weapon!=='dragonclaw'&&f.CH.weapon!=='greatsword'){c.fillStyle=pal.trim;c.fillRect(hcx-10,hcy-6,20,3);}
c.fillStyle=pal.eye;c.fillRect(hcx+3,hcy-3,7,3);if(!simple)glowDot(c,hcx+6,hcy-1,9,pal.eye,.5);}
const fFoot=limb(c,hx+3,hy,ffx,ffy,27,27,-1,legW,pal.leg);
c.strokeStyle=pal.boot;c.lineWidth=fem?6.5:8;c.lineCap='round';c.beginPath();c.moveTo(fFoot[0]-2,fFoot[1]);c.lineTo(fFoot[0]+9,fFoot[1]);c.stroke();
const active=f.move&&f.move.box&&f.moveT>f.move.startup&&f.moveT<=f.move.startup+(f.move.active||0);
const fHand=limb(c,nx+3,ny+4,fhx,fhy,20,20,1,armW,pal.arm);
c.fillStyle=pal.glove;c.beginPath();c.arc(bHand[0],bHand[1],fem?4.2:5,0,7);c.fill();c.beginPath();c.arc(fHand[0],fHand[1],active?(fem?6:7):(fem?4.6:5.5),0,7);c.fill();
if(f.CH.weapon!=='fist')drawWeapon(c,f,fHand[0],fHand[1],pal,t,!simple&&active);
if(active){const m=f.move,bcx=(m.box[0]+m.box[1])/2,bcy=(m.box[2]+m.box[3])/2,prog=(f.moveT-m.startup)/Math.max(1,m.active);
c.globalAlpha=.55*(1-prog*.5);c.strokeStyle=pal.fx;c.lineWidth=10;c.lineCap='round';c.beginPath();c.arc(bcx-14,bcy,36,-1.2+prog*.6,.6+prog*.6);c.stroke();
c.globalAlpha=.32*(1-prog);c.strokeStyle='#fff';c.lineWidth=4;c.beginPath();c.arc(bcx-14,bcy,28,-1+prog*.6,.5+prog*.6);c.stroke();c.globalAlpha=1;
if(!simple)glowDot(c,bcx,bcy,34,pal.fx,.35*(1-prog));}
if(!simple&&f.move&&f.move.spinFx&&active){c.globalAlpha=.5;c.strokeStyle=pal.fx;c.lineWidth=6;c.beginPath();c.arc(0,-60,66,0,7);c.stroke();c.globalAlpha=1;}
if(f.frozen>0){c.globalAlpha=.4;c.fillStyle='#bfe8ff';c.beginPath();c.ellipse(0,-55,26,58,0,0,7);c.fill();c.globalAlpha=1;}
if(f.flashT>0&&!simple)glowDot(c,0,-60,58,'#ffffff',f.flashT/12);
c.restore();}
function drawFighterScene(c,f,gy){const cine=G.cinema&&(G.cinema.arch==='dragon'||G.cinema.arch==='genesis')&&G.cinema.def===f;
const pal=cine?G.cinema.att.pal:f.pal;if(f.CH.perfect)drawHalo(c,f,gy);if(f.CH.perfect||cine)drawCoil(c,f,'back',pal,gy);
drawFighter(c,f,gy,false);if(f.CH.perfect||cine)drawCoil(c,f,'front',pal,gy);}
/* ================= projectiles ================= */
function spawnProjectile(f,m){const ex=!!m.ex,C=f.CH,u=C.u,spec=ex?C.ex:u;const n=spec.hits||1,pattern=spec.pattern||'twin';
const shape=spec.shape||u.shape,low=!!(spec.low||u.low||m.lowProj),arc=(spec.arc||u.arc)&&!m.lowProj&&!m.airProj;const airP=!!m.airProj;
for(let i=0;i<n;i++){let vy=0,delay=0,xoff=0;
if(pattern==='fan')vy=(i-(n-1)/2)*1.7;if(pattern==='rapid')delay=i*-5;if(pattern==='spiral')delay=i*-3;if(pattern==='twin')xoff=-i*26;
G.projectiles.push({owner:f.id,x:f.x+f.facing*(44+xoff),y:airP?(GROUND+f.y-58):(low?GROUND-14:GROUND-72)-(arc?40:0),
vx:f.facing*(spec.spd||u.spd)*(airP?.92:1),vy:airP?4.2:arc?-3.2:vy,diag:airP,r:spec.r||u.r||(ex?17:13),hits:1,
dmg:Math.round(spec.dmg*(m.dmgMul||1)*(airP?.85:1)*(m.lowProj?.9:1)),kd:!!(m.lowKd||(m.lowProj&&C.mv&&C.mv.lowu&&C.mv.lowu.knockdown)),
chip:Math.round(spec.dmg*.14),t:delay,dead:false,ex,shape,col:f.pal.fx,col2:f.pal.fx2,char:f.char,wavy:spec.wavy||u.wavy,homing:spec.homing||u.homing,arc,fan:pattern==='fan',
freeze:spec.freeze||u.freeze||0,pull:spec.pull||u.pull,push:spec.push||u.push,wallSplat:spec.wallSplat,low,phase:i*2.1});}
AU.sfx(shape==='bullet'?'gun':shape==='gsword'?'swordthrow':shape==='kunai'||shape==='wave'||shape==='spike'||shape==='greatwave'?'slash':shape==='shard'?'ice':ex?'exfire':'fire');}
function spawnSuperProj(f,arch){const cfg={field:{shape:'icewave',spd:8,r:26,low:true},storm:{shape:'petal',spd:7,r:18,wavy:true,homing:true},barrage:{shape:'bullet',spd:13,r:10},summon:{shape:'charm',spd:6.5,r:30},chain:{shape:'spike',spd:11,r:14,pull:true},dragon:{shape:'dragon',spd:8,r:24},genesis:{shape:'dragon',spd:8.5,r:26}}[arch];
if(!cfg)return;G.projectiles.push({owner:f.id,x:f.x+f.facing*52,y:cfg.low?GROUND-16:GROUND-76,vx:f.facing*cfg.spd,vy:0,r:cfg.r,hits:1,dmg:0,chip:30,t:0,dead:false,ex:true,shape:cfg.shape,col:f.pal.fx,col2:f.pal.fx2,char:f.char,wavy:cfg.wavy,homing:cfg.homing,low:cfg.low,superArch:arch});
AU.sfx(arch==='barrage'?'gun':arch==='dragon'||arch==='genesis'?'roar':arch==='field'?'ice':'exfire');}
function spawnSkyStar(f){const opp=G.f[1-f.id],tx=clamp(opp.x+opp.vx*8,90,WORLD-90);
addMark(tx,f.pal.fx,36);addTracer(tx,GROUND-400,tx,GROUND-30,f.pal.fx);AU.sfx('warn');
G.projectiles.push({owner:f.id,x:tx,y:GROUND-400,vx:0,vy:9,r:26,hits:1,dmg:0,chip:30,t:0,dead:false,ex:true,shape:'star',col:f.pal.fx,col2:f.pal.fx2,char:f.char,sky:true,skyHome:true,superArch:'rain'});}
function projMove(p){return {dmg:p.dmg,hs:20+(p.freeze||0),bs:14,push:p.push||(p.pull?-6:4),level:p.low?'low':'mid',special:true,chip:p.chip,hitstop:5,shake:3,sfx:'hitM',freezeFx:p.freeze,pullFx:p.pull,wallSplat:p.wallSplat,knockdown:p.kd,super:!!p.superArch,superArch:p.superArch};}
function updateProjectiles(){
for(const p of G.projectiles){if(p.dead)continue;p.t++;if(p.t<0)continue;
if(p.sky){if(p.skyHome){const df=G.f[1-p.owner];p.x+=clamp((df.x-p.x)*.16,-11,11);}
p.vy+=.55;p.y+=p.vy;
if(p.t%2===0)addP({type:'ember',x:p.x+rnd(-7,7),y:p.y-16,vx:rnd(-.4,.4),vy:rnd(-2.4,-.6),life:16,max:16,size:rnd(2,3.6),col:p.t%4?p.col:p.col2});
if(p.y>GROUND-8){p.dead=true;addRing(p.x,GROUND-8,p.col,50);sparks(p.x,GROUND-10,p.col,7,5);continue;}}
else{if(p.diag){p.y+=p.vy;p.x+=p.vx;if(p.y>GROUND-10){p.dead=true;addRing(p.x,GROUND-8,p.col,34);sparks(p.x,GROUND-10,p.col,6,4);continue;}}
else if(p.arc){p.vy+=.14;p.y+=p.vy;if(p.y>GROUND-14){p.dead=true;sparks(p.x,GROUND-10,p.col,5,4);continue;}}
else if(p.fan)p.y+=p.vy;
if(p.wavy)p.y=(p.low?GROUND-14:GROUND-72)+Math.sin(p.t*.18+(p.phase||0))*26;
if(p.homing&&!p.diag){const def=G.f[1-p.owner];const dy=(GROUND+def.y-60)-p.y;p.y+=clamp(dy*.035,-1.4,1.4);}
if(!p.diag)p.x+=p.vx;}
if(p.t%3===0)addP({type:'ember',x:p.x-Math.sign(p.vx||1)*p.r,y:p.y+rnd(-8,8),vx:-Math.sign(p.vx||1)*rnd(.5,1.5),vy:rnd(-.8,.8),life:14,max:14,size:rnd(1.5,3),col:p.col});
if(p.x<-60||p.x>WORLD+60){p.dead=true;continue;}
const def=G.f[1-p.owner],ub=hurtRect(def);
if(ub&&p.x+p.r>ub.x1&&p.x-p.r<ub.x2&&p.y+p.r>ub.y1&&p.y-p.r<ub.y2){if(resolveHit(G.f[p.owner],def,projMove(p),p.x,p.y,true)){p.hits--;if(p.hits<=0)p.dead=true;}}}
for(let i=0;i<G.projectiles.length;i++)for(let j=i+1;j<G.projectiles.length;j++){const a=G.projectiles[i],b=G.projectiles[j];
if(a.dead||b.dead||a.owner===b.owner||a.t<0||b.t<0||a.superArch||b.superArch)continue;
if(Math.abs(a.x-b.x)<a.r+b.r&&Math.abs(a.y-b.y)<a.r+b.r){const mx=(a.x+b.x)/2,my=(a.y+b.y)/2;sparks(mx,my,'#ffffff',9,6);addRing(mx,my,'#9ecfff',40);AU.sfx('clash');
if(a.ex&&!b.ex)b.dead=true;else if(b.ex&&!a.ex)a.dead=true;else{a.dead=true;b.dead=true;}}}
G.projectiles=G.projectiles.filter(p=>!p.dead);}
function drawProjectiles(c){for(const p of G.projectiles){if(p.t<0)continue;glowDot(c,p.x,p.y,p.r*2.1,p.col,.75);
c.save();c.translate(p.x,p.y);const dir=Math.sign(p.vx)||1;c.scale(dir,1);
switch(p.shape){
case 'kunai':case 'spike':c.fillStyle=p.col2;c.beginPath();c.moveTo(p.r+6,0);c.lineTo(-p.r,-4);c.lineTo(-p.r+3,0);c.lineTo(-p.r,4);c.closePath();c.fill();
if(p.shape==='spike'){c.strokeStyle=p.col;c.lineWidth=2;c.beginPath();c.moveTo(-p.r,0);c.lineTo(-p.r-16,Math.sin(p.t*.4)*4);c.stroke();}break;
case 'wave':c.strokeStyle=p.col;c.lineWidth=5;c.lineCap='round';c.beginPath();c.arc(-6,0,p.r+4,-1.1,1.1);c.stroke();c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();c.arc(-6,0,p.r,-1,1);c.stroke();break;
case 'greatwave':c.strokeStyle=p.col;c.lineWidth=9;c.lineCap='round';c.beginPath();c.arc(-14,0,p.r+16,-1.25,1.25);c.stroke();c.strokeStyle='#fff';c.lineWidth=4;c.beginPath();c.arc(-14,0,p.r+8,-1.1,1.1);c.stroke();c.strokeStyle=p.col2;c.lineWidth=2;c.beginPath();c.arc(-14,0,p.r+24,-1,1);c.stroke();break;
case 'gsword':c.rotate(p.t*.42);c.scale(1.1,1.1);drawGreatsword(c,{metal:p.col2,fx:p.col,fx2:'#fff'},p.t,true,false);break;
case 'icewave':c.fillStyle=p.col2;for(let i=-1;i<=1;i++){c.beginPath();c.moveTo(i*14-8,10);c.lineTo(i*14,-p.r-6);c.lineTo(i*14+8,10);c.closePath();c.fill();}c.strokeStyle=p.col;c.lineWidth=2;c.beginPath();c.moveTo(-p.r,10);c.lineTo(p.r,10);c.stroke();break;
case 'shard':c.fillStyle=p.col2;c.beginPath();c.moveTo(p.r+5,0);c.lineTo(0,-p.r*.7);c.lineTo(-p.r,0);c.lineTo(0,p.r*.7);c.closePath();c.fill();break;
case 'petal':c.rotate(p.t*.2);c.fillStyle=p.col;for(let i=0;i<5;i++){c.rotate(Math.PI*2/5);c.beginPath();c.ellipse(p.r*.6,0,p.r*.6,p.r*.3,0,0,7);c.fill();}c.fillStyle='#fff';c.beginPath();c.arc(0,0,3,0,7);c.fill();break;
case 'axe':c.rotate(p.t*.35);c.strokeStyle='#8a6a4a';c.lineWidth=3;c.beginPath();c.moveTo(-p.r,0);c.lineTo(p.r,0);c.stroke();c.fillStyle=p.col2;c.beginPath();c.arc(p.r,0,p.r*.8,-1.6,1.6);c.closePath();c.fill();break;
case 'bullet':c.fillStyle='#fff';rr(c,-p.r,-2.5,p.r*2,5,2.5);c.fill();c.strokeStyle=p.col;c.lineWidth=2;c.beginPath();c.moveTo(-p.r-14,0);c.lineTo(-p.r,0);c.stroke();break;
case 'charm':c.rotate(Math.sin(p.t*.2)*.3);c.fillStyle='#fff8e0';c.fillRect(-6,-p.r,12,p.r*2);c.fillStyle=p.col;c.font='900 11px '+FONT;c.textAlign='center';c.fillText('封',0,4);break;
case 'star':c.rotate(p.t*.25);c.fillStyle=p.col2;c.beginPath();for(let i=0;i<5;i++){const a=i*Math.PI*2/5-Math.PI/2;c.lineTo(Math.cos(a)*p.r,Math.sin(a)*p.r);const a2=a+Math.PI/5;c.lineTo(Math.cos(a2)*p.r*.45,Math.sin(a2)*p.r*.45);}c.closePath();c.fill();break;
case 'dragon':c.fillStyle=p.col;c.beginPath();c.ellipse(0,0,p.r*1.3,p.r*.75,0,0,7);c.fill();c.beginPath();c.moveTo(p.r*1.1,-3);c.lineTo(p.r*1.9,-8);c.lineTo(p.r*1.5,2);c.closePath();c.fill();
c.strokeStyle=p.col2;c.lineWidth=2.4;c.beginPath();c.moveTo(p.r*.6,-p.r*.6);c.quadraticCurveTo(p.r*1.1,-p.r*1.3,p.r*.4,-p.r*1.5);c.stroke();c.beginPath();c.moveTo(-p.r*.2,-p.r*.6);c.quadraticCurveTo(p.r*.3,-p.r*1.4,-p.r*.4,-p.r*1.6);c.stroke();
c.fillStyle='#fff';c.beginPath();c.arc(p.r*.9,-3,2.4,0,7);c.fill();c.strokeStyle=p.col;c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(-p.r*1.2,0);for(let i=1;i<=4;i++)c.lineTo(-p.r*1.2-i*8,Math.sin(p.t*.35+i)*7);c.stroke();break;
default:c.fillStyle='#fff';c.beginPath();c.arc(0,0,p.r*.55,0,7);c.fill();c.strokeStyle=p.col;c.lineWidth=3;c.beginPath();c.arc(0,0,p.r*(1+Math.sin(p.t*.4)*.12),0,7);c.stroke();
if(p.ex){c.strokeStyle=p.col2;c.beginPath();c.arc(0,0,p.r*1.45,p.t*.2,p.t*.2+4.5);c.stroke();}}
c.restore();}}
/* ================= AI ================= */
class AI{
constructor(f,diff,boost){this.f=f;this.D=Object.assign({},DIFFS[clamp(diff,0,4)]);if(boost){this.D.interval=12;this.D.aggr=.75;}
this.cool=20+rnd(20);this.pending=[];this.holdDir=0;this.holdDown=false;this.blockT=0;this.blockLow=false;this.seen=null;this.chained=null;this.release=0;}
ctrl(opp){const f=this.f,inp={left:false,right:false,up:false,down:false,e:{}};
const dx=opp.x-f.x,d=Math.abs(dx),dir=dx>=0?1:-1,om=opp.move;
const projIn=G.projectiles.some(p=>p.owner===opp.id&&!p.dead&&p.t>=0&&Math.abs(p.x-f.x)<250&&Math.sign(f.x-p.x)===Math.sign(p.vx||1));
let threat=null,low=false,dur=0;
if(om&&!om.throw&&om.box&&f.y===0&&d<320){threat=om;low=om.level==='low';dur=om.total+6;}
else if(projIn){threat='proj';dur=26;}
if(threat&&this.seen!==threat){this.seen=threat;if(rnd()<this.D.block){this.blockT=dur;this.blockLow=low;this.release=0;}
else if(threat==='proj'&&rnd()<.3){inp.e.up=true;inp[dir>0?'right':'left']=true;return inp;}}
if(!om&&!projIn)this.seen=null;
if(this.blockT>0){this.blockT--;if(this.D.block>.85&&this.blockT%9===0&&this.blockT>4)this.release=2;
if(this.release>0){this.release--;return inp;}inp[dir>0?'left':'right']=true;if(this.blockLow)inp.down=true;if(this.D.block>.9&&rnd()<.25)inp.guard=true;return inp;}
if(opp.y<-36&&d<190&&f.y===0&&!f.move&&f.stun<=0&&rnd()<this.D.aa*.15){inp.e.hk=true;return inp;}
if(this.pending.length&&this.pending[0].t<=G.frame){const a=this.pending.shift();
if(a.tap){const k=dir>0?'right':'left';inp[k]=true;inp.e[k]=true;return inp;}
inp.e[a.k]=true;if(a.fwd||a.k==='up')inp[dir>0?'right':'left']=true;return inp;}
if(f.move&&f.connected&&f.move.chain&&f.move.chain<4&&this.chained!==f.move){this.chained=f.move;
if(rnd()<this.D.chain){const next=f.move.chain===1?'mk':f.move.chain===2?'hk':(f.move.chain===3&&f.drive>=100&&rnd()<.5?'impact':(f.meter>=100&&f.meterLock<=0&&rnd()<.4?'super':(f.drive>=200&&rnd()<.4?'ex':'proj')));this.pending.push({k:next,t:G.frame+3});}}
if(!f.move)this.chained=null;
if(--this.cool<=0){this.cool=this.D.interval+rnd(12);this.decide(d,dir,opp);}
if(this.holdDir===1){inp[dir>0?'right':'left']=true;if(d>230&&f.y===0&&!f.move)inp.run=true;}
else if(this.holdDir===-1)inp[dir>0?'left':'right']=true;
if(this.holdDown)inp.down=true;return inp;}
decide(d,dir,opp){const f=this.f,D=this.D;this.holdDown=false;this.holdDir=0;const r=rnd();
if(f.burnout){this.holdDir=-1;this.holdDown=rnd()<.4;return;}
if(f.meter>=100&&f.meterLock<=0&&d<300&&rnd()<D.super){this.pending.push({k:'super',t:G.frame+2});return;}
const noProj=!G.projectiles.some(p=>p.owner===f.id&&!p.dead);
if(d>460){if(f.drive>=100&&rnd()<D.impact){this.pending.push({k:'impact',t:G.frame+2});this.holdDir=1;}
else if(noProj&&r<D.special)this.pending.push({k:(f.drive>=200&&rnd()<D.ex)?'ex':'proj',t:G.frame+2});
else if(r<D.special+.35){this.pending.push({tap:1,t:G.frame+1},{tap:1,t:G.frame+5});this.holdDir=1;}
else this.holdDir=1;}
else if(d>210){if(f.drive>=100&&r<D.impact){this.pending.push({k:'impact',t:G.frame+2});this.holdDir=1;}
else if(r<.5)this.holdDir=1;else if(r<.63){this.pending.push({k:'up',t:G.frame+1});this.holdDir=1;}
else if(r<.78&&noProj)this.pending.push({k:'proj',t:G.frame+2});
else{this.pending.push({tap:1,t:G.frame+1},{tap:1,t:G.frame+5});this.holdDir=1;}}
else if(d>95){if(r<D.aggr){this.holdDir=1;if(rnd()<.5)this.pending.push({k:rnd()<.5?'mk':'hk',t:G.frame+4});}
else if(f.drive>=100&&rnd()<D.impact)this.pending.push({k:'impact',t:G.frame+2});
else{this.holdDir=-1;this.holdDown=rnd()<.3;}}
else{if(r<D.throw)this.pending.push({k:'lp',fwd:1,t:G.frame+2});
else if(r<D.throw+D.chain)this.pending.push({k:'lp',t:G.frame+2});
else if(r<.85){this.holdDir=-1;this.holdDown=rnd()<.5;}
else this.pending.push({k:'hk',t:G.frame+2});}}}
/* ================= combat ================= */
function hurtRect(f){if(['down','getup','ko'].includes(f.state)||f.invuln>0)return null;
const cr=f.state==='crouch'||(f.state==='guard'&&f.blockLow)||(f.move&&f.move.crouch)||(f.stun>0&&f.stunType==='block'&&f.blockLow);
if(f.y<0)return {x1:f.x-20,y1:GROUND+f.y-92,x2:f.x+20,y2:GROUND+f.y-10};
const h=cr?64:104;return {x1:f.x-20,y1:GROUND-h,x2:f.x+20,y2:GROUND};}
function hitRect(f,m){const b=m.box;const x1=f.facing===1?f.x+b[0]:f.x-b[1],x2=f.facing===1?f.x+b[1]:f.x-b[0];return {x1,y1:GROUND+f.y+b[2],x2,y2:GROUND+f.y+b[3]};}
function overlap(a,b){return a.x1<b.x2&&a.x2>b.x1&&a.y1<b.y2&&a.y2>b.y1;}
function humanSide(id){return !G.demo&&!G.watch&&(G.mode==='versus'||id===0);}
function damage(att,def,amt,opts){opts=opts||{};amt=Math.max(1,Math.round(amt*((def.PS&&def.PS.defMul)||1)));
def.hp=Math.max(0,def.hp-amt);def.ghostDelay=28;
if(!opts.noMeterAtt)att.gainMeter(amt*.17);def.gainMeter(amt*(opts.superHit?.08:.12));att.gainDrive(18);def.gainDrive(12);
if(opts.combo!==false){const cb=G.combo[att.id];const inCombo=(def.stun>0&&def.stunType==='hit')||(def.y<0&&def.downPending);
cb.n=inCombo?cb.n+1:1;cb.counter=inCombo?(cb.counter||!!opts.counter):!!opts.counter;cb.t=70;
if(humanSide(att.id)){G.matchMaxCombo=Math.max(G.matchMaxCombo,cb.n);if(cb.n>=10)unlockAch('combo10');}}
if(def.hp<=0&&G.phase==='fight'){G.lastHitSuper[att.id]=!!opts.superFin;G.lastArch=opts.arch||'';startKO(att,def);}}
function resolveHit(att,def,m,px,py,isProj){
if(def.invuln>0||['down','getup','ko'].includes(def.state))return false;
const dir=px<def.x?1:-1;
if(def.move&&def.move.armor&&def.moveT>=def.move.armor[0]&&def.moveT<=def.move.armor[1]&&!m.super){
def.hp=Math.max(0,def.hp-Math.round((m.dmg||40)*.5));def.ghostDelay=28;def.flashT=9;sparks(px,py,'#cfd6ff',8,5);AU.sfx('armor');
if(def.hp<=0&&G.phase==='fight')startKO(att,def);return true;}
const ctrl=def.ctrl||EMPTY;
const away=isProj?(dir===1?ctrl.left:ctrl.right):(att.x>def.x?ctrl.left:ctrl.right);
const guardHeld=!!ctrl.guard||away;const crouchB=guardHeld&&ctrl.down,standB=guardHeld&&!ctrl.down;
const airborne=def.y<0;const inHitStun=def.stun>0&&def.stunType==='hit';
const canBlock=!m.unblockable&&guardHeld&&!def.move&&!inHitStun&&def.state!=='dash'&&(airborne?m.level!=='low':(m.level==='low'?crouchB:m.level==='high'?standB:true));
if(canBlock){const just=!airborne&&(G.frame-def.guardTap)<=JUST_WINDOW;
let chip=m.chip!==undefined?m.chip:(m.special?Math.round((m.dmg||0)*.12):0);
if(airborne)chip=Math.round(chip*1.15);if(def.burnout)chip=Math.max(chip,Math.round((m.dmg||40)*.12));if(just)chip=0;
if(chip>0)damage(att,def,chip,{combo:false});
def.stun=just?Math.max(4,(m.bs||12)-7):(m.bs||12);if(airborne)def.stun=Math.max(4,def.stun-4);
def.stunType='block';def.blockLow=!!ctrl.down;def.state='block';def.guardFlash=just?16:9;
def.vx=dir*(m.push||3)*(just?.3:airborne?.45:.7);
if(!airborne&&(def.x<=72||def.x>=WORLD-72))att.vx=-dir*(m.push||3)*.5;
if(!just){const cost=m.guardcrush?34:m.super?24:m.special?14:6;def.drive=Math.max(0,def.drive-cost);
if(def.drive<=0&&!def.burnout){def.burnout=true;AU.sfx('burnout');if(!G.demo)addText(def.x,GROUND-140,'BURNOUT!','#ff3b3b',22);}}
if(just){sparks(px,py,'#ffd166',13,8);addRing(px,py,'#ffd166',46);addRing(px,py,'#fff',24);AU.sfx('just');
def.gainMeter(8);def.gainDrive(25);def.justCount++;att.vx=-dir*5.5;G.hitstop=Math.max(G.hitstop,7);
if(!G.demo){addText(def.x,GROUND-136,'JUST GUARD','#ffd166',20);
if(humanSide(def.id)){STATS.just++;saveJSON('sf5_stats',STATS);if(STATS.just>=10)unlockAch('just10');}}}
else{sparks(px,py,'#7fd0ff',7,4);addRing(px,py,'#22e6ff',26);AU.sfx('block');def.gainDrive(10);att.gainDrive(10);att.gainMeter(2);def.gainMeter(2);
if(!G.demo&&(m.super||m.special))addText(def.x,GROUND-128,'GUARD','#7fd0ff',15);}
att.connected=true;
if(m.guardcrush&&!just&&(def.burnout||def.drive<100)){def.stun=44;def.stunType='crush';def.state='hit';def.hitLevel='mid';def.drive=0;def.burnout=true;
if(!G.demo)addText(def.x,GROUND-130,'破防!','#ff2d78',22);AU.sfx('crush');shake(6);}
if(m.super){att.hitDone=true;att.vx=-dir*4;if(att.move)att.moveT=Math.max(att.moveT,att.move.startup+att.move.active);
if(!G.demo)addText(att.x,GROUND-150,'奥义被防!','#3bff9e',18);}
return true;}
if(m.super){att.hitDone=true;att.vx=0;startSuperCinema(att,def,m.superArch);return true;}
const counter=!!(def.move&&def.moveT<def.move.startup+(def.move.active||0));
const cb=G.combo[att.id];const inCombo=(def.stun>0&&def.stunType==='hit')||(def.y<0&&def.downPending);
const n=inCombo?cb.n+1:1,scale=Math.max(.3,1-.08*(n-1));
const dmg=Math.round((m.dmg||40)*scale*(counter?1.2:1)*((att.PS&&att.PS.dmgMul)||1)*(m.dmgMul||1));
def.move=null;def.buf=null;def.stunType='hit';damage(att,def,dmg,{counter});
def.stun=(m.hs||14)+(counter?5:0);def.state='hit';def.hitLevel=m.level;def.vx=dir*(m.push||3)*def.CH.weight;
if(m.wallSplat&&(def.x<140||def.x>WORLD-140)){def.stun+=16;def.vx=dir*14;if(!G.demo)addText(def.x,GROUND-150,'WALL SPLAT!','#ffd166',20);shake(7);sparks(px,py,'#ffd166',10,8);}
if(m.freezeFx){def.frozen=m.freezeFx;def.flashT=6;sparks(px,py,'#bfe8ff',8,5);AU.sfx('ice');}
if(m.dive&&!isProj){att.vy=-9.6;att.y=Math.min(att.y,-1);att.move=null;att.state='jump';att.airUsed=false;att.airDashes=0;addRing(att.x,GROUND+att.y-20,att.pal.fx,40);}
if(m.pullFx){def.vx=-dir*9;if(!G.demo)addText(def.x,GROUND-120,'拉近!','#ff6a3f',15);}
if(m.knockdown||def.y<0){def.vy=m.knockdown?-5.5:-6.5;def.downPending=true;if(def.y===0)def.y=-.01;}
G.hitstop=Math.max(G.hitstop,m.hitstop||6);shake(m.shake||3);
sparks(px,py,att.pal.fx,m.dmg>=90?16:10,m.dmg>=90?10:6);
if(m.dmg>=90){addRing(px,py,att.pal.fx,46);addRing(px,py,'#fff',26);}
AU.sfx(m.sfx||'hitM');if(m.guardcrush)AU.sfx('impact');att.connected=true;
if(counter){if(!G.demo){addText(def.x,GROUND-140,'COUNTER!','#ffd166',22);
if(humanSide(att.id)){G.counters[att.id]++;if(G.counters[att.id]>=5)unlockAch('counter5');}}
AU.sfx('counter');sparks(px,py,'#ffd166',8,7);}
return true;}
function meleeHits(){for(const f of G.f){const m=f.move;if(!m||!m.box||f.hitDone)continue;
if(f.moveT<=m.startup||f.moveT>m.startup+(m.active||0))continue;
const opp=G.f[1-f.id],ub=hurtRect(opp);if(!ub)continue;const hb=hitRect(f,m);
if(overlap(hb,ub)){const cx=(Math.max(hb.x1,ub.x1)+Math.min(hb.x2,ub.x2))/2,cy=(Math.max(hb.y1,ub.y1)+Math.min(hb.y2,ub.y2))/2;
if(resolveHit(f,opp,m,cx,cy,false))f.hitDone=true;}}}
function pushCollision(){const [a,b]=G.f;if(a.y!==0||b.y!==0)return;
if(['down','ko','getup'].includes(a.state)||['down','ko','getup'].includes(b.state))return;
const dx=b.x-a.x;if(Math.abs(dx)<44){const ov=44-Math.abs(dx),dir=dx>=0?1:-1;
a.x=clamp(a.x-dir*ov/2,70,WORLD-70);b.x=clamp(b.x+dir*ov/2,70,WORLD-70);
if(Math.abs(b.x-a.x)<44){if(a.x<=70)b.x=clamp(a.x+44,70,WORLD-70);else if(a.x>=WORLD-70)b.x=clamp(a.x-44,70,WORLD-70);
else if(b.x<=70)a.x=clamp(b.x+44,70,WORLD-70);else if(b.x>=WORLD-70)a.x=clamp(b.x-44,70,WORLD-70);}}}
function tryThrow(att,def){
if(def.y===0&&def.stun<=0&&def.invuln<=0&&!['down','getup','ko','thrown'].includes(def.state)&&Math.abs(def.x-att.x)<att.MV.throw.range+16){
G.cinema={type:'throw',att,def,t:0,dur:46,dir:att.facing,broken:false,dmg:118,inp:null};
att.state='throw';att.move=null;att.moveT=0;att.vx=0;att.hitDone=true;att.connected=true;att.dashHold=0;
def.state='thrown';def.move=null;def.buf=null;def.stun=0;def.stunType='';def.vx=0;def.vy=0;def.downPending=false;
G.hitstop=5;AU.sfx('grab');sparks(att.x+att.facing*40,GROUND-72,'#ffffff',7,4);
if(!G.demo){addText(att.x,GROUND-158,'THROW','#ffd166',18);
if(humanSide(att.id)){STATS.throws++;saveJSON('sf5_stats',STATS);if(STATS.throws>=10)unlockAch('throw10');}}}
else{AU.sfx('whoosh');if(!G.demo)addText(att.x,GROUND-150,'投技落空','#7d6ba3',14);}}
function throwCinemaStep(c){const a=c.att,d=c.def,t=c.t;a.facing=c.dir;a.y=0;a.vy=0;a.vx=0;
if(c.broken){if(t>=16){a.state='idle';a.move=null;d.state='idle';d.move=null;G.cinema=null;}return;}
if(t<=9){d.x=clamp(lerp(d.x,a.x+c.dir*48,.45),70,WORLD-70);d.y=0;
const dc=(c.inp&&c.inp[d.id])||null;const brk=(dc&&dc.e&&dc.e.lp)||(d.ai&&rnd()<d.ai.D.throw*.3);
if(brk){c.broken=true;a.stun=18;a.stunType='hit';a.state='hit';a.hitLevel='mid';d.stun=18;d.stunType='hit';d.state='hit';d.hitLevel='mid';
a.vx=-c.dir*7;d.vx=c.dir*7;a.y=0;d.y=0;const mx=(a.x+d.x)/2;sparks(mx,GROUND-70,'#22e6ff',13,7);addRing(mx,GROUND-70,'#22e6ff',56);
AU.sfx('clash');shake(5);if(!G.demo)addText(d.x,GROUND-152,'解投 BREAK!','#22e6ff',20);return;}}
else if(t<26){d.y=-Math.min(142,(t-9)*9);d.x=clamp(a.x+c.dir*30,70,WORLD-70);}
else if(t===26){d.y=0;d.x=clamp(a.x+c.dir*54,70,WORLD-70);const dmg=Math.round(c.dmg*clamp(d.CH.weight||1,.7,1.15));
damage(a,d,dmg,{combo:false,arch:'throw'});d.stun=0;d.stunType='';d.vy=0;d.vx=0;d.downPending=false;if(d.hp>0)d.state='thrown';
shake(12);G.flash=.26;G.flashColor='#ffffff';G.hitstop=8;addDust(d.x,GROUND,12);addRing(d.x,GROUND-8,a.pal.fx,92);addPillar(d.x,a.pal.fx,40);
sparks(d.x,GROUND-20,a.pal.fx,14,9);AU.sfx('slam');AU.sfx('hitH');if(!G.demo)addText(d.x,GROUND-118,String(dmg),'#ffd166',24);}
else{d.y=0;}
if(t>=c.dur){a.state='idle';a.move=null;a.moveT=0;if(d.state!=='ko'){d.state='down';d.stateT=42;d.stun=0;d.move=null;d.y=0;d.vy=0;d.downPending=false;}G.cinema=null;}}
function startSuperFreeze(f){G.freeze={f,t:0,dur:58};G.projectiles.length=0;G.flash=.45;G.flashColor=f.pal.fx;AU.sfx(f.CH.boss?'roar':'super');}
function deliverSuper(f){const arch=f.CH.sup.arch,opp=G.f[1-f.id];const base=Object.assign({},f.MV.super);
f.moveKey='super';f.hitDone=false;f.connected=false;f.state='attack';f.moveT=0;const side=f.x<opp.x?-1:1;
if(arch==='rush'){f.move=base;f.move.superArch=arch;f.move.pose='superRush';f.invuln=10;}
else if(arch==='grab'){f.move=base;f.move.superArch=arch;f.move.pose='reach';f.move.startup=16;f.move.active=8;f.move.recovery=40;f.move.total=64;f.move.lunge=[14,26,9];f.move.box=[6,58,-96,-40];f.move.chip=38;f.move.bs=22;f.invuln=10;}
else if(arch==='blitz'){sparks(f.x,GROUND-60,f.pal.fx,9,6);f.x=clamp(opp.x+side*132,70,WORLD-70);f.facing=opp.x>f.x?1:-1;sparks(f.x,GROUND-60,f.pal.fx,9,6);
f.move=base;f.move.superArch=arch;f.move.pose='slash';f.move.startup=14;f.move.active=6;f.move.recovery=34;f.move.total=54;f.move.lunge=[12,24,10];f.move.box=[10,76,-100,-32];f.invuln=10;AU.sfx('dash');}
else if(arch==='aerial'){f.move=base;f.move.superArch=arch;f.move.pose='rise';f.move.startup=13;f.move.active=9;f.move.recovery=32;f.move.total=54;f.move.lunge=null;f.move.box=[0,58,-130,-20];f.move.rise=-13;f.invuln=10;}
else if(arch==='genesis'){spawnSuperProj(f,'genesis');sparks(f.x,GROUND-60,f.pal.fx,11,7);f.x=clamp(opp.x+side*150,70,WORLD-70);f.facing=opp.x>f.x?1:-1;
sparks(f.x,GROUND-60,f.pal.fx,11,7);addRing(f.x,GROUND-60,f.pal.fx,60);f.move=base;f.move.superArch=arch;f.move.pose='overhead';f.move.startup=18;f.move.active=8;f.move.recovery=36;f.move.total=62;f.move.lunge=[16,30,12];f.move.box=[10,86,-112,-16];f.invuln=12;AU.sfx('dash');}
else{if(arch==='rain')spawnSkyStar(f);
else spawnSuperProj(f,arch);
f.move={pose:arch==='barrage'?'shoot':arch==='rain'?'rise':'hadouken',startup:14,active:0,recovery:34,total:48,box:null,chain:0,special:true};f.moveT=14;f.invuln=8;}}
function setFakePose(a,pose){a.move={pose,startup:1,active:60,recovery:1,total:62,box:null,chain:0};a.moveT=3;a.state='attack';}
function startSuperCinema(att,def,arch){
  if(G.cinema)return;
  arch=arch||att.CH.sup.arch;
  const S=att.CH.sup,gap=S.gap||7;
  const times=(S.hitTimes&&S.hitTimes.length)?S.hitTimes.slice():[];
  if(!times.length)for(let i=0;i<S.hits;i++)times.push(8+i*gap);
  const fin=times[times.length-1]+8;
  G.cinema={type:'super',arch,att,def,t:0,times,fin,dur:S.cinemaDur||fin+16,S,dir:att.x<def.x?1:-1};
  def.state='hit';def.stun=99;def.stunType='hit';def.hitLevel='mid';
  def.move=null;def.vx=0;def.vy=0;def.downPending=false;
  if(arch!=='aerial'&&arch!=='rain')def.y=0;
  G.flash=.32;G.flashColor=att.pal.fx;
  if(arch==='genesis'||arch==='dragon')AU.sfx('roar');
}
function segIndex(c){let k=0;for(const tm of c.times)if(c.t>=tm)k++;return k;}
function cinemaStep(){const c=G.cinema;if(!c)return;
if(G.phase!=='fight'){c.att.move=null;c.att.state='idle';c.att.y=0;c.att.vy=0;G.cinema=null;return;}
c.t++;if(c.type==='throw'){throwCinemaStep(c);return;}
if(!c.times||!c.S){G.cinema=null;c.att.move=null;c.att.state='idle';return;}
const a=c.att,d=c.def,t=c.t,S=c.S,arch=c.arch,seg=segIndex(c);d.stun=99;
switch(arch){
case 'rush':d.x=clamp(a.x+a.facing*54,70,WORLD-70);d.y=0;break;
case 'blitz':{const off=[[-64,0],[64,0],[0,-110],[-52,-40]],o=off[seg%4];a.x=clamp(d.x+o[0],70,WORLD-70);a.y=o[1];a.facing=d.x>=a.x?1:-1;setFakePose(a,seg%2?'slash':'roundhouse');break;}
case 'aerial':{if(t<8){d.y=-t*12;a.y=d.y+8;a.x=clamp(d.x-c.dir*52,70,WORLD-70);}else if(t<c.fin){d.y=Math.max(-150,d.y-2);a.y=d.y;a.x=clamp(d.x+(seg%2?56:-56),70,WORLD-70);setFakePose(a,'slash');}a.facing=d.x>=a.x?1:-1;break;}
case 'field':d.frozen=99;a.x=lerp(a.x,clamp(d.x-c.dir*66,70,WORLD-70),.08);a.y=0;setFakePose(a,'hadouken');break;
case 'storm':a.y=0;setFakePose(a,'slash');break;
case 'grab':{if(t<8){d.x=lerp(d.x,a.x+a.facing*44,.35);d.y=0;}else if(t<c.fin){const lift=Math.min(96,(t-8)*9);a.y=-lift*.55;d.y=-lift-26;d.x=a.x+a.facing*10;setFakePose(a,'reach');}break;}
case 'barrage':a.y=0;setFakePose(a,'shoot');a.facing=d.x>=a.x?1:-1;break;
case 'summon':a.y=0;setFakePose(a,'hadouken');a.facing=d.x>=a.x?1:-1;break;
case 'chain':{if(t<6)d.x=lerp(d.x,a.x+a.facing*50,.4);d.y=0;setFakePose(a,'roundhouse');break;}
case 'rain':{a.y=-46;setFakePose(a,'fall');
 d.x=clamp(d.x,90,WORLD-90);d.y=0;d.vy=0;d.vx=0;   /* 受击者钉在地面吃满三星 */
 a.facing=d.x>=a.x?1:-1;break;}
case 'dragon':a.x=lerp(a.x,clamp(d.x-c.dir*62,70,WORLD-70),.1);a.y=0;setFakePose(a,t>c.fin-10?'rise':'hadouken');a.facing=d.x>=a.x?1:-1;break;
case 'genesis':{if(t<c.fin-6){const off=[[72,0],[-72,0],[0,-132]],o=off[seg%3];a.x=clamp(d.x+o[0],70,WORLD-70);a.y=o[1];a.facing=d.x>=a.x?1:-1;setFakePose(a,'overhead');}
else{a.x=lerp(a.x,d.x,.3);a.y=lerp(a.y,-60,.25);setFakePose(a,'overhead');}break;}}
const k=c.times.indexOf(t);
if(k>=0){const sc=Math.max(.55,1-.05*k);damage(a,d,Math.round(S.dmg*sc),{combo:true,superFin:true,arch,noMeterAtt:true,superHit:true});
const hx=d.x,hy=GROUND+d.y-76;sparks(hx,hy,k%2?a.pal.fx2:a.pal.fx,12,8);addRing(hx,hy,a.pal.fx,40);shake(6);AU.sfx('hitH');d.animT+=6;
if(S.freeze)d.frozen=S.freeze;
if(arch==='blitz'||arch==='genesis')addTracer(a.x,GROUND+a.y-70,hx,hy,a.pal.fx);
if(arch==='genesis')addPillar(hx,a.pal.fx,28);
if(arch==='field'){addPillar(hx,'#bfe8ff',40);AU.sfx('ice');}
if(arch==='storm')for(let i=0;i<5;i++)addP({type:'petal',x:hx+rnd(-50,50),y:hy+rnd(-50,50),vx:rnd(-1,1),vy:rnd(-1,1),life:22,max:22,size:3,col:a.pal.fx});
if(arch==='barrage'){const ox=k%2?d.x-c.dir*170:a.x+a.facing*30,oy=k%2?GROUND-170:GROUND-80;addTracer(ox,oy,hx,hy,a.pal.fx);AU.sfx('gun');}
if(arch==='summon')addWisp(a.x+a.facing*40,GROUND-40-k*16,c.dir*34,0,a.pal.fx);
if(arch==='chain')addRing(a.x,GROUND-60,a.pal.fx,70);
if(arch==='rain'){addMeteor(hx+rnd(-16,16),GROUND-300,a.pal.fx);addRing(hx,GROUND-10,a.pal.fx,50);}
if(arch==='rush'&&k>=S.hits-2)addPillar(hx,a.pal.fx,36);}
if(t===c.fin){d.stun=40;d.state='hit';
if(S.noLaunch){d.vy=0;d.vx=0;d.y=0;d.downPending=false;}
else{d.vy=-11;d.vx=(d.x>=a.x?1:-1)*7;d.downPending=true;d.y=Math.min(d.y,-.01);}
a.y=0;a.vy=0;shake(14);G.flash=.4;G.flashColor=a.pal.fx;addRing(d.x,GROUND-80,'#fff',90);AU.sfx(arch==='genesis'||arch==='dragon'?'roar':'slam');
if(arch==='genesis'){for(let i=0;i<3;i++)addRing(d.x,GROUND-80-i*26,a.pal.fx,110+i*30);addPillar(d.x,a.pal.fx,70);G.flash=.55;shake(17);}
if(arch==='grab'||arch==='aerial'){addRing(d.x,GROUND-6,a.pal.fx,130);addDust(d.x,GROUND,12);addPillar(d.x,a.pal.fx,50);AU.sfx('quake');}
if(arch==='dragon')for(let i=0;i<3;i++)addRing(d.x,GROUND-80-i*30,a.pal.fx,110+i*30);}
if(t>=c.dur){a.move=null;a.state='idle';a.moveT=0;a.y=0;a.vy=0;G.cinema=null;}}
/* ================= rounds / modes ================= */
function startKO(winner,loser){if(G.phase!=='fight')return;G.phase='ko';G.phaseT=0;G.slow=48;G.koWinner=winner.id;
loser.state='ko';loser.move=null;loser.stun=0;loser.downPending=false;loser.vy=-8.5;loser.vx=(loser.x<winner.x?-1:1)*6.5;loser.y=Math.min(loser.y,-1);
AU.sfx('ko');shake(16);G.flash=.55;G.flashColor='#fff';pushAnnounce('K.O.','','#ff2d78',150,110);}
function timeoutRound(){const [a,b]=G.f,ra=a.hp/a.maxHp,rb=b.hp/b.maxHp;
if(Math.abs(ra-rb)<.001){pushAnnounce('DRAW','平局','#b9a8d6',80,90);G.phase='draw';G.phaseT=0;AU.sfx('round');}
else{const winner=ra>rb?a:b,loser=ra>rb?b:a;pushAnnounce('TIME UP','时间到','#e8f6ff',80,90);G.phase='ko';G.phaseT=0;G.koWinner=winner.id;
loser.state='ko';loser.move=null;loser.stun=0;loser.vx=0;AU.sfx('ko');}}
function makeFighter(id,char,x){const f=new Fighter(id,char,x,null);
if(G.watch){f.ai=new AI(f,TOUR.diff);}
else if(id===1&&G.mode!=='versus'){let d=G.diff;if(G.gauntlet)d=clamp(Math.min(4,1+Math.floor(G.gauntlet.stage*.42)),0,4);f.ai=new AI(f,d);}
return f;}
function tallyRound(){G.wins[G.koWinner]++;const wId=G.koWinner,humanWon=G.mode==='versus'||wId===0;
if(!G.demo&&!G.watch&&humanWon){if(G.perfect)unlockAch('perfect');
if(G.lastHitSuper[wId]){unlockAch('superfin');if(G.lastArch==='genesis')unlockAch('genesisfin');}
if(G.f[wId].burnout)unlockAch('burnwin');}
if(G.demo){if(G.wins[wId]>=2)demoReset();else{G.round++;resetRound();}return;}
if(G.wins[wId]>=2){
if(G.mode==='team'&&!G.watch){const loseTeam=1-wId;G.teamIdx[loseTeam]++;
if(G.teamIdx[loseTeam]>=3){G.phase='matchend';G.phaseT=0;G.matchWinner=wId;}
else{pushAnnounce('NEXT FIGHTER','下一个对手','#e8f6ff',48,80);G.wins=[0,0];G.round=1;
const nc=G.teams[loseTeam][G.teamIdx[loseTeam]];const nf=makeFighter(loseTeam,nc,loseTeam===0?WORLD/2-230:WORLD/2+230);
nf.meter=G.f[loseTeam].meter;G.f[loseTeam]=nf;const wf=G.f[wId];const keepMeter=wf.meter;wf.resetRound(wId===0?WORLD/2-230:WORLD/2+230);
wf.meter=keepMeter;wf.hp=Math.min(wf.maxHp,wf.hp+Math.round(wf.maxHp*.25));wf.ghostHp=wf.hp;
G.phase='intro';G.phaseT=0;G.timer=99;G.timerF=0;G.projectiles.length=0;G.cinema=null;G.freeze=null;G.marks.length=0;
G.combo.forEach(cc=>{cc.n=0;cc.t=0;cc.counter=false;});AU.sfx('round');}}
else{G.phase='matchend';G.phaseT=0;G.matchWinner=wId;}}
else{G.round++;resetRound();}}
function resetRound(){G.phase='intro';G.phaseT=0;G.timer=99;G.timerF=0;G.hitstop=0;G.slow=0;G.freeze=null;G.cinema=null;G.projectiles.length=0;G.marks.length=0;
G.combo.forEach(c=>{c.n=0;c.t=0;c.counter=false;});
const m0=G.f[0].meter,m1=G.f[1].meter;G.f[0].resetRound(WORLD/2-230);G.f[1].resetRound(WORLD/2+230);G.f[0].meter=m0;G.f[1].meter=m1;
G.f[0].pal=getPal(G.f[0].char,false);G.f[1].pal=getPal(G.f[1].char,true);
const final=G.wins[0]===1&&G.wins[1]===1;
pushAnnounce(final?'FINAL ROUND':'ROUND '+G.round,final?'决胜局':'','#e8f6ff',64,70);AU.sfx('round');}
function startMatch(c0,c1,opts){opts=opts||{};G.demo=false;G.paused=false;G.guideOpen=false;
if(!opts.keepTour)TOUR.on=false;
setStage(opts.stage!==undefined?opts.stage:(G.stageSel>=0?G.stageSel:Math.floor(rnd(STAGES.length))));
if(!G.watch&&!STATS.stages.includes(G.stageIdx)){STATS.stages.push(G.stageIdx);saveJSON('sf5_stats',STATS);if(STATS.stages.length>=STAGES.length)unlockAch('explorer');}
$('scrPause').classList.remove('active');$('scrGuide').classList.remove('active');
G.wins=[0,0];G.round=1;G.matchMaxCombo=0;G.perfect=false;G.victoryShown=false;G.counters=[0,0];G.lastHitSuper=[false,false];G.lastArch='';G.matchWinner=0;
if(!opts.keepGauntlet)G.gauntlet=null;if(!opts.keepTeams)G.teams=null;
G.f=[makeFighter(0,c0,WORLD/2-230),makeFighter(1,c1,WORLD/2+230)];
G.f[0].pal=getPal(c0,false);G.f[1].pal=getPal(c1,true);
G.particles.length=0;G.announce.length=0;G.marks.length=0;
if(!G.watch&&G.mode!=='versus'&&!STATS.used.includes(c0)){STATS.used.push(c0);saveJSON('sf5_stats',STATS);if(STATS.used.length>=12)unlockAch('allchars');}
$('vsName0').textContent=CHARS[c0].name;$('vsName1').textContent=CHARS[c1].name;
$('vsStyle0').textContent=CHARS[c0].style;$('vsStyle1').textContent=CHARS[c1].style;
let info;
if(G.watch){const m=G.watch.m;info='👁 观战 · '+tourRoundName(G.watch.r)+' · '+tourName(m.a)+'（'+CHARS[c0].name+'） vs '+tourName(m.b)+'（'+CHARS[c1].name+'）';}
else{info=(G.mode==='versus'?'双人对战':DIFFS[G.diff].name+' · '+(G.mode==='team'?'3v3 组队赛':G.mode==='gauntlet'?'连战闯关':G.mode==='tournament'?'锦标赛':'单人挑战'));
if(G.mode==='tournament'&&TOUR.on){info='锦标赛 '+TOUR.size+' 人 · '+tourRoundName(TOUR.round)+(opts.tourOpp?' · 对手 '+opts.tourOpp.nick+'（'+opts.tourOpp.rating+'）':'');}
info+=' · '+STAGES[G.stageIdx].name;
if(G.gauntlet)info='第 '+(G.gauntlet.stage+1)+' / '+GAUNTLET.length+' 关'+(c1===PERFECT?' · 完全体降临':c1===BOSS?' · 创世神降临':'');
if(G.teams)info+=' · P1['+(G.teamIdx[0]+1)+'/3] vs P2['+(G.teamIdx[1]+1)+'/3]';}
$('vsInfo').textContent=info+(G.turbo?' · TURBO':'');
G.vsT=140;setScreen('vs');AU.sfx('confirm');
if(G.watch)AU.setIntensity((c0===BOSS||c0===PERFECT||c1===BOSS||c1===PERFECT)?'boss':'battle');
else AU.setIntensity(G.mode==='tournament'?(TOUR.size>>TOUR.round===2?'final':'tour'):(c1===BOSS||c1===PERFECT?'boss':'battle'));
AU.duck(false);}
function beginFight(){setScreen('fight');resetRound();
if(G.gauntlet&&G.f[1].char===PERFECT)pushAnnounce('完全体 · 许文磊','王冠之下，真龙苏醒','#ffd166',44,110);
else if(G.gauntlet&&G.f[1].char===BOSS)pushAnnounce('创世神 · 许文磊','以凡人之拳，叩问神明','#ffd166',44,110);}
function showVictory(){if(G.victoryShown)return;G.victoryShown=true;
/* ---- 观战结束：记录比分并返回赛程 ---- */
if(G.watch){const m=G.watch.m;m.sa=G.wins[0];m.sb=G.wins[1];m.w=G.matchWinner===0?m.a:m.b;m.done=true;
TOUR.log.push('<b>'+tourName(m.a)+'</b> '+m.sa+' : '+m.sb+' <b>'+tourName(m.b)+'</b>');if(TOUR.log.length>6)TOUR.log.shift();
const wn=tourName(m.w);G.watch=null;AU.sfx('bracket');
sysToast('👁 观战战报 · '+wn+' 晋级',tourName(m.a)+' '+m.sa+' : '+m.sb+' '+tourName(m.b),'#22e6ff');
tourSettle();setScreen('bracket');return;}
const wId=G.matchWinner!==undefined?G.matchWinner:G.koWinner;
const winner=G.f[wId],humanWon=G.mode==='versus'||wId===0;
const base=G.mode==='versus'?60:[40,70,100,140,200][G.diff];
let pts=humanWon?base:10;
if(humanWon&&G.perfect)pts+=30;if(humanWon)pts+=Math.min(30,G.matchMaxCombo*3);if(G.gauntlet&&humanWon)pts+=25;
STATS.points+=pts;
if(humanWon){STATS.wins++;unlockAch('first');if(STATS.wins>=20)unlockAch('wins20');
if(G.diff===4&&G.mode!=='versus')unlockAch('godhand');
if(G.f[1-wId].char===BOSS||G.f[1-wId].char===PERFECT)unlockAch('slayer');
if(winner.char===PERFECT)unlockAch('trueking');if(G.mode==='team')unlockAch('teamwin');}
if(STATS.points>=3000)unlockAch('points3000');
STATS.maxCombo=Math.max(STATS.maxCombo,G.matchMaxCombo);saveJSON('sf5_stats',STATS);
/* ---- 锦标赛结算 ---- */
if(G.mode==='tournament'&&TOUR.on){
const sc=wId===0?[G.wins[0],G.wins[1]]:[G.wins[1],G.wins[0]];tourRecordPlayer(humanWon,sc);
const last=TOUR.round>=TOUR.rounds.length-1;const vt=$('vTitle');let bonus=0;
if(humanWon){bonus=40;
if(last){bonus+=200;if(TOUR.diff>=4)bonus=Math.round(bonus*1.5);TOUR.champ=TOUR.pIdx;TOUR.over=true;tourChampionRewards();
vt.textContent='冠军 CHAMPION';vt.className='v-title champ';
$('vSub').textContent=TOUR.size+' 人锦标赛 · '+DIFFS[TOUR.diff].name+(TOUR.flawless?' · 全程无失局':'');
$('btnRematch').innerHTML='再来一届 ↻ <small>ENTER</small>';$('btnChange').textContent='查看赛程';
STATS.points+=bonus;saveJSON('sf5_stats',STATS);
$('vName').innerHTML=winner.CH.name+' <span>'+winner.CH.en+' · '+winner.CH.style+'</span>';
$('vCombo').textContent=G.matchMaxCombo;$('vPts').textContent='+'+(pts+bonus);$('vWins').textContent=STATS.wins;
G.victoryChar=winner.char;setScreen('victory');AU.setIntensity('victory');AU.sfx('champ');
for(let i=0;i<8;i++)setTimeout(()=>addFirework(rnd(240,WORLD-240),rnd(120,340)),i*160);return;}
STATS.points+=bonus;saveJSON('sf5_stats',STATS);
vt.textContent='晋级 ADVANCE';vt.className='v-title win';
$('vSub').textContent='下一轮：'+tourRoundName(TOUR.round+1)+' · 额外 +40 积分 · 其余场次可观战/跳过';
$('btnRematch').innerHTML='继续赛程 ▶ <small>ENTER</small>';$('btnChange').textContent='查看赛程';AU.sfx('advance');}
else{vt.textContent='淘汰 ELIMINATED';vt.className='v-title lose';
$('vSub').textContent='止步 '+tourRoundName(TOUR.round)+' · 仍可观看余下赛程';
$('btnRematch').innerHTML='查看赛程 ▶ <small>ENTER</small>';$('btnChange').textContent='再来一届';AU.sfx('eliminate');}
$('vName').innerHTML=winner.CH.name+' <span>'+winner.CH.en+' · '+winner.CH.style+'</span>';
$('vCombo').textContent=G.matchMaxCombo;$('vPts').textContent='+'+(pts+bonus);$('vWins').textContent=STATS.wins;
G.victoryChar=winner.char;setScreen('victory');AU.setIntensity('menu');return;}
$('vSub').textContent='';$('btnChange').textContent='更换斗士';
if(G.gauntlet&&humanWon){G.gauntlet.stage++;
if(G.gauntlet.stage>=GAUNTLET.length){unlockAch('gauntlet');G.gauntlet=null;
$('vTitle').textContent='通关 CLEAR!';$('vTitle').className='v-title win';$('btnRematch').innerHTML='再战一场 <small>ENTER</small>';}
else{const nc=GAUNTLET[G.gauntlet.stage];$('vTitle').textContent='第 '+G.gauntlet.stage+' 关 突破';$('vTitle').className='v-title win';
$('btnRematch').innerHTML='下一关 ▶ <small>ENTER</small>';G.gauntlet.next=nc;G.gauntlet.hero=G.f[0].char;G.gauntlet.hp=G.f[0].hp/G.f[0].maxHp;G.gauntlet.meter=G.f[0].meter;}}
else{$('btnRematch').innerHTML='再战一场 <small>ENTER</small>';const vt=$('vTitle');
if(G.mode==='versus'){vt.textContent=(wId===0?'P1':'P2')+' 胜利';vt.className='v-title '+(wId===0?'p1':'p2');}
else{vt.textContent=humanWon?'胜利 VICTORY':'败北 DEFEAT';vt.className='v-title '+(humanWon?'win':'lose');}}
$('vName').innerHTML=winner.CH.name+' <span>'+winner.CH.en+' · '+winner.CH.style+'</span>';
$('vCombo').textContent=G.matchMaxCombo;$('vPts').textContent='+'+pts;$('vWins').textContent=STATS.wins;
G.victoryChar=winner.char;setScreen('victory');AU.setIntensity('menu');AU.sfx(humanWon?'win':'lose');}
function victoryPrimary(){
if(G.mode==='tournament'&&TOUR.on){
if(TOUR.over){if(TOUR.champ===TOUR.pIdx){buildTour(TOUR.size,TOUR.pChar);setScreen('bracket');}else setScreen('bracket');return;}
tourSettle();setScreen('bracket');return;}
if(G.gauntlet&&G.gauntlet.next!==undefined)nextGauntlet();else startMatch(G.f[0].char,G.f[1].char);}
function victorySecondary(){
if(G.mode==='tournament'&&TOUR.on){
if(!TOUR.over&&TOUR.pAlive){setScreen('bracket');return;}
if(TOUR.over&&TOUR.champ===TOUR.pIdx){setScreen('bracket');return;}
buildTour(TOUR.size,TOUR.pChar);setScreen('bracket');return;}
SEL.l1=SEL.l2=false;SEL.active=1;setScreen('select');}
function nextGauntlet(){const g=G.gauntlet;if(!g||g.next===undefined)return;
const hero=g.hero,next=g.next,stage=g.stage,hpRatio=g.hp,meter=g.meter;
startMatch(hero,next,{keepGauntlet:true});G.gauntlet={stage,next,hero};G.pendingRestore={hpRatio,meter};}
function startDemo(){G.demo=true;G.paused=false;G.gauntlet=null;G.teams=null;G.watch=null;
const pool=[0,1,2,3,4,5,6,7,8,9,PERFECT];let c0=pick(pool),c1=pick(pool);if(Math.random()<.3)c0=PERFECT;
G.f=[new Fighter(0,c0,WORLD/2-230,null),new Fighter(1,c1,WORLD/2+230,null)];
G.f[0].pal=getPal(c0,false);G.f[1].pal=getPal(c1,true);
G.demoAIs=[new AI(G.f[0],2,true),new AI(G.f[1],2,true)];
G.wins=[0,0];G.round=1;G.projectiles.length=0;G.announce.length=0;resetRound();}
function demoReset(){setStage(Math.floor(rnd(STAGES.length)));const pool=[0,1,2,3,4,5,6,7,8,9,PERFECT];
let c0=pick(pool),c1=pick(pool);if(Math.random()<.25)c0=PERFECT;
for(const[i,ch]of[[0,c0],[1,c1]]){const f=G.f[i];f.char=ch;f.CH=CHARS[ch];f.MV=mvTable(ch);f.PS=CHARS[ch].passive||{};f.maxHp=CHARS[ch].hp;f.pal=getPal(ch,i===1);}
G.demoAIs=[new AI(G.f[0],2,true),new AI(G.f[1],2,true)];G.wins=[0,0];G.round=1;resetRound();}
/* ================= VER6.1 · 锦标赛（完整流程） ================= */
const NICKS=['赤鬼','疾风','铁壁','孤星','夜叉','雷公','雪女','花蝶','狂牙','幽影','星咏','石佛','断月','流火','苍隼','霜刃','焚天','踏雪','惊鸿','沉渊'];
const TOUR={on:false,size:8,round:0,ents:[],rounds:[],champ:-1,pIdx:0,pAlive:true,flawless:true,log:[],busy:false,over:false,diff:2,pChar:0};
function tourRoundName(r){const left=TOUR.size>>r;return left===2?'决赛 FINAL':left===4?'半决赛 SEMI':left+' 强';}
function seedOrder(n){let a=[1,2];while(a.length<n){const m=a.length*2+1,nx=[];for(const v of a){nx.push(v);nx.push(m-v);}a=nx;}return a;}
function tourPower(e){const C=CHARS[e.char];return C.hp/1000+(C.stats[0]+C.stats[1]+C.stats[2]+C.stats[3])/4*.55+e.rating/100*.9+(C.boss?.3:0);}
function buildTour(size,pChar){
TOUR.on=true;TOUR.size=size;TOUR.round=0;TOUR.champ=-1;TOUR.pAlive=true;TOUR.flawless=true;TOUR.log=[];TOUR.busy=false;TOUR.over=false;TOUR.diff=G.diff;TOUR.pChar=pChar;
G.watch=null;
const pool=[0,1,2,3,4,5,6,7,8,9];if(G.bossUnlocked)pool.push(BOSS,PERFECT);
const nicks=NICKS.slice();for(let i=nicks.length-1;i>0;i--){const j=Math.floor(rnd(i+1));[nicks[i],nicks[j]]=[nicks[j],nicks[i]];}
const ents=[{char:pChar,nick:'你',rating:clamp(60+Math.floor(STATS.points/90),60,99),isP:true}];
const used=[];
for(let i=1;i<size;i++){let ch=pick(pool);let guard=0;while(used.filter(x=>x===ch).length>=2&&guard++<20)ch=pick(pool);used.push(ch);
ents.push({char:ch,nick:nicks[(i-1)%nicks.length],rating:Math.floor(rnd(52,97)),isP:false});}
ents.forEach((e,i)=>{e.idx=i;});
const ranked=ents.slice().sort((a,b)=>b.rating-a.rating);ranked.forEach((e,i)=>{e.seed=i+1;});
const order=seedOrder(size);TOUR.ents=ents;TOUR.pIdx=0;TOUR.rounds=[];
const r0=[];for(let i=0;i<size;i+=2){const a=ranked[order[i]-1],b=ranked[order[i+1]-1];r0.push({a:a.idx,b:b.idx,sa:0,sb:0,w:-1,done:false});}
TOUR.rounds.push(r0);
let cnt=size/4;while(cnt>=1){const arr=[];for(let i=0;i<cnt;i++)arr.push({a:-1,b:-1,sa:0,sb:0,w:-1,done:false});TOUR.rounds.push(arr);cnt=cnt/2;}
CFG.tourSize=size;saveJSON('sf5_cfg',CFG);}
function tourPlayerMatch(){const r=TOUR.rounds[TOUR.round];if(!r)return null;return r.find(m=>m.a===TOUR.pIdx||m.b===TOUR.pIdx)||null;}
function tourEnt(i){return i>=0?TOUR.ents[i]:null;}
function tourName(i){const e=tourEnt(i);return e?(e.isP?'你 · '+CHARS[e.char].name:e.nick):'待定';}
function simTourMatch(m){const A=TOUR.ents[m.a],B=TOUR.ents[m.b];let pa=tourPower(A),pb=tourPower(B),sa=0,sb=0;
while(sa<2&&sb<2){const p=clamp(pa/(pa+pb)+rnd(-.13,.13),.12,.88);if(Math.random()<p)sa++;else sb++;}
m.sa=sa;m.sb=sb;m.w=sa>sb?m.a:m.b;m.done=true;
TOUR.log.push('<b>'+tourName(m.a)+'</b> '+sa+' : '+sb+' <b>'+tourName(m.b)+'</b>');if(TOUR.log.length>6)TOUR.log.shift();return m.w;}
function tourFillNext(r){const cur=TOUR.rounds[r],nxt=TOUR.rounds[r+1];if(!nxt)return;
cur.forEach((m,i)=>{const t=nxt[Math.floor(i/2)];if(i%2===0)t.a=m.w;else t.b=m.w;});}
function tourStageFor(r){const left=TOUR.size>>r;if(left===2)return 1;const order=[0,4,2,5,3,6,7];return order[r%order.length];}
function tourStartMatch(){const m=tourPlayerMatch();if(!m||m.done||TOUR.busy)return;
const oppIdx=m.a===TOUR.pIdx?m.b:m.a,opp=TOUR.ents[oppIdx];
G.mode='tournament';G.diff=TOUR.diff;
startMatch(TOUR.pChar,opp.char,{keepTour:true,stage:tourStageFor(TOUR.round),tourOpp:opp});}
function tourRecordPlayer(won,score){const m=tourPlayerMatch();if(!m)return;
m.sa=m.a===TOUR.pIdx?score[0]:score[1];m.sb=m.b===TOUR.pIdx?score[0]:score[1];
m.w=won?TOUR.pIdx:(m.a===TOUR.pIdx?m.b:m.a);m.done=true;if(score[1]>0)TOUR.flawless=false;TOUR.pAlive=won;
TOUR.log.push('<b>你</b> '+m.sa+' : '+m.sb+' <b>'+tourName(m.w===TOUR.pIdx?(m.a===TOUR.pIdx?m.b:m.a):m.w)+'</b>');if(TOUR.log.length>6)TOUR.log.shift();}
/* 当前轮尚未进行的非玩家场次 */
function tourPendingOthers(){const r=TOUR.rounds[TOUR.round];if(!r)return [];return r.filter(m=>!m.done&&m.a>=0&&m.b>=0&&m.a!==TOUR.pIdx&&m.b!==TOUR.pIdx);}
/* 下一场可观战的 AI 对局（玩家出局后可一路观战到决赛） */
function tourNextWatchable(){if(TOUR.over||TOUR.busy)return null;
const others=tourPendingOthers();if(others.length)return {r:TOUR.round,m:others[0]};
if(!TOUR.pAlive){for(let r=TOUR.round;r<TOUR.rounds.length;r++){const m=TOUR.rounds[r].find(m=>!m.done&&m.a>=0&&m.b>=0);if(m)return {r,m};}}
return null;}
/* 本轮全部结束 → 晋级下一轮 / 产生冠军 */
function tourSettle(){if(TOUR.over){renderBracket();return;}
const r=TOUR.rounds[TOUR.round];if(!r)return;
if(r.some(m=>!m.done)){renderBracket();return;}
tourFillNext(TOUR.round);
if(TOUR.round>=TOUR.rounds.length-1){const fin=r[0];TOUR.champ=fin.w;TOUR.over=true;
if(TOUR.champ!==TOUR.pIdx){AU.sfx('eliminate');sysToast('🏁 本届冠军 · '+tourName(TOUR.champ),'你的征程止步于 '+tourRoundName(TOUR.round),'#ff8a8a');}
renderBracket();return;}
TOUR.round++;AU.sfx('advance');renderBracket();}
/* 观战：真实 AI 对战，Enter 可随时跳过 */
function startWatchMatch(w){if(!w||TOUR.busy)return;const m=w.m,A=TOUR.ents[m.a],B=TOUR.ents[m.b];
G.watch={r:w.r,m};G.mode='tournament';
startMatch(A.char,B.char,{keepTour:true,stage:tourStageFor(w.r),watch:true});}
function skipWatch(){if(!G.watch)return;const m=G.watch.m;G.watch=null;simTourMatch(m);AU.sfx('bracket');
sysToast('⏩ 已跳过本场','结果 '+tourName(m.a)+' '+m.sa+' : '+m.sb+' '+tourName(m.b),'#ffb02e');
tourSettle();setScreen('bracket');}
/* 跳过：玩家在场只模拟本轮其余场次；玩家出局则一键模拟至冠军 */
function tourSkipOthers(){if(TOUR.busy||TOUR.over)return;
if(!TOUR.pAlive){TOUR.busy=true;renderBracket();
setTimeout(()=>{if(!TOUR.on){TOUR.busy=false;return;}
let rr=TOUR.round;while(rr<TOUR.rounds.length){TOUR.rounds[rr].forEach(m=>{if(m.a>=0&&m.b>=0&&!m.done)simTourMatch(m);});tourFillNext(rr);rr++;}
const fin=TOUR.rounds[TOUR.rounds.length-1][0];TOUR.champ=fin.w;TOUR.over=true;TOUR.busy=false;
AU.sfx('eliminate');renderBracket();sysToast('🏁 本届冠军 · '+tourName(TOUR.champ),'已跳过余下全部赛程','#ff8a8a');},260);return;}
TOUR.busy=true;renderBracket();
const step=()=>{if(!TOUR.on){TOUR.busy=false;return;}
const others=tourPendingOthers();
if(others.length){simTourMatch(others[0]);AU.sfx('bracket');renderBracket();setTimeout(step,220);return;}
TOUR.busy=false;tourSettle();};
setTimeout(step,150);}
function tourChampionRewards(){STATS.tourWins=(STATS.tourWins||0)+1;saveJSON('sf5_stats',STATS);
unlockAch(TOUR.size>=16?'tourney16':'tourney8');if(TOUR.flawless)unlockAch('tourflawless');if(TOUR.diff>=4)unlockAch('tourgod');if(STATS.tourWins>=3)unlockAch('tour3');}
function quitTour(){TOUR.on=false;G.watch=null;setScreen('title');}
function bracketPrimary(){if(TOUR.busy)return;
if(TOUR.over){buildTour(TOUR.size,TOUR.pChar);AU.sfx('confirm');setScreen('bracket');return;}
const pm=tourPlayerMatch();
if(TOUR.pAlive&&pm&&!pm.done){tourStartMatch();return;}
const w=tourNextWatchable();if(w){startWatchMatch(w);return;}
tourSettle();}
function renderBracket(){const wrap=$('brWrap');if(!wrap)return;wrap.innerHTML='';
const total=TOUR.rounds.length;
for(let r=0;r<total;r++){const col=document.createElement('div');col.className='br-col';
const tt=document.createElement('div');tt.className='br-rt';tt.textContent=tourRoundName(r);col.appendChild(tt);
TOUR.rounds[r].forEach((m,mi)=>{const card=document.createElement('div');
const live=!m.done&&r===TOUR.round&&(m.a===TOUR.pIdx||m.b===TOUR.pIdx)&&TOUR.pAlive;
card.className='br-match'+(m.done?' done':'')+(live?' live':'');card.dataset.no='M'+(mi+1);
[m.a,m.b].forEach((ei,side)=>{const e=tourEnt(ei),row=document.createElement('div');let cls='br-slot';
if(!e)cls+=' tbd';if(m.done)cls+=(m.w===ei?' win':' lose');if(e&&e.isP)cls+=' you';row.className=cls;
const sc=m.done?(side===0?m.sa:m.sb):'';
row.innerHTML='<span class="br-seed">'+(e?e.seed:'-')+'</span><span class="br-nm">'+(e?(e.isP?'你':e.nick)+' <em>'+CHARS[e.char].name+'</em>':'待定')+'</span><span class="br-sc">'+sc+'</span>';
card.appendChild(row);});col.appendChild(card);});wrap.appendChild(col);}
const cc=document.createElement('div');cc.className='br-col';cc.style.maxWidth='170px';
cc.innerHTML='<div class="br-rt">冠军 CHAMPION</div><div class="br-champ"><div class="cup">'+(TOUR.champ>=0?'🏆':'❔')+'</div><b>'+(TOUR.champ>=0?tourName(TOUR.champ):'虚位以待')+'</b><small>'+(TOUR.champ>=0?CHARS[TOUR.ents[TOUR.champ].char].style:'TOURNAMENT')+'</small></div>';
wrap.appendChild(cc);
$('brTitle').innerHTML=(TOUR.size+' 人锦标赛')+' <span>'+DIFFS[TOUR.diff].name+' · '+STAGES[tourStageFor(TOUR.round)].name+'</span>';
const pm=tourPlayerMatch();
$('brSub').textContent=TOUR.over?('本届冠军：'+tourName(TOUR.champ)):
TOUR.pAlive?('第 '+(TOUR.round+1)+' 轮 · '+tourRoundName(TOUR.round)+' · 对手：'+tourName(pm?(pm.a===TOUR.pIdx?pm.b:pm.a):-1)+' ｜ Enter 比赛 · V 观战 · S 跳过'):
'你已被淘汰 ｜ V 观战余下赛程 · S 跳过至冠军';
$('brLog').innerHTML=TOUR.log.length?('最近战报：'+TOUR.log.join(' ｜ ')):'赛程已生成，祝武运昌隆。';
$('brStage').textContent='本轮地图：'+STAGES[tourStageFor(TOUR.round)].name;
const nb=$('btnBrNext'),nw=$('btnBrWatch'),ns=$('btnBrSkip');
const watchable=tourNextWatchable();
if(TOUR.busy){nb.classList.add('hidden');nw.classList.add('hidden');ns.classList.add('hidden');}
else if(TOUR.over){nb.classList.remove('hidden');nb.innerHTML='再来一届 ↻ <small>ENTER</small>';nw.classList.add('hidden');ns.classList.add('hidden');}
else{if(TOUR.pAlive&&pm&&!pm.done){nb.classList.remove('hidden');nb.innerHTML='进入比赛 ▶ <small>ENTER</small>';}else nb.classList.add('hidden');
if(watchable){nw.classList.remove('hidden');nw.innerHTML='👁 观战下一场 <small>V</small>';ns.classList.remove('hidden');ns.innerHTML=TOUR.pAlive?'⏩ 跳过其他场次 <small>S</small>':'⏩ 跳过至冠军 <small>S</small>';}
else{nw.classList.add('hidden');ns.classList.add('hidden');}}}
/* ================= achievements ================= */
function unlockAch(id){if(STATS.ach[id])return;const a=ACHS.find(x=>x.id===id);if(!a)return;
STATS.ach[id]=true;saveJSON('sf5_stats',STATS);
if(id==='gauntlet'||id==='slayer')G.bossUnlocked=G.bossUnlocked||!!STATS.ach.gauntlet;
AU.sfx('ach');const t=document.createElement('div');t.className='toast';
t.innerHTML=a.ic+' 成就解锁 · '+a.name+' <small>'+a.desc+'</small>';
$('toasts').appendChild(t);setTimeout(()=>{t.style.opacity='0';t.style.transition='opacity .5s';setTimeout(()=>t.remove(),500);},3400);refreshAchCount();}
function refreshAchCount(){$('achCount').textContent=ACHS.filter(a=>STATS.ach[a.id]).length+'/'+ACHS.length;}
/* ================= simulation ================= */
function getCtrls(){
if(G.demo)return [G.demoAIs[0].ctrl(G.f[1]),G.demoAIs[1].ctrl(G.f[0])];
if(G.watch){IN.press.length=0;return [G.f[0].ai.ctrl(G.f[1]),G.f[1].ai.ctrl(G.f[0])];}
const [c1,c2]=buildCtrls();return [c1,G.mode!=='versus'?G.f[1].ai.ctrl(G.f[0]):c2];}
function fightSim(){updateFx();
if(G.freeze){G.freeze.t++;IN.press.length=0;if(G.freeze.t>=G.freeze.dur){const f=G.freeze.f;G.freeze=null;deliverSuper(f);}return;}
if(G.hitstop>0){G.hitstop--;return;}
if(G.cinema){try{G.cinema.inp=buildCtrls();}catch(e){}cinemaStep();return;}
G.phaseT++;const [a,b]=G.f;
switch(G.phase){
case 'intro':a.update(EMPTY,b);b.update(EMPTY,a);
if(G.phaseT===70){pushAnnounce('FIGHT!','开战','#ffd166',96,42);AU.sfx('fight');}
if(G.phaseT>=100){G.phase='fight';a.state='idle';b.state='idle';
if(G.pendingRestore){a.hp=Math.min(a.maxHp,Math.max(Math.round(a.maxHp*.35),Math.round(a.maxHp*G.pendingRestore.hpRatio*.65+a.maxHp*.35)));a.ghostHp=a.hp;a.meter=G.pendingRestore.meter;G.pendingRestore=null;}}
break;
case 'fight':{G.timerF++;
if(G.timerF>=60){G.timerF=0;G.timer--;if(G.timer<=10&&G.timer>0)AU.sfx('tick');if(G.timer<=0){timeoutRound();break;}}
const ctrls=getCtrls();a.update(ctrls[0],b);b.update(ctrls[1],a);pushCollision();meleeHits();updateProjectiles();
G.combo.forEach(c=>{if(c.t>0)c.t--;});break;}
case 'ko':{a.update(EMPTY,b);b.update(EMPTY,a);const winner=G.f[G.koWinner];
if(G.phaseT===46&&!G.cinema){winner.state='win';winner.move=null;winner.vx=0;}
if(G.phaseT===60&&winner.hp===winner.maxHp){pushAnnounce('PERFECT','完美胜利','#ffd166',66,70);if(G.mode==='versus'||G.koWinner===0)G.perfect=true;}
if(G.phaseT>=115)tallyRound();break;}
case 'draw':a.update(EMPTY,b);b.update(EMPTY,a);if(G.phaseT>=90)resetRound();break;
case 'matchend':a.update(EMPTY,b);b.update(EMPTY,a);if(G.phaseT>=35)showVictory();break;}}
function victorySim(){updateFx();G.f.forEach(f=>f.animT++);if(G.frame%20===0)addFirework(rnd(240,WORLD-240),rnd(120,330));}
/* ================= render ================= */
const canvas=$('game'),ctx=canvas.getContext('2d');
function updateCam(){const [a,b]=G.f;let tx=(a.x+b.x)/2,sep=Math.abs(a.x-b.x),tz=clamp(1280/(sep+560),.92,1.14);
if(G.phase==='ko'){tx=G.f[1-G.koWinner].x;tz=1.2;}
if(G.freeze){tx=G.freeze.f.x;tz=1.16;}
if(G.cinema&&G.cinema.type==='super'){const c=G.cinema;const ranged=['field','storm','barrage','summon','rain'].includes(c.arch);tx=ranged?(a.x+b.x)/2:c.att.x;tz=ranged?1.02:1.16;}
const half=W/(2*tz);tx=clamp(tx,half-80,WORLD-half+80);G.cam.x=lerp(G.cam.x,tx,.1);G.cam.z=lerp(G.cam.z,tz,.07);}
function worldTransform(c){const shx=G.shakeT>0?rnd(-G.shakeAmp,G.shakeAmp):0,shy=G.shakeT>0?rnd(-G.shakeAmp,G.shakeAmp):0;
c.translate(W/2+shx,430+shy);c.scale(G.cam.z,G.cam.z);c.translate(-G.cam.x,-430);}
function drawShadows(c){for(const f of G.f){const k=clamp(1+f.y/300,.4,1);c.globalAlpha=.32*k;c.fillStyle='#000';c.beginPath();c.ellipse(f.x,GROUND+7,34*k,7*k,0,0,7);c.fill();}c.globalAlpha=1;}
function drawReflections(c){if(QUAL.level<2)return;c.save();c.beginPath();c.rect(0,GROUND,WORLD,200);c.clip();c.translate(0,GROUND*1.45);c.scale(1,-.45);c.globalAlpha=.12;for(const f of G.f)drawFighter(c,f,GROUND,true);c.restore();c.globalAlpha=1;}
function drawScreenFX(c,now){
if(!vignetteG){vignetteG=c.createRadialGradient(W/2,H/2,H*.42,W/2,H/2,H*.85);vignetteG.addColorStop(0,'rgba(0,0,0,0)');vignetteG.addColorStop(1,'rgba(3,1,10,.55)');}
c.fillStyle=vignetteG;c.fillRect(0,0,W,H);
const cine=G.freeze||(G.cinema&&G.cinema.type==='super'?G.cinema:null);
if(cine){const f=G.freeze?G.freeze.f:G.cinema.att,prog=G.freeze?G.freeze.t/G.freeze.dur:1;
c.fillStyle='rgba(4,2,12,.78)';c.fillRect(0,0,W,H);c.save();worldTransform(c);glowDot(c,f.x,GROUND+f.y-60,180,f.pal.fx,.35);drawFighterScene(c,f,GROUND);c.restore();
const lines=QUAL.level===2?20:QUAL.level===1?12:6;c.save();c.globalAlpha=.13;c.strokeStyle='#fff';c.lineWidth=2;
for(let i=0;i<lines;i++){const ang=rnd(Math.PI*2),r1=rnd(240,420),r2=r1+rnd(120,300);c.beginPath();c.moveTo(W/2+Math.cos(ang)*r1,H/2+Math.sin(ang)*r1);c.lineTo(W/2+Math.cos(ang)*r2,H/2+Math.sin(ang)*r2);c.stroke();}c.restore();
c.globalAlpha=.12;c.font='900 380px '+FONT;c.textAlign='center';c.fillStyle=f.pal.fx;c.fillText(f.CH.kanji,W*.76,H*.72);c.globalAlpha=1;
c.globalAlpha=Math.min(1,prog*3);c.font='900 44px '+FONT;c.textAlign='left';c.fillStyle='#fff';c.shadowColor=f.pal.fx;c.shadowBlur=22;c.fillText(f.CH.sup.name,70,H-96);c.shadowBlur=0;
c.font='900 15px '+FONT;c.fillStyle=f.pal.fx;c.fillText(f.CH.boss?'TRUE GENESIS ART · 创世真奥义':'SUPER ART · 超必杀奥义',72,H-66);
if(G.freeze){c.font='900 16px '+FONT;c.fillStyle=f.CH.sup.unblockable?'#ff8a8a':'#3bff9e';c.textAlign='right';
c.fillText(f.CH.sup.unblockable?'⚠ 不可防御 · 范围内必中 · 拉开距离躲避':'可防御 · 按住后方向 / 命中前轻点 = 精准防御',W-70,H-66);}c.globalAlpha=1;}
if(G.flash>0){c.globalAlpha=Math.min(.8,G.flash);c.fillStyle=G.flashColor;c.fillRect(0,0,W,H);c.globalAlpha=1;}}
function skewRect(c,x,y,w,h,sk){c.beginPath();c.moveTo(x+sk,y);c.lineTo(x+w,y);c.lineTo(x+w-sk,y+h);c.lineTo(x,y+h);c.closePath();}
function drawHUD(c){c.textBaseline='alphabetic';
for(let i=0;i<2;i++){const f=G.f[i];c.save();if(i===1){c.translate(W,0);c.scale(-1,1);}
const bx=42,by=30,bw=460,bh=24;
c.fillStyle='rgba(8,4,16,.85)';skewRect(c,bx-3,by-3,bw+6,bh+6,12);c.fill();
c.strokeStyle=f.CH.boss?'#8a5a10':'#4a3180';c.lineWidth=1.5;skewRect(c,bx-3,by-3,bw+6,bh+6,12);c.stroke();
const ratio=clamp(f.hp/f.maxHp,0,1),ghost=clamp(f.ghostHp/f.maxHp,0,1);
if(ghost>ratio){c.fillStyle='rgba(255,235,220,.85)';skewRect(c,bx,by,bw*ghost,bh,12);c.fill();}
c.fillStyle=f.CH.boss?'#ffd166':ratio>.35?'#c8ff5e':'#ff5a3b';
if(ratio>0){skewRect(c,bx,by,Math.max(6,bw*ratio),bh,12);c.fill();}
c.fillStyle='rgba(255,255,255,.25)';skewRect(c,bx,by,bw*ratio,7,12);c.fill();
if(ratio>0&&ratio<.25){c.globalAlpha=.3+.3*Math.sin(G.frame*.3);c.fillStyle='#ff3b3b';skewRect(c,bx,by,Math.max(6,bw*ratio),bh,12);c.fill();c.globalAlpha=1;}
const dy=62;
if(f.burnout){const fl2=.55+.45*Math.sin(G.frame*.3);c.globalAlpha=fl2;c.font='900 13px '+FONT;c.textAlign='left';c.fillStyle='#ff3b3b';
c.save();if(i===1){c.translate(262,0);c.scale(-1,1);c.fillText('BURNOUT · 力竭',-220,dy+10);}else c.fillText('BURNOUT · 力竭',42,dy+10);c.restore();c.globalAlpha=1;
c.strokeStyle='rgba(255,59,59,'+(.4+.3*fl2)+')';c.lineWidth=1;for(let k=0;k<6;k++)c.strokeRect(bx+k*74,dy,70,9);}
else{for(let k=0;k<6;k++){const cell=clamp((f.drive-100*k)/100,0,1);c.fillStyle='rgba(8,4,16,.85)';c.fillRect(bx+k*74,dy,70,9);
c.strokeStyle='#3a2566';c.lineWidth=1;c.strokeRect(bx+k*74,dy,70,9);if(cell>0){c.fillStyle=f.pal.trim;c.fillRect(bx+k*74+1,dy+1,68*cell,7);}}}
for(let k=0;k<2;k++){const px2=524+k*22,py2=66;c.save();c.translate(px2,py2);c.rotate(Math.PI/4);
if(G.wins[i]>k){c.fillStyle='#ffd166';c.fillRect(-6,-6,12,12);}else{c.strokeStyle='#4a3180';c.lineWidth=1.5;c.strokeRect(-6,-6,12,12);}c.restore();}
if(G.mode==='team'&&G.teams)for(let k=0;k<3;k++){const px2=524+k*20,py2=88;c.beginPath();c.arc(px2,py2,5,0,7);
if(k<G.teamIdx[i]){c.fillStyle='#3a2566';c.fill();}else if(k===G.teamIdx[i]){c.fillStyle=f.pal.fx;c.fill();}else{c.strokeStyle='#4a3180';c.lineWidth=1.5;c.stroke();}}
const my=676,mw=300;c.fillStyle='rgba(8,4,16,.85)';rr(c,bx-2,my-2,mw+4,17,4);c.fill();c.strokeStyle='#4a3180';c.lineWidth=1;rr(c,bx-2,my-2,mw+4,17,4);c.stroke();
const mr=f.meter/100;if(mr>0){c.fillStyle=f.meterLock>0?'#6a5a8a':(i===0?'#ff5a9e':'#4fd8ff');rr(c,bx,my,mw*mr,13,3);c.fill();}
c.strokeStyle='rgba(10,5,20,.6)';for(let k=1;k<4;k++){c.beginPath();c.moveTo(bx+mw*k/4,my);c.lineTo(bx+mw*k/4,my+13);c.stroke();}
if(f.meterLock>0){c.fillStyle='rgba(255,59,59,.22)';rr(c,bx,my,mw*(f.meterLock/540),13,3);c.fill();}
c.restore();
c.font='900 16px '+FONT;c.textAlign=i===0?'left':'right';const nx2=i===0?44:W-44;
c.fillStyle=i===0?'#22e6ff':'#ff2d78';c.fillText(G.watch?(i===0?'AI·A':'AI·B'):(i===0?'P1':'P2'),nx2,84);
c.fillStyle=f.CH.boss?'#ffd166':'#f5e9dc';
const nm=(G.watch?(i===0?tourName(G.watch.m.a):tourName(G.watch.m.b))+' · ':'')+f.CH.name+' '+f.CH.en;
c.fillText(nm,nx2+(i===0?44:-44),84);
c.font='900 11px '+FONT;c.fillStyle='#7d6ba3';c.fillText('奥义 SUPER',i===0?44:W-44,668);
const sx=i===0?352:W-352;
if(f.meterLock>0){c.fillStyle='#ff8a8a';c.font='900 12px '+FONT;c.fillText('冷却 '+Math.ceil(f.meterLock/60)+'s',sx,688);}
else if(f.meter>=100){const pl=.6+.4*Math.sin(G.frame*.25);c.globalAlpha=pl;c.fillStyle='#ffd166';c.font='900 14px '+FONT;c.fillText('READY!',sx,688);c.globalAlpha=1;}
else{c.fillStyle='#b9a8d6';c.font='900 12px '+FONT;c.fillText(Math.floor(f.meter)+'%',sx,688);}}
c.fillStyle='rgba(8,4,16,.9)';c.beginPath();c.moveTo(585,20);c.lineTo(695,20);c.lineTo(683,72);c.lineTo(597,72);c.closePath();c.fill();
c.strokeStyle=G.timer<=10?'#ff3b3b':'#4a3180';c.lineWidth=2;c.stroke();
c.font='900 40px '+FONT;c.textAlign='center';const tcol=G.timer<=10?(G.frame%20<10?'#ff3b3b':'#ffd166'):'#f5e9dc';
c.fillStyle=tcol;c.fillText(String(Math.max(0,G.timer)),640,60);
if(G.gauntlet){c.font='900 13px '+FONT;c.fillStyle='#ffd166';c.fillText('闯关 '+(G.gauntlet.stage+1)+'/'+GAUNTLET.length,640,90);}
if(G.watch){c.font='900 13px '+FONT;c.fillStyle='#22e6ff';c.fillText('👁 观战 SPECTATE · '+tourRoundName(G.watch.r),640,92);
c.font='700 11px '+FONT;c.fillStyle='rgba(185,168,214,.8)';c.fillText('Enter 跳过本场 · 空格 暂停',640,108);}
for(let i=0;i<2;i++){const cb=G.combo[i];if(cb.t>0&&cb.n>=2){const alpha=Math.min(1,cb.t/25),x=i===0?110:W-110,f=G.f[i];
c.globalAlpha=alpha;c.textAlign='center';
if(cb.counter){c.font='900 20px '+FONT;c.fillStyle='#ffd166';c.fillText(' COUNTER!',x,128);}
c.font='900 62px '+FONT;c.fillStyle=f.pal.fx;c.shadowColor=f.pal.fx;c.shadowBlur=14;c.fillText(String(cb.n),x,182);c.shadowBlur=0;
c.font='900 16px '+FONT;c.fillStyle='#f5e9dc';c.fillText('HITS 连击',x,204);c.globalAlpha=1;}}
c.font='700 12px '+FONT;c.textAlign='center';c.fillStyle='rgba(185,168,214,.4)';
c.fillText(G.watch?'Enter 跳过 · 空格 暂停 · M 静音':'空格 暂停 · M 静音 · 后方向轻点 = 精准防御',W/2,708);}
function drawAnnounce(c){for(const a of G.announce){const p=a.t/a.dur,alpha=p>.78?(1-p)/.22:1,sc=a.t<8?lerp(2.2,1,ease(a.t/8)):1;
c.save();c.translate(W/2,310);c.scale(sc,sc);c.globalAlpha=alpha;c.textAlign='center';c.font='900 '+a.size+'px '+FONT;
if(a.size>=120){c.fillStyle='rgba(255,45,120,.55)';c.fillText(a.text,-5,2);c.fillStyle='rgba(34,230,255,.55)';c.fillText(a.text,5,-2);}
c.fillStyle='#fff';c.shadowColor=a.color;c.shadowBlur=26;c.fillText(a.text,0,0);c.shadowBlur=0;
c.fillStyle=a.color;c.globalAlpha=alpha*.9;c.font='900 '+Math.round(a.size*.28)+'px '+FONT;if(a.sub)c.fillText(a.sub,0,a.size*.42);c.restore();}}
function render(now){const c=ctx;c.setTransform(G.px,0,0,G.px,0,0);c.clearRect(0,0,W,H);
updateCam();drawBG(c,now);c.save();worldTransform(c);c.drawImage(floorC,0,GROUND);drawReflections(c);drawShadows(c);drawMarks(c);
if(G.f.length===2){const order=G.f[0].y<0?[G.f[1],G.f[0]]:[G.f[0],G.f[1]];drawFighterScene(c,order[0],GROUND);drawFighterScene(c,order[1],GROUND);}
drawProjectiles(c);drawParticles(c);drawAmb(c);c.restore();drawScreenFX(c,now);
if(G.screen==='fight'&&!G.demo)drawHUD(c);drawAnnounce(c);
if(G.screen==='select')renderPortrait($('pvCanvas'),SEL.cursor,'idle',1.2,150,126);
if(G.screen==='vs'){renderPortrait($('vsCanvas0'),G.f[0].char,'intro',2.05,420,180);renderPortrait($('vsCanvas1'),G.f[1].char,'intro',2.05,420,180,true);}
if(G.screen==='victory')renderPortrait($('vCanvas'),G.victoryChar||0,'win',1.7,318,140);}
function renderPortrait(cnv,charId,pose,sc,gy,cx,flip){const pc=cnv.getContext('2d'),lw=cnv.width/2,lh=cnv.height/2;
pc.setTransform(2,0,0,2,0,0);pc.clearRect(0,0,lw,lh);const pal=CHARS[charId].pal;
const g=pc.createRadialGradient(lw/2,gy-90,20,lw/2,gy-90,220);g.addColorStop(0,pal.vest2+'66');g.addColorStop(1,'rgba(8,4,16,0)');pc.fillStyle=g;pc.fillRect(0,0,lw,lh);
pc.fillStyle='rgba(0,0,0,.4)';pc.beginPath();pc.ellipse(cx,gy+6,55,9,0,0,7);pc.fill();
pc.strokeStyle=pal.trim+'55';pc.lineWidth=2;pc.beginPath();pc.moveTo(10,gy+4);pc.lineTo(lw-10,gy+4);pc.stroke();
const fake={x:cx,y:0,facing:flip?-1:1,char:charId,CH:CHARS[charId],pal,animT:G.frame,state:pose,move:null,stun:0,stunType:'',ctrl:EMPTY,flashT:0,burnout:false,meter:100,invuln:0,downPending:false,hitLevel:'mid',blockLow:false,stateT:0,vy:0,vx:0,frozen:0,pscale:sc};
drawFighterScene(pc,fake,gy);}
const tileCtx=[];let tileTick=0;
function renderTiles(){if(++tileTick%3!==0)return;
for(let i=0;i<12;i++){const tc=tileCtx[i];if(!tc)continue;tc.setTransform(2,0,0,2,0,0);tc.clearRect(0,0,80,80);
const pal=CHARS[i].pal;const g=tc.createRadialGradient(40,46,4,40,46,46);g.addColorStop(0,pal.vest2+'88');g.addColorStop(1,'rgba(0,0,0,0)');tc.fillStyle=g;tc.fillRect(0,0,80,80);
const fake={x:40,y:0,facing:1,char:i,CH:CHARS[i],pal,animT:G.frame+i*13,state:'idle',move:null,stun:0,stunType:'',ctrl:EMPTY,flashT:0,burnout:false,meter:0,invuln:0,downPending:false,hitLevel:'mid',blockLow:false,stateT:0,vy:0,vx:0,frozen:0,pscale:.56};
drawFighter(tc,fake,74,true);}}
/* ================= UI ================= */
const SEL={p1:0,p2:1,l1:false,l2:false,active:1,cursor:0,team1:[],team2:[],teamPick:1};
function setScreen(name){G.screen=name;
['scrTitle','scrSelect','scrVS','scrVictory','scrBracket'].forEach(id=>$(id).classList.remove('active'));
const map={title:'scrTitle',select:'scrSelect',vs:'scrVS',victory:'scrVictory',bracket:'scrBracket'};
if(map[name])$(map[name]).classList.add('active');
$('btnPauseTop').classList.toggle('hidden',name!=='fight');
$('p2keys').classList.toggle('hidden',!(name==='fight'&&G.mode==='versus')&&name!=='select');
const db=$('demoBadge');if(db)db.classList.toggle('hidden',name!=='title');
if(name==='title'){refreshTitleStats();startDemo();AU.setIntensity('menu');}
if(name==='select'){G.demo=false;refreshSelect();AU.setIntensity('menu');}
if(name==='bracket'){G.demo=false;AU.setIntensity('tour');renderBracket();}
if(name!=='fight'){G.paused=false;$('scrPause').classList.remove('active');AU.duck(false);}
IN.press.length=0;}
function refreshTitleStats(){$('stWins').textContent=STATS.wins;$('stCombo').textContent=STATS.maxCombo;$('stPoints').textContent=STATS.points;
let rank=RANKS[0][1];for(const[th,nm]of RANKS)if(STATS.points>=th)rank=nm;$('stRank').textContent=rank;refreshAchCount();
const ub=$('unlockBar');if(ub){if(G.bossUnlocked){ub.innerHTML='👑 <b>双许文磊已解锁</b> · 创世神 & 完全体降临街头';ub.classList.add('done');}
else{ub.innerHTML='🔒 通关「连战闯关」11 关，解锁 <b>创世神 & 完全体·许文磊</b>';ub.classList.remove('done');}}}
function buildRoster(){const ro=$('roster');ro.innerHTML='';
for(let i=0;i<12;i++){const t=document.createElement('div');t.className='tile'+(i===PERFECT?' perfect':i===BOSS?' boss':'');t.id='tile'+i;t.dataset.kanji=CHARS[i].kanji;
const cv=document.createElement('canvas');cv.width=160;cv.height=160;t.appendChild(cv);
const nm=document.createElement('div');nm.className='tn';nm.textContent=i===PERFECT?'完全体':CHARS[i].name;t.appendChild(nm);
const en=document.createElement('div');en.className='te';en.textContent=i===PERFECT?'许文磊 · PERFECT':CHARS[i].en;t.appendChild(en);
const tg=document.createElement('div');tg.className='tg';tg.id='tg'+i;t.appendChild(tg);
if(CHARS[i].agile){const ag=document.createElement('div');ag.className='agile';ag.textContent='空冲';t.appendChild(ag);}
t.addEventListener('click',()=>tileClick(i));
t.addEventListener('pointerenter',()=>{SEL.cursor=i;refreshPreview();AU.sfx('hover');});
ro.appendChild(t);tileCtx[i]=cv.getContext('2d');}}
function refreshPreview(){const C=CHARS[SEL.cursor];
$('pvName').innerHTML=C.name+' <span>'+C.en+(C.perfect?' · 真·隐藏':C.boss?' · 隐藏 BOSS':'')+'</span>';
$('pvName').style.color=C.boss?'#ffd166':C.pal.fx;
$('pvStyle').textContent=C.style+(C.agile?' · 空中冲刺':'');
const labels=['力量','速度','体力','射程'],el=$('pvStats');el.innerHTML='';
labels.forEach((lb,k)=>{const row=document.createElement('div');row.className='srow';
row.innerHTML='<label>'+lb+'</label><div class="bar"><i style="width:'+(C.stats[k]/5*100)+'%;background:linear-gradient(90deg,'+C.pal.fx+','+C.pal.fx2+')"></i></div>';el.appendChild(row);});
$('pvMoves').innerHTML='<b>U</b> '+C.u.name+' ｜ <b>I</b> '+(C.ex.shape==='gsword'?'真龙剑飞掷·击退':'EX·'+(C.ex.hits||2)+'连')+' <br><b>O</b> '+C.o.name+'（'+(C.o.dmg||110)+' 伤害·可取消） <br><b>P</b> '+C.sup.name+'（'+(C.sup.unblockable?'不可防·范围必中':'可防御')+'·9s 冷却）';
$('pvBio').textContent=C.bio;}
function refreshSelect(){
$('modeSingle').classList.toggle('on',G.mode==='single');
$('modeVersus').classList.toggle('on',G.mode==='versus');
$('modeTeam').classList.toggle('on',G.mode==='team');
$('modeGauntlet').classList.toggle('on',G.mode==='gauntlet');
$('modeTournament').classList.toggle('on',G.mode==='tournament');
$('tourRow').classList.toggle('hidden',G.mode!=='tournament');
$('sz8').classList.toggle('on',CFG.tourSize===8);$('sz16').classList.toggle('on',CFG.tourSize===16);
$('diffRow').classList.toggle('dim',G.mode==='versus');
for(let i=0;i<5;i++)$('diff'+i).classList.toggle('on',G.diff===i);
const ts=$('turboSel');ts.classList.toggle('on',G.turbo);ts.querySelector('i').textContent=G.turbo?'ON':'OFF';
const qs=$('qualSel');qs.querySelector('i').textContent=qualLabel();qs.classList.toggle('on',!QUAL.auto);
$('teamStrip').classList.toggle('hidden',G.mode!=='team');
$('selTitle').innerHTML=G.mode==='team'?'组建战队 <span>TEAM BATTLE · 各选 3 人</span>':G.mode==='gauntlet'?'选择闯关斗士 <span>GAUNTLET · 连战 11 关</span>':G.mode==='tournament'?'锦标赛 · 选择你的斗士 <span>TOURNAMENT · '+CFG.tourSize+' 人淘汰赛</span>':'选择斗士 <span>CHOOSE YOUR FIGHTER</span>';
for(let i=0;i<12;i++){const t=$('tile'+i);
const isP1=G.mode==='team'?SEL.team1.includes(i):SEL.p1===i;
const isP2=G.mode==='team'?SEL.team2.includes(i):(SEL.p2===i&&(G.mode==='versus'||SEL.l1));
t.classList.toggle('cur-p1',isP1);t.classList.toggle('cur-p2',isP2);
t.classList.toggle('locked',(SEL.p1===i&&SEL.l1)||(SEL.p2===i&&SEL.l2&&G.mode==='versus'));
const bossLocked=(i===BOSS||i===PERFECT)&&!G.bossUnlocked;
t.classList.toggle('locked-tile',bossLocked);t.classList.toggle('unlocked-boss',(i===BOSS||i===PERFECT)&&G.bossUnlocked);
const tg=$('tg'+i);tg.innerHTML='';
if(isP1)tg.innerHTML+='<em class="p1">P1</em>';
if(isP2)tg.innerHTML+=G.mode==='versus'?'<em class="p2">P2</em>':G.mode==='team'?'<em class="p2">P2</em>':'<em class="cpu">CPU</em>';}
if(G.mode==='team'){$('teamList1').textContent=SEL.team1.map(i=>CHARS[i].name).join(' → ')||'（点击选择）';
$('teamList2').textContent=SEL.team2.map(i=>CHARS[i].name).join(' → ')||'（点击选择）';}
$('selHint').innerHTML=G.mode==='team'?'依次为 <b style="color:#22e6ff">P1</b> 与 <b style="color:#ff2d78">P2</b> 各点选 3 名斗士 · 选满后点「开战」'
:G.mode==='gauntlet'?'连战 10 位觉醒者，先破创世神，再战 <b style="color:#ffd166">完全体·许文磊</b> · <span class="kbd">Enter</span> 开战'
:G.mode==='tournament'?'选定斗士后点「开战」生成 '+CFG.tourSize+' 人赛程 · 其余席位由 AI 补齐 · 未轮到你时可 <b style="color:#22e6ff">观战</b> 或 <b style="color:#ffb02e">跳过</b>'
:G.mode==='versus'?'P1：<span class="kbd">A/D</span>+ <span class="kbd">J</span> ｜ P2：<span class="kbd">←/→</span>+ <span class="kbd">1</span>（或小键盘）· 鼠标依次点击'
:'<span class="kbd">A/D</span> 选择 · <span class="kbd">J</span> 确认 · 双击前进＝冲刺，长按＝奔跑'+(G.bossUnlocked?'':' · <b style="color:#ff8a8a">两位许文磊需通关闯关解锁</b>');
refreshPreview();refreshStagePicker();}
function tileClick(i){
if((i===BOSS||i===PERFECT)&&!G.bossUnlocked){AU.sfx('deny');addToastLocked(i);return;}
if(G.mode==='team'){if(SEL.teamPick===1){SEL.team1.push(i);if(SEL.team1.length>=3)SEL.teamPick=2;}else SEL.team2.push(i);
AU.sfx(SEL.team1.length>=3&&SEL.team2.length>=3?'confirm':'select');SEL.cursor=i;refreshSelect();return;}
if(G.mode==='gauntlet'||G.mode==='single'||G.mode==='tournament'){SEL.p1=i;SEL.l1=true;SEL.p2=(i+1)%10;SEL.l2=true;AU.sfx('confirm');}
else{if(!SEL.l1){SEL.p1=i;SEL.l1=true;SEL.active=2;AU.sfx('confirm');}
else if(!SEL.l2){SEL.p2=i;SEL.l2=true;AU.sfx('confirm');}
else{SEL.l1=false;SEL.l2=false;SEL.p1=i;SEL.l1=true;SEL.active=2;AU.sfx('select');}}
SEL.cursor=i;refreshSelect();}
function sysToast(title,sub,color){const t=document.createElement('div');t.className='toast';if(color){t.style.borderColor=color;t.style.color=color;}
t.innerHTML=title+(sub?' <small>'+sub+'</small>':'');$('toasts').appendChild(t);
setTimeout(()=>{t.style.opacity='0';t.style.transition='opacity .5s';setTimeout(()=>t.remove(),500);},3000);}
function addToastLocked(i){const nm=i===PERFECT?'完全体·许文磊':'创世神·许文磊';
sysToast('🔒 '+nm+' 尚未解锁','通关「连战闯关」全部 11 关后，两位许文磊同时解锁','#ff8a8a');}
function launchFight(){
if((SEL.p1===BOSS||SEL.p1===PERFECT)&&!G.bossUnlocked){AU.sfx('deny');addToastLocked(SEL.p1);SEL.p1=0;SEL.cursor=0;SEL.l1=false;refreshSelect();return;}
if(G.mode==='versus'&&(SEL.p2===BOSS||SEL.p2===PERFECT)&&!G.bossUnlocked){AU.sfx('deny');addToastLocked(SEL.p2);SEL.p2=1;SEL.l2=false;refreshSelect();return;}
if(G.mode==='tournament'){buildTour(CFG.tourSize||8,SEL.p1);AU.sfx('confirm');setScreen('bracket');return;}
if(G.mode==='team'){while(SEL.team1.length<3)SEL.team1.push(pick([0,1,2,3,4,5,6,7,8,9]));
while(SEL.team2.length<3)SEL.team2.push(pick([0,1,2,3,4,5,6,7,8,9]));
G.teams=[SEL.team1.slice(),SEL.team2.slice()];G.teamIdx=[0,0];startMatch(G.teams[0][0],G.teams[1][0],{keepTeams:true});return;}
if(G.mode==='gauntlet'){G.gauntlet={stage:0,hero:SEL.p1};startMatch(SEL.p1,GAUNTLET[0],{keepGauntlet:true});return;}
if(!SEL.l1)SEL.l1=true;
if(G.mode==='single'){SEL.p2=(SEL.p1+1)%10;SEL.l2=true;}else if(!SEL.l2)SEL.l2=true;
startMatch(SEL.p1,SEL.p2);}
function pauseGame(v){if(G.screen!=='fight')return;G.paused=v;$('scrPause').classList.toggle('active',v);
$('btnPauseTop').textContent=v?'▶ 继续':'⏸ 暂停';AU.duck(v);if(v)AU.sfx('select');IN.press.length=0;}
function autoPause(){if(G.screen==='fight'&&!G.paused&&!G.guideOpen&&!G.storyOpen)pauseGame(true);}
function restartCurrent(){G.paused=false;$('scrPause').classList.remove('active');
if(G.watch){startWatchMatch(G.watch);return;}
if(G.mode==='tournament'&&TOUR.on){startMatch(G.f[0].char,G.f[1].char,{keepTour:true,stage:tourStageFor(TOUR.round)});return;}
startMatch(G.f[0].char,G.f[1].char,{keepGauntlet:!!G.gauntlet,keepTeams:!!G.teams});}
function openGuide(){if(G.screen==='fight'&&!G.paused)pauseGame(true);G.guideOpen=true;$('scrGuide').classList.add('active');AU.sfx('confirm');}
function closeGuide(){G.guideOpen=false;$('scrGuide').classList.remove('active');AU.sfx('select');}
function openStory(){if(G.screen==='fight'&&!G.paused)pauseGame(true);G.storyOpen=true;$('scrStory').classList.add('active');AU.sfx('confirm');}
function closeStory(){G.storyOpen=false;$('scrStory').classList.remove('active');AU.sfx('select');}
function openAch(){if(G.screen==='fight'&&!G.paused)pauseGame(true);
$('storyBody').innerHTML='<h4>成就殿堂 · '+ACHS.filter(a=>STATS.ach[a.id]).length+'/'+ACHS.length+'</h4><div class="ach-grid">'+
ACHS.map(a=>'<div class="ach'+(STATS.ach[a.id]?' got':'')+'"><div class="ic">'+a.ic+'</div><div><b>'+a.name+(STATS.ach[a.id]?' ✓':'')+'</b><small>'+a.desc+'</small></div></div>').join('')+'</div>';
document.querySelector('#scrStory .guide-head h2').innerHTML='成就殿堂 <span>HALL OF ACHIEVEMENTS</span>';
G.storyOpen=true;$('scrStory').classList.add('active');AU.sfx('confirm');}
function fillStory(){document.querySelector('#scrStory .guide-head h2').innerHTML='世界观 <span>DRAGON GENESIS · 龙皇创世录</span>';
$('storyBody').innerHTML=
'<h4>序章 · 龙形开天</h4><p>太初无光，唯有混沌翻涌。一条金龙自虚无中睁眼——他名 <span class="god">许文磊</span>。他以龙形劈开混沌：鳞化群山，息成江海，瞳中坠出双月。他又捏起一簇不肯熄灭的火，说：「要有热血。」于是人间有了拳，有了胜负，有了不肯低头的人。</p>'+
'<h4>第一章 · 霓虹纪元</h4><p>创世之后，许文磊封印神力，化作凡人行走于霓虹街头，留下十块 <span class="c">「觉醒石碑」</span>：能以拳意唤醒者，可得他一缕创世之力。</p>'+
'<p><span class="m">炎武</span>、<span class="c">雷牙</span>、<span class="c">苍岚</span>、<span class="c">玄霜</span>、<span class="m">绯樱</span>、<span class="c">铁罡</span>、<span class="m">夜枭</span>、<span class="c">白泽</span>、<span class="m">烬</span>、<span class="c">星璃</span>——十位觉醒者齐聚街头，为创世之力而战。</p>'+
'<h4>第二章 · 新的规矩</h4><p>创世神发现：若奥义可以无休止地倾泻，胜负便失去了意义。于是他立下三条新规——</p>'+
'<p><b>其一</b>：奥义之力用尽需 <span class="r">冷却九息</span>，且伤敌不再回力。<b>其二</b>：任何奥义都 <span class="g">可被防御、可被打断</span>，神明不再从背后偷袭。<b>其三</b>：在攻击及身前一刻侧身沉气者，可得 <span class="g">「精准防御」</span> 之赐，反夺其力。</p>'+
'<h4>终章 · 完全体降临</h4><p>当有人连破十关，封印彻底碎裂。王冠自虚空落定，真龙大剑出鞘，金龙盘旋周身——<span class="god">完全体·许文磊</span> 登场。他挥剑斩出大剑气，掷剑击退千军，自天而降一爆裂地；真奥义 <span class="god">「龙皇天临」</span> 发动时，真龙先行扑击，他持剑瞬击而至。</p>'+
'<p>但即便是神，也遵守自己立下的规矩：这一剑，挡得住。</p><p style="color:#ffd166">「让我看看，你们把我的火，烧成了什么样子。」——许文磊</p>';}
function updateSoundLabels(){$('btnSound').textContent=AU.on?'🔊 音效 ON':'🔇 已静音';
const pl=$('soundPauseLabel');pl.textContent=AU.on?'ON':'OFF';pl.classList.toggle('off',!AU.on);}
function updateTurboLabels(){G.turbo=!G.turbo;CFG.turbo=G.turbo;saveJSON('sf5_cfg',CFG);
const tl=$('turboPauseLabel');tl.textContent=G.turbo?'ON':'OFF';tl.classList.toggle('off',!G.turbo);
const ts=$('turboSel');ts.classList.toggle('on',G.turbo);ts.querySelector('i').textContent=G.turbo?'ON':'OFF';AU.sfx('select');}
function qualLabel(){return QUAL.auto?'自动·'+['低','中','高'][QUAL.level]:['低','中','高'][QUAL.level];}
function cycleQual(){const order=[-1,2,1,0];const cur=QUAL.auto?-1:QUAL.level;const next=order[(order.indexOf(cur)+1)%4];
if(next<0){QUAL.auto=true;}else{QUAL.auto=false;QUAL.level=next;}
CFG.qual=QUAL.auto?-1:QUAL.level;saveJSON('sf5_cfg',CFG);QUAL.hi=0;QUAL.lo=0;updateQualLabels();AU.sfx('select');}
function updateQualLabels(){const l=qualLabel();$('qualPauseLabel').textContent=l;
const qs=$('qualSel');qs.querySelector('i').textContent=l;qs.classList.toggle('on',!QUAL.auto);}
function togglePad(){CFG.p2pad=!CFG.p2pad;saveJSON('sf5_cfg',CFG);updatePadLabels();AU.sfx('select');}
function updatePadLabels(){const ps=$('padSel');if(ps){ps.classList.toggle('on',CFG.p2pad);ps.querySelector('i').textContent=CFG.p2pad?'ON':'OFF';}
const pl=$('padPauseLabel');if(pl){pl.textContent=CFG.p2pad?'ON':'OFF';pl.classList.toggle('off',!CFG.p2pad);}}
function buildStagePicker(){const g=$('stageGrid');if(!g)return;g.innerHTML='';
const mk=(label,sub,idx)=>{const b=document.createElement('button');b.className='stage-chip';b.innerHTML=label+' <i>'+sub+'</i>';
b.addEventListener('click',()=>{G.stageSel=idx;CFG.stage=idx;saveJSON('sf5_cfg',CFG);refreshStagePicker();AU.sfx('select');});g.appendChild(b);};
mk('随机','RANDOM',-1);STAGES.forEach((s,i)=>mk(s.name,s.en,i));refreshStagePicker();}
function refreshStagePicker(){const g=$('stageGrid');if(!g)return;
Array.prototype.forEach.call(g.children,(b,i)=>b.classList.toggle('on',(i-1)===G.stageSel));
$('stageName').textContent=G.stageSel<0?'每场随机地图':STAGES[G.stageSel].name+' · '+STAGES[G.stageSel].en;}
function wireGuideTabs(){const tab=$('gTab');if(!tab)return;
tab.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{
tab.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));
document.querySelectorAll('#scrGuide .g-pane').forEach(p=>p.classList.toggle('on',p.id===b.dataset.pane));AU.sfx('select');}));}
function buildCharMoves(){const el=$('charMv');if(!el)return;
el.innerHTML=CHARS.map(C=>{const sig=C.sig||{};
return '<div class="cm-card"><h4 style="color:'+C.pal.fx+'">'+C.name+'<span>'+C.en+' · '+C.style+'</span></h4><div class="l">'+
'<b>U</b> '+C.u.name+' · <b>I</b> EX'+(C.ex.hits>1?'×'+C.ex.hits:'')+' · <b>O</b> '+C.o.name+' <br>'+
'<b>P</b> '+C.sup.name+'（'+C.sup.hits+'×'+C.sup.dmg+(C.sup.unblockable?'·不可防':'')+'） <br>'+
'<b>前+L</b> '+(sig.cmd||'突进重击')+' · <b>后+L</b> '+(sig.aa||'对空升击')+' <br>'+
'<b>S+U</b> '+(sig.lowu||'下段武技')+' · <b>S+I</b> '+(sig.exlow||'EX下段')+' <br>'+
'<b>S+O</b> '+(sig.quake||'震地爆发')+' · <b>空U</b> '+(sig.airu||'空中武技')+' · <b>空O</b> '+(sig.dive||'俯冲坠击')+
'</div></div>';}).join('');}
function handleUIKey(e){const code=e.code;
if(code==='KeyM'){AU.setOn(!AU.on);return;}
if(G.guideOpen){if(code==='Escape'||code==='Enter'||code==='KeyH')closeGuide();return;}
if(G.storyOpen){if(code==='Escape'||code==='Enter')closeStory();return;}
const onBtn=document.activeElement&&document.activeElement.tagName==='BUTTON';
switch(G.screen){
case 'title':
if(code==='Enter'&&!onBtn){AU.sfx('confirm');setScreen('select');}
else if(code==='KeyH'||code==='Slash')openGuide();break;
case 'select':
if(code==='KeyA'||(G.mode!=='versus'&&code==='ArrowLeft')){SEL.cursor=(SEL.cursor+11)%12;if(G.mode!=='team'){SEL.p1=SEL.cursor;SEL.l1=false;}AU.sfx('select');refreshSelect();}
else if(code==='KeyD'||(G.mode!=='versus'&&code==='ArrowRight')){SEL.cursor=(SEL.cursor+1)%12;if(G.mode!=='team'){SEL.p1=SEL.cursor;SEL.l1=false;}AU.sfx('select');refreshSelect();}
else if(code==='KeyJ')tileClick(SEL.cursor);
else if(code==='ArrowLeft'&&G.mode==='versus'){if(!SEL.l2){SEL.p2=(SEL.p2+11)%12;AU.sfx('select');refreshSelect();}}
else if(code==='ArrowRight'&&G.mode==='versus'){if(!SEL.l2){SEL.p2=(SEL.p2+1)%12;AU.sfx('select');refreshSelect();}}
else if((code==='Digit1'||code==='Numpad1')&&G.mode==='versus'){if(!SEL.l2){SEL.l2=true;AU.sfx('confirm');refreshSelect();}}
else if(code==='Enter'&&!onBtn)launchFight();
else if(code==='Escape'){if(G.mode==='team'&&(SEL.team1.length||SEL.team2.length)){SEL.team1=[];SEL.team2=[];SEL.teamPick=1;refreshSelect();AU.sfx('select');}
else if(SEL.l1||SEL.l2){SEL.l1=SEL.l2=false;SEL.active=1;refreshSelect();AU.sfx('select');}
else setScreen('title');}
else if(code==='KeyH'||code==='Slash')openGuide();break;
case 'vs':if(code==='Enter'||code==='Escape'||code==='Space')G.vsT=0;break;
case 'bracket':
if(code==='Enter'&&!onBtn)bracketPrimary();
else if(code==='KeyV'){const w=tourNextWatchable();if(w)startWatchMatch(w);}
else if(code==='KeyS')tourSkipOthers();
else if(code==='Escape')quitTour();break;
case 'fight':
/* ★ 空格键 = 暂停 / 继续（Esc 同样可用） */
if(code==='Space'||code==='Escape'){if(code==='Escape'&&performance.now()-lastFsExit<260)return;pauseGame(!G.paused);}
else if(G.paused){if(code==='KeyR')restartCurrent();else if(code==='Enter'&&!onBtn)pauseGame(false);}
else if(code==='Enter'&&G.watch){skipWatch();}
else if(code==='KeyH'||code==='Slash')openGuide();break;
case 'victory':
if((code==='Enter'&&!onBtn)||code==='KeyR')victoryPrimary();
else if(code==='Escape')quitTour();break;}}
function wireUI(){const on=(id,fn)=>{const el=$(id);if(el)el.addEventListener('click',fn);};
document.querySelectorAll('button').forEach(b=>{b.addEventListener('pointerenter',()=>AU.sfx('hover'));b.addEventListener('click',()=>b.blur());});
on('btnStart',()=>{G.mode='single';AU.sfx('confirm');setScreen('select');});
on('btnTournament',()=>{G.mode='tournament';CFG.mode='tournament';saveJSON('sf5_cfg',CFG);AU.sfx('confirm');setScreen('select');});
on('btnGauntlet',()=>{G.mode='gauntlet';AU.sfx('confirm');setScreen('select');});
on('btnTeam',()=>{G.mode='team';SEL.team1=[];SEL.team2=[];SEL.teamPick=1;AU.sfx('confirm');setScreen('select');});
on('btnStory',()=>{fillStory();openStory();});
on('btnStoryTop',()=>{if(G.storyOpen)closeStory();else{fillStory();openStory();}});
on('btnAch',openAch);
on('btnAchTop',()=>{if(G.storyOpen)closeStory();else openAch();});
on('btnStoryClose',closeStory);
on('btnGuideTitle',openGuide);
on('btnGuideTop',()=>{if(G.guideOpen)closeGuide();else openGuide();});
on('btnGuideClose',closeGuide);
on('btnPauseTop',()=>{if(G.guideOpen)closeGuide();if(G.storyOpen)closeStory();pauseGame(!G.paused);});
on('btnSound',()=>{AU.unlock();AU.setOn(!AU.on);});
on('btnFull',()=>{AU.unlock();toggleFullscreen();});
['fullscreenchange','webkitfullscreenchange','mozfullscreenchange','MSFullscreenChange'].forEach(ev=>document.addEventListener(ev,onFsChange));
onFsChange();
on('btnSelBack',()=>{AU.sfx('select');setScreen('title');});
const setMode=m=>{G.mode=m;CFG.mode=m;saveJSON('sf5_cfg',CFG);SEL.l1=SEL.l2=false;SEL.active=1;
if(m==='team'){SEL.team1=[];SEL.team2=[];SEL.teamPick=1;}AU.sfx('select');refreshSelect();};
on('modeSingle',()=>setMode('single'));on('modeVersus',()=>setMode('versus'));on('modeTeam',()=>setMode('team'));
on('modeGauntlet',()=>setMode('gauntlet'));on('modeTournament',()=>setMode('tournament'));
on('sz8',()=>{CFG.tourSize=8;saveJSON('sf5_cfg',CFG);AU.sfx('select');refreshSelect();});
on('sz16',()=>{CFG.tourSize=16;saveJSON('sf5_cfg',CFG);AU.sfx('select');refreshSelect();});
for(let i=0;i<5;i++)on('diff'+i,()=>{G.diff=i;CFG.diff=i;saveJSON('sf5_cfg',CFG);AU.sfx('select');refreshSelect();});
on('turboSel',updateTurboLabels);on('qualSel',cycleQual);on('btnPauseQual',cycleQual);on('padSel',togglePad);on('btnPausePad',togglePad);
on('btnFight',launchFight);
const vs=$('scrVS');if(vs)vs.addEventListener('pointerdown',()=>{G.vsT=0;});
on('btnResume',()=>pauseGame(false));on('btnPauseGuide',openGuide);on('btnRestart',restartCurrent);
on('btnPauseTurbo',updateTurboLabels);on('btnPauseSound',()=>{AU.unlock();AU.setOn(!AU.on);});
on('btnQuit',()=>{AU.sfx('select');if(G.watch){G.watch=null;setScreen('bracket');}else setScreen('title');});
on('btnRematch',victoryPrimary);on('btnChange',victorySecondary);
on('btnMenu',()=>{AU.sfx('select');setScreen('title');});
on('btnBrNext',bracketPrimary);
on('btnBrWatch',()=>{const w=tourNextWatchable();if(w)startWatchMatch(w);});
on('btnBrSkip',tourSkipOthers);
on('btnBrBack',quitTour);on('btnBrMenu',quitTour);}
/* ================= loop ================= */
function resize(){const wrap=$('stageWrap'),aw=wrap.clientWidth,ah=wrap.clientHeight,s=Math.min(aw/W,ah/H);
$('stage').style.transform='translate(-50%,-50%) scale('+s+')';
const px=clamp((window.devicePixelRatio||1)*s,1,QUAL.level===0?1.25:1.75);G.px=px;
canvas.width=Math.round(W*px);canvas.height=Math.round(H*px);vignetteG=null;}
let last=performance.now(),acc=0,errCount=0;
function recoverFromError(err){errCount++;
try{G.cinema=null;G.freeze=null;G.hitstop=0;G.slow=0;
for(const f of G.f){if(!f)continue;
if(f.state==='thrown'||f.state==='throw'){f.state='idle';f.move=null;f.stun=0;f.y=0;f.vy=0;}
if(f.move&&!f.move.pose)f.move=null;
if(!isFinite(f.x)||!isFinite(f.y)){f.x=WORLD/2;f.y=0;f.vx=0;f.vy=0;}}
G.projectiles.length=0;}catch(e){}
if(errCount<=2){console.error('[SF] recovered:',err);try{sysToast('⚠ 已自动恢复','检测到异常判定，已重置当前动作（不会卡死）','#ffb02e');}catch(e){}}}
function logic(){G.frame++;
try{switch(G.screen){
case 'title':fightSim();break;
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
/* ============================================================
★ VER6.2 · 奥义通用扩展钩子（一次性注入，之后调奥义只改 data.js）
支持 sup 配置：unblockable / reach / box / cinemaDur / onTick / onHit
============================================================ */
(function(){
if(Fighter.prototype._sup62)return;Fighter.prototype._sup62=true;
/* ① startMove：读取 cinemaDur / unblockable / reach */
const _sm=Fighter.prototype.startMove;
Fighter.prototype.startMove=function(k){
 _sm.call(this,k);
 if(k==='super'&&this.state==='super'){
  const S=this.CH.sup;
  if(S.freezeDur&&G.freeze&&G.freeze.f===this)G.freeze.dur=S.freezeDur;
  if(S.unblockable){this._supUnblock=true;this._supReach=S.reach||300;}
  else{this._supUnblock=false;this._supReach=0;}}};
/* ② deliverSuper：应用自定义判定框 box */
const _ds=deliverSuper;
deliverSuper=function(f){_ds(f);
 const S=f.CH.sup;
 if(S.box&&f.move&&f.move.box)f.move.box=S.box.slice();};
/* ③ resolveHit：范围内无视防御 + 远距离瞬身贴近演出 */
const _rs=resolveHit;
resolveHit=function(att,def,m,px,py,isProj){
 if(m&&m.super&&!isProj&&att._supUnblock){
  m=Object.assign({},m,{unblockable:true});
  const dx=Math.abs(def.x-att.x);
  if(dx>(att._supReach||300)){if(!G.demo)addText(att.x,GROUND-150,'超出范围','#7d6ba3',14);return false;}
  if(dx>90){sparks(att.x,GROUND-60,att.pal.fx,8,6);
   att.x=clamp(def.x-(def.x>=att.x?1:-1)*64,70,WORLD-70);
   att.facing=def.x>att.x?1:-1;
   addTracer(att.x,GROUND-70,def.x,GROUND-70,att.pal.fx);AU.sfx('dash');}}
 return _rs(att,def,m,px,py,isProj);};
/* ④ cinemaStep：每帧回调 onTick（星空粒子雨 / 落点预警等自定义特效） */
const _cs=cinemaStep;
cinemaStep=function(){const c=G.cinema;_cs();
 if(c&&c.type==='super'&&G.cinema===c&&c.S&&c.S.onTick)c.S.onTick(c.att,c.def,c);};
/* ⑤ damage：每段命中回调 onHit（自定义命中特效） */
const _dm=damage;
damage=function(att,def,amt,opts){const hp0=def.hp;_dm(att,def,amt,opts);
 if(opts&&opts.superFin&&att.CH.sup&&att.CH.sup.onHit&&hp0>def.hp)att.CH.sup.onHit(att,def,opts);};
})();
/* ================= init ================= */
/* ===== VER6.3 · 对外特效桥接：data.js 自定义奥义只能经由 SFFX 访问引擎内部 ===== */
window.SFFX={G,WORLD,GROUND,clamp,lerp,rnd,pick,addP,addMark,addTracer,addRing,addPillar,addDust,addText,sparks,shake,AU};
buildBG();buildRoster();buildStagePicker();wireGuideTabs();buildCharMoves();wireUI();IN.init();
updateSoundLabels();updateQualLabels();updatePadLabels();fillStory();
const tl=$('turboPauseLabel');tl.textContent=G.turbo?'ON':'OFF';tl.classList.toggle('off',!G.turbo);
resize();addEventListener('resize',resize);
setScreen('title');requestAnimationFrame(frame);
})();