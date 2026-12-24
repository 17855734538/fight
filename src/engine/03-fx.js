/* ================= fx ================= */
function pcap(){return QUAL.level===2?300:QUAL.level===1?200:120;}
function addP(p){if(G.particles.length<pcap())G.particles.push(p);}
function sparks(x,y,col,n,pow){const q=QUAL.level===2?1:QUAL.level===1?.7:.45;n=Math.max(3,Math.round(n*q));const heavy=(pow||8)>=9;
for(let i=0;i<n;i++){const a=rnd(Math.PI*2),s=rnd(2,pow||8);addP({type:'spark',x,y,vx:Math.cos(a)*s*1.22,vy:Math.sin(a)*s*1.22-2,life:rnd(12,24),max:24,size:rnd(1.5,3.4),col,grav:.3});}
addP({type:'flash',x,y,life:7,max:7,size:rnd(24,40)*(heavy?1.32:1),col});
if(heavy)addP({type:'flash',x,y,life:5,max:5,size:rnd(12,20),col:'#ffffff'});}
function addRing(x,y,col,size){addP({type:'ring',x,y,life:15,max:15,size:size||50,col});}
function addText(x,y,text,col,size){addP({type:'text',x,y,vy:-1.1,life:52,max:52,text,col,size:size||20});}
function addDust(x,y,n){const q=QUAL.level===2?1:.5;n=Math.max(2,Math.round((n||5)*q));
for(let i=0;i<n;i++)addP({type:'dust',x:x+rnd(-16,16),y:y+rnd(-4,2),vx:rnd(-1.6,1.6),vy:rnd(-1.8,-.3),life:rnd(16,28),max:28,size:rnd(4,9),col:'#6a5a8a'});}
function addTracer(x1,y1,x2,y2,col){addP({type:'tracer',x:x1,y:y1,x2,y2,life:7,max:7,col,size:2.4});}
function mythicSkin(char){return skinIdx(char)>0&&TIER_OF[char]==='mythic';}
/* 无双皮肤专属特效：环绕光球 + 光翼 + 旋转符文字 + 持续光环 */
function addMythicSkinFx(f,fx){const a=f.animT*.055;
 const ox=f.x+Math.cos(a)*46,oy=GROUND+f.y-66+Math.sin(a*1.4)*26;
 addP({type:'pstar',x:ox,y:oy,vx:0,vy:-.5,life:16,max:16,size:3.8,col:f.pal.fx2});
 if(G.frame%11===0)addP({type:'wisp',x:f.x+rnd(-36,36),y:GROUND+f.y-rnd(6,112),vx:rnd(-.3,.3),vy:rnd(-1.9,-.9),life:24,max:24,size:9,col:f.pal.fx});
 if(G.frame%36===0)addRing(f.x,GROUND-4,f.pal.fx,96);
 if(G.frame%64===0){addFlame(f.x+f.facing*10,GROUND-40,f.pal.fx,5,16);addGlyph(f.x,GROUND-210,f.CH.kanji||'★',f.pal.fx2,18,26);}
 if(fx==='gold'&&G.frame%7===0)addP({type:'ember',x:f.x+rnd(-30,30),y:GROUND+f.y-rnd(20,110),vx:rnd(-.4,.4),vy:rnd(-1.8,-.6),life:22,max:22,size:rnd(2,3.4),col:'#fff2c0'});
 if(fx==='thunder'&&G.frame%8===0)addBolt(f.x+rnd(-30,30),GROUND-100,f.x+rnd(-34,34),GROUND-20,f.pal.fx2,1.8,6);
 if(fx==='star'&&G.frame%9===0)addP({type:'pstar',x:f.x+rnd(-44,44),y:GROUND+f.y-rnd(10,120),vx:rnd(-.3,.3),vy:rnd(-1,-.2),life:26,max:26,size:rnd(2.4,4.4),col:'#ffffff'});
}
function drawMythicAura(c,f,gy){const pal=f.pal,t=f.animT;c.save();c.translate(f.x,gy+f.y);c.globalCompositeOperation='lighter';
 const rx=54+Math.sin(t*.08)*4,ry=15;
 c.globalAlpha=.55;c.strokeStyle=pal.fx;c.lineWidth=2.6;c.beginPath();c.ellipse(0,-2,rx,ry,0,0,7);c.stroke();
 c.globalAlpha=.32;c.strokeStyle=pal.fx2;c.lineWidth=1.8;c.beginPath();c.ellipse(0,-2,rx+13,ry+5,0,0,7);c.stroke();
 /* 背后光翼 */
 c.globalAlpha=.36;c.strokeStyle=pal.fx2;c.lineWidth=3;c.lineCap='round';
 for(let sd=-1;sd<=1;sd+=2){c.beginPath();c.moveTo(sd*8,-72);c.quadraticCurveTo(sd*56,-108+Math.sin(t*.1)*6,sd*72,-42+Math.cos(t*.1)*6);c.stroke();c.beginPath();c.moveTo(sd*8,-58);c.quadraticCurveTo(sd*46,-82,sd*58,-30);c.stroke();}
 /* 环绕光球 */
 for(let k=0;k<6;k++){const a=t*.06+k*Math.PI/3;const x=Math.cos(a)*rx,y=-64+Math.sin(a)*ry*2.2;glowDot(c,x,y,9,k%2?pal.fx:pal.fx2,.75);}
 /* 旋转符文 */
 c.globalAlpha=.55;c.fillStyle=pal.fx2;c.font='900 14px '+FONT;c.textAlign='center';
 for(let k=0;k<3;k++){const a=t*.035+k*Math.PI*2/3;c.fillText(f.CH.kanji||'★',Math.cos(a)*rx*1.18,-64+Math.sin(a)*ry*2.6);}
 c.restore();}
