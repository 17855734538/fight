/* ================= render ================= */
const canvas=$('game'),ctx=canvas.getContext('2d');
/* V19 render-layer split: world/effects stay on #game, HUD goes above the WebGL 3D layer. */
const hudCanvas=$('hudCanvas'),hudCtx=hudCanvas?hudCanvas.getContext('2d'):ctx;
let _wtShakeX=0,_wtShakeY=0;
function updateCam(){if(!G.f||G.f.length<2){G.cam.x=lerp(G.cam.x,WORLD/2,.05);G.cam.z=lerp(G.cam.z,1,.05);return;}
const [a,b]=G.f;let tx=(a.x+b.x)/2,sep=Math.abs(a.x-b.x),tz=clamp(1280/(sep+560),.92,1.14);
if(G.phase==='ko'){tx=G.f[1-G.koWinner].x;tz=1.2;}
if(G.freeze){tx=G.freeze.f.x;tz=1.16;}
if(G.cinema&&G.cinema.type==='super'){const c=G.cinema;const ranged=['field','storm','barrage','summon','rain','rail','drum','bloom','ink','tide','gear','fate'].includes(c.arch);tx=ranged?(a.x+b.x)/2:c.att.x;tz=ranged?1.02:1.16;}
const half=W/(2*tz);tx=clamp(tx,half-80,WORLD-half+80);G.cam.x=lerp(G.cam.x,tx,.1);G.cam.z=lerp(G.cam.z,tz,.07);}
function worldTransform(c){const shx=G.shakeT>0?rnd(-G.shakeAmp,G.shakeAmp):0,shy=G.shakeT>0?rnd(-G.shakeAmp,G.shakeAmp):0;_wtShakeX=shx;_wtShakeY=shy;
c.translate(W/2+shx,430+shy);c.scale(G.cam.z,G.cam.z);c.translate(-G.cam.x,-430);}
function drawShadows(c){for(const f of G.f){const k=clamp(1+f.y/300,.4,1);c.globalAlpha=.32*k;c.fillStyle='#000';c.beginPath();c.ellipse(f.x,GROUND+7,34*k,7*k,0,0,7);c.fill();}c.globalAlpha=1;}
function drawReflections(c){if(QUAL.level<2)return;c.save();c.beginPath();c.rect(0,GROUND,WORLD,200);c.clip();c.translate(0,GROUND*1.45);c.scale(1,-.45);c.globalAlpha=.12;for(const f of G.f)drawFighter(c,f,GROUND,true);c.restore();c.globalAlpha=1;}
function drawScreenFX(c,now){
if(!vignetteG){vignetteG=c.createRadialGradient(W/2,H/2,H*.42,W/2,H/2,H*.85);vignetteG.addColorStop(0,'rgba(0,0,0,0)');vignetteG.addColorStop(1,'rgba(3,1,10,.55)');}
c.fillStyle=vignetteG;c.fillRect(0,0,W,H);
const cine=G.freeze||(G.cinema&&G.cinema.type==='super'?G.cinema:null);
if(cine){const f=G.freeze?G.freeze.f:G.cinema.att,prog=G.freeze?G.freeze.t/G.freeze.dur:1;
if(G.cinema&&G.cinema.type==='super'&&!G.freeze)drawCinemaBackdrop(c,f,prog);else{c.fillStyle='rgba(4,2,12,.78)';c.fillRect(0,0,W,H);}
c.save();worldTransform(c);glowDot(c,f.x,GROUND+f.y-60,180,f.pal.fx,.35);drawFighterScene(c,f,GROUND);c.restore();
const lines=QUAL.level===2?20:QUAL.level===1?12:6;c.save();c.globalAlpha=.13;c.strokeStyle='#fff';c.lineWidth=2;
for(let i=0;i<lines;i++){const ang=rnd(Math.PI*2),r1=rnd(240,420),r2=r1+rnd(120,300);c.beginPath();c.moveTo(W/2+Math.cos(ang)*r1,H/2+Math.sin(ang)*r1);c.lineTo(W/2+Math.cos(ang)*r2,H/2+Math.sin(ang)*r2);c.stroke();}c.restore();
c.globalAlpha=.12;c.font='900 380px '+FONT;c.textAlign='center';c.fillStyle=f.pal.fx;c.fillText(f.CH.kanji,W*.76,H*.72);c.globalAlpha=1;
c.globalAlpha=Math.min(1,prog*3);c.font='900 44px '+FONT;c.textAlign='left';c.fillStyle='#fff';c.shadowColor=f.pal.fx;c.shadowBlur=22;c.fillText(f.CH.sup.name,70,H-96);c.shadowBlur=0;
c.font='900 15px '+FONT;c.fillStyle=f.pal.fx;c.fillText(f.CH.boss?'TRUE GENESIS ART · 创世真奥义':'SUPER ART · 超必杀奥义',72,H-66);
if(G.freeze){c.font='900 16px '+FONT;c.fillStyle=f.CH.sup.unblockable?'#ff8a8a':'#3bff9e';c.textAlign='right';
c.fillText(f.CH.sup.unblockable?'⚠ 不可防御 · 范围内必中':'可防御 · 按住后方向 / 命中前轻点 = 精准防御',W-70,H-66);}c.globalAlpha=1;}
if(G.flash>0){c.globalAlpha=Math.min(.8,G.flash);c.fillStyle=G.flashColor;c.fillRect(0,0,W,H);c.globalAlpha=1;}}
function skewRect(c,x,y,w,h,sk){c.beginPath();c.moveTo(x+sk,y);c.lineTo(x+w,y);c.lineTo(x+w-sk,y+h);c.lineTo(x,y+h);c.closePath();}
/* 负面/增益状态标签（经典 / 卡通 / 赛博 三套 HUD 共用） */
function mechTags(f){const tags=[];
 if(typeof galMechTags==='function'){const _gt=galMechTags(f);if(_gt&&_gt.length)tags.push(..._gt);}
 if(f.rootT>0)tags.push(['禁足 '+Math.ceil(f.rootT/60)+'s','#3bff9e']);
 if(f.rootN>0&&f.rootT<=0)tags.push(['缠绕 '+f.rootN+'/3','#3bff9e']);
 if(f.chillT>0)tags.push(['冰缓 '+Math.ceil(f.chillT/60)+'s','#8fd0ff']);
 if(f.inkT>0)tags.push(['墨染 '+Math.ceil(f.inkT/60)+'s','#c8c2b2']);
 if(f.verdict>0)tags.push(['罪印 '+f.verdict+'/3','#ff3b3b']);
 if(f.magT>0)tags.push(['磁极','#ff2d78']);
 if(f.burnT>0)tags.push(['灼烧 '+(f.burnN||1)+'/3','#ff7a1f']);
 if(f.timeStopT>0)tags.push(['时停 '+Math.ceil(f.timeStopT/60)+'s','#8ffff0']);
 if(f.route&&f.route.length>=2)tags.push(['连携 '+f.route.length+'/3','#ffd166']);
 if(f.shura)tags.push(['修罗形态','#ff2d4d']);
 if(f.mountT>0)tags.push(['骑虎加速/减伤','#ffd166']);
 if(f.PS&&f.PS.wine&&(f.wineLv||0)>=1)tags.push([(f.wineForm?'真龙帝形态':(f.wineLv>=2?'两酒·吞江已解锁':'一酒·醉境全开')),'#3bff9e']);
 if(f.PS&&f.PS.tiance){if(f.tianceCharge||(f.tianceN||0)>=4)tags.push(['玄甲军令·冲锋就绪','#ffd166']);else if((f.tianceN||0)>0)tags.push(['军令 '+f.tianceN+'/4','#ffd166']);}
 if(f.PS&&f.PS.form)tags.push([f.form==='kun'?'鲲':'鹏','#3fd0ff']);
 if(f.PS&&f.PS.divine&&divTier(f)>0)tags.push(['神威 '+divTier(f)+'段','#ffd166']);
 if(f.bombs&&f.bombs.length)tags.push(['炸弹 ×'+f.bombs.length,'#ff7a1f']);
 return tags;}
