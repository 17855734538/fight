/* ================= combat ================= */
function hurtRect(f){if(['down','getup','ko'].includes(f.state)||f.invuln>0)return null;
const cr=f.state==='crouch'||(f.state==='guard'&&f.blockLow)||(f.move&&f.move.crouch)||(f.stun>0&&f.stunType==='block'&&f.blockLow);
const k=BATTLE_SCALE;
if(f.y<0)return {x1:f.x-20*k,y1:GROUND+f.y-92*k,x2:f.x+20*k,y2:GROUND+f.y-10*k};
const h=(cr?64:104)*k;return {x1:f.x-20*k,y1:GROUND-h,x2:f.x+20*k,y2:GROUND};}
function hitRect(f,m){const b=m.box,k=BATTLE_SCALE;const x1=f.facing===1?f.x+b[0]*k:f.x-b[1]*k,x2=f.facing===1?f.x+b[1]*k:f.x-b[0]*k;return {x1,y1:GROUND+f.y+b[2]*k,x2,y2:GROUND+f.y+b[3]*k};}
function overlap(a,b){return a.x1<b.x2&&a.x2>b.x1&&a.y1<b.y2&&a.y2>b.y1;}
function humanSide(id){return !G.demo&&!G.watch&&(G.mode==='versus'||id===0);}
function damage(att,def,amt,opts){opts=opts||{};
amt=Math.max(1,Math.round(amt*((def.PS&&def.PS.defMul)||1)*(G.mod.dmg||1)*(att.dmgBonus||1)));
if(def.PS&&def.PS.form&&def.form==='kun')amt=Math.max(1,Math.round(amt*.8));
if(def.mountT>0)amt=Math.max(1,Math.round(amt*.8));
if(def.PS&&def.PS.wine){const wl=def.wineLv||0;if(wl>0)amt=Math.max(1,Math.round(amt*(1-.14-(def.wineForm?.1:0))));}
if(def.PS&&def.PS.tiance)amt=Math.max(1,Math.round(amt*(1-.02*(def.tianceN||0)-(def.tianceCharge?.04:0))));
 if(def.wlAwake>0)amt=Math.max(1,Math.round(amt*.9));
 if(def.skinFeatId==='star')amt=Math.max(1,Math.round(amt*.96));
 /* VER17 朔望潮汐：涨潮增益全部伤害；退潮获得 6% 减伤 */
 if(att&&att.PS&&att.PS.tide&&att.tide==='flood')amt=Math.max(1,Math.round(amt*1.2));
 if(def.PS&&def.PS.tide&&def.tide==='ebb')amt=Math.max(1,Math.round(amt*.94));
/* 磐石：每层减伤 8%，叠满 3 层时下一次受击震退对手并回复体力 */
if(def.PS&&def.PS.bulwark){const bw=def.bulwark||0;if(bw>0)amt=Math.max(1,Math.round(amt*(1-bw*.08)));
 def.bulwarkN=(def.bulwarkN||0)+1;if(def.bulwarkN>=2&&(def.bulwark||0)<3){def.bulwarkN=0;def.bulwark=(def.bulwark||0)+1;addRing(def.x,GROUND-70,def.pal.fx,70);}
 if((def.bulwark||0)>=3&&def.hp-amt>0){def.bulwark=0;def.bulwarkN=0;def.hp=Math.min(def.maxHp,def.hp+Math.round(def.maxHp*.07));addPillar(def.x,def.pal.fx,50);addShock(def.x,GROUND-10,110,def.pal.fx2,16);shake(6);AU.sfx('slam');const a3=G.f[1-def.id];if(a3&&a3.state!=='ko'){a3.vx=-a3.facing*13;a3.stun=Math.max(a3.stun||0,24);a3.stunType='hit';a3.state='hit';}}}
/* 星甲：下一次受伤 -35% 并震退对手 */
if(def.starArmor){def.starArmor=false;amt=Math.max(1,Math.round(amt*.65));addRing(def.x,GROUND-70,'#ffe9a8',90);addShock(def.x,GROUND-10,100,def.pal.fx,16);AU.sfx('armor');
 if(G.f[1-def.id]&&G.f[1-def.id].state!=='ko')G.f[1-def.id].vx=-G.f[1-def.id].facing*12;}
const hp0=def.hp;
def.hp=Math.max(0,def.hp-amt);def.ghostDelay=28;
if(att)att._lastDealt=Math.max(0,hp0-def.hp);
if(def.CH&&def.CH.weapon==='dragonheir'&&G.phase==='fight'&&def.hp>0&&!opts.noMeterAtt)wlGainSoul(def,Math.min(8,3+amt*.06));
/* 剑意反斩：被击中时消耗 1 层剑意自动反击 */
if(def.PS&&def.PS.zen&&(def.zen||0)>0&&def.hp>0&&!opts.noZen&&att&&att.state!=='ko'){def.zen--;addArc(def.x,GROUND-64,80,-1.5,1.5,def.pal.fx,8,14);addGlyph(def.x,GROUND-186,'反斩',def.pal.fx2,22,24);AU.sfx('slash');
 def.stun=0;def.state='idle';def.move=null;def.invuln=Math.max(def.invuln||0,12);
 damage(def,att,42,{combo:false,noZen:true,noMeterAtt:true});
 att.vx=-Math.sign((att.x-def.x)||def.facing)*7;att.stun=Math.max(att.stun||0,22);att.stunType='hit';att.state='hit';}
/* 无双级·神化：神威积累 + 神佑免死 */
if(def.PS&&def.PS.divine){def.divine=Math.min(300,(def.divine||0)+4);
 if(def.hp<=0&&def.divAegis){def.divAegis=false;def.hp=1;def.ghostHp=1;def.invuln=Math.max(def.invuln||0,60);
  addRing(def.x,GROUND-70,'#ffd166',170);addPillar(def.x,'#8ff2ff',74);addGlyph(def.x,GROUND-210,'神佑',def.pal.fx2,32,36);shake(14);G.flash=Math.max(G.flash,.4);G.flashColor='#ffd166';AU.sfx('bell');
  const a2=G.f[1-def.id];if(a2&&a2.state!=='ko'){a2.vx=-a2.facing*14;a2.stun=Math.max(a2.stun||0,30);a2.stunType='hit';a2.state='hit';}}}
 /* 传说级·时渊：回溯（每回合一次） */
 if(def.PS&&def.PS.chrono){
  if(!def.rewound&&def.hp<=def.maxHp*.35&&G.phase==='fight'){
   const old=(def.hpLog&&def.hpLog.length)?def.hpLog[0]:def.maxHp;
   def.hp=Math.max(def.hp,Math.min(def.maxHp,Math.max(old,Math.round(def.maxHp*.35))));def.rewound=true;def.invuln=Math.max(def.invuln||0,40);def.ghostHp=def.hp;def.ghostDelay=60;
   addGlyph(def.x,GROUND-170,'時',def.pal.fx2,40,34);addRing(def.x,GROUND-64,def.pal.fx,120);addRing(def.x,GROUND-64,'#fff',70);addArc(def.x,GROUND-64,84,0,6.28,def.pal.fx,5,26);G.flash=Math.max(G.flash,.3);G.flashColor=def.pal.fx;shake(9);AU.sfx('bell');
   if(!G.demo)addText(def.x,GROUND-196,'回溯!',def.pal.fx2,26);}
  def.sand=Math.min(100,(def.sand||0)+4);}
if(G.mod.vamp&&att.hp>0)att.hp=Math.min(att.maxHp,att.hp+Math.round(amt*G.mod.vamp));
if(!opts.noMeterAtt)att.gainMeter(amt*.17);def.gainMeter(amt*(opts.superHit?.08:.12));att.gainDrive(18);def.gainDrive(12);
if(opts.combo!==false){const cb=G.combo[att.id];const inCombo=(def.stun>0&&def.stunType==='hit')||(def.y<0&&def.downPending);
cb.n=inCombo?cb.n+1:1;if(!inCombo)cb.dmg=0;cb.dmg+=amt;cb.counter=inCombo?(cb.counter||!!opts.counter):!!opts.counter;cb.t=70;
if(humanSide(att.id)){G.matchMaxCombo=Math.max(G.matchMaxCombo,cb.n);if(cb.n>=10)unlockAch('combo10');if(cb.n>=15)unlockAch('combo15');}}
if(opts.superFin&&att.CH.sup&&att.CH.sup.onHit&&hp0>def.hp)att.CH.sup.onHit(att,def,opts);
if(def.hp<=0&&G.phase==='fight'){G.lastHitSuper[att.id]=!!opts.superFin;G.lastArch=opts.arch||'';startKO(att,def);}}
function resolveHit(att,def,m,px,py,isProj){
if(def.invuln>0||['down','getup','ko'].includes(def.state))return false;
const dir=px<def.x?1:-1;
/* ★ 新机制：架招 PARRY */
if(def.move&&def.move.parry&&def.moveT>=def.move.parry[0]&&def.moveT<=def.move.parry[1]&&!m.super&&!m.throw){
const rip=def.move.riposte||80;
def.move=null;def.state='idle';def.moveT=0;def.invuln=14;def.gainDrive(40);def.gainMeter(12);
att.move=null;att.buf=null;att.stun=34;att.stunType='hit';att.state='hit';att.hitLevel='mid';att.vx=-dir*6;att.route.length=0;
damage(def,att,rip,{combo:false});
sparks(px,py,'#ffd166',16,9);addRing(px,py,'#ffd166',56);addRing(px,py,'#fff',30);
G.hitstop=Math.max(G.hitstop,12);shake(7);AU.sfx('parry');
 if(!G.demo){addText(def.x,GROUND-150,'PARRY!','#ffd166',24);
 if(humanSide(def.id)){STATS.parry++;saveJSON('sf7_stats',STATS);if(STATS.parry>=20)unlockAch('parry20');}}
 kitOnBlock(att,def,m,isProj);
 return true;}
/* 霸体 */
if(def.move&&def.move.armor&&def.moveT>=def.move.armor[0]&&def.moveT<=def.move.armor[1]&&!m.super){
def.hp=Math.max(0,def.hp-Math.round((m.dmg||40)*.5));def.ghostDelay=28;def.flashT=9;sparks(px,py,'#cfd6ff',8,5);AU.sfx('armor');
if(def.hp<=0&&G.phase==='fight')startKO(att,def);return true;}
const ctrl=def.ctrl||EMPTY;
const away=isProj?(dir===1?ctrl.left:ctrl.right):(att.x>def.x?ctrl.left:ctrl.right);
const guardHeld=!!ctrl.guard||away;const crouchB=guardHeld&&ctrl.down,standB=guardHeld&&!ctrl.down;
const airborne=def.y<0;const inHitStun=def.stun>0&&def.stunType==='hit';
/* ★ 精防重做 */
const baseOk=!m.unblockable&&guardHeld&&!def.move&&!inHitStun&&def.state!=='dash';
const tapAge=G.frame-def.guardTap;
const timingOk=!airborne&&def.justCool<=0&&tapAge>=0&&tapAge<=justWindow();
const heightOk=airborne?m.level!=='low':(m.level==='low'?crouchB:m.level==='high'?standB:true);
const just=baseOk&&timingOk;
const canBlock=baseOk&&(heightOk||just);
if(canBlock){
let chip=m.chip!==undefined?m.chip:(m.special?Math.round((m.dmg||0)*.12):0);
if(airborne)chip=Math.round(chip*1.15);if(def.burnout)chip=Math.max(chip,Math.round((m.dmg||40)*.12));if(just)chip=0;
if(chip>0)damage(att,def,chip,{combo:false});
const perfect=just&&tapAge<=4;
def.stun=just?Math.max(3,(m.bs||12)-(perfect?10:7)):(m.bs||12);if(airborne)def.stun=Math.max(4,def.stun-4);
def.stunType='block';def.blockLow=!!ctrl.down;def.state='block';def.guardFlash=just?18:9;
def.vx=dir*(m.push||3)*(just?.25:airborne?.45:.7);
if(!airborne&&(def.x<=72||def.x>=WORLD-72))att.vx=-dir*(m.push||3)*.5;
if(!just){const cost=m.guardcrush?34:m.super?24:m.special?14:6;def.drive=Math.max(0,def.drive-cost);
if(def.drive<=0&&!def.burnout){def.burnout=true;AU.sfx('burnout');if(!G.demo)addText(def.x,GROUND-140,'BURNOUT!','#ff3b3b',22);}}
if(att.PS.verdict){def.verdict=Math.min(3,(def.verdict||0)+1);if(!G.demo&&def.verdict===3)addText(def.x,GROUND-160,'罪印 ×3','#ff3b3b',15);}
if(just){
def.guardTap=-999;def.justCool=perfect?12:18;             /* 消费轻点，杜绝连蹭 */
sparks(px,py,perfect?'#fff':'#ffd166',perfect?18:13,perfect?11:8);
addRing(px,py,'#ffd166',perfect?70:46);addRing(px,py,'#fff',perfect?40:24);
AU.sfx(perfect?'pjust':'just');
def.gainMeter(perfect?15:8);def.gainDrive(perfect?45:25);def.justCount++;
if(def.PS.mirror)def.mirror=Math.min(3,def.mirror+1);
att.vx=-dir*(perfect?8:5.5);G.hitstop=Math.max(G.hitstop,perfect?12:7);
if(perfect){att.stun=Math.max(att.stun,20);att.stunType='block';att.state='block';att.move=null;}
if(!G.demo){addText(def.x,GROUND-136,perfect?'PERFECT JUST':'JUST GUARD',perfect?'#fff':'#ffd166',perfect?24:20);
if(humanSide(def.id)){STATS.just++;if(perfect)STATS.pjust++;saveJSON('sf7_stats',STATS);
if(STATS.just>=10)unlockAch('just10');if(STATS.pjust>=5)unlockAch('pjust5');}}}
else{sparks(px,py,'#7fd0ff',7,4);addRing(px,py,'#22e6ff',26);AU.sfx('block');def.gainDrive(10);att.gainDrive(10);att.gainMeter(2);def.gainMeter(2);
if(!G.demo&&(m.super||m.special))addText(def.x,GROUND-128,'GUARD','#7fd0ff',15);}
att.connected=true;
const forceCrush=att.PS.verdict&&def.verdict>=3;
if(m.guardcrush&&!just&&(def.burnout||def.drive<100||forceCrush)){def.stun=44;def.stunType='crush';def.state='hit';def.hitLevel='mid';def.drive=0;def.burnout=true;def.verdict=0;
if(!G.demo)addText(def.x,GROUND-130,'破防!','#ff2d78',22);AU.sfx('crush');shake(6);}
if(m.super){att.hitDone=true;att.vx=-dir*4;if(att.move)att.moveT=Math.max(att.moveT,att.move.startup+att.move.active);
if(!G.demo)addText(att.x,GROUND-150,'奥义被防!','#3bff9e',18);}
kitOnBlock(att,def,m,isProj);
return true;}
if(m.super){att.hitDone=true;att.vx=0;startSuperCinema(att,def,m.superArch);return true;}
/* 镜盾 */
let mirrored=false;
if(def.PS.mirror&&def.mirror>0&&!m.super){def.mirror--;mirrored=true;
m=Object.assign({},m,{dmgMul:(m.dmgMul||1)*.3,knockdown:false});}
const counter=!!(def.move&&def.moveT<def.move.startup+(def.move.active||0));
const cb=G.combo[att.id];const inCombo=(def.stun>0&&def.stunType==='hit')||(def.y<0&&def.downPending);
const n=inCombo?cb.n+1:1,scale=Math.max(.3,1-.08*(n-1));
const dmg=Math.round((m.dmg||40)*scale*(counter?1.2:1)*((att.PS&&att.PS.dmgMul)||1)*(m.dmgMul||1));
def.move=null;def.buf=null;def.stunType='hit';def.route.length=0;damage(att,def,dmg,{counter});
/* ★ 龙的传人：U/I/O 拳波命中回复造成伤害的 50% */
if(att&&att.CH&&att.CH.weapon==='dragonheir'&&(isProj||m.special||m.super)&&typeof wlHealOnHit==='function')wlHealOnHit(att,.5);
def.stun=(m.hs||14)+(counter?5:0);def.state='hit';def.hitLevel=m.level;
let push=(m.push||3);
if(att.PS.polarity&&def.magT>0&&att.moveKey==='impact')push*=2;
def.vx=dir*push*def.CH.weight;
/* 命中回馈：机制层 */
if(att.PS.ink)att.ink=Math.min(5,att.ink+1);
if(m.markFx||att.PS.polarity&&att.moveKey==='proj'){def.magT=360;if(!G.demo)addText(def.x,GROUND-158,'磁极标记','#ff2d78',14);}
const rootAdd=m.rootFx||(att.PS.root&&(att.moveKey==='proj'||att.moveKey==='ex'||att.moveKey==='impact')?1:0);
if(rootAdd){def.rootN=Math.min(3,(def.rootN||0)+rootAdd);
if(def.rootN>=3){def.rootN=0;def.rootT=90;if(!G.demo)addText(def.x,GROUND-166,'缠绕·禁足!','#3bff9e',18);AU.sfx('vine');sparks(def.x,GROUND-30,'#3bff9e',12,6);}}
if((m.wallSplat||(att.PS.polarity&&def.magT>0&&att.moveKey==='impact'))&&(def.x<140||def.x>WORLD-140)){def.stun+=16;def.vx=dir*14;if(!G.demo)addText(def.x,GROUND-150,'WALL SPLAT!','#ffd166',20);shake(7);sparks(px,py,'#ffd166',10,8);}
if(m.freezeFx){def.frozen=m.freezeFx;def.flashT=6;sparks(px,py,'#bfe8ff',8,5);AU.sfx('ice');}
if(m.dive&&!isProj){att.vy=-9.6;att.y=Math.min(att.y,-1);att.move=null;att.state='jump';att.airUsed=false;att.airDashes=0;addRing(att.x,GROUND+att.y-20,att.pal.fx,40);}
if(m.pullFx){def.vx=-dir*9;if(!G.demo)addText(def.x,GROUND-120,'拉近!','#ff6a3f',15);}
if(m.knockdown||def.y<0){def.vy=m.knockdown?-5.5:-6.5;def.downPending=true;if(def.y===0)def.y=-.01;}
if(mirrored){def.stun=8;def.downPending=false;def.vy=0;def.y=0;
def.x=clamp(att.x+dir*72,70,WORLD-70);def.facing=att.x>def.x?1:-1;def.invuln=26;
sparks(def.x,GROUND-60,'#9ff2ff',14,8);addRing(def.x,GROUND-60,'#9ff2ff',54);AU.sfx('glass');
if(!G.demo)addText(def.x,GROUND-150,'镜碎!','#9ff2ff',20);}
G.hitstop=Math.max(G.hitstop,m.hitstop||6);shake(m.shake||3);
sparks(px,py,att.pal.fx,m.dmg>=90?16:10,m.dmg>=90?10:6);
if(m.dmg>=90){addRing(px,py,att.pal.fx,46);addRing(px,py,'#fff',26);}
if(!m.noElem)hitBurst(att,def,m,px,py,m.dmg>=90,isProj);
AU.sfx(m.sfx||'hitM');if(m.guardcrush)AU.sfx('impact');att.connected=true;
if(!m.special&&!m.super&&!m.throw&&m.chain>=1&&m.chain<=3){if(att.route[att.route.length-1]!==m.chain)att.route.push(m.chain);}
if(counter){if(!G.demo){addText(def.x,GROUND-140,'COUNTER!','#ffd166',22);
if(humanSide(att.id)){G.counters[att.id]++;if(G.counters[att.id]>=5)unlockAch('counter5');}}
AU.sfx('counter');sparks(px,py,'#ffd166',8,7);}
if(!m.noElem)kitOnHit(att,def,m,px,py,isProj,counter);
return true;}
function meleeHits(){for(const f of G.f){const m=f.move;if(!m||!m.box||f.hitDone)continue;
if(f.moveT<=m.startup||f.moveT>m.startup+(m.active||0))continue;
const opp=G.f[1-f.id],ub=hurtRect(opp);if(!ub)continue;const hb=hitRect(f,m);
if(overlap(hb,ub)){const cx=(Math.max(hb.x1,ub.x1)+Math.min(hb.x2,ub.x2))/2,cy=(Math.max(hb.y1,ub.y1)+Math.min(hb.y2,ub.y2))/2;
if(resolveHit(f,opp,m,cx,cy,false))f.hitDone=true;}}}
function pushCollision(){const [a,b]=G.f;if(a.y!==0||b.y!==0)return;
if(['down','ko','getup'].includes(a.state)||['down','ko','getup'].includes(b.state))return;
 const dx=b.x-a.x,MIN=44*BATTLE_SCALE;if(Math.abs(dx)<MIN){const ov=MIN-Math.abs(dx),dir=dx>=0?1:-1;
 a.x=clamp(a.x-dir*ov/2,70,WORLD-70);b.x=clamp(b.x+dir*ov/2,70,WORLD-70);
 if(Math.abs(b.x-a.x)<MIN){if(a.x<=70)b.x=clamp(a.x+MIN,70,WORLD-70);else if(a.x>=WORLD-70)b.x=clamp(a.x-MIN,70,WORLD-70);
 else if(b.x<=70)a.x=clamp(b.x+MIN,70,WORLD-70);else if(b.x>=WORLD-70)a.x=clamp(b.x-MIN,70,WORLD-70);}}}