function addSkinFx(f,fx){const x=f.x+rnd(-30,30),y=GROUND+f.y-rnd(8,110),fx1=f.pal.fx,fx2=f.pal.fx2;
 if(fx==='flame')addP({type:'flame',x,y,vx:rnd(-.4,.4),vy:rnd(-2.2,-.8),life:18,max:18,size:rnd(4,8),col:rnd()<.4?fx2:fx1});
 else if(fx==='ice')addP({type:'pstar',x,y,vx:rnd(-.4,.4),vy:rnd(-.9,-.3),life:22,max:22,size:rnd(2.2,4.2),col:rnd()<.4?'#ffffff':fx1});
 else if(fx==='thunder'){addBolt(f.x+rnd(-24,24),GROUND+f.y-rnd(20,92),f.x+rnd(-28,28),GROUND+f.y-rnd(10,80),fx1,1.6,6);addP({type:'spark',x,y,vx:rnd(-2,2),vy:rnd(-2,-.4),life:12,max:12,size:rnd(1.2,2.4),col:fx2,grav:.05});}
 else if(fx==='void')addP({type:'wisp',x,y,vx:rnd(-.3,.3),vy:rnd(-1.6,-.7),life:24,max:24,size:rnd(6,9),col:fx1});
 else if(fx==='gold')addP({type:'pstar',x,y,vx:rnd(-.4,.4),vy:rnd(-1.2,-.4),life:26,max:26,size:rnd(2.6,5),col:fx2});
 else if(fx==='blood')addP({type:'flame',x,y,vx:rnd(-.4,.4),vy:rnd(-2.4,-1),life:16,max:16,size:rnd(4,7),col:fx1});
 else if(fx==='star')addP({type:'pstar',x,y,vx:rnd(-.5,.5),vy:rnd(-.9,-.2),life:28,max:28,size:rnd(2.4,4.6),col:rnd()<.5?'#ffffff':fx1});
 else if(fx==='petal')addP({type:'petal',x,y,vx:rnd(-.6,.2),vy:rnd(.2,.8),life:44,max:44,size:rnd(2,3.6),col:fx1});
 else if(fx==='wind')addP({type:'streak',x,y,vx:-f.facing*rnd(2.5,4.5),vy:rnd(-.5,.5),len:16,col:fx1,life:11,max:11});
 else if(fx==='bubble'){addP({type:'ring',x,y,life:20,max:20,size:rnd(10,16),col:fx2});addP({type:'pstar',x,y,vx:rnd(-.3,.3),vy:rnd(-1,-.4),life:24,max:24,size:rnd(2,3.4),col:fx1});}
 else if(fx==='ink')addP({type:'dust',x,y,vx:rnd(-1,1),vy:rnd(-1.4,-.4),life:20,max:20,size:rnd(4,8),col:'#16161e'});
 else addP({type:'pstar',x,y,vx:rnd(-.3,.3),vy:rnd(-1,-.3),life:22,max:22,size:3,col:fx1});}