/* 机制摘要：供卡通 / 赛博 HUD 的独立状态卡使用（与经典 HUD 的 drawMechGauge 解耦，互不重叠） */
function mechSummary(f){const mech=f.CH.mech,w=f.CH.weapon;
 if(typeof galMechSummary==='function'){const gs=galMechSummary(f);if(gs)return gs;}
 if(w==='football'&&mech)return {name:mech.name,text:'球王能量 '+Math.floor(f.meter)+'%'+(f.meter>=100?' · 下+O 世界进球先生':''),color:f.meter>=100?'#ffd166':f.pal.fx,kind:'bar',val:f.meter,max:100};
 if(w==='dragonheir'&&mech){const aw=(f.wlAwake||0)>0;return {name:mech.name,text:aw?('真龙觉醒 '+Math.ceil(f.wlAwake/60)+'s'):('龙魂 '+Math.round(f.wlSoul||0)+'%'),color:aw?'#ffd166':'#d8c0ff',kind:'dots',val:aw?3:Math.floor((f.wlSoul||0)/100*3+1e-6),max:3};}
 if(!mech)return null;
 switch(mech.id){
  case 'wine':{const lv=f.wineLv||0;return {name:mech.name,text:'酒意 '+lv+'/3 · '+(f.wineForm?'真龙帝形态':lv>=2?'吞江已解锁':lv>=1?'醉境全开':'饮酒'),color:lv>=3?'#ff4d6d':lv>=2?'#ffd166':lv>=1?'#ffe066':'#7d6ba3',kind:'dots',val:lv,max:3,colorOn:lv>=3?'#ff4d6d':lv>=2?'#ffd166':'#ffb02e'};}
  case 'tiance':{const n=f.tianceN||0;return {name:mech.name,text:'玄甲军令 '+n+'/4'+(f.tianceCharge||n>=4?' · 冲锋就绪':''),color:(f.tianceCharge||n>=4)?'#ffd166':(n>0?'#ffe066':'#7d6ba3'),kind:'dots',val:n,max:4,colorOn:'#ffd166'};}
  case 'ink':case 'mirror':{const max=mech.max,val=mech.id==='ink'?f.ink:f.mirror;return {name:mech.name,text:mech.name+' '+val+'/'+max,color:val>=max?'#ff3b3b':f.pal.fx,kind:'dots',val,max};}
  case 'beat':{const ph=G.frame%30,on=ph<=6||ph>=24;return {name:mech.name,text:'节拍 · '+(on?'ON!':'等待'),color:on?'#ffb02e':'#7d6ba3',kind:'none'};}
  case 'tide':{const fl=f.tide==='flood';return {name:mech.name,text:'潮汐 · '+(fl?'涨潮':'退潮')+' '+Math.ceil((f.tideT||0)/60)+'s',color:fl?'#3fd0ff':'#8ff2ff',kind:'none'};}
  case 'turret':return {name:mech.name,text:'机关兽 · '+(f.turret?Math.ceil(f.turret.t/60)+'s':'待命'),color:f.turret?f.pal.fx:'#7d6ba3',kind:'none'};
  case 'dice':return {name:mech.name,text:'命运骰 · '+(f.roll?'🎲 '+f.roll:'待掷'),color:f.roll===6?'#ffd166':f.roll===1?'#ff5a5a':'#b9a8d6',kind:'none'};
  case 'echo':return {name:mech.name,text:'残影 · '+(f.echo?'发动':'待命'),color:f.echo?f.pal.fx:'#7d6ba3',kind:'none'};
  case 'burn':return {name:mech.name,text:'灼烧 · 命中叠加',color:'#ff7a1f',kind:'none'};
  case 'chrono':return {name:mech.name,text:'时之砂 '+Math.round(f.sand||0)+'%'+(f.rewound?'':' · 回溯'),color:(f.sand||0)>=100?f.pal.fx2:'#7d6ba3',kind:'bar',val:f.sand||0,max:100};
  case 'tiger':return {name:mech.name,text:f.mountT>0?('骑虎 '+Math.ceil(f.mountT/60)+'s · 加速/流血'):('虎意 '+(f.tigerN||0)+'/3'),color:f.mountT>0?'#ffd166':'#d8c8ff',kind:f.mountT>0?'none':'dots',val:f.tigerN||0,max:3};
  case 'moon':return {name:mech.name,text:'满月箭 · '+(f.arrowN||0)+'/3'+(f.fullMoon?' · 满月':''),color:f.fullMoon?'#ffe07a':'#7d6ba3',kind:'dots',val:f.arrowN||0,max:3};
  case 'shield':return {name:mech.name,text:'盾反 · '+(f.counterT>0?'反击!':'待命'),color:f.counterT>0?f.pal.fx:'#7d6ba3',kind:'none'};
  case 'bomb':return {name:mech.name,text:'炸弹 · '+((f.bombs&&f.bombs.length)||0)+'/3',color:(f.bombs&&f.bombs.length)?f.pal.fx:'#7d6ba3',kind:'none'};
  case 'shura':{const n=(G.combo[f.id]&&G.combo[f.id].n)||0;return {name:mech.name,text:'杀意 +'+Math.round(Math.min(.5,n*.03)*100)+'%'+(f.shura?' · 修罗形态':''),color:f.shura?'#ff2d4d':'#b9a8d6',kind:'none'};}
  case 'form':{const k=f.form==='kun';return {name:mech.name,text:'化形 · '+(k?'鲲（减伤/吸血）':'鹏（加速/追踪）'),color:k?'#3fd0ff':'#d8fbff',kind:'none'};}
  case 'divine':{const tier=divTier(f);return {name:mech.name,text:'神威 '+Math.round(f.divine||0)+'/300 · '+(tier?tier+'段':'未觉醒'),color:tier>0?'#ffd166':'#7d6ba3',kind:'bar',val:f.divine||0,max:300};}
  default:return {name:mech.name,text:mech.name+(mech.id==='polarity'?' · 磁轨':mech.id==='root'?' · 缠绕':mech.id==='verdict'?' · 罪印':''),color:f.pal.fx,kind:'none'};
 }
}
function drawMechGauge(c,f,i){
const left=i===0,bx=left?44:W-44;c.textAlign=left?'left':'right';
const mech=f.CH.mech;let y=100;
 if(f.CH.weapon==='football'&&mech){c.font='900 10px '+FONT;c.fillStyle='#7d6ba3';c.fillText(mech.name,left?bx:bx,y);
  const bw2=86,bx2=left?bx+84:bx-84-86;c.fillStyle='rgba(8,4,16,.72)';c.fillRect(bx2,y-10,bw2,8);const mr=clamp(f.meter/100,0,1);c.fillStyle=f.meter>=100?'#ffd166':f.pal.fx;c.fillRect(bx2,y-10,bw2*mr,8);
  cr7DrawBall(c,left?bx+72:bx-72,y-5,7,G.frame*.04);
  if(f.meter>=100){c.globalAlpha=.6+.4*Math.sin(G.frame*.25);c.fillStyle='#ffd166';c.fillText('下+O 世界进球先生',left?bx+bw2+92:bx-bw2-92,y);c.globalAlpha=1;}
  return;}
 if(f.CH.weapon==='dragonheir'&&mech){const awake=(f.wlAwake||0)>0;
  c.font='900 10px '+FONT;c.fillStyle=awake?'#ffd166':'#d8c0ff';
  c.fillText(awake?('真龙觉醒 '+Math.ceil(f.wlAwake/60)+'s'):('龙魂 '+Math.round(f.wlSoul||0)+'%'),left?bx:bx,y);
  const bw2=86,bx2=left?bx+84:bx-84-86;c.fillStyle='rgba(8,4,16,.72)';c.fillRect(bx2,y-10,bw2,8);
  const sr=clamp((f.wlSoul||0)/100,0,1);const sg2=c.createLinearGradient(bx2,0,bx2+bw2,0);sg2.addColorStop(0,f.pal.fx);sg2.addColorStop(1,f.pal.fx2);
  c.fillStyle=sg2;c.fillRect(bx2,y-10,bw2*sr,8);
  for(let k=0;k<3;k++){const px=left?bx2+bw2+16+k*12:bx2-16-k*12;c.beginPath();c.arc(px,y-6,3.8,0,7);
   if(awake||(f.wlSoul||0)>=100*(k+1)/3){c.fillStyle=awake?'#fff3c8':f.pal.fx2;c.fill();}else{c.strokeStyle='#6a4a8a';c.lineWidth=1.2;c.stroke();}}
  if(awake){c.globalAlpha=.6+.4*Math.sin(G.frame*.25);c.fillStyle='#ffd166';c.fillText('龙 · 强化中',left?bx+bw2+58:bx-bw2-58,y);c.globalAlpha=1;}
  else if(f.meter>=100&&f.meterLock<=0){c.globalAlpha=.6+.4*Math.sin(G.frame*.25);c.fillStyle='#ffd166';c.fillText('下+P 中华之龙',left?bx+bw2+58:bx-bw2-58,y);c.globalAlpha=1;}
  return;}
 if(typeof galMechGauge==='function'&&galMechGauge(c,f,left,bx,y)){y+=2;}else if(mech){
if(mech.id==='ink'||mech.id==='mirror'){const max=mech.max,val=mech.id==='ink'?f.ink:f.mirror;
c.font='900 10px '+FONT;c.fillStyle='#7d6ba3';c.fillText(mech.name,left?bx:bx,y);
for(let k=0;k<max;k++){const px=left?bx+42+k*13:bx-42-k*13;
c.beginPath();c.arc(px,y-4,4.5,0,7);
if(k<val){c.fillStyle=val>=max?'#ff3b3b':f.pal.fx;c.fill();}else{c.strokeStyle='#4a3180';c.lineWidth=1.2;c.stroke();}}}
 else if(mech.id==='beat'){const ph=G.frame%30,on=ph<=6||ph>=24;const px=left?bx+52:bx-52;
 c.font='900 10px '+FONT;c.fillStyle='#7d6ba3';c.fillText('节拍',left?bx:bx,y);
 c.beginPath();c.arc(px,y-4,on?9:6,0,7);c.strokeStyle=on?'#ffb02e':'#4a3180';c.lineWidth=on?3:1.5;c.stroke();
 if(on){c.globalAlpha=.5;c.fillStyle='#ffb02e';c.beginPath();c.arc(px,y-4,5,0,7);c.fill();c.globalAlpha=1;}}
 else if(mech.id==='tide'){const fl=f.tide==='flood';c.font='900 10px '+FONT;c.fillStyle=fl?'#3fd0ff':'#8ff2ff';c.fillText('潮汐 · '+(fl?'涨潮':'退潮')+' '+Math.ceil((f.tideT||0)/60)+'s',left?bx:bx,y);}
 else if(mech.id==='turret'){c.font='900 10px '+FONT;c.fillStyle=f.turret?f.pal.fx:'#7d6ba3';c.fillText('机关兽 · '+(f.turret?Math.ceil(f.turret.t/60)+'s':'待命'),left?bx:bx,y);}
 else if(mech.id==='dice'){c.font='900 10px '+FONT;c.fillStyle=f.roll===6?'#ffd166':f.roll===1?'#ff5a5a':'#b9a8d6';c.fillText('命运骰 · '+(f.roll?'🎲 '+f.roll:'待掷'),left?bx:bx,y);}
 else if(mech.id==='echo'){c.font='900 10px '+FONT;c.fillStyle=f.echo?f.pal.fx:'#7d6ba3';c.fillText('残影 · '+(f.echo?'发动':'待命'),left?bx:bx,y);}
 else if(mech.id==='burn'){c.font='900 10px '+FONT;c.fillStyle='#ff7a1f';c.fillText('灼烧 · 命中叠加',left?bx:bx,y);}
 else if(mech.id==='chrono'){const full=(f.sand||0)>=100;c.font='900 10px '+FONT;c.fillStyle=full?f.pal.fx2:'#7d6ba3';c.fillText('时之砂 '+Math.round(f.sand||0)+'%'+(f.rewound?'':' · 回溯'),left?bx:bx,y);
  const bw=54,px=left?bx:bx-bw;c.fillStyle='rgba(8,4,16,.85)';c.fillRect(px,y+4,bw,4);c.fillStyle=full?f.pal.fx2:f.pal.fx;c.fillRect(px,y+4,bw*clamp((f.sand||0)/100,0,1),4);y+=8;}
 else if(mech.id==='wine'){const lv=f.wineLv||0;c.font='900 10px '+FONT;c.fillStyle=lv>=3?'#ffd166':lv>=2?'#3bff9e':lv>=1?'#ffe066':'#7d6ba3';
  c.fillText('酒意 '+lv+'/3 · '+(lv>=3?'真龙帝形态':lv>=2?'醉龙·吞江':lv>=1?'醉境全开':'饮酒'),left?bx:bx,y);
  for(let k=0;k<3;k++){const px=left?bx+104+k*13:bx-104-k*13;c.beginPath();c.arc(px,y-4,4.5,0,7);if(k<lv){c.fillStyle=lv>=3?'#ff4d6d':lv>=2?'#ffd166':'#ffb02e';c.fill();}else{c.strokeStyle='#4a3180';c.lineWidth=1.2;c.stroke();}}}
 else if(mech.id==='tiance'){const n=f.tianceN||0,full=n>=4||f.tianceCharge;c.font='900 10px '+FONT;c.fillStyle=full?'#ffd166':(n>0?'#ffe066':'#7d6ba3');
  c.fillText('玄甲军令 '+n+'/4'+(full?' · 冲锋就绪':' · 增伤'+n*4+'%'),left?bx:bx,y);
  for(let k=0;k<4;k++){const px=left?bx+118+k*12:bx-118-k*12;c.beginPath();c.arc(px,y-4,4.2,0,7);if(k<n||full){c.fillStyle=full?'#ffd166':'#ffb02e';c.fill();}else{c.strokeStyle='#4a3180';c.lineWidth=1.2;c.stroke();}}}
 else if(mech.id==='tiger'){c.font='900 10px '+FONT;c.fillStyle=f.mountT>0?'#ffd166':'#d8c8ff';c.fillText(f.mountT>0?('骑虎 · '+Math.ceil(f.mountT/60)+'s'):('虎意 · '+(f.tigerN||0)+'/3'),left?bx:bx,y);}
 else if(mech.id==='moon'){c.font='900 10px '+FONT;c.fillStyle=f.fullMoon?'#ffe07a':'#7d6ba3';c.fillText('满月箭 · '+(f.arrowN||0)+'/3',left?bx:bx,y);}
 else if(mech.id==='shield'){c.font='900 10px '+FONT;c.fillStyle=f.counterT>0?f.pal.fx:'#7d6ba3';c.fillText('盾反 · '+(f.counterT>0?'反击!':'待命'),left?bx:bx,y);}
 else if(mech.id==='bomb'){c.font='900 10px '+FONT;c.fillStyle=(f.bombs&&f.bombs.length)?f.pal.fx:'#7d6ba3';c.fillText('炸弹 · '+((f.bombs&&f.bombs.length)||0)+'/3',left?bx:bx,y);}
 else if(mech.id==='shura'){const n=(G.combo[f.id]&&G.combo[f.id].n)||0;c.font='900 10px '+FONT;c.fillStyle=f.shura?'#ff2d4d':'#b9a8d6';c.fillText('杀意 +'+Math.round(Math.min(.5,n*.03)*100)+'%'+(f.shura?' · 修罗':''),left?bx:bx,y);}
 else if(mech.id==='form'){const k=f.form==='kun';c.font='900 10px '+FONT;c.fillStyle=k?'#3fd0ff':'#d8fbff';c.fillText('化形 · '+(k?'鲲（减伤/吸血）':'鹏（加速/追踪）'),left?bx:bx,y);}
 else if(mech.id==='divine'){const tier=divTier(f);c.font='900 10px '+FONT;c.fillStyle=tier>0?'#ffd166':'#7d6ba3';c.fillText('神威 '+Math.round(f.divine||0)+'/300 · '+(tier?tier+'段':'未觉醒'),left?bx:bx,y);
  const bw=54,px=left?bx:bx-bw;c.fillStyle='rgba(8,4,16,.85)';c.fillRect(px,y+4,bw,4);c.fillStyle='#ffd166';c.fillRect(px,y+4,bw*clamp((f.divine||0)/300,0,1),4);y+=8;}
 else{c.font='900 10px '+FONT;c.fillStyle=f.pal.fx;c.fillText(mech.name+(mech.id==='polarity'?' · 磁轨':mech.id==='root'?' · 缠绕':mech.id==='verdict'?' · 罪印':''),left?bx:bx,y);}
 y+=16;}
const tags=mechTags(f);
tags.forEach((t,k)=>{c.font='900 11px '+FONT;c.fillStyle=t[1];c.fillText(t[0],left?bx:bx,y+k*14);});}
/* ================= 第二套对战 UI：卡通风（粗描边 / 亮色糖果色 / 漫画星星） ================= */
function cartoonTxt(c,txt,x,y,fill,size,align){c.font='900 '+size+'px '+FONT;c.textAlign=align||'center';c.lineJoin='round';c.strokeStyle='#1c1029';c.lineWidth=Math.max(3,size*.15);c.strokeText(txt,x,y);c.fillStyle=fill;c.fillText(txt,x,y);}
/* ================= 第二套对战 UI：卡通风（粗描边 / 亮色糖果色 / 漫画星星） ================= */
function cartoonTxt(c,txt,x,y,fill,size,align){c.font='900 '+size+'px '+FONT;c.textAlign=align||'center';c.lineJoin='round';c.strokeStyle='#1c1029';c.lineWidth=Math.max(3,size*.15);c.strokeText(txt,x,y);c.fillStyle=fill;c.fillText(txt,x,y);}
function drawCartoonHUD(c){const dark='#1c1029';
 /* —— 状态卡尺寸先算好，避免与能量条/连击框/队员点重叠 —— */
 let cardBottom=118;
 for(let i=0;i<2;i++){const f=G.f[i],left=i===0,bx=left?34:W-34-440,by=36,bw=440,bh=28,ratio=clamp(f.hp/f.maxHp,0,1),ghost=clamp(f.ghostHp/f.maxHp,0,1);
  /* 名字牌 + 段位徽章 */
  const nc=left?'#2ad4ff':'#ff4d88';rr(c,bx,8,236,24,12);c.fillStyle=nc;c.fill();c.lineWidth=3;c.strokeStyle=dark;c.stroke();
  c.font='900 14px '+FONT;c.textAlign='left';c.fillStyle='#1c1029';c.fillText((G.watch?(left?'AI·A':'AI·B'):(left?'P1':'P2'))+' · '+f.CH.name,bx+12,25);
  const tier=TIER_OF[f.char]||'brave',TI=TIER_INFO[tier];
  rr(c,bx+244,10,88,21,10);c.fillStyle=TI.col;c.fill();c.lineWidth=2.5;c.strokeStyle=dark;c.stroke();
  c.font='900 11px '+FONT;c.fillStyle='#1c1029';c.textAlign='center';c.fillText(TI.name,bx+288,25);
  /* 体力条 */
  rr(c,bx-4,by-4,bw+8,bh+8,18);c.fillStyle='#fff4dc';c.fill();c.lineWidth=4;c.strokeStyle=dark;c.stroke();
  const gx=left?bx:bx+bw*(1-ghost);if(ghost>0){rr(c,gx,by,Math.max(4,bw*ghost),bh,12);c.fillStyle='#ff9eb5';c.fill();}
  const hpCol=ratio>.5?(left?'#4ef06a':'#3ce8b8'):ratio>.25?'#ffc53d':'#ff5b4d';
  if(ratio>0){const rw=Math.max(10,bw*ratio),rx=left?bx:bx+bw-rw;rr(c,rx,by,rw,bh,12);c.fillStyle=hpCol;c.fill();
   rr(c,rx+3,by+3,Math.max(2,rw-6),8,5);c.fillStyle='rgba(255,255,255,.55)';c.fill();}
  cartoonTxt(c,Math.ceil(ratio*100)+'%',bx+bw/2,by+21,'#ffffff',16,'center');
  /* 斗气格（6 颗糖果豆） */
  for(let k=0;k<6;k++){const cx=left?bx+14+k*30:bx+bw-14-k*30,cy=by+bh+14;rr(c,cx-11,cy,22,9,4);c.fillStyle=f.drive>=100*(k+1)?'#ffb02e':'#4a3a66';c.fill();c.lineWidth=2;c.strokeStyle=dark;c.stroke();}
  /* 奥义条（能量胶囊，标签放进条内，不再与下方状态卡相撞） */
  const my=96,mw=260,mx=left?bx:bx+bw-mw;
  rr(c,mx-3,my-3,mw+6,20,10);c.fillStyle='#fff4dc';c.fill();c.lineWidth=3;c.strokeStyle=dark;c.stroke();
  const mr=clamp(f.meter/100,0,1);if(mr>0){rr(c,mx,my,Math.max(8,mw*mr),14,7);c.fillStyle=f.meterLock>0?'#9a8ab8':'#a855ff';c.fill();}
  cartoonTxt(c,'⚡'+(f.meterLock>0?('冷却 '+Math.ceil(f.meterLock/60)+'s'):(f.meter>=100?'超必杀 MAX!':'超必杀 '+Math.floor(f.meter)+'%')),mx+mw/2,my+11,f.meter>=100?'#fff2b0':'#ffffff',11,'center');
  /* —— 机制 + 状态独立卡片（自动高度，双列排布，超限折叠） —— */
  const ms=mechSummary(f),tags=mechTags(f),shown=tags.slice(0,8);
  if(ms||shown.length){
   const cardX=left?36:W-36-256,cardY=122,cardW=256,rows=Math.ceil(shown.length/2);
   const cardH=(ms?22:4)+(rows?rows*15+4:0)+6;
   rr(c,cardX,cardY,cardW,cardH,10);c.fillStyle='rgba(255,248,226,.94)';c.fill();c.lineWidth=2.5;c.strokeStyle=dark;c.stroke();
   let yy=cardY+15;
   if(ms){c.font='900 11px '+FONT;c.textAlign='left';c.fillStyle='#1c1029';c.fillText(ms.text,cardX+10,yy);
    if(ms.kind==='dots'){const n=ms.max||3;for(let k=0;k<n;k++){const px=cardX+cardW-14-(n-1-k)*14;c.beginPath();c.arc(px,yy-4,4.4,0,7);if(k<Math.floor(ms.val||0)){c.fillStyle=ms.colorOn||ms.color||f.pal.fx;c.fill();}else{c.strokeStyle='#4a3180';c.lineWidth=1.2;c.stroke();}if(k<Math.floor(ms.val||0)){c.lineWidth=1.6;c.strokeStyle=dark;c.stroke();}}}
    else if(ms.kind==='bar'){const bw2=60,bx2=cardX+cardW-bw2-10;c.fillStyle='#e6d6b8';c.fillRect(bx2,yy-9,bw2,6);c.fillStyle=ms.color||f.pal.fx;c.fillRect(bx2,yy-9,bw2*clamp((ms.val||0)/(ms.max||100),0,1),6);c.lineWidth=1;c.strokeStyle=dark;c.strokeRect(bx2,yy-9,bw2,6);}
    yy+=17;}
   for(let k=0;k<shown.length;k++){const r=Math.floor(k/2),col=k%2,tx=cardX+8+col*122,ty=cardY+(ms?30:14)+r*15;
    let lab=String(shown[k][0]);if(lab.length>12)lab=lab.slice(0,11)+'…';
    rr(c,tx,ty-10,118,13,6);c.fillStyle=shown[k][1];c.fill();c.lineWidth=1.5;c.strokeStyle=dark;c.stroke();
    c.font='900 9px '+FONT;c.textAlign='left';c.fillStyle='#1c1029';c.fillText(lab,tx+6,ty);}
   if(tags.length>8){c.font='900 9px '+FONT;c.fillStyle=dark;c.textAlign='right';c.fillText('+'+(tags.length-8),cardX+cardW-8,cardY+cardH-3);}
   cardBottom=Math.max(cardBottom,cardY+cardH);
  }
  /* 3v3 队员点：放在状态卡下方，不再被卡片遮住 */
  if(isTeamBattle())for(let k=0;k<3;k++){const px2=left?bx+10+k*18:bx+bw-10-k*18,py2=cardBottom+16;c.beginPath();c.arc(px2,py2,6,0,7);c.fillStyle=k<G.teamIdx[i]?'#6a5a88':f.pal.fx;c.fill();c.lineWidth=2;c.strokeStyle=dark;c.stroke();}
 }
 /* 中央漫画爆炸星计时器 */
 c.save();c.translate(640,50);c.beginPath();const spikes=12;
 for(let k=0;k<spikes*2;k++){const a=k*Math.PI/spikes,r=k%2?38:60;c.lineTo(Math.cos(a)*r,Math.sin(a)*r);}
 c.closePath();c.fillStyle=G.timer<=10?'#ff5b4d':'#ffd83b';c.fill();c.lineWidth=4;c.strokeStyle=dark;c.stroke();c.restore();
 let cv=String(Math.max(0,G.timer));if(G.training)cv='∞';else if(G.ta)cv=String(Math.ceil(G.ta.t/60));else if(G.surv)cv='W'+G.surv.wave;
 cartoonTxt(c,cv,640,61,'#1c1029',34,'center');
 rr(c,566,112,148,22,11);c.fillStyle='#fff4dc';c.fill();c.lineWidth=3;c.strokeStyle=dark;c.stroke();
 c.font='900 11px '+FONT;c.textAlign='center';c.fillStyle=dark;
 const fl=isTeamBattle()?'3v3 · 每小局 BO1':G.gauntlet?('闯关 '+(G.gauntlet.stage+1)+'/'+GAUNTLET.length):G.training?'修行道场':'三局两胜';
 c.fillText(fl,640,127);
 /* 连击漫画框：下移到状态卡下方，避免与状态文字重叠 */
 for(let i=0;i<2;i++){const cb=G.combo[i];if(cb.t>0&&cb.n>=2){const x=i===0?124:W-124;const alpha=Math.min(1,cb.t/20);
  c.save();c.globalAlpha=alpha;c.translate(x,300);c.rotate(i===0?-.12:.12);
  c.beginPath();for(let k=0;k<20;k++){const a=k*Math.PI/10,r=k%2?52:66;c.lineTo(Math.cos(a)*r,Math.sin(a)*r);}c.closePath();
  c.fillStyle='#ffd83b';c.fill();c.lineWidth=3.5;c.strokeStyle=dark;c.stroke();
  cartoonTxt(c,String(cb.n),0,12,G.f[i].pal.fx,44,'center');
  rr(c,-44,36,88,22,10);c.fillStyle='#ff4d88';c.fill();c.stroke();
  cartoonTxt(c,'HITS!',0,52,'#ffffff',13,'center');c.restore();}
 }
 if(G.mod.list.length){rr(c,330,686,620,24,12);c.fillStyle='rgba(28,16,41,.85)';c.fill();cartoonTxt(c,G.mod.list.map(m=>m.ic+m.name).join(' · '),640,703,'#ff97c1',13,'center');}
 if(G.watch)cartoonTxt(c,'👁 观战 · '+tourRoundName(G.watch.r),640,703,'#22e6ff',14,'center');
}
/* ================= 第三套对战 UI：赛博朋克 CYBERPUNK（霓虹描边 / 斜切面板 / 扫描线 / 数字故障感） ================= */
function cyberPanel(c,x,y,w,h,cut,fill,stroke,lw){c.beginPath();c.moveTo(x+cut,y);c.lineTo(x+w,y);c.lineTo(x+w,y+h-cut);c.lineTo(x+w-cut,y+h);c.lineTo(x,y+h);c.lineTo(x,y+cut);c.closePath();c.fillStyle=fill;c.fill();c.lineWidth=lw||1.6;c.strokeStyle=stroke;c.stroke();}
function cyberTxt(c,txt,x,y,color,size,align,glow){c.font='900 '+size+'px '+FONT;c.textAlign=align||'left';c.fillStyle=color;c.shadowColor=glow||color;c.shadowBlur=Math.max(4,size*.5);c.fillText(txt,x,y);c.shadowBlur=0;}
function drawCyberHUD(c){const C0='#00f0ff',C1='#ff2d95',C2='#ffe600',C3='#7a5cff';
 for(let i=0;i<2;i++){const f=G.f[i],left=i===0,bx=left?28:W-28-470,by=32,bw=470,bh=26,ratio=clamp(f.hp/f.maxHp,0,1),ghost=clamp(f.ghostHp/f.maxHp,0,1);
  const ac=left?C0:C1,ac2=left?C2:'#ff7a1f';
  /* 顶部霓虹主线 */
  c.save();c.globalCompositeOperation='lighter';
  c.globalAlpha=.5;c.strokeStyle=ac;c.lineWidth=1.2;c.beginPath();c.moveTo(bx,20);c.lineTo(bx+bw,20);c.stroke();
  c.globalAlpha=1;c.restore();
  /* 玩家代号 + 姓名 + 段位 */
  const tag=(G.watch?(left?'AI·A':'AI·B'):(left?'P1':'P2'));
  cyberTxt(c,tag+' // '+(left?'LINK-01':'LINK-02'),bx,15,ac,12,'left');
  const nm=f.CH.name+' · '+f.CH.en;cyberTxt(c,nm,bx+92,15,'#eaf6ff',13,'left','#2a6a8a');
  const tier=TIER_OF[f.char]||'brave',TI=TIER_INFO[tier];
  cyberPanel(c,bx+bw-76,3,76,15,4,'rgba(10,14,28,.9)',TI.col,1.4);c.font='900 10px '+FONT;c.textAlign='center';c.fillStyle=TI.col;c.fillText(TI.name,bx+bw-38,14);
  /* 体力槽：斜切底板 + 分段霓虹 + 故障条 */
  cyberPanel(c,bx-6,by-6,bw+12,bh+12,10,'rgba(6,8,18,.86)',ac,1.8);
  c.save();c.beginPath();c.rect(bx,by,bw,bh);c.clip();
  if(ghost>ratio){c.fillStyle='rgba(255,255,255,.45)';c.fillRect(left?bx+(bw*ratio):bx+bw*(1-ghost),by,bw*(ghost-ratio),bh);}
  const hpw=bw*ratio;
  if(hpw>0){const g=left?c.createLinearGradient(bx,0,bx+bw,0):c.createLinearGradient(bx+bw,0,bx,0);
   g.addColorStop(0,left?'#00f0ff':'#ff2d95');g.addColorStop(.55,left?'#3bffb0':'#ff7a1f');g.addColorStop(1,left?'#eaff6a':'#ffe600');
   c.fillStyle=g;c.fillRect(left?bx:bx+bw-hpw,by,hpw,bh);
   /* 霓虹高光与内部细线 */
   c.fillStyle='rgba(255,255,255,.28)';c.fillRect(left?bx:bx+bw-hpw,by+2,hpw,4);
   c.fillStyle='rgba(0,0,0,.28)';for(let y=by+bh-6;y<by+bh;y+=3)c.fillRect(bx,y,bw,1.5);
  }
  /* 分段刻度 */
  c.fillStyle='rgba(4,6,14,.78)';for(let k=1;k<24;k++){const tx=bx+bw*k/24;c.fillRect(tx,by,1.6,bh);}
  c.restore();
  /* 斜切高光小条 */
  c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.55;c.strokeStyle=ac;c.lineWidth=2;
  c.beginPath();c.moveTo(bx-2,by+bh+4);c.lineTo(bx+60,by+bh+4);c.stroke();c.restore();
  cyberTxt(c,Math.ceil(ratio*100)+'%',left?bx+10:bx+bw-10,by+19,'#ffffff',15,left?'left':'right',ac);
  cyberTxt(c,Math.max(0,Math.round(f.hp))+' / '+f.maxHp,left?bx+bw-10:bx+10,by+18,'rgba(210,240,255,.75)',10,left?'right':'left');
  /* 斗气：六格能量电容 */
  cyberTxt(c,'DRIVE',left?bx:bx+bw,by+bh+22,'rgba(140,180,220,.7)',9,left?'left':'right');
  for(let k=0;k<6;k++){const cw=52,gap=6,cx0=left?bx+46:bx+bw-46-cw-k*(cw+gap);
   const full=f.drive>=100*(k+1),part=clamp((f.drive-100*k)/100,0,1);
   cyberPanel(c,cx0,by+bh+12,cw,11,4,'rgba(8,12,24,.85)',full?(k%2?C2:C3):'rgba(110,140,180,.55)',1.2);
   if(part>0){c.fillStyle=full?(f.burnout?'#ff5b5b':(k%2?'#ffe600':'#a07bff')):'rgba(160,200,255,.5)';c.fillRect(cx0+2,by+bh+14,(cw-4)*part,7);}}
  /* 奥义：六边形能量核 + 细长槽 */
  const my=by+bh+34,mw=232,mx=left?bx:bx+bw-mw;
  cyberPanel(c,mx,my,mw,15,6,'rgba(8,10,22,.9)',f.meter>=100?C2:(f.meterLock>0?'#8a7aa8':C3),1.3);
  const mr=clamp(f.meter/100,0,1);
  if(mr>0){c.fillStyle=f.meterLock>0?'#6a5a8a':(left?'#c25bff':'#ff5bd0');c.fillRect(left?mx+2:mx+mw-2-mw*mr*(mw-4)/mw,my+2,(mw-4)*mr,11);
   c.fillStyle='rgba(255,255,255,.35)';c.fillRect(left?mx+2:mx+mw-2-(mw-4)*mr,my+2,(mw-4)*mr,3);}
  for(let k=1;k<10;k++){c.fillStyle='rgba(4,6,14,.7)';c.fillRect(mx+2+(mw-4)*k/10,my+2,1.2,11);}
  const sTxt=f.meterLock>0?('OVERDRIVE COOLDOWN '+Math.ceil(f.meterLock/60)+'s'):(f.meter>=100?'★ OVERDRIVE READY // P':'SUPER '+Math.floor(f.meter)+'%');
  cyberTxt(c,sTxt,left?mx+mw+8:mx-8,my+12,f.meter>=100?C2:'#cfe6ff',10,left?'left':'right');
  if(f.meter>=100){c.save();c.globalAlpha=.35+.3*Math.sin(G.frame*.25);cyberPanel(c,mx-3,my-3,mw+6,21,6,'rgba(255,230,0,0)','#ffe600',1.4);c.restore();}
  /* 机制 + 状态：独立霓虹终端卡片（与经典 gauge 解耦） */
  const ms=mechSummary(f),tags=mechTags(f),shown=tags.slice(0,8);
  if(ms||shown.length){
   const cardX=left?30:W-30-292,cardY=132,cardW=292,rows=Math.ceil(shown.length/2);
   const cardH=(ms?24:4)+(rows?rows*16+4:0)+8;
   cyberPanel(c,cardX,cardY,cardW,cardH,9,'rgba(6,10,22,.86)',ac,1.4);
   /* 顶角扫描装饰 */
   c.fillStyle=ac;c.globalAlpha=.8;c.fillRect(cardX+9,cardY,34,2);c.fillRect(cardX+cardW-44,cardY+cardH-2,34,2);c.globalAlpha=1;
   let yy=cardY+17;
   if(ms){cyberTxt(c,'SYS//',cardX+10,yy,ac,9,'left');cyberTxt(c,ms.text,cardX+42,yy,'#eafaff',11,'left',ac);
    if(ms.kind==='dots'){const n=ms.max||3;for(let k=0;k<n;k++){const px=cardX+cardW-14-(n-1-k)*13;c.save();c.translate(px,yy-4);c.rotate(Math.PI/4);if(k<Math.floor(ms.val||0)){c.fillStyle=ms.colorOn||ms.color||ac;c.shadowColor=c.fillStyle;c.shadowBlur=8;c.fillRect(-4.2,-4.2,8.4,8.4);c.shadowBlur=0;}else{c.strokeStyle='rgba(120,160,200,.6)';c.lineWidth=1.2;c.strokeRect(-4.2,-4.2,8.4,8.4);}c.restore();}}
    else if(ms.kind==='bar'){const bw2=64,bx2=cardX+cardW-bw2-10;cyberPanel(c,bx2-1,yy-10,bw2+2,8,2,'rgba(8,12,24,.9)','rgba(120,160,200,.5)',1);c.fillStyle=ms.color||ac;c.fillRect(bx2+1,yy-9,(bw2-2)*clamp((ms.val||0)/(ms.max||100),0,1),5);}
    yy+=18;}
   for(let k=0;k<shown.length;k++){const r=Math.floor(k/2),col=k%2,tx=cardX+8+col*140,ty=cardY+(ms?32:16)+r*16;
    let lab=String(shown[k][0]);if(lab.length>16)lab=lab.slice(0,15)+'…';
    c.fillStyle=shown[k][1];c.globalAlpha=.9;c.fillRect(tx,ty-9,3,10);c.globalAlpha=1;
    cyberTxt(c,lab,tx+8,ty,shown[k][1],10,'left',shown[k][1]);}
   if(tags.length>8)cyberTxt(c,'+'+(tags.length-8),cardX+cardW-10,cardY+cardH-4,ac,9,'right');
  }
  /* 3v3 队员菱形 */
  if(isTeamBattle())for(let k=0;k<3;k++){const px2=left?bx+10+k*18:bx+bw-10-k*18,py2=190;c.save();c.translate(px2,py2);c.rotate(Math.PI/4);c.fillStyle=k<G.teamIdx[i]?'#3a4666':ac;c.fillRect(-5,-5,10,10);c.strokeStyle=ac;c.lineWidth=1;c.strokeRect(-5,-5,10,10);c.restore();}
 }
 /* 中央：霓虹六边形计时核 */
 c.save();c.translate(640,46);
 c.beginPath();for(let k=0;k<6;k++){const a=k*Math.PI/3-Math.PI/6,r=58;const px=Math.cos(a)*r*1.06,py=Math.sin(a)*r*.86;k?c.lineTo(px,py):c.moveTo(px,py);}c.closePath();
 c.fillStyle='rgba(6,8,20,.9)';c.fill();c.lineWidth=2.2;c.strokeStyle=G.timer<=10?C1:C0;c.shadowColor=c.strokeStyle;c.shadowBlur=14;c.stroke();c.shadowBlur=0;
 c.lineWidth=1;c.strokeStyle='rgba(255,255,255,.25)';c.beginPath();for(let k=0;k<6;k++){const a=k*Math.PI/3,r=46;const px=Math.cos(a)*r*1.06,py=Math.sin(a)*r*.86;k?c.lineTo(px,py):c.moveTo(px,py);}c.closePath();c.stroke();
 c.restore();
 let cv=String(Math.max(0,G.timer)),cc=G.timer<=10?(G.frame%20<10?C1:C2):'#f2fbff';
 if(G.training){cv='∞';cc=C0;}else if(G.ta){const s2=Math.ceil(G.ta.t/60);cv=String(s2);cc=s2<=10?C1:C2;}else if(G.surv){cv='W'+G.surv.wave;cc=C0;}
 c.save();c.globalAlpha=.35;cyberTxt(c,cv,643,60,C1,38,'center');c.restore();
 cyberTxt(c,cv,640,58,cc,36,'center',cc);
 const sub=G.training?'TRAINING':G.ta?('TIME · KILLS '+G.ta.kills):G.surv?'WAVE':G.gauntlet?('GAUNTLET '+(G.gauntlet.stage+1)+'/'+GAUNTLET.length):isTeamBattle()?'3v3 · BO1':'ROUND '+G.round;
 cyberPanel(c,586,92,108,19,6,'rgba(6,8,20,.88)',C0,1.2);c.font='900 10px '+FONT;c.textAlign='center';c.fillStyle=C0;c.fillText(sub,640,105);
 /* 连击：斜切霓虹条 */
 for(let i=0;i<2;i++){const cb=G.combo[i];if(cb.t>0&&cb.n>=2){const f=G.f[i],left=i===0,alpha=Math.min(1,cb.t/22),ac=left?C0:C1;
  c.save();c.globalAlpha=alpha;const px=left?52:W-52-176,py=310;
  cyberPanel(c,px,py,176,62,10,'rgba(6,8,20,.86)',ac,1.8);
  c.fillStyle=ac;c.globalAlpha=alpha*.28;c.fillRect(px+10,py+8,4,46);c.globalAlpha=alpha;
  cyberTxt(c,String(cb.n),px+22,py+46,ac,40,'left',ac);cyberTxt(c,'HITS',px+108,py+30,'#f2fbff',15,'left',ac);cyberTxt(c,'COMBO',px+108,py+44,'rgba(160,220,255,.8)',9,'left');
  if(cb.dmg>0)cyberTxt(c,cb.dmg+' DMG',px+108,py+56,C2,10,'left');
  if(cb.counter)cyberTxt(c,'COUNTER!',px+8,py-6,C2,12,'left');
  c.restore();}}
 if(G.mod.list.length){cyberPanel(c,330,682,620,28,8,'rgba(6,8,20,.88)',C1,1.4);cyberTxt(c,'MUTATION // '+G.mod.list.map(m=>m.name).join(' · '),640,700,'#ff9bd0',13,'center',C1);}
 if(G.watch)cyberTxt(c,'SPECTATE // '+tourRoundName(G.watch.r),640,700,C0,13,'center',C0);
}
function drawHUD(c){if(G.cr7Ult){drawCr7Ult(c);return;}if(G.cinema&&G.cinema.type==='super'&&(G.cinema.arch==='cr7'||G.cinema.arch==='wenlei'))return;if(CFG.hudSkin===2){drawCartoonHUD(c);return;}if(CFG.hudSkin===3){drawCyberHUD(c);return;}c.textBaseline='alphabetic';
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
if(f.burnout){const fl2=.55+.45*Math.sin(G.frame*.3);c.globalAlpha=fl2;
c.strokeStyle='rgba(255,59,59,'+(.4+.3*fl2)+')';c.lineWidth=1;for(let k=0;k<6;k++)c.strokeRect(bx+k*74,dy,70,9);c.globalAlpha=1;}
else{for(let k=0;k<6;k++){const cell=clamp((f.drive-100*k)/100,0,1);c.fillStyle='rgba(8,4,16,.85)';c.fillRect(bx+k*74,dy,70,9);
c.strokeStyle='#3a2566';c.lineWidth=1;c.strokeRect(bx+k*74,dy,70,9);if(cell>0){c.fillStyle=f.pal.trim;c.fillRect(bx+k*74+1,dy+1,68*cell,7);}}}
 for(let k=0;k<((G.gauntlet||isTeamBattle())?0:2);k++){const px2=524+k*22,py2=66;c.save();c.translate(px2,py2);c.rotate(Math.PI/4);
if(G.wins[i]>k){c.fillStyle='#ffd166';c.fillRect(-6,-6,12,12);}else{c.strokeStyle='#4a3180';c.lineWidth=1.5;c.strokeRect(-6,-6,12,12);}c.restore();}
if(isTeamBattle())for(let k=0;k<3;k++){const px2=524+k*20,py2=88;c.beginPath();c.arc(px2,py2,5,0,7);
if(k<G.teamIdx[i]){c.fillStyle='#3a2566';c.fill();}else if(k===G.teamIdx[i]){c.fillStyle=f.pal.fx;c.fill();}else{c.strokeStyle='#4a3180';c.lineWidth=1.5;c.stroke();}}
const my=676,mw=300;c.fillStyle='rgba(8,4,16,.85)';rr(c,bx-2,my-2,mw+4,17,4);c.fill();c.strokeStyle='#4a3180';c.lineWidth=1;rr(c,bx-2,my-2,mw+4,17,4);c.stroke();
const mr=f.meter/100;if(mr>0){c.fillStyle=f.meterLock>0?'#6a5a8a':(i===0?'#ff5a9e':'#4fd8ff');rr(c,bx,my,mw*mr,13,3);c.fill();}
c.strokeStyle='rgba(10,5,20,.6)';for(let k=1;k<4;k++){c.beginPath();c.moveTo(bx+mw*k/4,my);c.lineTo(bx+mw*k/4,my+13);c.stroke();}
if(f.meterLock>0){c.fillStyle='rgba(255,59,59,.22)';rr(c,bx,my,mw*(f.meterLock/540),13,3);c.fill();}
c.restore();
c.font='900 16px '+FONT;c.textAlign=i===0?'left':'right';const nx2=i===0?44:W-44;
c.fillStyle=i===0?'#22e6ff':'#ff2d78';c.fillText(G.watch?(i===0?'AI·A':'AI·B'):(i===0?'P1':'P2'),nx2,84);
 c.fillStyle=f.CH.boss?'#ffd166':'#f5e9dc';
 const nm=f.CH.name+' '+f.CH.en;c.fillText(nm,nx2+(i===0?44:-44),84);
 const tier=TIER_OF[f.char]||'brave',TI=TIER_INFO[tier],tw=c.measureText(nm).width,bw2=TI.name.length*11+10;
 const bx3=i===0?nx2+44+tw+8:nx2-44-tw-8-bw2;
 c.fillStyle=TI.col;rr(c,bx3,72,bw2,14,3);c.fill();
 c.font='900 10px '+FONT;c.fillStyle='#12101c';c.textAlign='center';c.fillText(TI.name,bx3+bw2/2,83);
 c.textAlign=i===0?'left':'right';c.font='900 16px '+FONT;
drawMechGauge(c,f,i);
c.textAlign=i===0?'left':'right';
c.font='900 11px '+FONT;c.fillStyle='#7d6ba3';c.fillText('奥义 SUPER',i===0?44:W-44,668);
const sx=i===0?352:W-352;
if(f.meterLock>0){c.fillStyle='#ff8a8a';c.font='900 12px '+FONT;c.fillText('冷却 '+Math.ceil(f.meterLock/60)+'s',sx,688);}
else if(f.meter>=100){c.globalAlpha=.6+.4*Math.sin(G.frame*.25);c.fillStyle='#ffd166';c.font='900 14px '+FONT;c.fillText('READY!',sx,688);c.globalAlpha=1;}
else{c.fillStyle='#b9a8d6';c.font='900 12px '+FONT;c.fillText(Math.floor(f.meter)+'%',sx,688);}}
c.fillStyle='rgba(8,4,16,.9)';c.beginPath();c.moveTo(585,20);c.lineTo(695,20);c.lineTo(683,72);c.lineTo(597,72);c.closePath();c.fill();
c.strokeStyle=G.timer<=10?'#ff3b3b':'#4a3180';c.lineWidth=2;c.stroke();
c.font='900 40px '+FONT;c.textAlign='center';
let centerVal=String(Math.max(0,G.timer)),centerCol=G.timer<=10?(G.frame%20<10?'#ff3b3b':'#ffd166'):'#f5e9dc';
if(G.training){centerVal='∞';centerCol='#22e6ff';}
else if(G.ta){const s=Math.ceil(G.ta.t/60);centerVal=String(s);centerCol=s<=10?(G.frame%20<10?'#ff3b3b':'#ffd166'):'#3bff9e';}
else if(G.surv){centerVal=String(G.surv.wave);centerCol='#22e6ff';}
c.fillStyle=centerCol;c.fillText(centerVal,640,60);
c.font='900 11px '+FONT;c.fillStyle='#7d6ba3';
if(G.training)c.fillText('修行道场',640,86);
else if(G.ta)c.fillText('剩余秒数 · 击败 '+G.ta.kills,640,86);
 else if(G.surv)c.fillText('WAVE 波数',640,86);
 else if(G.gauntlet)c.fillText('单局定胜负',640,86);
 else if(isTeamBattle())c.fillText('3v3 · 每小局 BO1',640,86);
 else c.fillText('三局两胜',640,86);
 if(G.gauntlet){c.font='900 13px '+FONT;c.fillStyle='#ffd166';c.fillText('闯关 '+(G.gauntlet.stage+1)+'/'+GAUNTLET.length,640,102);}