function tryThrow(att,def){
 if(def.y===0&&def.stun<=0&&def.invuln<=0&&!['down','getup','ko','thrown'].includes(def.state)&&Math.abs(def.x-att.x)<(att.MV.throw.range+16)*BATTLE_SCALE){
const vd=!!(att.PS.verdict&&def.verdict>=3);
G.cinema={type:'throw',att,def,t:0,dur:46,dir:att.facing,broken:false,dmg:Math.round(118*(vd?1.6:1)),inp:null,unbreakable:vd};
if(vd){def.verdict=0;if(!G.demo)addText(att.x,GROUND-186,'判决·不可解!','#ff3b3b',20);}
att.state='throw';att.move=null;att.moveT=0;att.vx=0;att.hitDone=true;att.connected=true;att.dashHold=0;
def.state='thrown';def.move=null;def.buf=null;def.stun=0;def.stunType='';def.vx=0;def.vy=0;def.downPending=false;
G.hitstop=5;AU.sfx('grab');sparks(att.x+att.facing*40,GROUND-72,'#ffffff',7,4);
if(!G.demo){addText(att.x,GROUND-158,'THROW','#ffd166',18);
if(humanSide(att.id)){STATS.throws++;saveJSON('sf7_stats',STATS);if(STATS.throws>=10)unlockAch('throw10');}}}
else{AU.sfx('whoosh');if(!G.demo)addText(att.x,GROUND-150,'投技落空','#7d6ba3',14);}}
function throwCinemaStep(c){const a=c.att,d=c.def,t=c.t;a.facing=c.dir;a.y=0;a.vy=0;a.vx=0;
if(c.broken){if(t>=16){a.state='idle';a.move=null;d.state='idle';d.move=null;G.cinema=null;}return;}
if(t<=9){d.x=clamp(lerp(d.x,a.x+c.dir*48,.45),70,WORLD-70);d.y=0;
const dc=(c.inp&&c.inp[d.id])||null;const brk=!c.unbreakable&&((dc&&dc.e&&dc.e.lp)||(d.ai&&rnd()<d.ai.D.throw*.3));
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
if(arch==='rush'){f.move=base;f.move.pose='superRush';f.invuln=10;}
else if(arch==='grab'){f.move=base;f.move.pose='reach';f.move.startup=16;f.move.active=8;f.move.recovery=40;f.move.total=64;f.move.lunge=[14,26,9];f.move.box=[6,58,-96,-40];f.move.chip=38;f.move.bs=22;f.invuln=10;}
else if(arch==='blitz'){sparks(f.x,GROUND-60,f.pal.fx,9,6);f.x=clamp(opp.x+side*132,70,WORLD-70);f.facing=opp.x>f.x?1:-1;sparks(f.x,GROUND-60,f.pal.fx,9,6);
f.move=base;f.move.pose='slash';f.move.startup=14;f.move.active=6;f.move.recovery=34;f.move.total=54;f.move.lunge=[12,24,10];f.move.box=[10,76,-100,-32];f.invuln=10;AU.sfx('dash');}
else if(arch==='aerial'){f.move=base;f.move.pose='rise';f.move.startup=13;f.move.active=9;f.move.recovery=32;f.move.total=54;f.move.lunge=null;f.move.box=[0,58,-130,-20];f.move.rise=-13;f.invuln=10;}
else if(arch==='genesis'){spawnSuperProj(f,'genesis');sparks(f.x,GROUND-60,f.pal.fx,11,7);f.x=clamp(opp.x+side*150,70,WORLD-70);f.facing=opp.x>f.x?1:-1;
sparks(f.x,GROUND-60,f.pal.fx,11,7);addRing(f.x,GROUND-60,f.pal.fx,60);f.move=base;f.move.pose='overhead';f.move.startup=18;f.move.active=8;f.move.recovery=36;f.move.total=62;f.move.lunge=[16,30,12];f.move.box=[10,86,-112,-16];f.invuln=12;AU.sfx('dash');}
else if(arch==='ink'){f.move=base;f.move.pose='slash';f.move.startup=14;f.move.active=9;f.move.recovery=32;f.move.total=55;f.move.lunge=[10,24,10];f.move.box=[0,88,-116,-20];f.invuln=10;}
else if(arch==='rail'){f.move=base;f.move.pose='shoot';f.move.startup=20;f.move.active=7;f.move.recovery=34;f.move.total=61;f.move.lunge=null;f.move.box=[10,330,-98,-52];f.invuln=12;AU.sfx('charge');}
else if(arch==='drum'){f.move=base;f.move.pose='quake';f.move.startup=14;f.move.active=9;f.move.recovery=32;f.move.total=55;f.move.lunge=null;f.move.box=[-90,116,-104,-8];f.invuln=12;}
else if(arch==='bloom'){f.move=base;f.move.pose='hadouken';f.move.startup=14;f.move.active=9;f.move.recovery=32;f.move.total=55;f.move.lunge=null;f.move.box=[-40,96,-124,-8];f.invuln=10;}
else if(arch==='mirror'){sparks(f.x,GROUND-60,f.pal.fx,10,7);f.x=clamp(opp.x+side*118,70,WORLD-70);f.facing=opp.x>f.x?1:-1;
f.move=base;f.move.pose='slash';f.move.startup=12;f.move.active=8;f.move.recovery=32;f.move.total=52;f.move.lunge=[10,22,11];f.move.box=[8,80,-108,-26];f.invuln=12;AU.sfx('glass');}
 else if(arch==='judgement'){f.move=base;f.move.pose='overhead';f.move.startup=18;f.move.active=8;f.move.recovery=34;f.move.total=60;f.move.lunge=[14,26,9];f.move.box=[0,94,-118,-8];f.invuln=12;AU.sfx('bell');}
 else if(arch==='shadow'){sparks(f.x,GROUND-60,f.pal.fx,10,7);f.x=clamp(opp.x+side*124,70,WORLD-70);f.facing=opp.x>f.x?1:-1;
  sparks(f.x,GROUND-60,f.pal.fx,10,7);f.move=base;f.move.pose='slash';f.move.startup=12;f.move.active=8;f.move.recovery=32;f.move.total=52;f.move.lunge=[10,22,11];f.move.box=[8,78,-104,-28];f.invuln=12;AU.sfx('dash');}
 else if(arch==='magma'){f.move=base;f.move.pose='quake';f.move.startup=15;f.move.active=9;f.move.recovery=32;f.move.total=56;f.move.lunge=null;f.move.box=[-96,116,-120,-6];f.invuln=12;AU.sfx('charge');}
 else if(arch==='chrono'){f.move=base;f.move.pose='slash';f.move.startup=14;f.move.active=8;f.move.recovery=34;f.move.total=56;f.move.lunge=[8,22,12];f.move.box=[0,86,-116,-14];f.invuln=12;AU.sfx('bell');}
 else if(arch==='divine'){spawnSuperProj(f,'divine');sparks(f.x,GROUND-60,f.pal.fx,12,8);f.x=clamp(opp.x+side*150,70,WORLD-70);f.facing=opp.x>f.x?1:-1;
  addRing(f.x,GROUND-60,f.pal.fx,90);addRing(f.x,GROUND-60,f.pal.fx2,60);f.move=base;f.move.pose='overhead';f.move.startup=18;f.move.active=8;f.move.recovery=36;f.move.total=62;f.move.lunge=[16,30,12];f.move.box=[10,90,-116,-14];f.invuln=14;AU.sfx('roar');}
 else if(arch==='cr7'){const S=f.CH.sup;sparks(f.x,GROUND-60,f.pal.fx,12,8);addRing(f.x,GROUND-60,f.pal.fx2,100);addGlyph(f.x,GROUND-210,'SIUUU!',f.pal.fx2,26,40);
  f.move={pose:'kick',startup:10,active:10,recovery:26,total:46,dmg:Math.round(S.dmg*1.5),hs:30,bs:16,push:8,level:'mid',box:[12,86,-200,-8],lunge:[2,20,18],chain:0,special:true,super:true,superArch:'cr7',knockdown:false,hitstop:10,shake:8,sfx:'hitH'};f.moveT=10;f.invuln=12;}
 else if(arch==='wenlei'){const S=f.CH.sup;sparks(f.x,GROUND-60,f.pal.fx,12,8);addRing(f.x,GROUND-60,f.pal.fx2,110);addGlyph(f.x,GROUND-222,'龙腾四海',f.pal.fx2,26,40);
  f.x=clamp(opp.x+side*128,70,WORLD-70);f.facing=opp.x>f.x?1:-1;sparks(f.x,GROUND-60,f.pal.fx,12,8);addRing(f.x,GROUND-60,f.pal.fx,70);
  f.move={pose:'wlSuperF',startup:8,active:10,recovery:26,total:44,dmg:Math.round(S.dmg*1.3),hs:30,bs:16,push:9,level:'mid',box:[8,92,-158,-8],lunge:[2,18,14],chain:0,special:true,super:true,superArch:'wenlei',knockdown:false,hitstop:10,shake:8,sfx:'hitH'};f.moveT=8;f.invuln=24;AU.sfx('dash');}
 else{if(arch==='rain')spawnSkyStar(f);else spawnSuperProj(f,arch);
f.move={pose:arch==='barrage'?'shoot':arch==='rain'?'rise':'hadouken',startup:14,active:0,recovery:34,total:48,box:null,chain:0,special:true};f.moveT=14;f.invuln=8;}
f.move.superArch=arch;
const S=f.CH.sup;if(S.box&&f.move.box)f.move.box=S.box.slice();}
function setFakePose(a,pose){a.move={pose,startup:1,active:60,recovery:1,total:62,box:null,chain:0};a.moveT=3;a.state='attack';}
function startSuperCinema(att,def,arch){
if(G.cinema)return;
arch=arch||att.CH.sup.arch;
const S=att.CH.sup,gap=S.gap||7;
const times=(S.hitTimes&&S.hitTimes.length)?S.hitTimes.slice():[];
if(!times.length)for(let i=0;i<S.hits;i++)times.push(8+i*gap);
const fin=times[times.length-1]+8;
G.cinema={type:'super',arch,att,def,t:0,times,fin,dur:S.cinemaDur||fin+16,S,dir:att.x<def.x?1:-1,routeMul:att._routeReady?1.25:1};
 if(arch==='blitz'&&att.CH.weapon==='jadedragon'&&(att.wineLv||0)>=1){const c=G.cinema;c.wineEvo=true;c.times=[];for(let i=0;i<16;i++)c.times.push(6+i*3);c.fin=c.times[15]+8;c.dur=Math.max(c.dur||0,c.fin+16);c.times=c.times.map(v=>v);}
att._routeReady=false;
def.state='hit';def.stun=99;def.stunType='hit';def.hitLevel='mid';
def.move=null;def.vx=0;def.vy=0;def.downPending=false;def.route.length=0;
if(arch!=='aerial'&&arch!=='rain'&&arch!=='bloom')def.y=0;
G.flash=.32;G.flashColor=att.pal.fx;
if(arch==='genesis'||arch==='dragon')AU.sfx('roar');}
function segIndex(c){let k=0;for(const tm of c.times)if(c.t>=tm)k++;return k;}
function cinemaStep(){const c=G.cinema;if(!c)return;
if(G.phase!=='fight'){c.att.move=null;c.att.state='idle';c.att.y=0;c.att.vy=0;G.cinema=null;return;}
c.t++;if(c.type==='throw'){throwCinemaStep(c);return;}
if(!c.times||!c.S){G.cinema=null;c.att.move=null;c.att.state='idle';return;}
const a=c.att,d=c.def,t=c.t,S=c.S,arch=c.arch,seg=segIndex(c);d.stun=99;
cinemaFlair(c);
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
case 'rain':{a.y=-46;setFakePose(a,'fall');d.x=clamp(d.x,90,WORLD-90);d.y=0;d.vy=0;d.vx=0;a.facing=d.x>=a.x?1:-1;break;}
case 'dragon':a.x=lerp(a.x,clamp(d.x-c.dir*62,70,WORLD-70),.1);a.y=0;setFakePose(a,t>c.fin-10?'rise':'hadouken');a.facing=d.x>=a.x?1:-1;break;
case 'genesis':{if(t<c.fin-6){const off=[[72,0],[-72,0],[0,-132]],o=off[seg%3];a.x=clamp(d.x+o[0],70,WORLD-70);a.y=o[1];a.facing=d.x>=a.x?1:-1;setFakePose(a,'overhead');}
else{a.x=lerp(a.x,d.x,.3);a.y=lerp(a.y,-60,.25);setFakePose(a,'overhead');}break;}
case 'ink':{a.y=-24;setFakePose(a,'slash');a.facing=d.x>=a.x?1:-1;d.y=0;d.vx=0;
if(t%3===0)addInk(d.x+rnd(-70,70),GROUND-rnd(20,150),t%2?a.pal.fx:'#1a1a22',2);break;}
case 'rail':{a.y=0;setFakePose(a,'shoot');a.facing=d.x>=a.x?1:-1;
d.x=clamp(d.x+c.dir*2.2,90,WORLD-90);d.y=0;
if(t%2===0)addTracer(a.x+a.facing*40,GROUND-76,d.x,GROUND-76,t%4?a.pal.fx:a.pal.fx2);break;}
case 'drum':{a.y=0;setFakePose(a,'quake');d.y=0;d.vx=0;a.facing=d.x>=a.x?1:-1;break;}
case 'bloom':{a.y=0;setFakePose(a,'hadouken');a.facing=d.x>=a.x?1:-1;
d.y=-Math.min(96,t*3);d.vx=0;
if(t%3===0)addP({type:'petal',x:d.x+rnd(-40,40),y:GROUND+d.y-rnd(0,80),vx:rnd(-.6,.6),vy:rnd(-1.2,-.2),life:26,max:26,size:rnd(2,4),col:a.pal.fx});break;}
case 'mirror':{const off=[[-70,0],[70,0],[0,-116],[-56,-52],[56,-52]],o=off[seg%5];
a.x=clamp(d.x+o[0],70,WORLD-70);a.y=o[1];a.facing=d.x>=a.x?1:-1;setFakePose(a,'slash');d.y=0;
if(t%4===0)addRing(d.x,GROUND-70,a.pal.fx2,60);break;}
 case 'judgement':{a.y=-70;setFakePose(a,'overhead');a.facing=d.x>=a.x?1:-1;d.y=0;d.vx=0;
 if(t%3===0)addTracer(d.x+rnd(-40,40),GROUND-330,d.x+rnd(-20,20),GROUND-40,a.pal.fx2);break;}
 case 'shadow':{const off=[[-66,0],[66,0],[0,-112],[-52,-44],[52,-44],[-40,0]],o=off[seg%6];a.x=clamp(d.x+o[0],70,WORLD-70);a.y=o[1];a.facing=d.x>=a.x?1:-1;setFakePose(a,'slash');d.y=0;break;}
 case 'magma':{a.y=0;setFakePose(a,'quake');d.y=0;d.vx=0;a.facing=d.x>=a.x?1:-1;if(t%4===0)addPillar(d.x+rnd(-70,70),t%8?a.pal.fx:a.pal.fx2,rnd(20,34));break;}
 case 'tide':{a.y=0;setFakePose(a,'hadouken');a.facing=d.x>=a.x?1:-1;d.y=0;d.vx=0;if(t%3===0)addStreak(d.x+rnd(-60,60),GROUND-rnd(20,140),rnd(-2,2),rnd(3,6),24,a.pal.fx);break;}
 case 'gear':{a.y=0;setFakePose(a,'shoot');a.facing=d.x>=a.x?1:-1;if(t%2===0)addTracer(a.x+a.facing*40,GROUND-rnd(50,110),d.x+rnd(-20,20),GROUND-rnd(40,100),t%4?a.pal.fx:a.pal.fx2);break;}
 case 'fate':{a.y=-30;setFakePose(a,'hadouken');a.facing=d.x>=a.x?1:-1;d.y=0;d.vx=0;if(t%4===0)addP({type:'glyph',x:d.x+rnd(-70,70),y:GROUND-rnd(100,180),text:String(1+Math.floor(rnd(6))),col:a.pal.fx2,size:18,life:22,max:22,vy:-.4});break;}
  case 'chrono':{const off=[[-74,0],[74,0],[0,-128],[-56,-56],[56,-56]],o=off[seg%5];a.x=clamp(d.x+o[0],70,WORLD-70);a.y=o[1];a.facing=d.x>=a.x?1:-1;setFakePose(a,'overhead');d.y=0;if(t%3===0)addArc(d.x,GROUND-64,60+t%30,t*.2,t*.2+4.6,a.pal.fx,3,12);break;}
  case 'divine':{const off=[[78,0],[-78,0],[0,-136],[60,-60],[-60,-60]],o=off[seg%5];a.x=clamp(d.x+o[0],70,WORLD-70);a.y=o[1];a.facing=d.x>=a.x?1:-1;setFakePose(a,'overhead');d.y=0;
   if(t%4===0)addPillar(d.x+rnd(-60,60),t%8?a.pal.fx:a.pal.fx2,rnd(30,50));
   if(t%6===0)addArc(d.x,GROUND-64,70+(t%30),t*.2,t*.2+4.4,a.pal.fx2,3,12);break;}
  case 'cr7':{if(c.balls){for(const b of c.balls)b.t++;c.balls=c.balls.filter(b=>b.t<b.dur+3);}
   a.facing=d.x>=a.x?1:-1;
   const _cr7shoot=(dur,big)=>{c.ballN=(c.ballN||0)+1;c.balls=c.balls||[];c.balls.push({x0:a.x+a.facing*46,y0:GROUND+a.y-62,x1:d.x,y1:GROUND+d.y-64,arc:26,bend:(c.ballN%2?1:-1)*(big?22:13),spin:c.ballN*1.7,dur,t:0,big:!!big,col:a.pal.fx2});AU.sfx('swing');if(!big)addArc(a.x+a.facing*30,GROUND+a.y-70,34,-1.4,.4,c.ballN%2?a.pal.fx2:a.pal.fx,3.6,10);};
   if(t<20){d.y=0;d.vx=0;a.y=0;setFakePose(a,t<8?'kick':t<14?'flyingkick':'kick');if(t===4||t===10||t===16)_cr7shoot(8,false);}
   else if(t<c.fin-8){d.y=-122;d.vx=0;d.vy=0;a.y=-106;a.x=clamp(d.x-c.dir*112,70,WORLD-70);setFakePose(a,(t>>2)%2?'kick':'flyingkick');if(t%4===0)_cr7shoot(4,false);}
   else{d.y=-96;d.vx=0;d.vy=0;a.y=-106;a.x=lerp(a.x,clamp(d.x-c.dir*48,70,WORLD-70),.35);setFakePose(a,'flyingkick');if(t===c.fin-8)_cr7shoot(9,true);}
   if(t===20){addRing(d.x,GROUND-110,a.pal.fx2,112);addShock(d.x,GROUND-8,126,a.pal.fx,18);for(let i=0;i<6;i++)addStreak(d.x,GROUND-112,rnd(-6,6),rnd(-8,-2),26,i%2?a.pal.fx:a.pal.fx2);}
    if(t===c.fin-8){G.flash=Math.max(G.flash,.24);G.flashColor=a.pal.fx2;addRing(d.x,GROUND-102,a.pal.fx2,150);addRing(d.x,GROUND-102,a.pal.fx,98);}
    break;}
   case 'wenlei':{a.facing=d.x>=a.x?1:-1;d.vx=0;
    if(t<12){d.y=0;a.y=0;a.x=lerp(a.x,clamp(d.x-c.dir*84,70,WORLD-70),.25);setFakePose(a,'wlSuperW');}
    else if(t<c.fin-8){const off=[[64,0],[-64,0],[0,-108],[58,-50],[-58,-50],[46,0],[0,-146],[-46,-38]],o=off[seg%8];a.x=clamp(d.x+o[0],70,WORLD-70);a.y=t<40?o[1]:-Math.min(116,(t-40)*4.8);a.facing=d.x>=a.x?1:-1;d.y=0;setFakePose(a,seg%2?'wlU1':(seg%3===0?'wlPalm':'wlU2'));
      if((t===20||t===Math.floor((c.fin-12)/2)+8)&&typeof wlAddFx==='function')wlAddFx({type:'dragon',x:clamp(a.x+a.facing*90,60,WORLD-60),y:GROUND-96,len:230,scale:.98,phase:t*.05,spin:.14,dir:a.facing,col:a.pal.fx2,col2:a.pal.fx,life:26,max:26,amp:.9,alpha:.66});
     if(t%3===0)addP({type:'pstar',x:a.x+a.facing*rnd(-30,40),y:GROUND+a.y-rnd(10,120),vx:rnd(-.6,.6),vy:rnd(-1.6,-.4),life:20,max:20,size:rnd(2.6,4.8),col:t%2?a.pal.fx2:a.pal.fx});
     if(t%6===0)addArc(a.x,GROUND+a.y-68,54,t*.2,t*.2+3.6,t%12?a.pal.fx2:a.pal.fx,3.2,12);}
    else{d.y=-Math.min(132,(t-(c.fin-8))*12);d.vy=0;a.y=d.y-8;a.x=lerp(a.x,clamp(d.x-c.dir*72,70,WORLD-70),.32);setFakePose(a,'wlSuperF');}
     if(t===14||t===c.fin-12){addRing(d.x,GROUND-70,a.pal.fx2,130);addShock(d.x,GROUND-8,150,a.pal.fx,18);G.flash=Math.max(G.flash,.16);G.flashColor=a.pal.fx2;}
    break;}}
 const k=c.times.indexOf(t);
if(k>=0){const sc=Math.max(.55,1-.05*k)*(c.routeMul||1);
damage(a,d,Math.round(S.dmg*sc),{combo:true,superFin:true,arch,noMeterAtt:true,superHit:true});
const hx=d.x,hy=GROUND+d.y-76;sparks(hx,hy,k%2?a.pal.fx2:a.pal.fx,12,8);addRing(hx,hy,a.pal.fx,40);shake(6);AU.sfx('hitH');d.animT+=6;
if(S.freeze)d.frozen=S.freeze;
if(arch==='blitz'||arch==='genesis'||arch==='mirror')addTracer(a.x,GROUND+a.y-70,hx,hy,a.pal.fx);
if(arch==='genesis')addPillar(hx,a.pal.fx,28);
if(arch==='field'){addPillar(hx,'#bfe8ff',40);AU.sfx('ice');}
if(arch==='storm')for(let i=0;i<5;i++)addP({type:'petal',x:hx+rnd(-50,50),y:hy+rnd(-50,50),vx:rnd(-1,1),vy:rnd(-1,1),life:22,max:22,size:3,col:a.pal.fx});
if(arch==='barrage'){const ox=k%2?d.x-c.dir*170:a.x+a.facing*30,oy=k%2?GROUND-170:GROUND-80;addTracer(ox,oy,hx,hy,a.pal.fx);AU.sfx('gun');}
if(arch==='summon')addWisp(a.x+a.facing*40,GROUND-40-k*16,c.dir*34,0,a.pal.fx);
if(arch==='chain')addRing(a.x,GROUND-60,a.pal.fx,70);
if(arch==='rain'){addMeteor(hx+rnd(-16,16),GROUND-300,a.pal.fx);addRing(hx,GROUND-10,a.pal.fx,50);}
if(arch==='rush'&&k>=S.hits-2)addPillar(hx,a.pal.fx,36);
if(arch==='ink'){addInk(hx,hy,'#1a1a22',7);addRing(hx,hy,'#ff3b3b',52);AU.sfx('ink');}
if(arch==='rail'){addTracer(a.x,GROUND-76,hx+c.dir*200,GROUND-76,a.pal.fx2);addPillar(hx,a.pal.fx,26);AU.sfx('rail');}
if(arch==='drum'){addRing(a.x,GROUND-60,a.pal.fx,90+k*14);addRing(a.x,GROUND-60,'#fff',40);AU.sfx('drum');shake(8);}
if(arch==='bloom'){addPillar(hx,'#3bff9e',34);AU.sfx('vine');for(let i=0;i<6;i++)addP({type:'petal',x:hx+rnd(-60,60),y:hy+rnd(-40,40),vx:rnd(-1.4,1.4),vy:rnd(-1.6,.4),life:26,max:26,size:3.4,col:a.pal.fx});}
if(arch==='mirror'){addRing(hx,hy,a.pal.fx2,54);AU.sfx('glass');}
 if(arch==='judgement'){addPillar(hx,a.pal.fx2,44);addRing(hx,GROUND-10,a.pal.fx,80);AU.sfx('bell');shake(9);}
 if(arch==='shadow')addTracer(a.x,GROUND+a.y-70,hx,hy,a.pal.fx);
 if(arch==='magma'){addPillar(hx,a.pal.fx,34);addFlame(hx,hy,a.pal.fx,6,18);AU.sfx('fire');}
 if(arch==='tide'){addRing(hx,GROUND-10,a.pal.fx,70);for(let i=0;i<4;i++)addStreak(hx,hy,rnd(-6,6),rnd(-6,-2),24,a.pal.fx2);}
 if(arch==='gear'){addTracer(a.x+a.facing*40,GROUND-70,hx,hy,a.pal.fx);addShard(hx,hy,a.pal.fx2,4,5,[a.pal.fx,a.pal.fx2,'#fff']);}
 if(arch==='fate'){addStarBurst(hx,hy,a.pal.fx,6,6);addGlyph(hx,hy-30,String(1+Math.floor(rnd(6))),a.pal.fx2,22,20);}
  if(arch==='chrono'){addArc(hx,hy,50,0,6.28,a.pal.fx,4,16);addTracer(a.x,GROUND+a.y-70,hx,hy,a.pal.fx2);}
  if(arch==='divine'){addArc(hx,hy,60,0,6.28,a.pal.fx2,4,16);addPillar(hx,a.pal.fx,40);addStarBurst(hx,hy,a.pal.fx,8,7);}
    if(arch==='cr7'){addRing(hx,hy,a.pal.fx2,54);addRing(hx,hy,a.pal.fx,34);addArc(hx,hy,42+ (k%3)*7,-1.5,.75,k%2?a.pal.fx2:a.pal.fx,5,12);addStarBurst(hx,hy,k%2?'#ffffff':a.pal.fx2,4,5);}
    if(c.wineEvo){addFlame(hx,hy,k%2?a.pal.fx:a.pal.fx2,5,14);addRing(hx,hy,k%2?a.pal.fx2:a.pal.fx,40+(k%3)*8);if(k%4===0)addGlyph(hx,hy-30,'爆',a.pal.fx2,22,16);}
    if(arch==='wenlei'){addRing(hx,hy,a.pal.fx2,60+k*6);addArc(hx,hy,50+(k%3)*8,-1.6,.85,k%2?a.pal.fx2:a.pal.fx,6,13);addStarBurst(hx,hy,k%2?'#ffffff':a.pal.fx2,5,6);if(k%2===0)addPillar(hx,k===S.hits-1?a.pal.fx2:a.pal.fx,k===S.hits-1?48:24);if(k===3)addGlyph(hx,hy-30,'龍',a.pal.fx2,26,18);if(k===S.hits-1){addGlyph(hx,hy-58,'真龙·四海',a.pal.fx2,30,24);shake(10);G.flash=Math.max(G.flash,.3);G.flashColor=a.pal.fx2;}}}
if(t===c.fin){d.stun=40;d.state='hit';
if(S.noLaunch){d.vy=0;d.vx=0;d.y=0;d.downPending=false;}
else{d.vy=-11;d.vx=(d.x>=a.x?1:-1)*7;d.downPending=true;d.y=Math.min(d.y,-.01);}
a.y=0;a.vy=0;shake(14);G.flash=.4;G.flashColor=a.pal.fx;addRing(d.x,GROUND-80,'#fff',90);AU.sfx(arch==='genesis'||arch==='dragon'?'roar':'slam');
if(arch==='genesis'){for(let i=0;i<3;i++)addRing(d.x,GROUND-80-i*26,a.pal.fx,110+i*30);addPillar(d.x,a.pal.fx,70);G.flash=.55;shake(17);}
if(arch==='grab'||arch==='aerial'||arch==='judgement'){addRing(d.x,GROUND-6,a.pal.fx,130);addDust(d.x,GROUND,12);addPillar(d.x,a.pal.fx,50);AU.sfx('quake');}
if(arch==='dragon')for(let i=0;i<3;i++)addRing(d.x,GROUND-80-i*30,a.pal.fx,110+i*30);
if(arch==='drum'){for(let i=0;i<4;i++)addRing(a.x,GROUND-60,a.pal.fx,120+i*40);AU.sfx('drum');}
 if(arch==='ink')addInk(d.x,GROUND-70,'#1a1a22',14);
 if(arch==='magma'){for(let i=0;i<3;i++)addPillar(d.x+i*44-44,a.pal.fx,44);addFlame(d.x,GROUND-40,a.pal.fx,12,40);G.flash=Math.max(G.flash,.3);}
 if(arch==='chrono'){addArc(d.x,GROUND-80,90,0,6.28,a.pal.fx,5,26);addGlyph(d.x,GROUND-190,'時',a.pal.fx2,46,34);}
 if(arch==='tide'){for(let i=0;i<5;i++)addStreak(d.x+rnd(-60,60),GROUND-rnd(10,120),rnd(-4,4),rnd(-8,-3),28,a.pal.fx);}
 if(arch==='shadow'){for(let i=0;i<4;i++)addBolt(d.x+rnd(-40,40),GROUND-rnd(20,160),d.x+rnd(-10,10),GROUND-70,a.pal.fx,2.4,9);}
  if(arch==='cr7'){addPillar(d.x,a.pal.fx,64);addRing(d.x,GROUND-90,a.pal.fx2,130);addRing(d.x,GROUND-90,a.pal.fx,96);addRing(d.x,GROUND-90,'#ffffff',54);addShock(d.x,GROUND-8,170,a.pal.fx2,20);cr7BallBurst(d.x,GROUND-92,a.pal.fx,a.pal.fx2,true,false);addGlyph(d.x,GROUND-214,'SIUUU!',a.pal.fx2,34,42);shake(10);G.flash=Math.max(G.flash,.35);G.flashColor=a.pal.fx2;}
 if(c.wineEvo){const hb=Math.round(a.maxHp*.15);a.hp=Math.min(a.maxHp,a.hp+hb);a.ghostHp=Math.max(a.ghostHp||0,a.hp);for(let i=0;i<3;i++){addPillar(d.x+(i-1)*46,i%2?a.pal.fx:a.pal.fx2,56);addRing(d.x,GROUND-80-i*24,a.pal.fx2,108+i*26);}addGlyph(d.x,GROUND-232,'龙腾爆爆回',a.pal.fx2,32,42);addGlyph(a.x,GROUND-196,'+'+hb,'#8dffb8',22,20);G.flash=Math.max(G.flash,.42);G.flashColor=a.pal.fx2;shake(14);}
 if(arch==='wenlei'){addPillar(d.x,a.pal.fx2,84);addPillar(d.x-58,a.pal.fx,54);addPillar(d.x+58,a.pal.fx,54);for(let i=0;i<4;i++)addRing(d.x,GROUND-86-i*26,i%2?a.pal.fx:a.pal.fx2,116+i*32);addRing(d.x,GROUND-86,'#ffffff',72);addShock(d.x,GROUND-8,230,a.pal.fx2,24);addGlyph(d.x,GROUND-228,'龙腾四海',a.pal.fx2,38,48);
   if(typeof wlAddFx==='function'){wlAddFx({type:'dragon',x:d.x,y:GROUND-122,len:340,scale:1.46,phase:0,col:a.pal.fx2,col2:a.pal.fx,life:52,max:52,amp:1.12,alpha:.95});wlAddFx({type:'dragon',x:d.x+d.dir*40,y:GROUND-150,len:250,scale:1.05,phase:2.6,dir:-a.facing,col:a.pal.fx,col2:a.pal.fx2,life:40,max:40,amp:.9,alpha:.66});}
   shake(16);G.flash=Math.max(G.flash,.6);G.flashColor=a.pal.fx2;
   if(typeof wlSuperReward==='function')wlSuperReward(a);}}
if(c.S&&c.S.onTick)c.S.onTick(a,d,c);
if(t>=c.dur){a.move=null;a.state='idle';a.moveT=0;a.y=0;a.vy=0;G.cinema=null;}}
