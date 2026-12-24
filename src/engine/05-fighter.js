/* ================= fighter ================= */
function skinIdx(char){return (CFG.skins&&CFG.skins[char])||0;}
function mixHex(a,b,t){try{const pa=parseInt(a.slice(1),16),pb=parseInt(b.slice(1),16);const r=Math.round(((pa>>16)&255)*(1-t)+((pb>>16)&255)*t),g=Math.round(((pa>>8)&255)*(1-t)+((pb>>8)&255)*t),bl=Math.round((pa&255)*(1-t)+(pb&255)*t);return '#'+((1<<24)+(r<<16)+(g<<8)+bl).toString(16).slice(1);}catch(e){return b||a;}}
function skinPal(base,char,idx){if(idx===undefined)idx=skinIdx(char);const list=SKINS[char];const s=list&&list[idx-1];if(!s)return base;
 const o=Object.assign({},base);for(const k in s.pal)o[k]=s.pal[k];
 /* 换色彻底：发色、服装底色、裤子、手套、靴子、金属件全部参与换色 */
 const fx=s.pal.fx||base.fx,vest=s.pal.vest||base.vest,vest2=s.pal.vest2||base.vest2,trim=s.pal.trim||base.trim;
 if(!s.pal.hair)o.hair=mixHex(base.hair,fx,.64);
 if(!s.pal.suit)o.suit=mixHex(base.suit,vest2,.56);
 if(!s.pal.leg)o.leg=mixHex(base.leg,vest2,.5);
 if(!s.pal.head)o.head=mixHex(base.head,vest2,.45);
 if(!s.pal.glove)o.glove=mixHex(base.glove,vest,.58);
 if(!s.pal.boot)o.boot=mixHex(base.boot,vest2,.48);
 if(!s.pal.metal)o.metal=mixHex(trim,'#ffffff',.42);
 if(!s.pal.aura)o.aura=fx;
 return o;}
const SKIN_FEAT_POOL={flame:{id:'flame',name:'烈焰余烬',desc:'命中附加轻微灼烧'},thunder:{id:'thunder',name:'静电充能',desc:'命中额外 +3 奥义'},ice:{id:'ice',name:'霜寒气息',desc:'命中使对手轻度冰缓减速'},wind:{id:'wind',name:'疾风步',desc:'移动与奔跑速度 +5%'},void:{id:'void',name:'暗影汲取',desc:'命中偷取对手 3 点斗气'},gold:{id:'gold',name:'黄金开场',desc:'每回合开局额外 +22 奥义'},petal:{id:'petal',name:'花舞疗愈',desc:'命中回复自身 3 点体力'},star:{id:'star',name:'星辉护佑',desc:'受到的伤害 -4%'},bubble:{id:'bubble',name:'潮汐共鸣',desc:'斗气回复速度 +20%'},blood:{id:'blood',name:'嗜血印记',desc:'命中吸血 4%'},ink:{id:'ink',name:'墨染之笔',desc:'命中使对手墨染减速'}};
const SKIN_FEAT_CACHE=new Map();
function skinFeat(char,idx){if(idx===undefined)idx=skinIdx(char);const key=char+':'+idx;if(SKIN_FEAT_CACHE.has(key))return SKIN_FEAT_CACHE.get(key);
 if(!idx){const v={id:'none',name:'原皮',desc:''};SKIN_FEAT_CACHE.set(key,v);return v;}
 const list=SKINS[char],s=list&&list[idx-1],fx=s&&s.fx;
 const custom=(typeof GAL_SKIN_FEATS!=='undefined')?GAL_SKIN_FEATS[key]:null;
 const base=custom?Object.assign({},SKIN_FEAT_POOL[custom.id]||{name:custom.name,desc:custom.desc},custom):(SKIN_FEAT_POOL[fx]||{id:'pulse',name:'奥义共鸣',desc:'命中额外 +2 奥义'});
 const v=Object.assign({tag:base.name},base);SKIN_FEAT_CACHE.set(key,v);return v;}