if(G.mod.list.length){c.font='900 13px '+FONT;c.fillStyle='#ff2d78';c.fillText(G.mod.list.map(m=>m.ic+' '+m.name).join('   '),640,104);
c.font='700 10px '+FONT;c.fillStyle='rgba(185,168,214,.75)';c.fillText(G.mod.list.map(m=>m.desc).join(' ｜ '),640,120);}
if(G.watch){c.font='900 13px '+FONT;c.fillStyle='#22e6ff';c.fillText('👁 观战 · '+tourRoundName(G.watch.r),640,102);}
for(let i=0;i<2;i++){const cb=G.combo[i];if(cb.t>0&&cb.n>=2){const alpha=Math.min(1,cb.t/25),x=i===0?110:W-110,f=G.f[i];
c.globalAlpha=alpha;c.textAlign='center';
if(cb.counter){c.font='900 20px '+FONT;c.fillStyle='#ffd166';c.fillText('COUNTER!',x,150);}
 c.font='900 62px '+FONT;c.fillStyle=f.pal.fx;c.shadowColor=f.pal.fx;c.shadowBlur=14;c.fillText(String(cb.n),x,204);c.shadowBlur=0;
 const rk=cb.n>=30?'SS':cb.n>=20?'S':cb.n>=14?'A':cb.n>=9?'B':cb.n>=5?'C':'D';
 const rc={D:'#8fa3c8',C:'#3bff9e',B:'#22e6ff',A:'#c77dff',S:'#ffd166',SS:'#ff4d6d'}[rk];
 c.font='900 30px '+FONT;c.fillStyle=rc;c.shadowColor=rc;c.shadowBlur=10;c.fillText(rk,x+(i===0?62:-62),200);c.shadowBlur=0;
 c.font='900 16px '+FONT;c.fillStyle='#f5e9dc';c.fillText('HITS 连击',x,226);
if(cb.dmg>0){c.font='900 13px '+FONT;c.fillStyle='#ffb02e';c.fillText(cb.dmg+' DMG',x,244);}
c.globalAlpha=1;}}
c.font='700 12px '+FONT;c.textAlign='center';c.fillStyle='rgba(185,168,214,.4)';
c.fillText(G.watch?'Enter 跳过 · 空格 暂停':'空格 暂停 · 后方向轻点 = 精准防御 · 后+K 架招 · 双击前方向按住 = 奔跑',W/2,708);}
function drawAnnounce(c){for(const a of G.announce){const p=a.t/a.dur,alpha=p>.78?(1-p)/.22:1,sc=a.t<8?lerp(2.2,1,ease(a.t/8)):1;
c.save();c.translate(W/2,310);c.scale(sc,sc);c.globalAlpha=alpha;c.textAlign='center';c.font='900 '+a.size+'px '+FONT;
if(a.size>=120){c.fillStyle='rgba(255,45,120,.55)';c.fillText(a.text,-5,2);c.fillStyle='rgba(34,230,255,.55)';c.fillText(a.text,5,-2);}
if(CFG.hudSkin===2){c.lineJoin='round';c.strokeStyle='#1c1029';c.lineWidth=Math.max(6,a.size*.1);c.strokeText(a.text,0,0);}else if(CFG.hudSkin===3){c.lineJoin='miter';c.strokeStyle='rgba(0,240,255,.75)';c.lineWidth=Math.max(2,a.size*.04);c.strokeText(a.text,0,0);}c.fillStyle='#fff';c.shadowColor=a.color;c.shadowBlur=26;c.fillText(a.text,0,0);c.shadowBlur=0;
c.fillStyle=a.color;c.globalAlpha=alpha*.9;c.font='900 '+Math.round(a.size*.28)+'px '+FONT;if(a.sub)c.fillText(a.sub,0,a.size*.42);c.restore();}}
function render(now){const c=ctx;c.setTransform(G.px,0,0,G.px,0,0);c.clearRect(0,0,W,H);
const hc=hudCtx;hc.setTransform(G.px,0,0,G.px,0,0);hc.clearRect(0,0,W,H);
updateCam();drawBG(c,now);c.save();worldTransform(c);G.renderShakeX=_wtShakeX;G.renderShakeY=_wtShakeY;c.drawImage(floorC,0,GROUND);drawReflections(c);drawShadows(c);drawMarks(c);
 if(G.f.length===2){const order=G.f[0].y<0?[G.f[1],G.f[0]]:[G.f[0],G.f[1]];drawFighterScene(c,order[0],GROUND);drawFighterScene(c,order[1],GROUND);}
 drawConstructs(c);drawProjectiles(c);drawParticles(c);drawAmb(c);c.restore();drawScreenFX(c,now);
if(G.screen==='fight'&&!G.demo)drawHUD(hc);drawAnnounce(hc);
 if(G.screen==='select')renderPortrait($('pvCanvas'),SEL.cursor,'idle',1.25,196,150);
if(G.screen==='vs'){renderPortrait($('vsCanvas0'),G.f[0].char,'intro',2.05,420,180);renderPortrait($('vsCanvas1'),G.f[1].char,'intro',2.05,420,180,true);}
if(G.screen==='victory')renderPortrait($('vCanvas'),G.victoryChar||0,'win',1.7,318,140);
 if(G.screen==='title')renderTitleDemo(now);
 if(typeof gl3dRender==='function')gl3dRender(now);}
