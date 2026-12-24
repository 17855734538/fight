/* ================= AI ================= */
class AI{
constructor(f,diff,boost){this.f=f;this.D=Object.assign({},DIFFS[clamp(diff,0,2)]);if(boost){this.D.interval=12;this.D.aggr=.75;}
this.cool=20+rnd(20);this.pending=[];this.holdDir=0;this.holdDown=false;this.blockT=0;this.blockLow=false;this.seen=null;this.chained=null;this.release=0;}
ctrl(opp){const f=this.f,inp={left:false,right:false,up:false,down:false,guard:false,run:false,e:{}};
const dx=opp.x-f.x,d=Math.abs(dx),dir=dx>=0?1:-1,om=opp.move;
const projIn=G.projectiles.some(p=>p.owner===opp.id&&!p.dead&&p.t>=0&&Math.abs(p.x-f.x)<250&&Math.sign(f.x-p.x)===Math.sign(p.vx||1));
let threat=null,low=false,dur=0;
if(om&&!om.throw&&om.box&&f.y===0&&d<320){threat=om;low=om.level==='low';dur=om.total+6;}
else if(projIn){threat='proj';dur=26;}
if(threat&&this.seen!==threat){this.seen=threat;
if(d<130&&f.drive>=50&&rnd()<this.D.parry){inp.e.mk=true;inp[dir>0?'left':'right']=true;return inp;}
if(rnd()<this.D.block){this.blockT=dur;this.blockLow=low;this.release=0;}
else if(threat==='proj'&&rnd()<.3){inp.e.up=true;inp[dir>0?'right':'left']=true;return inp;}}
if(!om&&!projIn)this.seen=null;
if(this.blockT>0){this.blockT--;if(this.D.block>.85&&this.blockT%9===0&&this.blockT>4)this.release=2;
if(this.release>0){this.release--;return inp;}inp[dir>0?'left':'right']=true;if(this.blockLow)inp.down=true;return inp;}
if(opp.y<-36&&d<190&&f.y===0&&!f.move&&f.stun<=0&&rnd()<this.D.aa*.15){inp.e.hk=true;return inp;}
if(this.pending.length&&this.pending[0].t<=G.frame){const a=this.pending.shift();
if(a.tap){const k=dir>0?'right':'left';inp[k]=true;inp.e[k]=true;return inp;}
inp.e[a.k]=true;if(a.fwd||a.k==='up')inp[dir>0?'right':'left']=true;if(a.back)inp[dir>0?'left':'right']=true;return inp;}
 if(f.move&&f.connected&&f.move.chain&&f.move.chain<4&&this.chained!==f.move){this.chained=f.move;
 if(rnd()<this.D.chain){const ch=f.move.chain;
 const next=ch===1?'lp2':ch===1.5?'mk':ch===2?(rnd()<.4?'step':'hk'):ch===2.5?'hk':(ch===3&&f.drive>=100&&rnd()<.5?'impact':(f.meter>=100&&f.meterLock<=0&&rnd()<.5?'super':(f.drive>=200&&rnd()<.4&&f.CH.weapon!=='dragonheir'?'ex':'proj')));
 this.pending.push({k:next,t:G.frame+3});}}
/* 龙的传人 AI：游龙三式命中后继续连按 U 变招 */
if(f.CH.weapon==='dragonheir'&&f.move&&f.connected&&this.chained!==f.move&&(f.moveKey==='u1'||f.moveKey==='u2')){
 this.chained=f.move;if(rnd()<this.D.chain){this.pending.push({k:'proj',t:G.frame+3});}}
if(!f.move)this.chained=null;
if(this.D.read&&opp.move&&opp.moveT>=((opp.move.startup||0)+(opp.move.active||0))&&d<190&&!f.move&&f.stun<=0&&f.y===0&&this.cool>1){this.cool=1;}
if(--this.cool<=0){this.cool=this.D.interval+rnd(12);this.decide(d,dir,opp);}
if(this.holdDir===1){inp[dir>0?'right':'left']=true;if(d>230&&f.y===0&&!f.move&&f.rootT<=0)inp.run=true;}
else if(this.holdDir===-1)inp[dir>0?'left':'right']=true;
if(this.holdDown)inp.down=true;return inp;}
decide(d,dir,opp){const f=this.f,D=this.D;this.holdDown=false;this.holdDir=0;const r=rnd();
if(f.burnout){this.holdDir=-1;this.holdDown=rnd()<.4;return;}
if(f.meter>=100&&f.meterLock<=0&&d<300&&rnd()<D.super){this.pending.push({k:'super',t:G.frame+2});return;}
/* 龙的传人 AI：近中距离偶发 ↓+O 龙腾·四海（天降神龙） */
if(f.CH.weapon==='dragonheir'&&f.drive>=150&&d<250&&rnd()<D.impact*.4){this.holdDown=true;this.pending.push({k:'impact',t:G.frame+2});return;}
const noProj=!G.projectiles.some(p=>p.owner===f.id&&!p.dead);
if(d>460){if(f.drive>=100&&rnd()<D.impact){this.pending.push({k:'impact',t:G.frame+2});this.holdDir=1;}
else if(noProj&&r<D.special)this.pending.push({k:(f.drive>=200&&rnd()<D.ex&&f.CH.weapon!=='dragonheir')?'ex':'proj',t:G.frame+2});
else if(r<D.special+.35){this.pending.push({tap:1,t:G.frame+1},{tap:1,t:G.frame+5});this.holdDir=1;}
else this.holdDir=1;}
else if(d>210){if(f.drive>=100&&r<D.impact){this.pending.push({k:'impact',t:G.frame+2});this.holdDir=1;}
else if(r<.5)this.holdDir=1;else if(r<.63){this.pending.push({k:'up',t:G.frame+1});this.holdDir=1;}
else if(r<.78&&noProj)this.pending.push({k:'proj',t:G.frame+2});
else{this.pending.push({tap:1,t:G.frame+1},{tap:1,t:G.frame+5});this.holdDir=1;}}
else if(d>95){if(r<D.aggr){this.holdDir=1;if(rnd()<.5)this.pending.push({k:rnd()<.5?'mk':'hk',t:G.frame+4,fwd:rnd()<.4});}
else if(f.drive>=100&&rnd()<D.impact)this.pending.push({k:'impact',t:G.frame+2});
else{this.holdDir=-1;this.holdDown=rnd()<.3;}}
else{if(r<D.throw)this.pending.push({k:'lp',fwd:1,t:G.frame+2});
else if(r<D.throw+D.chain)this.pending.push({k:'lp',t:G.frame+2});
else if(r<.85){this.holdDir=-1;this.holdDown=rnd()<.5;}
else this.pending.push({k:'hk',t:G.frame+2});}}}
function dummyCtrl(f,opp){const t=G.training;const inp={left:false,right:false,up:false,down:false,guard:false,run:false,e:{}};
if(!t)return inp;
if(t.dummy==='ai')return f.ai?f.ai.ctrl(opp):inp;
const dx=opp.x-f.x,dir=dx>=0?1:-1;
if(t.dummy==='block'){inp[dir>0?'left':'right']=true;inp.guard=true;if(opp.move&&opp.move.level==='low')inp.down=true;}
else if(t.dummy==='jump'){if(G.frame%46===0)inp.e.up=true;}
else if(t.dummy==='counter'){if(f.stun<=0&&!f.move&&G.frame%34===0)inp.e.lp=true;}
else if(t.dummy==='crouch'){inp.down=true;}
return inp;}