function addPillar(x,col,w){addP({type:'pillar',x,y:GROUND,life:20,max:20,col,size:w||26});}
function addWisp(x,y,vx,vy,col){addP({type:'wisp',x,y,vx,vy,life:24,max:24,col,size:9});}
function addMeteor(x,y,col){addP({type:'meteor',x,y,vx:rnd(-1,1),vy:30,life:12,max:12,col,size:10});}
function addMark(x,col,dur){G.marks.push({x,col,t:0,dur:dur||30});}
function addInk(x,y,col,n){for(let i=0;i<(n||8);i++)addP({type:'dust',x:x+rnd(-24,24),y:y+rnd(-24,24),vx:rnd(-3,3),vy:rnd(-3,1),life:rnd(18,32),max:32,size:rnd(5,13),col});}
function addFirework(x,y){const col=pick(['#ff2d78','#22e6ff','#ffd166','#3bff9e','#8b5cff','#ff5a1f']);
for(let i=0;i<(QUAL.level===2?24:12);i++){const a=rnd(Math.PI*2),s=rnd(1.5,6.5);addP({type:'spark',x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:rnd(24,46),max:46,size:rnd(1.5,3),col,grav:.12});}
addRing(x,y,col,70);AU.sfx('pop');}
function shake(a){G.shakeAmp=Math.max(G.shakeAmp,a);G.shakeT=Math.max(G.shakeT,13);}
function pushAnnounce(text,sub,color,size,dur){if(G.demo)return;G.announce.push({text,sub,color,size,dur,t:0});}
function updateFx(){
for(let i=G.particles.length-1;i>=0;i--){const p=G.particles[i];p.life--;
if(p.type==='spark'||p.type==='dust'){p.x+=p.vx;p.y+=p.vy;p.vy+=(p.grav||0);p.vx*=.96;}
 else if(p.type==='ember'||p.type==='petal'){p.x+=p.vx+Math.sin(p.life*.1)*.4;p.y+=p.vy;}
 else if(p.type==='soccer'){p.x+=p.vx;p.y+=p.vy;p.vy+=(p.grav===undefined?.1:p.grav);p.vx*=.985;p.rot=(p.rot||0)+(p.vr||0);}
else if(p.type==='text')p.y+=p.vy;
else if(p.type==='wisp'){p.x+=p.vx;p.y+=p.vy+Math.sin(p.life*.3)*.6;}
else if(p.type==='meteor'){p.x+=p.vx;p.y+=p.vy;}
else if(p.type==='shard'||p.type==='leaf'){p.x+=p.vx+(p.type==='leaf'?Math.sin(p.life*.14)*.5:0);p.y+=p.vy;p.vy+=(p.grav===undefined?.1:p.grav);p.vx*=.985;p.rot=(p.rot||0)+(p.vr||0);}
else if(p.type==='flame'){p.x+=p.vx+Math.sin(p.life*.3)*.3;p.y+=p.vy;p.vy*=.94;p.vx*=.95;}
else if(p.type==='smoke'){p.x+=p.vx;p.y+=p.vy;p.vy*=.97;p.vx*=.97;}
else if(p.type==='glyph'){p.y+=p.vy;p.vy*=.955;}
else if(p.type==='streak'){p.x+=p.vx;p.y+=p.vy;p.vx*=.93;p.vy*=.93;}
else if(p.type==='pstar'){p.x+=p.vx;p.y+=p.vy;p.vx*=.93;p.vy*=.93;}
if(p.life<=0)G.particles.splice(i,1);}
for(let i=G.marks.length-1;i>=0;i--){const m=G.marks[i];m.t++;if(m.t>=m.dur)G.marks.splice(i,1);}
updateAmb();
const amb=QUAL.level===2?7:QUAL.level===1?11:16;
if(G.frame%amb===0){const x=rnd(60,WORLD-60);addP({type:'ember',x,y:GROUND+rnd(-6,4),vx:rnd(-.3,.3),vy:rnd(-1.2,-.5),life:rnd(60,120),max:120,size:rnd(1,2.4),col:Math.random()<.5?'#ff9a1f':'#22e6ff'});}
 for(const f of G.f){
 if(G.frame%10===0&&f.state!=='ko'&&f.state!=='down')kitAmbient(f);
 /* ---- VER 9.0 新机制逐帧 ---- */
 if(f.echo){f.echo.t--;if(f.echo.t<=0){const e=f.echo;f.echo=null;
  emitProj(f,{x:e.x+e.facing*44,y:e.air?(GROUND-70):(e.low?GROUND-14:GROUND-72),vx:e.facing*9.5,vy:e.air?4.2:0,diag:e.air,r:11,hits:1,dmg:e.dmg,chip:Math.round(e.dmg*.14),shape:e.shape,col:f.pal.fx,col2:f.pal.fx2,kit:'shadow',child:true,life:60,low:e.low,phase:1,t:0});
  addRing(e.x,GROUND-60,f.pal.fx,40);if(!G.demo)addText(e.x,GROUND-150,'残影',f.pal.fx2,14);}}
 if(f.PS.tide&&G.phase==='fight'){f.tideT=(f.tideT||0)-1;if(f.tideT<=0){f.tide=f.tide==='flood'?'ebb':'flood';f.tideT=360;
  if(!G.demo)addText(f.x,GROUND-180,f.tide==='flood'?'涨潮':'退潮',f.tide==='flood'?'#3fd0ff':'#8ff2ff',20);addRing(f.x,GROUND-60,f.pal.fx,80);}}
 if(f.turret&&G.phase==='fight'){const T=f.turret;T.t--;T.cd--;if(T.cd<=0){T.cd=45;const d=G.f[1-f.id],dir=d.x>=T.x?1:-1;
  emitProj(f,{x:T.x+dir*16,y:GROUND-52,vx:dir*8.5,vy:0,r:9,hits:1,dmg:14,chip:2,shape:'gear',kit:'threads',child:true,life:70,phase:0,t:0});
  addP({type:'flash',x:T.x+dir*16,y:GROUND-52,life:5,max:5,size:14,col:f.pal.fx2});}if(T.t<=0)f.turret=null;}
 if(f.burnT>0&&G.phase==='fight'){f.burnT--;if(f.burnT%30===0){const att=G.f[1-f.id];
  addP({type:'flame',x:f.x+rnd(-14,14),y:GROUND+f.y-rnd(20,80),vx:rnd(-.4,.4),vy:rnd(-1.8,-.6),life:16,max:16,size:rnd(5,9),col:'#ff7a1f'});
  damage(att,f,4+3*(f.burnN||1),{combo:false,noMeterAtt:true});}if(f.burnT===0)f.burnN=0;}
 if(f.PS.chrono&&G.frame%20===0){f.hpLog=f.hpLog||[];f.hpLog.push(f.hp);if(f.hpLog.length>10)f.hpLog.shift();}
 /* ---- VER 10 新机制逐帧 ---- */
 if(f.counterT>0){f.counterT--;if(f.counterT===1&&G.phase==='fight'){const d=G.f[1-f.id];
  if(Math.abs(d.x-f.x)<130*BATTLE_SCALE&&d.y>-40&&d.invuln<=0&&d.state!=='ko'){
   addRing(f.x+f.facing*40,GROUND-70,f.pal.fx,70);addGlyph(d.x,GROUND-160,'盾反',f.pal.fx2,24,22);AU.sfx('clash');
   resolveHit(f,d,{dmg:58,hs:20,bs:14,push:11,level:'mid',special:true,chip:20,hitstop:6,shake:6,sfx:'clash',noElem:true},d.x-f.facing*20,GROUND-70,false);
   f.gainMeter(12);}}}
 if(f.bombs&&f.bombs.length&&G.phase==='fight'){for(let i=f.bombs.length-1;i>=0;i--){const b=f.bombs[i];b.t--;
  if(b.t<=0){const d=G.f[1-f.id];addRing(b.x,GROUND-24,f.pal.fx,96);addFlame(b.x,GROUND-30,f.pal.fx,10,26);addPillar(b.x,f.pal.fx,44);shake(8);AU.sfx('fire');
   if(Math.abs(d.x-b.x)<120*BATTLE_SCALE&&d.y>-70&&d.invuln<=0&&d.state!=='ko')resolveHit(f,d,{dmg:52,hs:22,bs:14,push:9,level:'mid',special:true,chip:18,hitstop:5,shake:6,sfx:'fire',knockdown:true,noElem:true},d.x,GROUND-50,false);
   f.bombs.splice(i,1);}}}
 if(f.PS.shura){const low=f.hp<=f.maxHp*.5;if(low!==!!f.shura){f.shura=low;
  if(low){addRing(f.x,GROUND-70,f.pal.fx,120);addGlyph(f.x,GROUND-190,'修罗形态',f.pal.fx2,26,30);G.flash=Math.max(G.flash,.2);G.flashColor=f.pal.fx;AU.sfx('roar');}}
  if(f.shura&&G.frame%6===0)addP({type:'flame',x:f.x+rnd(-22,22),y:GROUND+f.y-rnd(10,120),vx:rnd(-.4,.4),vy:rnd(-2.4,-.8),life:16,max:16,size:rnd(5,10),col:f.pal.fx});}
 if(f.PS.form&&G.phase==='fight'&&G.frame%14===0){const k=f.form==='kun';
  addP({type:k?'wisp':'streak',x:f.x+rnd(-30,30),y:GROUND+f.y-rnd(10,110),vx:k?0:-f.facing*rnd(2,4),vy:k?rnd(-1.6,-.6):rnd(-.4,.4),len:14,col:k?f.pal.fx2:f.pal.fx,size:6,life:18,max:18});}
 if(f.mountT>0){f.mountT--;if(G.frame%8===0)addDust(f.x-f.facing*20,GROUND,2);if(f.mountT===0&&!G.demo)addText(f.x,GROUND-190,'白虎回山','#ffe9a8',18);}
 if(f.poisonT>0&&G.phase==='fight'){f.poisonT--;if(f.poisonT%30===0&&f.hp>1){const att=G.f[1-f.id];damage(att,f,5+3*(f.poisonN||1),{combo:false,noMeterAtt:true});addP({type:'dust',x:f.x+rnd(-14,14),y:GROUND+f.y-rnd(40,90),vx:rnd(-.6,.6),vy:rnd(-1.4,-.4),life:18,max:18,size:rnd(3,6),col:'#b0ff4d'});}if(f.poisonT===0)f.poisonN=0;}
 if(f.PS.divine&&G.phase==='fight'){const tier=divTier(f),tt=G.frame*.05;
  if(G.frame%16===0)addP({type:'pstar',x:f.x+rnd(-46,46),y:GROUND+f.y-rnd(6,130),vx:rnd(-.3,.3),vy:rnd(-1,-.3),life:26,max:26,size:rnd(3,6),col:tier>0?f.pal.fx:f.pal.fx2});
  if(tier>=1&&G.frame%40===0)addArc(f.x,GROUND+f.y-64,60+tier*8,tt,tt+3.2,f.pal.fx,2.5,14);
  if(tier>=3){const d=G.f[1-f.id];if(G.frame%20===0)d.meter=Math.max(0,d.meter-2);if(G.frame%30===0)f.hp=Math.min(f.maxHp,f.hp+3);
   if(G.frame%50===0)addRing(f.x,GROUND-8,f.pal.fx2,150);}
  if(f.divPunish>0){f.divPunish--;if(f.divPunish===0){const d=G.f[1-f.id];
   for(let i=0;i<3;i++){addPillar(d.x+(i-1)*44,f.pal.fx,64);addRing(d.x,GROUND-70-i*30,f.pal.fx2,96+i*30);}
   addGlyph(d.x,GROUND-210,'三连神罚',f.pal.fx2,30,34);shake(12);G.flash=Math.max(G.flash,.35);G.flashColor=f.pal.fx;AU.sfx('slam');
   if(d.invuln<=0&&d.state!=='ko'&&Math.abs(d.x-f.x)<360*BATTLE_SCALE)resolveHit(f,d,{dmg:150,hs:30,bs:20,push:12,level:'mid',special:true,chip:30,hitstop:10,shake:10,sfx:'hitH',knockdown:true,noElem:true},d.x,GROUND-70,false);}}}
if(f.meter>=100&&G.frame%12===0&&f.state!=='ko')addP({type:'ember',x:f.x+rnd(-24,24),y:GROUND+f.y-rnd(0,90),vx:0,vy:rnd(-1.8,-.8),life:24,max:24,size:rnd(1.5,3),col:f.pal.aura});
if(f.CH.aura==='petal'&&G.frame%18===0)addP({type:'petal',x:f.x+rnd(-30,30),y:GROUND+f.y-rnd(20,100),vx:rnd(-.6,.2),vy:rnd(.2,.7),life:46,max:46,size:rnd(2,3.5),col:f.pal.fx});
const _sk=SKINS[f.char]&&SKINS[f.char][skinIdx(f.char)-1];if(_sk&&_sk.fx&&G.phase==='fight'){const _my=mythicSkin(f.char);if(G.frame%(_my?3:9)===0)addSkinFx(f,_sk.fx);if(_my)addMythicSkinFx(f,_sk.fx);}
/* ---- C.Ronaldo：Siuuu 信仰之跃（延迟 1 秒）与隐藏奥义 ---- */
if(G.phase==='fight'&&!G.cinema&&!G.freeze){
 if(f.crSiu>0){f.crSiu--;if(G.frame%6===0)addP({type:'pstar',x:f.x+rnd(-30,30),y:GROUND-rnd(10,60),vx:rnd(-.4,.4),vy:rnd(-1.6,-.6),life:20,max:20,size:3,col:f.pal.fx2});
  if(f.crSiu===0){const _op=G.f[1-f.id];f.siu={t:0};f.vx=0;f.invuln=Math.max(f.invuln||0,80);f.facing=_op.x>=f.x?1:-1;f.spinRot=0;setFakePose(f,'siu');AU.sfx('roar');addRing(f.x,GROUND-10,f.pal.fx2,170);addDust(f.x,GROUND,10);}}
 if(f.siu)cr7SiuStep(f);
 if(f.cr7Ult||(G.cr7Ult&&G.cr7Ult.f===f))cr7UltStep(f);
}
/* ---- 龙的传人-许文磊：龙魂 / 真龙觉醒 / 龙腾追击 / 地脉龙涌 ---- */
if(f.CH.weapon==='dragonheir'&&typeof wlUpdateFighter==='function')wlUpdateFighter(f);
 if(typeof myUpdateFighter==='function')myUpdateFighter(f);
 if(f.CH.galLook&&typeof galUpdateFighter==='function')galUpdateFighter(f);
if(f.ink>=5&&G.frame%6===0)addP({type:'dust',x:f.x+rnd(-20,20),y:GROUND+f.y-rnd(30,100),vx:rnd(-.6,.6),vy:rnd(-1,-.2),life:22,max:22,size:rnd(3,7),col:f.pal.fx});
if(f.rootT>0&&G.frame%7===0)addP({type:'petal',x:f.x+rnd(-16,16),y:GROUND-rnd(0,40),vx:rnd(-.3,.3),vy:rnd(-.8,-.2),life:26,max:26,size:rnd(2,4),col:'#3bff9e'});
if(f.CH.perfect&&QUAL.level>0){if(G.frame%9===0)addP({type:'ember',x:f.x+rnd(-55,55),y:GROUND+f.y-rnd(0,20),vx:rnd(-.2,.2),vy:rnd(-2.2,-1),life:36,max:36,size:rnd(1.5,3),col:'#ffd166'});
if(G.frame%130===0&&f.state!=='ko')addRing(f.x,GROUND-70,f.pal.fx,110);}}
for(let i=G.announce.length-1;i>=0;i--){const a=G.announce[i];a.t++;if(a.t>=a.dur)G.announce.splice(i,1);}
if(typeof wlUpdateFx==='function')wlUpdateFx();
if(G.shakeT>0){G.shakeT--;G.shakeAmp*=.86;}
if(G.flash>0)G.flash-=.045;
if(G.slow>0)G.slow--;}
function drawParticlesV7(c){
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