const TD_LIST=[36,37,29,10,11,23,27,28,0,24,35,41];
let titleBgCache=null,TD_CR7=-1;
function buildTitleBackdrop(){
 const cv=mkCanvas(1280,720),c=cv.getContext('2d');
 const g=c.createLinearGradient(0,0,1280,720);g.addColorStop(0,'#050a15');g.addColorStop(.42,'#081426');g.addColorStop(.76,'#061019');g.addColorStop(1,'#03070e');
 c.fillStyle=g;c.fillRect(0,0,1280,720);
 // 斜切光幕
 c.save();c.globalCompositeOperation='lighter';
 let dg=c.createLinearGradient(300,0,790,660);dg.addColorStop(0,'rgba(95,205,224,.1)');dg.addColorStop(.45,'rgba(47,104,132,.035)');dg.addColorStop(1,'rgba(0,0,0,0)');
 c.fillStyle=dg;c.beginPath();c.moveTo(238,0);c.lineTo(716,0);c.lineTo(893,720);c.lineTo(295,720);c.closePath();c.fill();
 dg=c.createLinearGradient(420,180,650,620);dg.addColorStop(0,'rgba(255,196,91,.16)');dg.addColorStop(.52,'rgba(255,139,59,.055)');dg.addColorStop(1,'rgba(0,0,0,0)');
 c.fillStyle=dg;c.beginPath();c.moveTo(590,0);c.lineTo(749,0);c.lineTo(646,720);c.lineTo(381,720);c.closePath();c.fill();
 c.restore();
 // 右侧半调网点，让金色与青色之间产生印刷品质感
 for(let gy=0;gy<24;gy++)for(let gx=0;gx<64;gx++){
  const x=317+gx*12.4,y=gy*12.4+4,edge=Math.max(0,1-Math.abs(gx-27)/31-Math.abs(gy-5)/23);
  if(edge<=0)continue;c.globalAlpha=edge*.16;c.fillStyle=gx%7===0?'#ffd166':'#9bb5cf';c.beginPath();c.arc(x,y,.75+edge*1.25,0,Math.PI*2);c.fill();
 }
 c.globalAlpha=1;
 // 巨大的背景字，压住中间秀场的重心
 c.save();c.font='900 206px "Arial Black",sans-serif';c.textAlign='center';c.lineWidth=1.3;c.strokeStyle='rgba(255,255,255,.05)';c.strokeText('FURY',533,308);c.restore();
 // 球场地面 / 透视草纹
 const fl=c.createLinearGradient(0,455,0,720);fl.addColorStop(0,'rgba(9,30,36,0)');fl.addColorStop(.2,'rgba(10,32,39,.76)');fl.addColorStop(1,'rgba(3,9,15,.97)');
 c.fillStyle=fl;c.fillRect(0,453,1280,267);
 c.save();c.beginPath();c.rect(0,458,1280,262);c.clip();
 const hx=498,hy=649;
 for(let k=-16;k<=16;k++){
  c.strokeStyle='rgba(87,226,197,'+(k%3===0?.1:.045)+')';c.lineWidth=k%3===0?1.3:.8;
  c.beginPath();c.moveTo(hx,448);c.lineTo(hx+k*92,730);c.stroke();
 }
 for(let i=0;i<7;i++){
  const rx=92+i*64,ry=15+i*12.5;
  c.strokeStyle='rgba(255,209,102,'+(.11-i*.012)+')';c.lineWidth=1.1;c.setLineDash(i%2?[4,8]:[]);
  c.beginPath();c.ellipse(hx,hy,rx,ry,0,0,Math.PI*2);c.stroke();
 }
 c.setLineDash([]);c.restore();
 // 场地两侧暗角压边
 const vg=c.createRadialGradient(510,430,230,510,430,735);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(.72,'rgba(2,5,11,.26)');vg.addColorStop(1,'rgba(2,5,10,.72)');c.fillStyle=vg;c.fillRect(0,0,1280,720);
 // 四角极细刻度，像战术板的一角
 c.strokeStyle='rgba(255,255,255,.08)';c.lineWidth=1;
 for(const [ox,oy,sx,sy] of [[12,70,1,1],[1268,70,-1,1],[12,648,1,-1],[1268,648,-1,-1]]){c.beginPath();c.moveTo(ox+14*sx,oy);c.lineTo(ox,oy);c.lineTo(ox,oy+14*sy);c.stroke();}
 return cv;
}
function renderTitleDemo(now){
 const cv=$('titleFx');if(!cv||typeof cv.getContext!=='function')return;const c=cv.getContext('2d');if(!c)return;
 const W2=1280,H2=720;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,W2,H2);
 if(TD_CR7<0)TD_CR7=CHARS.findIndex(x=>x.weapon==='football');if(TD_CR7<0)return;
 if(!titleBgCache)titleBgCache=buildTitleBackdrop();c.drawImage(titleBgCache,0,0);
 const t=now*.001,hx=498,hy=649,ph=t%9.4,fx=CHARS[TD_CR7].pal.fx,fx2=CHARS[TD_CR7].pal.fx2;
 // 背后巨大的动态暖光 + 球门探照灯
 c.save();c.globalCompositeOperation='lighter';
 const bg=c.createRadialGradient(hx+4,hy-138,12,hx+4,hy-138,275);bg.addColorStop(0,'rgba(255,223,143,.38)');bg.addColorStop(.36,'rgba(255,171,70,.16)');bg.addColorStop(.7,'rgba(38,170,126,.075)');bg.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=bg;c.fillRect(238,248,520,470);
 const beam=c.createLinearGradient(0,86,0,656);beam.addColorStop(0,'rgba(255,222,152,.0)');beam.addColorStop(.16,'rgba(255,214,130,.085)');beam.addColorStop(.72,'rgba(255,182,85,.035)');beam.addColorStop(1,'rgba(0,0,0,0)');
 c.fillStyle=beam;c.beginPath();c.moveTo(hx-20,76);c.lineTo(hx+38,76);c.lineTo(hx+142,656);c.lineTo(hx-116,656);c.closePath();c.fill();
 // 缓缓旋转的战术弧线
 for(let k=0;k<3;k++){c.save();c.translate(hx+3,hy-142);c.rotate(Math.sin(t*.17+k)*.05+k*.03);c.globalAlpha=.34;c.strokeStyle=k===1?fx2:fx;c.lineWidth=1.3;c.setLineDash(k===1?[3,10]:[42,14,7,18]);c.lineDashOffset=-t*(k?13:-9);
  c.beginPath();c.ellipse(0,0,116+k*27,218+k*17,0,Math.PI*(-.94+k*.1),Math.PI*(.12+k*.1));c.stroke();c.restore();}
 c.setLineDash([]);
 // 脚下的星盘 / 定位环
 const spin=t*.28;
 for(let k=0;k<4;k++){const rx=98+k*19+Math.sin(t*.55+k)*2,ry=21+k*4.3;c.globalAlpha=.34-k*.05;c.strokeStyle=k%2?fx:fx2;c.lineWidth=k===0?2.6:1.4;
  c.beginPath();c.ellipse(hx,hy,rx,ry,0,k===1?spin:0,k===1?spin+Math.PI*2:Math.PI*2);c.stroke();}
 for(let k=0;k<10;k++){const a=spin*.7+k*Math.PI*.2;c.globalAlpha=.45+.28*Math.sin(t*1.6+k);c.fillStyle=k%2?fx:fx2;c.beginPath();c.arc(hx+Math.cos(a)*(136+Math.sin(k)*8),hy+Math.sin(a)*29,1.5+(k%3)*.55,0,Math.PI*2);c.fill();}
 c.restore();
 // 背景漂浮的星屑与迷你足球
 c.save();c.globalCompositeOperation='lighter';
 for(let i=0;i<28;i++){const p=((t*.025+i*.137)%1),x=354+((i*97)%294)+Math.sin(t*.33+i)*11,y=644-p*530,a=Math.sin(p*Math.PI);if(a<=0)continue;c.globalAlpha=a*.5;c.fillStyle=i%4===0?'#ffd166':i%4===1?'#6ce7d2':'#f7fbff';c.beginPath();c.arc(x,y,1+(i%3)*.55,0,Math.PI*2);c.fill();}
 for(let i=0;i<4;i++){const x=367+((i*73+t*19)%210),y=442+((t*31+i*93)%178);c.globalAlpha=.17;cr7DrawBall(c,x,y,5.2+(i%2)*2,t*.35+i);}
 c.restore();
 // 落在地面的柔影
 const sh=c.createRadialGradient(hx,hy+1,4,hx,hy+1,112);sh.addColorStop(0,'rgba(0,0,0,.72)');sh.addColorStop(.48,'rgba(0,0,0,.38)');sh.addColorStop(1,'rgba(0,0,0,0)');c.save();c.translate(hx,hy+3);c.scale(1,.24);c.fillStyle=sh;c.beginPath();c.arc(0,0,112,0,Math.PI*2);c.fill();c.restore();
 // 球王本体：待机呼吸 / 定时起脚抽射
 const fake={x:hx,y:0,facing:1,char:TD_CR7,CH:CHARS[TD_CR7],pal:skinPal(CHARS[TD_CR7].pal,TD_CR7,skinIdx(TD_CR7)),animT:Math.floor(t*60)+17,state:'idle',move:null,stun:0,stunType:'',ctrl:EMPTY,flashT:0,burnout:false,meter:100,invuln:0,downPending:false,hitLevel:'mid',blockLow:false,stateT:0,vy:0,vx:0,frozen:0,pscale:2.27,ink:0,mirror:0,rootT:0,rootN:0,verdict:0,magT:0,route:[],guarding:false,guardFlash:0,echo:null,turret:null,tide:'flood',tideT:0,roll:0,sand:0,rewound:false,timeStopT:0,burnT:0,burnN:0,mountT:0,wineLv:0,tigerN:0,crSiu:0,siu:null,spinRot:0,cr7Ult:0};
 if(ph>5.36&&ph<6.46){fake.state='attack';fake.move={pose:'kick',startup:7,active:8,recovery:16,total:31,box:null,crouch:false,air:false,chain:0};fake.moveT=(ph-5.36)*60;}
 c.save();drawFighter(c,fake,hy,false);c.restore();
 // 起脚后的弧线球与小拖尾
 if(ph>5.43&&ph<7.05){const u=clamp((ph-5.43)/1.46,0,1),easeU=Math.sin(u*Math.PI);const bx=hx+78+u*102,by=hy-38-easeU*146;
  c.save();c.globalCompositeOperation='lighter';
  for(let k=1;k<=8;k++){const uu=Math.max(0,u-k*.035),px=hx+78+uu*102,py=hy-38-Math.sin(uu*Math.PI)*146;c.globalAlpha=easeU*(1-k/10)*.55;c.strokeStyle=k%2?fx:fx2;c.lineWidth=6*(1-k/10);c.lineCap='round';c.beginPath();c.arc(px,py,18,Math.PI*.65,Math.PI*1.45);c.stroke();}
  c.globalAlpha=easeU*.8;const gr=c.createRadialGradient(bx,by,1,bx,by,54);gr.addColorStop(0,'rgba(255,241,185,.82)');gr.addColorStop(.4,'rgba(255,187,78,.32)');gr.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=gr;c.fillRect(bx-56,by-56,112,112);c.restore();
  c.save();c.globalAlpha=Math.min(1,easeU*2.2);cr7DrawBall(c,bx,by,15.5+u*3.5,fake.animT*.22);c.restore();
 }
 // 飞溅的星屑收尾：全部留在中间秀场，不打扰两侧菜单
 c.save();c.globalCompositeOperation='lighter';for(let i=0;i<10;i++){const a=i*.628+t*.14,rr=108+Math.sin(t*1.1+i)*14;c.globalAlpha=.22+.16*Math.sin(t*1.7+i*1.8);c.fillStyle=i%2?fx2:fx;c.beginPath();c.arc(hx+Math.cos(a)*rr*.86,hy-16+Math.sin(a)*24,1.2+(i%2)*.8,0,Math.PI*2);c.fill();}c.restore();
}
function renderPortrait(cnv,charId,pose,sc,gy,cx,flip){const pc=cnv.getContext('2d'),lw=cnv.width/2,lh=cnv.height/2;
pc.setTransform(2,0,0,2,0,0);pc.clearRect(0,0,lw,lh);const pal=skinPal(CHARS[charId].pal,charId,skinIdx(charId));
const g=pc.createRadialGradient(lw/2,gy-90,20,lw/2,gy-90,220);g.addColorStop(0,pal.vest2+'66');g.addColorStop(1,'rgba(8,4,16,0)');pc.fillStyle=g;pc.fillRect(0,0,lw,lh);
pc.fillStyle='rgba(0,0,0,.4)';pc.beginPath();pc.ellipse(cx,gy+6,55,6.5,0,0,7);pc.fill();
pc.strokeStyle=pal.trim+'55';pc.lineWidth=2;pc.beginPath();pc.moveTo(10,gy+4);pc.lineTo(lw-10,gy+4);pc.stroke();
 const fake={_glPreview:true,x:cx,y:0,facing:flip?-1:1,char:charId,CH:CHARS[charId],pal,animT:G.frame,state:pose,move:null,stun:0,stunType:'',ctrl:EMPTY,flashT:0,burnout:false,meter:100,invuln:0,downPending:false,hitLevel:'mid',blockLow:false,stateT:0,vy:0,vx:0,frozen:0,pscale:sc,ink:0,mirror:3,rootT:0,rootN:0,verdict:0,magT:0,route:[],guarding:false,guardFlash:0,echo:null,turret:null,tide:'flood',tideT:0,roll:0,sand:0,rewound:false,timeStopT:0,burnT:0,burnN:0};
drawFighterScene(pc,fake,gy);}
const tileCtx=[];let tileTick=0;
function renderTiles(){if(++tileTick%3!==0)return;
for(let i=0;i<NC;i++){const tc=tileCtx[i];if(!tc)continue;tc.setTransform(2,0,0,2,0,0);tc.clearRect(0,0,80,80);
const pal=skinPal(CHARS[i].pal,i,skinIdx(i));const g=tc.createRadialGradient(40,46,4,40,46,46);g.addColorStop(0,pal.vest2+'88');g.addColorStop(1,'rgba(0,0,0,0)');tc.fillStyle=g;tc.fillRect(0,0,80,80);
const fake={x:40,y:0,facing:1,char:i,CH:CHARS[i],pal,animT:G.frame+i*13,state:'idle',move:null,stun:0,stunType:'',ctrl:EMPTY,flashT:0,burnout:false,meter:0,invuln:0,downPending:false,hitLevel:'mid',blockLow:false,stateT:0,vy:0,vx:0,frozen:0,pscale:.56,ink:0,mirror:3,rootT:0,rootN:0,verdict:0,magT:0,route:[],guarding:false,guardFlash:0,echo:null,turret:null,tide:'flood',tideT:0,roll:0,sand:0,rewound:false,timeStopT:0,burnT:0,burnN:0};
drawFighter(tc,fake,74,true);}}