function skinOnHit(att,def,m,isProj){if(!att||!def||m.noElem)return;const id=att.skinFeatId;if(!id||id==='none')return;
 if(id==='flame'){def.burnT=Math.max(def.burnT||0,90);if(!def.burnN)def.burnN=1;}
 else if(id==='thunder')att.gainMeter(3);
 else if(id==='ice')def.chillT=Math.max(def.chillT||0,60);
 else if(id==='void'){def.drive=Math.max(0,def.drive-3);att.drive=Math.min(600,att.drive+3);}
 else if(id==='petal')att.hp=Math.min(att.maxHp,att.hp+3);
 else if(id==='blood')att.hp=Math.min(att.maxHp,att.hp+Math.max(1,Math.round((m.dmg||30)*.04)));
 else if(id==='ink')def.inkT=Math.max(def.inkT||0,90);
 else if(id==='pulse')att.gainMeter(2);}
function getPal(char,isP2){const same=G.f.length===2&&G.f[0].char===G.f[1].char;return skinPal((same&&isP2)?CHARS[char].alt:CHARS[char].pal,char);}
class Fighter{
constructor(id,char,x,ai){this.id=id;this.char=char;this.CH=CHARS[char];this.MV=mvTable(char);this.PS=CHARS[char].passive||{};
this.maxHp=this.CH.hp;this.pal=getPal(char,id===1);this.ai=ai||null;this.meter=0;this.meterLock=0;this.dmgBonus=1;this.pscale=1;this.resetRound(x);}
resetRound(x){this.x=x;this.y=0;this.vx=0;this.vy=0;this.facing=x<WORLD/2?1:-1;
this.maxHp=Math.round(this.CH.hp*(G.mod.hp||1));this.hp=this.maxHp;this.ghostHp=this.maxHp;this.ghostDelay=0;this.drive=600;this.burnout=false;
this.state='intro';this.stateT=0;this.animT=rnd(0,99);this.move=null;this.moveKey='';this.moveT=0;this.hitDone=false;this.connected=false;
this.stun=0;this.stunType='';this.hitLevel='mid';this.blockLow=false;this.invuln=0;this.flashT=0;this.buf=null;this.bufT=0;
this.airUsed=false;this.airDashed=false;this.airDashes=0;this.downPending=false;this.ctrl=EMPTY;this.lastTap={d:0,t:-99};
this.runT=0;this.dashHold=0;this.guarding=false;this.prevGuard=false;this.guardFlash=0;this.justCount=0;this.frozen=0;
this.guardTap=-999;this.justCool=0;this.meterLock=0;this.route=[];this.onBeat=false;
 this.ink=0;this.mirror=this.PS.mirror?3:0;this.mirrorT=0;this.rootT=0;this.rootN=0;this.verdict=0;this.magT=0;this.chillT=0;this.inkT=0;
 this.echo=null;this.turret=null;this.tide='flood';this.tideT=240;this.roll=0;this.sand=0;this.rewound=false;this.timeStopT=0;this.burnT=0;this.burnN=0;this.hpLog=[];
 this.arrowN=0;this.fullMoon=false;this.counterT=0;this.bombs=[];this.shura=false;this.form='kun';this.divine=0;this.divSeq=[];this.divPunish=0;this.divAegis=true;
 this.tSig=0;this.chillN=0;this.zen=0;this.starN=0;this.starArmor=false;
 this.wineLv=0;this.tigerN=0;this.charge=0;this.poisonT=0;this.poisonN=0;this.bulwark=0;this.bulwarkN=0;this.chargeShot=false;this.crSiu=0;this.siu=null;this.spinRot=0;this.mountT=0;
 this.wlSoul=0;this.wlAwake=0;this.wlUStage=0;this.wlUT=-999;this.wlFollow=0;this.wlOArmed=false;this.wlU1Hit=0;this.wlU2Hit=0;this.wlGeysers=null;this.wlOStage=0;this.wlStanceT=-999;
 {const _sf=skinFeat(this.char);this.skinFeatId=_sf.id;this.skinSpd=_sf.id==='wind'?1.05:1;}
 if(this.CH.galLook&&typeof galResetFighter==='function')galResetFighter(this);
 if(this.skinFeatId==='gold')this.meter=Math.min(100,this.meter+22);
 this.pscale=(G.mod.scale||1)*BATTLE_SCALE;}
gainDrive(n){if(!this.burnout)this.drive=Math.min(600,this.drive+n);}
gainMeter(n){n*=(this.PS.meterMul||1)*(G.mod.meter||1);if(this.meterLock>0)n*=.3;const was=this.meter;this.meter=Math.min(100,this.meter+n);
if(was<100&&this.meter>=100){AU.sfx('ready');if(!G.demo&&!G.watch)addText(this.x,GROUND-150,'奥义 READY!',this.pal.fx,17);}}
 runSpeed(){return Math.max(6.4,(this.CH.walk||3.5)*1.95)*(G.mod.speed||1)*(this.chillT>0?.66:1)*(this.inkT>0?.72:1)*(this.PS.tide&&this.tide==='ebb'?1.25:1)*(this.PS.form&&this.form==='peng'?1.2:1)*(this.mountT>0?1.3:1)*(this.wlAwake>0?1.1:1)*(this.wineForm?1.15:1)*(this.skinSpd||1);}
airDashMax(){return this.CH.agile?2:1;}
tap(d){if(this.lastTap.d===d&&G.frame-this.lastTap.t<=16){
if(this.y===0&&!this.move&&this.stun<=0&&this.rootT<=0&&this.state!=='dash'&&this.state!=='backdash'){this.tryDash(d===this.facing?1:-1,true);this.lastTap={d:0,t:-99};return;}
if(this.y<0&&d===this.facing&&this.stun<=0&&this.airDashes<this.airDashMax()){this.airDashes++;this.airDashed=true;this.vx=this.facing*(this.CH.agile?13.2:11.4);this.vy=-1.5;
this.move=null;this.state='jump';this.airUsed=false;AU.sfx('dash');sparks(this.x,GROUND+this.y-50,this.pal.fx,8,5);addRing(this.x,GROUND+this.y-50,this.pal.fx,36);
addTracer(this.x-this.facing*46,GROUND+this.y-50,this.x,GROUND+this.y-50,this.pal.fx);this.lastTap={d:0,t:-99};return;}}
this.lastTap={d,t:G.frame};}
tryDash(dir,fromTap){const sp=this.CH.dash||11;
if(dir===1){this.state='dash';this.stateT=18;this.vx=this.facing*sp;this.dashHold=fromTap?1:0;addTracer(this.x-this.facing*54,GROUND-56,this.x,GROUND-56,this.pal.fx);}
 else{this.state='backdash';this.stateT=18;this.vx=-this.facing*(sp*.8);this.invuln=12+(this.PS.tide&&this.tide==='ebb'?10:0);this.dashHold=0;}
AU.sfx('dash');addDust(this.x,GROUND,4);}
startRun(){if(this.state==='run')return;this.state='run';this.runT=0;this.vx=this.facing*this.runSpeed();AU.sfx('dash');addDust(this.x,GROUND,5);}
pickAttack(ctrl,opp){const e=ctrl.e,g=this.y===0;
const fwd=(ctrl.right&&this.facing===1)||(ctrl.left&&this.facing===-1);
const back=(ctrl.left&&this.facing===1)||(ctrl.right&&this.facing===-1);
if(!g){if(e.impact&&!this.burnout&&this.drive>=(this.MV.dive.cost||100))return 'dive';if(e.proj)return 'airu';if(this.airUsed)return null;return e.lp?'aj':e.mk?'ak':e.hk?'al':null;}
if(this.state==='dash'||this.state==='run'){if(e.hk)return 'dashatk';if(e.mk&&ctrl.down)return 'slide';if(e.mk)return 'step';if(e.lp)return 'dashlp';}
if(e.super&&ctrl.down&&this.CH.weapon==='dragonheir'&&typeof wlPickHiddenUlt==='function'){const _wh=wlPickHiddenUlt(this);if(_wh)return _wh;}
if(e.super)return 'super';
if(this.CH.weapon==='dragonheir'&&typeof wlPickAttack==='function'){const _wk=wlPickAttack(this,ctrl,opp);if(_wk)return _wk;}
{const _kt=kitOf(this);if(_kt&&_kt.pickAttack){const _kp=_kt.pickAttack(this,ctrl,opp);if(_kp)return _kp;}}
if(e.impact&&ctrl.down&&this.CH.weapon==='football'&&this.meter>=100&&this.y===0&&!this.burnout&&this.state!=='ko')return 'cr7ult';
if(e.impact)return ctrl.down?'quake':'impact';
if(e.ex)return ctrl.down?'exlow':'ex';
if(e.proj)return ctrl.down?'lowu':'proj';
const down=ctrl.down;
if(e.hk)return down?'chk':fwd?'cmd':back?'aa':'hk';
if(e.mk)return down?'cmk':fwd?'step':back?'parry':'mk';
if(e.lp){if(!down&&fwd&&opp.y===0&&opp.stun<=0&&opp.invuln<=0&&!['down','getup','ko','thrown'].includes(opp.state)&&Math.abs(opp.x-this.x)<(this.MV.throw.range+14)*BATTLE_SCALE)return 'throw';return down?'clp':'lp';}
return null;}
cancelPick(ctrl){const e=ctrl.e,d=ctrl.down;
const fwd=(ctrl.right&&this.facing===1)||(ctrl.left&&this.facing===-1);
const back=(ctrl.left&&this.facing===1)||(ctrl.right&&this.facing===-1);
 if(e.super&&d&&this.CH.weapon==='dragonheir'&&typeof wlPickHiddenUlt==='function'){const _wh=wlPickHiddenUlt(this);if(_wh)return _wh;}if(e.super)return 'super';if(this.CH.weapon==='dragonheir'&&typeof wlCancelPick==='function'){const _wk=wlCancelPick(this,ctrl);if(_wk)return _wk;}{const _kt=kitOf(this);if(_kt&&_kt.pickAttack){const _kp=_kt.pickAttack(this,ctrl);if(_kp)return _kp;}}if(e.impact&&d&&this.CH.weapon==='football'&&this.meter>=100&&!this.burnout)return 'cr7ult';if(e.ex)return d?'exlow':'ex';if(e.proj)return d?'lowu':'proj';if(e.impact)return d?'quake':'impact';
if(e.hk)return d?'chk':fwd?'cmd':back?'aa':'hk';
if(e.mk)return d?'cmk':fwd?'step':'mk';
if(e.lp)return (this.moveKey==='lp'&&!d)?'lp2':(d?'clp':'lp');
return null;}
startMove(k){const m=this.MV[k];if(!m)return;
if(k==='super'){if(this.meter<100||this.y<0||this.meterLock>0)return;this.meter=0;this.meterLock=540;this.move=null;this.state='super';this.vx=0;
this._routeReady=this.route.length>=3;if(this._routeReady&&!G.demo){addText(this.x,GROUND-186,'连携奥义!','#ffd166',18);AU.sfx('route');}
startSuperFreeze(this);
const S=this.CH.sup;if(S.unblockable){this._supUnblock=true;this._supReach=S.reach||300;}else{this._supUnblock=false;this._supReach=0;}
if(S.freezeDur&&G.freeze&&G.freeze.f===this)G.freeze.dur=S.freezeDur;return;}
if(m.spawn){if(G.mod.noproj){AU.sfx('deny');if(!G.demo)addText(this.x,GROUND-150,'本回合禁弹','#ff8a8a',14);return;}
if(G.projectiles.some(p=>p.owner===this.id&&!p.dead&&p.t>=0&&!p.superArch))return;}
if(m.cost){if(this.burnout||this.drive<m.cost){AU.sfx('deny');return;}this.drive-=m.cost;if(this.drive<=0){this.drive=0;this.burnout=true;if(!G.demo)addText(this.x,GROUND-140,'BURNOUT!','#ff3b3b',22);AU.sfx('burnout');}}
const wasDash=this.state==='dash',wasRun=this.state==='run';
this.move=Object.assign({},m);this.moveKey=k;this.moveT=0;this.hitDone=false;this.connected=false;this.state='attack';this.buf=null;this.dashHold=0;
/* 连携终结 */
if((m.special||m.super)&&this.route.length>=3){this.move.routeBonus=true;this.move.dmgMul=(this.move.dmgMul||1)*1.3;
if(!G.demo){addText(this.x,GROUND-176,(this.CH.sig.route||'连携终结')+' ×1.3',this.pal.fx2,15);AU.sfx('route');sparks(this.x,GROUND-70,this.pal.fx2,10,7);}
if(humanSide(this.id)){STATS.routes++;saveJSON('sf7_stats',STATS);if(STATS.routes>=50)unlockAch('route50');}
this.route=[];}
/* 墨韵·泼墨 */
if(this.PS.ink&&this.ink>=5&&(m.special||k==='impact')){this.ink=0;this.move.dmgMul=(this.move.dmgMul||1)*1.45;this.move.ink=true;
if(this.move.box)this.move.box=this.move.box.map(v=>Math.round(v*1.4));
if(!G.demo)addText(this.x,GROUND-190,'泼墨!','#ff3b3b',20);AU.sfx('ink');addInk(this.x,GROUND-70,this.pal.fx,10);}
/* 节拍 */
this.onBeat=false;
if(this.PS.beat){const ph=G.frame%30;if(ph<=6||ph>=24){this.onBeat=true;this.move.dmgMul=(this.move.dmgMul||1)*1.25;this.move.hs=(this.move.hs||14)+6;this.gainDrive(15);
if(!G.demo){addText(this.x,GROUND-166,'ON BEAT','#ffb02e',15);AU.sfx('beat');addRing(this.x,GROUND-60,'#ffb02e',40);}}}
if(!this.move.lunge&&!this.move.air)this.vx=wasRun?this.facing*this.runSpeed()*.8:wasDash?this.facing*(this.CH.dash||11)*.72:0;
if((wasRun||wasDash)&&(k==='dashatk'||k==='slide'||k==='dashlp'))addDust(this.x,GROUND,6);
if(this.move.air)this.airUsed=true;
if(this.move.invuln)this.invuln=Math.max(this.invuln,this.move.invuln);
if(k==='impact'){AU.sfx('charge');
if(this.move.teleport){const opp=G.f[1-this.id];sparks(this.x,GROUND-60,this.pal.fx,7,5);this.x=clamp(opp.x-Math.sign(opp.x-this.x||1)*74,70,WORLD-70);this.facing=opp.x>this.x?1:-1;sparks(this.x,GROUND-60,this.pal.fx,7,5);this.vx=this.facing*11;AU.sfx('dash');}
if(this.move.meteor)AU.sfx('meteorfall');if(this.move.spinFx)AU.sfx(this.CH.weapon==='drumstick'?'drum':'swingH');}
else if(k==='parry'){AU.sfx('charge');addRing(this.x,GROUND-60,this.pal.trim,34);}
else if(k==='hk'||k==='al'||k==='cmd')AU.sfx(this.CH.weapon==='sword'||this.CH.weapon==='greatsword'||this.CH.weapon==='mirror'?'slash':'swingH');
else if(k==='aa'){AU.sfx('swingH');sparks(this.x,GROUND-40,this.pal.fx,7,6);}
else if(k==='quake')AU.sfx('charge');
else if(k==='dive'){AU.sfx('dash');addTracer(this.x,GROUND+this.y-60,this.x+this.facing*40,GROUND+this.y-20,this.pal.fx);}
else if(!m.spawn)AU.sfx('whoosh');
if(m.cname&&!G.demo&&this.id===0)addText(this.x,GROUND-172,m.cname,this.pal.fx2,14);
this.move.beatCast=!!this.onBeat;kitOnStart(this,k,this.move);}
physics(){if(this.y<0||this.vy<0){this.vy+=this.CH.grav*(G.mod.grav||1);this.y+=this.vy;if(this.y>=0){this.y=0;this.vy=0;this.land();}}this.x=clamp(this.x+this.vx,70,WORLD-70);}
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
kitOnTick(this,m);
const target=this.cancelPick(ctrl);
 if(target){const tm=this.MV[target];const _wlOk=(this.CH.weapon==='dragonheir'&&typeof wlChainOk==='function')?wlChainOk(this,target,m,ctrl):false;if(_wlOk||((this.connected||m.freeCancel)&&m.chain&&tm.chain>m.chain&&!m.air&&!m.throw)){this.startMove(target);return;}else if(!this.buf){this.buf=target;this.bufT=10;}}
if(this.move&&this.moveT>=m.total){if(m.special&&!this.connected)this.gainMeter(2);this.move=null;this.state='idle';if(this.buf&&this.bufT>0){const b=this.buf;this.buf=null;this.startMove(b);}}}
update(ctrl,opp){this.ctrl=ctrl;this.animT++;
if(this.flashT>0)this.flashT--;if(this.invuln>0)this.invuln--;if(this.frozen>0)this.frozen--;if(this.guardFlash>0)this.guardFlash--;
if(this.meterLock>0)this.meterLock--;if(this.justCool>0)this.justCool--;if(this.rootT>0)this.rootT--;if(this.magT>0)this.magT--;if(this.chillT>0)this.chillT--;if(this.inkT>0)this.inkT--;
if(this.PS.mirror){this.mirrorT++;if(this.mirrorT>=240&&this.mirror<3){this.mirror++;this.mirrorT=0;if(!G.demo)addText(this.x,GROUND-150,'镜 +1','#9ff2ff',13);}}
if(this.bufT>0)this.bufT--;else this.buf=null;
if(this.ghostDelay>0)this.ghostDelay--;else if(this.ghostHp>this.hp)this.ghostHp=Math.max(this.hp,this.ghostHp-3.2);
if(G.training&&G.training.autoHeal&&this.stun<=0&&G.phase==='fight'&&this.hp<this.maxHp&&G.frame%4===0){this.hp=Math.min(this.maxHp,this.hp+4);this.ghostHp=this.hp;}
const back=(ctrl.left&&this.facing===1)||(ctrl.right&&this.facing===-1);
const guarding=back||!!ctrl.guard;
/* ★ 精防判定：只在「从非防御 → 防御」且自身自由时记录一次轻点 */
if(guarding&&!this.prevGuard&&this.stun<=0&&!this.move&&this.state!=='dash'&&this.state!=='backdash')this.guardTap=G.frame;
this.prevGuard=guarding;this.guarding=guarding;
if(guarding)this.blockLow=!!ctrl.down;
 if(this.state==='ko'||this.state==='win'||this.state==='intro'){this.physics();return;}
 if(this.timeStopT>0){this.timeStopT--;this.move=null;this.buf=null;this.vx=0;this.state='idle';return;}
if(!this.burnout)this.drive=Math.min(600,this.drive+(this.PS.dregen||.26)*(G.mod.dregen||1)*(this.skinFeatId==='bubble'?1.2:1));
else{this.drive=Math.min(600,this.drive+.7*(G.mod.dregen||1));if(this.drive>=600){this.burnout=false;AU.sfx('recover');if(!G.demo)addText(this.x,GROUND-140,'斗气回复','#22e6ff',16);}}
if(G.training&&this.id===0){if(G.training.infDrive){this.drive=600;this.burnout=false;}if(G.training.infMeter&&this.meterLock<=0)this.meter=100;}
if(this.state==='down'){this.stateT--;this.physics();if(this.stateT<=0){this.state='getup';this.stateT=18;this.invuln=26;}return;}
if(this.state==='getup'){this.stateT--;if(this.stateT<=0)this.state='idle';return;}
if(this.state==='land'){this.stateT--;if(this.stateT<=0)this.state='idle';return;}
if(this.stun>0){this.stun--;this.vx*=.86;this.physics();if(this.stun<=0&&this.y===0&&!this.downPending)this.state='idle';return;}
const rooted=this.rootT>0;
if(this.state==='dash'||this.state==='backdash'){this.stateT--;
if(this.stateT<15){const atk=this.pickAttack(ctrl,opp);if(atk){this.startMove(atk);this.physics();return;}}
if(this.state==='dash'&&ctrl.e.up&&!rooted){this.vy=this.CH.jump;this.vx=this.facing*7.6;this.state='jump';this.airUsed=false;this.airDashed=false;this.airDashes=0;AU.sfx('jump');this.physics();return;}
if(this.stateT<=0){const fwdHeld=this.facing===1?ctrl.right:ctrl.left;
if(this.state==='dash'&&this.dashHold&&(fwdHeld||ctrl.run)&&!ctrl.down&&!rooted){this.startRun();}else{this.state='idle';this.vx*=.4;}}
this.physics();return;}
if(this.state==='run'){this.runT++;
const fwdHeld=(this.facing===1?ctrl.right:ctrl.left)||ctrl.run;
const atk=this.pickAttack(ctrl,opp);if(atk){this.startMove(atk);this.physics();return;}
if(ctrl.e.up&&!rooted){this.vy=this.CH.jump;this.vx=this.facing*7.8;this.state='jump';this.airUsed=false;this.airDashed=false;this.airDashes=0;AU.sfx('jump');this.physics();return;}
if(!fwdHeld||ctrl.down||back||rooted){this.state='idle';this.vx*=.45;}
else{this.vx=this.facing*this.runSpeed();
if(this.runT%4===0){addDust(this.x-this.facing*10,GROUND,2);addP({type:'ember',x:this.x-this.facing*18,y:GROUND-rnd(20,90),vx:-this.facing*1.4,vy:rnd(-.6,.2),life:12,max:12,size:rnd(1.6,3),col:this.pal.fx});}
if(this.runT%9===0)addTracer(this.x-this.facing*60,GROUND-58,this.x-this.facing*10,GROUND-58,this.pal.fx);}
this.physics();return;}
if(this.move){this.moveStep(ctrl,opp);this.physics();return;}
this.route.length=0;
if(this.y===0&&opp.x!==this.x)this.facing=opp.x>this.x?1:-1;
const e=ctrl.e,dir=(ctrl.right?1:0)-(ctrl.left?1:0),g=this.y===0;
if(e.left)this.tap(-1);if(e.right)this.tap(1);
if(this.state==='dash'||this.state==='backdash'||this.state==='run'){this.physics();return;}
if(g&&ctrl.run&&!ctrl.down&&!back&&!this.move&&!rooted)this.startRun();
if(this.state==='run'){this.physics();return;}
const atk=this.pickAttack(ctrl,opp);if(atk)this.startMove(atk);
if(!this.move){
if(e.up&&g&&!rooted){this.vy=this.CH.jump;this.vx=dir*5.4;this.state='jump';this.airUsed=false;this.airDashed=false;this.airDashes=0;AU.sfx('jump');}
else if(ctrl.down&&g){this.state=guarding?'guard':'crouch';this.blockLow=true;this.vx=0;}
 else if(dir&&g){this.vx=dir*this.CH.walk*(G.mod.speed||1)*(rooted?.45:1)*(dir===-this.facing?(guarding?.7:.82):1)*(this.chillT>0?.62:1)*(this.inkT>0?.7:1)*(this.PS.tide&&this.tide==='ebb'?1.25:1)*(this.PS.form&&this.form==='peng'?1.2:1)*(this.mountT>0?1.3:1)*(this.wlAwake>0?1.1:1)*(this.wineForm?1.15:1)*(this.skinSpd||1);this.state=(guarding&&dir===-this.facing)?'guard':'walk';}
else if(g){this.state=guarding?'guard':'idle';this.vx*=.7;}
else if(this.airDashed)this.vx*=.94;}
this.physics();}}
