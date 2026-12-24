/* ================= rounds / modes ================= */
function startKO(winner,loser){if(G.phase!=='fight')return;G.phase='ko';G.phaseT=0;G.slow=48;G.koWinner=winner.id;
loser.state='ko';loser.move=null;loser.stun=0;loser.downPending=false;loser.vy=-8.5;loser.vx=(loser.x<winner.x?-1:1)*6.5;loser.y=Math.min(loser.y,-1);
AU.sfx('ko');shake(16);G.flash=.55;G.flashColor='#fff';pushAnnounce('K.O.','','#ff2d78',150,110);}
function timeoutRound(){const [a,b]=G.f,ra=a.hp/a.maxHp,rb=b.hp/b.maxHp;
if(Math.abs(ra-rb)<.001){pushAnnounce('DRAW','平局','#b9a8d6',80,90);G.phase='draw';G.phaseT=0;AU.sfx('round');}
else{const winner=ra>rb?a:b,loser=ra>rb?b:a;pushAnnounce('TIME UP','时间到','#e8f6ff',80,90);G.phase='ko';G.phaseT=0;G.koWinner=winner.id;
loser.state='ko';loser.move=null;loser.stun=0;loser.vx=0;AU.sfx('ko');}}
function makeFighter(id,char,x,diffOverride){const f=new Fighter(id,char,x,null);
if(G.watch)f.ai=new AI(f,TOUR.diff);
else if(id===1&&G.mode!=='versus'){let d=diffOverride!==undefined?diffOverride:G.diff;
if(G.gauntlet)d=clamp(Math.floor(G.gauntlet.stage/(GAUNTLET.length-1)*2.999),0,2);
if(G.surv)d=clamp(Math.floor((G.surv.wave-1)/5),0,2);
if(G.ta)d=clamp(Math.floor(G.ta.kills/7),0,2);
f.ai=new AI(f,d);}
else if(id===1&&G.mode==='versus'&&G.training)f.ai=new AI(f,2);
return f;}
function rollChaos(){const list=[];const pool=CHAOS_MODS.slice();
for(let i=0;i<2&&pool.length;i++){const m=pool.splice(Math.floor(rnd(pool.length)),1)[0];list.push(m);}
G.mod={grav:1,dmg:1,meter:1,just:1,scale:1,speed:1,vamp:0,dregen:1,hp:1,noproj:0,superstart:0,list};
list.forEach(m=>{for(const k in m.set)G.mod[k]=m.set[k];});}
function clearMod(){G.mod={grav:1,dmg:1,meter:1,just:1,scale:1,speed:1,vamp:0,dregen:1,hp:1,noproj:0,superstart:0,list:[]};}
function advanceOpponent(nc,diff,hpMul,dmgMul,heal){
const p=G.f[0],ratio=p.hp/p.maxHp,m=p.meter;
clearModIfNeeded();
p.resetRound(WORLD/2-230);p.meter=m;p.hp=Math.min(p.maxHp,Math.round(p.maxHp*clamp(ratio+heal,.15,1)));p.ghostHp=p.hp;
const nf=makeFighter(1,nc,WORLD/2+230,diff);nf.maxHp=Math.round(nf.maxHp*hpMul);nf.hp=nf.maxHp;nf.ghostHp=nf.hp;nf.dmgBonus=dmgMul;
G.f[1]=nf;p.pal=getPal(p.char,false);nf.pal=getPal(nc,true);
G.wins=[0,0];G.round=1;G.phase='intro';G.phaseT=0;G.timer=99;G.timerF=0;G.projectiles.length=0;G.cinema=null;G.freeze=null;G.marks.length=0;
G.combo.forEach(c=>{c.n=0;c.t=0;c.counter=false;c.dmg=0;});}
function clearModIfNeeded(){if(G.mode!=='chaos')clearMod();}
function isTeamBattle(){return !!G.teams&&(G.mode==='team'||G.mode==='kof'||G.mode==='tourteam');}
/* 3v3 每小局 BO1：败方换下一位队员；胜方保留当前体力与斗气（小回 10%） */
function advanceTeamPair(wId){const loseTeam=1-wId;G.teamIdx[loseTeam]++;G.wins=[0,0];
 if(G.teamIdx[loseTeam]>=3){G.phase='matchend';G.phaseT=0;G.matchWinner=wId;return;}
 pushAnnounce('NEXT FIGHTER',(wId===0?'我方':'对手')+'出战下一位','#e8f6ff',46,80);G.round++;
 const nc=G.teams[loseTeam][G.teamIdx[loseTeam]];
 const keepHp=G.f[wId].hp,keepM=G.f[wId].meter;
 G.f[loseTeam]=makeFighter(loseTeam,nc,loseTeam===0?WORLD/2-230:WORLD/2+230);G.f[loseTeam].pal=getPal(nc,true);
 const wf=G.f[wId];wf.resetRound(wId===0?WORLD/2-230:WORLD/2+230);wf.meter=keepM;
 wf.hp=Math.max(1,Math.min(wf.maxHp,Math.round(keepHp+wf.maxHp*.1)));wf.ghostHp=wf.hp;
 G.phase='intro';G.phaseT=0;G.timer=99;G.timerF=0;G.projectiles.length=0;G.cinema=null;G.freeze=null;G.marks.length=0;
 G.combo.forEach(cc=>{cc.n=0;cc.t=0;cc.counter=false;cc.dmg=0;});AU.sfx('round');}
function tallyRound(){
if(G.f&&G.f[0]&&G.f[0].tianceRushFlag){unlockAch('tiancecharge');G.f[0].tianceRushFlag=false;}
/* 修行道场：不计胜负，自动重置 */
if(G.training){G.phase='intro';G.phaseT=0;resetTraining();return;}
/* 无尽生存 */
if(G.surv){const s=G.surv;
if(G.koWinner===0){s.wave++;s.score+=100+s.wave*20;s.hpRatio=G.f[0].hp/G.f[0].maxHp;
const elite=s.wave%5===0;const nc=elite?(G.bossUnlocked?(s.wave%10===0?PERFECT:BOSS):pick(POOL)):pick(POOL);
pushAnnounce('WAVE '+s.wave,elite?'精英来袭':'下一波','#22e6ff',60,70);AU.sfx('advance');
advanceOpponent(nc,undefined,1+(s.wave-1)*.05,1+(s.wave-1)*.03,Math.min(.55,.33+s.wave*.015));
if(elite)AU.setIntensity('boss');}
else{G.phase='matchend';G.phaseT=0;G.matchWinner=1;}
return;}
/* 限时速攻 */
if(G.ta){const t=G.ta;
if(G.koWinner===0){t.kills++;t.score+=120+t.kills*15;t.t=Math.min(t.t+20*60,150*60);
pushAnnounce('+20s','击败 '+t.kills,'#3bff9e',54,54);AU.sfx('advance');
advanceOpponent(pick(POOL),undefined,1+t.kills*.03,1+t.kills*.02,.3);}
else{t.t=Math.max(0,t.t-10*60);pushAnnounce('-10s','被击败','#ff3b3b',54,54);
advanceOpponent(pick(POOL),undefined,1+t.kills*.03,1+t.kills*.02,.5);}
return;}
G.wins[G.koWinner]++;const wId=G.koWinner,humanWon=G.mode==='versus'||wId===0;
 if(!G.demo&&!G.watch&&humanWon){if(G.perfect)unlockAch('perfect');
if(G.lastHitSuper[wId]){unlockAch('superfin');if(G.lastArch==='genesis')unlockAch('genesisfin');if(G.lastArch==='wenlei')unlockAch('wlsuper');if(G.lastArch==='judgement'&&G.f[wId]&&G.f[wId].CH&&G.f[wId].tiance)unlockAch('tiancesuper');}
if(G.f[wId].burnout)unlockAch('burnwin');}
 if(G.demo){if(G.wins[wId]>=2)demoReset();else{G.round++;resetRound();}return;}
 /* 连战闯关：单局定胜负 */
 if(G.gauntlet&&!G.watch){G.phase='matchend';G.phaseT=0;G.matchWinner=wId;return;}
/* 3v3：每小局 BO1 定胜负 */
if(isTeamBattle()&&!G.watch){advanceTeamPair(wId);return;}
if(G.wins[wId]>=2){G.phase='matchend';G.phaseT=0;G.matchWinner=wId;}
else{G.round++;resetRound();}}
function resetRound(){G.cr7Ult=null;G.phase='intro';G.phaseT=0;G.timer=99;G.timerF=0;G.hitstop=0;G.slow=0;G.freeze=null;G.cinema=null;G.projectiles.length=0;G.marks.length=0;
G.combo.forEach(c=>{c.n=0;c.t=0;c.counter=false;c.dmg=0;});
if(G.mode==='chaos'&&!G.demo)rollChaos();else if(G.mode!=='chaos')clearMod();
const m0=G.f[0].meter,m1=G.f[1].meter;G.f[0].resetRound(WORLD/2-230);G.f[1].resetRound(WORLD/2+230);
G.f[0].meter=G.mod.superstart?100:m0;G.f[1].meter=G.mod.superstart?100:m1;G.f.forEach(f=>{if(f.skinFeatId==='gold')f.meter=Math.min(100,f.meter+22);if(mythicSkin(f.char)){addPillar(f.x,f.pal.fx,56);addRing(f.x,GROUND-60,f.pal.fx,130);addRing(f.x,GROUND-60,f.pal.fx2,92);}});
G.f[0].pal=getPal(G.f[0].char,false);G.f[1].pal=getPal(G.f[1].char,true);
if(G.surv){const s=G.surv;G.f[1].maxHp=Math.round(G.f[1].maxHp*(1+(s.wave-1)*.05));G.f[1].hp=G.f[1].maxHp;G.f[1].ghostHp=G.f[1].maxHp;G.f[1].dmgBonus=1+(s.wave-1)*.03;}
const final=G.wins[0]===1&&G.wins[1]===1;
if(G.mod.list.length){pushAnnounce('突变 MUTATION',G.mod.list.map(m=>m.ic+m.name).join(' · '),'#ff2d78',48,90);}
else pushAnnounce(final?'FINAL ROUND':'ROUND '+G.round,final?'决胜局':'','#e8f6ff',64,70);
AU.sfx('round');}
function resetTraining(){const t=G.training;if(!t)return;
G.f[0].resetRound(WORLD/2-230);G.f[1].resetRound(WORLD/2+230);
G.f[0].state='idle';G.f[1].state='idle';G.f[0].meter=t.infMeter?100:0;G.f[1].meter=0;
G.projectiles.length=0;G.cinema=null;G.freeze=null;G.marks.length=0;G.phase='fight';G.phaseT=0;
G.combo.forEach(c=>{c.n=0;c.t=0;c.counter=false;c.dmg=0;});}
function startMatch(c0,c1,opts){opts=opts||{};G.demo=false;G.paused=false;G.guideOpen=false;
if(!opts.keepTour)TOUR.on=false;
if(!opts.keepSurv)G.surv=null;if(!opts.keepTA)G.ta=null;if(!opts.keepTraining)G.training=null;
setStage(opts.stage!==undefined?opts.stage:(G.stageSel>=0?G.stageSel:Math.floor(rnd(STAGES.length))));
if(!G.watch&&!STATS.stages.includes(G.stageIdx)){STATS.stages.push(G.stageIdx);saveJSON('sf7_stats',STATS);if(STATS.stages.length>=STAGES.length)unlockAch('explorer');}
$('scrPause').classList.remove('active');$('scrGuide').classList.remove('active');
G.wins=[0,0];G.round=1;G.matchMaxCombo=0;G.perfect=false;G.victoryShown=false;G.counters=[0,0];G.lastHitSuper=[false,false];G.lastArch='';G.matchWinner=0;
if(!opts.keepGauntlet)G.gauntlet=null;if(!opts.keepTeams)G.teams=null;if(!opts.keepKof||G.mode!=='kof')G.kof=null;
if(G.mode!=='kof')G.kofRestart=false;CFG.mode=G.mode;saveJSON('sf7_cfg',CFG);
clearMod();
G.f=[makeFighter(0,c0,WORLD/2-230),makeFighter(1,c1,WORLD/2+230)];
G.f[0].pal=getPal(c0,false);G.f[1].pal=getPal(c1,true);
/* 宗师难度：对手体力 +8%、伤害 +10%（最高档专属强化） */
if(G.mode!=='versus'&&!G.watch&&!G.training&&!G.gauntlet&&!G.surv&&!G.ta){const e=G.f[1];if(G.diff===1){e.maxHp=Math.round(e.maxHp*1.04);e.hp=e.maxHp;e.ghostHp=e.maxHp;e.dmgBonus=(e.dmgBonus||1)*1.05;}else if(G.diff>=2){e.maxHp=Math.round(e.maxHp*1.15);e.hp=e.maxHp;e.ghostHp=e.maxHp;e.dmgBonus=(e.dmgBonus||1)*1.18;}}
G.particles.length=0;G.announce.length=0;G.marks.length=0;
if(!G.watch&&G.mode!=='versus'&&!STATS.used.includes(c0)){STATS.used.push(c0);saveJSON('sf7_stats',STATS);
 if(STATS.used.length>=NC)unlockAch('allchars');
 if(NEWCHARS.every(i=>STATS.used.includes(i)))unlockAch('newblood');
 if(V9CHARS.every(i=>STATS.used.includes(i)))unlockAch('sixnew');
 if(V10CHARS.every(i=>STATS.used.includes(i)))unlockAch('v10six');
 if(V11CHARS.every(i=>STATS.used.includes(i)))unlockAch('v11six');}
$('vsName0').textContent=CHARS[c0].name;$('vsName1').textContent=CHARS[c1].name;
$('vsStyle0').textContent=CHARS[c0].style;$('vsStyle1').textContent=CHARS[c1].style;
let info;
if(G.watch){const m=G.watch.m;info='👁 观战 · '+tourRoundName(G.watch.r)+' · '+tourName(m.a)+' vs '+tourName(m.b);}
else{const modeName={single:'单人挑战',versus:'双人对战',team:'3v3 组队赛',gauntlet:'连战闯关',tournament:'锦标赛',survival:'无尽生存',timeattack:'限时速攻',training:'修行道场',chaos:'乱数乱斗'}[G.mode]||'对战';
info=(G.mode==='versus'?'双人对战':DIFFS[G.diff].name+' · '+modeName);
if(G.mode==='tournament'&&TOUR.on)info='锦标赛 '+TOUR.size+' 人 · '+tourRoundName(TOUR.round)+(opts.tourOpp?' · 对手 '+opts.tourOpp.nick:'');
if(G.surv)info='无尽生存 · 第 '+G.surv.wave+' 波';
if(G.ta)info='限时速攻 · 90 秒 · 击败 +20s';
if(G.training)info='修行道场 · 无限练习';
if(G.mode==='chaos')info='乱数乱斗 · 每回合随机突变';
info+=' · '+STAGES[G.stageIdx].name;
if(G.gauntlet)info='第 '+(G.gauntlet.stage+1)+' / '+GAUNTLET.length+' 关'+(c1===PERFECT?' · 完全体降临':c1===BOSS?' · 创世神降临':'');
if(G.teams)info+=' · P1['+(G.teamIdx[0]+1)+'/3] vs P2['+(G.teamIdx[1]+1)+'/3]';}
$('vsInfo').textContent=info+(G.turbo?' · TURBO':'');
{const vst=$('vsStory');if(vst){if(G.kof&&G.mode==='kof'){const ch=kofStory();vst.innerHTML='<b>'+ch.title+' · '+ch.teamName+'</b><p>'+ch.before+'</p>';vst.classList.remove('hidden');}else{vst.textContent='';vst.classList.add('hidden');}}}
G.vsT=140;setScreen('vs');AU.sfx('confirm');
const _wlM=!!((CHARS[c0]&&CHARS[c0].weapon==='dragonheir')||(CHARS[c1]&&CHARS[c1].weapon==='dragonheir'));
const _MYTRACK={dragonclaw:'emperor',greatsword:'genesis',divine:'divine',jadedragon:'jade',tigerfist:'tiger'};
const _myTk2=_wlM?'dragon':(_MYTRACK[CHARS[c0]&&CHARS[c0].weapon]||_MYTRACK[CHARS[c1]&&CHARS[c1].weapon]||((CHARS[c0]&&CHARS[c0].tiance)||(CHARS[c1]&&CHARS[c1].tiance)?'tiance':''));
const _myTk=_myTk2;
if(G.watch)AU.setIntensity(_myTk||((c0===BOSS||c0===PERFECT||c1===BOSS||c1===PERFECT)?'boss':'battle'));
else AU.setIntensity(G.mode==='training'?'menu':(_myTk||(G.mode==='tournament'?(TOUR.size>>TOUR.round===2?'final':'tour'):G.mode==='survival'?'surv':(c1===BOSS||c1===PERFECT?'boss':'battle'))));
AU.duck(false);}
function beginFight(){setScreen('fight');resetRound();
 /* VER 12：无双角色专属入场动作 */
 for(const f of G.f){const en=f.CH.entrance;if(!en)continue;
  if(en==='wine'){for(let i=0;i<3;i++)addRing(f.x,GROUND-70-i*22,f.pal.fx,70+i*26);addGlyph(f.x,GROUND-236,'酒',f.pal.fx2,56,44);addFlame(f.x,GROUND-60,f.pal.fx,14,26);addPillar(f.x,f.pal.fx2,50);}
  else if(en==='tiger'){for(let i=0;i<4;i++)addRing(f.x,GROUND-60-i*20,f.pal.fx,90+i*30);addGlyph(f.x,GROUND-236,'虎',f.pal.fx2,62,46);addShock(f.x,GROUND-8,150,f.pal.fx,20);addPillar(f.x,f.pal.fx,60);}
  else if(en==='dragon'){for(let i=0;i<3;i++)addRing(f.x,GROUND-66-i*24,f.pal.fx,84+i*30);addGlyph(f.x,GROUND-240,'龍',f.pal.fx2,66,48);addPillar(f.x,f.pal.fx,58);addShock(f.x,GROUND-8,150,f.pal.fx,20);
   if(typeof wlAddFx==='function')wlAddFx({type:'dragon',x:f.x,y:GROUND-120,len:260,scale:1.12,phase:0,col:f.pal.fx2,col2:f.pal.fx,life:74,max:74,amp:1,alpha:.95});}
  pushAnnounce(f.CH.name,en==='wine'?'中国之龙 · 醉意入场':en==='tiger'?'中国之虎 · 白虎随行':'龙的传人 · 赤龙出渊',f.pal.fx2,40,110);}
 if(G.f.some(f=>f.CH.entrance)){G.flash=Math.max(G.flash,.22);G.flashColor=G.f[0].CH.entrance==='tiger'?'#ffb02e':'#ffd166';shake(7);AU.sfx('roar');}
if(G.training){resetTraining();pushAnnounce('修行道场','TRAINING · 随时重置','#22e6ff',48,80);}
if(G.gauntlet&&G.f[1].char===PERFECT)pushAnnounce('完全体 · 许文磊','王冠之下，真龙苏醒','#ffd166',44,110);
else if(G.gauntlet&&G.f[1].char===BOSS)pushAnnounce('创世神 · 许文磊','以凡人之拳，叩问神明','#ffd166',44,110);}
function showVictory(){if(G.victoryShown)return;G.victoryShown=true;
$('vExtraWrap').classList.add('hidden');
if(G.watch){const m=G.watch.m;m.sa=G.wins[0];m.sb=G.wins[1];m.w=G.matchWinner===0?m.a:m.b;m.done=true;
TOUR.log.push('<b>'+tourName(m.a)+'</b> '+m.sa+' : '+m.sb+' <b>'+tourName(m.b)+'</b>');if(TOUR.log.length>6)TOUR.log.shift();
const wn=tourName(m.w);G.watch=null;AU.sfx('bracket');
sysToast('👁 观战战报 · '+wn+' 晋级',tourName(m.a)+' '+m.sa+' : '+m.sb+' '+tourName(m.b),'#22e6ff');
tourSettle();setScreen('bracket');return;}
const wId=G.matchWinner!==undefined?G.matchWinner:G.koWinner;
const winner=G.f[wId],humanWon=G.mode==='versus'||wId===0;
const base=G.mode==='versus'?60:[50,100,260][G.diff];
let pts=humanWon?base:10;
if(humanWon&&G.perfect)pts+=30;if(humanWon)pts+=Math.min(30,G.matchMaxCombo*3);if(G.gauntlet&&humanWon)pts+=25;
const vt=$('vTitle');
/* ---- 无尽生存结算 ---- */
if(G.surv){const s=G.surv,cleared=s.wave-1;
STATS.bestWave=Math.max(STATS.bestWave||0,cleared);pts=cleared*25+Math.round(s.score/10);
STATS.points+=pts;STATS.maxCombo=Math.max(STATS.maxCombo,G.matchMaxCombo);saveJSON('sf7_stats',STATS);
if(cleared>=10)unlockAch('wave10');if(cleared>=20)unlockAch('wave20');
vt.textContent='生存终结';vt.className='v-title '+(cleared>=10?'win':'lose');
$('vSub').textContent='坚持 '+cleared+' 波 · 历史最佳 '+STATS.bestWave+' 波';
$('vName').innerHTML=G.f[0].CH.name+' <span>'+G.f[0].CH.en+'</span>';
$('vCombo').textContent=G.matchMaxCombo;$('vPts').textContent='+'+pts;$('vWins').textContent=STATS.wins;
$('vExtraWrap').classList.remove('hidden');$('vExtraLabel').textContent='生存波数';$('vExtra').textContent=cleared;
$('btnRematch').innerHTML='再战生存 ↻ <small>ENTER</small>';$('btnChange').textContent='更换斗士';
G.victoryChar=G.f[0].char;setScreen('victory');AU.setIntensity('menu');AU.sfx(cleared>=10?'win':'lose');return;}
/* ---- 限时速攻结算 ---- */
if(G.ta){const t=G.ta;
STATS.bestTA=Math.max(STATS.bestTA||0,t.kills);pts=t.kills*30+Math.round(t.score/12);
STATS.points+=pts;STATS.maxCombo=Math.max(STATS.maxCombo,G.matchMaxCombo);saveJSON('sf7_stats',STATS);
if(t.kills>=15)unlockAch('ta15');
vt.textContent='时间到';vt.className='v-title '+(t.kills>=10?'win':'lose');
$('vSub').textContent='击败 '+t.kills+' 人 · 历史最佳 '+STATS.bestTA+' 人';
$('vName').innerHTML=G.f[0].CH.name+' <span>'+G.f[0].CH.en+'</span>';
$('vCombo').textContent=G.matchMaxCombo;$('vPts').textContent='+'+pts;$('vWins').textContent=STATS.wins;
$('vExtraWrap').classList.remove('hidden');$('vExtraLabel').textContent='速攻击败';$('vExtra').textContent=t.kills;
$('btnRematch').innerHTML='再战速攻 ↻ <small>ENTER</small>';$('btnChange').textContent='更换斗士';
G.victoryChar=G.f[0].char;setScreen('victory');AU.setIntensity('menu');AU.sfx(t.kills>=10?'win':'lose');return;}
STATS.points+=pts;
if(humanWon){STATS.wins++;unlockAch('first');if(STATS.wins>=20)unlockAch('wins20');
if(humanWon&&skinIdx(winner.char)>0)unlockAch('skinwin');
if(G.diff>=2&&G.mode!=='versus')unlockAch('godhand');
if(G.f[1-wId].char===BOSS||G.f[1-wId].char===PERFECT)unlockAch('slayer');
 if(winner.char===PERFECT)unlockAch('trueking');if(winner.char===LEGEND)unlockAch('legendwin');if(G.mode==='team')unlockAch('teamwin');
 if(winner.CH&&winner.CH.weapon==='dragonheir')unlockAch('wlwin');if(winner.CH&&winner.CH.tiance){unlockAch('tiancewin');if(winner.tianceRushFlag)unlockAch('tiancecharge');}
 if(G.mode==='chaos')unlockAch('chaoswin');
 const loser=G.f[1-wId];
 if(winner.char===PERFECT&&loser&&loser.char===BOSS&&!G.divineUnlocked){unlockAch('divineunlock');sysToast('🔱 神格觉醒','无双级 · 神化·许文磊 已解锁','#ffd166');}
 if(TIER_OF[winner.char]==='epic')unlockAch('epicwin');
 if(winner.char===DIVINE)unlockAch('divinewin');}
if(STATS.points>=3000)unlockAch('points3000');
STATS.maxCombo=Math.max(STATS.maxCombo,G.matchMaxCombo);saveJSON('sf7_stats',STATS);
if((G.mode==='tournament'||G.mode==='tourteam')&&TOUR.on){
const sc=wId===0?[G.wins[0],G.wins[1]]:[G.wins[1],G.wins[0]];tourRecordPlayer(humanWon,sc);
if(TOUR.type==='team'){TOUR.carry={idx:Math.min(G.teamIdx[0],2),hp:clamp(G.f[0].hp/Math.max(1,G.f[0].maxHp),.15,1),meter:G.f[0].meter};TOUR.pTeam=G.teams[0].slice();}
if(TOUR.type==='swiss'){
 const rec=swissRecord(TOUR.pIdx);let bonus=humanWon?40:0;
 if(humanWon){pts+=bonus;STATS.points+=bonus;saveJSON('sf7_stats',STATS);}
 else{STATS.points+=pts;saveJSON('sf7_stats',STATS);}
 if(rec.w>=3){vt.textContent='晋级淘汰赛 QUALIFIED';vt.className='v-title win';
  $('vSub').textContent='瑞士轮 '+rec.w+' 胜 '+rec.l+' 负 · 晋级 16 强单败淘汰赛';
  $('btnRematch').innerHTML='继续赛程 ▶ <small>ENTER</small>';$('btnChange').textContent='查看赛程';AU.sfx('advance');}
 else if(rec.l>=3){vt.textContent='瑞士轮止步';vt.className='v-title lose';
  $('vSub').textContent='瑞士轮 '+rec.w+' 胜 '+rec.l+' 负 · 三次落败淘汰 · 仍可观战余下赛程';
  $('btnRematch').innerHTML='查看赛程 ▶ <small>ENTER</small>';$('btnChange').textContent='再来一届';AU.sfx('eliminate');}
 else{vt.textContent='瑞士轮 第 '+(TOUR.round+1)+' 轮 '+(humanWon?'胜':'负');vt.className='v-title '+(humanWon?'win':'lose');
  $('vSub').textContent='当前战绩 '+rec.w+' 胜 '+rec.l+' 负 · 三胜晋级 / 三负淘汰';
  $('btnRematch').innerHTML='继续赛程 ▶ <small>ENTER</small>';$('btnChange').textContent='查看积分榜';AU.sfx(humanWon?'advance':'lose');}
 $('vName').innerHTML=winner.CH.name+' <span>'+winner.CH.en+'</span>';$('vCombo').textContent=G.matchMaxCombo;$('vPts').textContent='+'+(pts+(humanWon?bonus:0));$('vWins').textContent=STATS.wins;
 G.victoryChar=winner.char;setScreen('victory');AU.setIntensity('menu');return;}
const last=TOUR.round>=TOUR.rounds.length-1;let bonus=0;
if(humanWon){bonus=40;
if(last){bonus+=200;if(TOUR.diff>=2)bonus=Math.round(bonus*1.5);TOUR.champ=TOUR.pIdx;TOUR.over=true;tourChampionRewards();G.celebrate=true;
vt.textContent='冠军 CHAMPION';vt.className='v-title champ';
$('vSub').textContent=TOUR.size+' 人锦标赛 · '+DIFFS[TOUR.diff].name+(TOUR.flawless?' · 全程无失局':'');
$('btnRematch').innerHTML='再来一届 ↻ <small>ENTER</small>';$('btnChange').textContent='查看赛程';
STATS.points+=bonus;saveJSON('sf7_stats',STATS);
$('vName').innerHTML=winner.CH.name+' <span>'+winner.CH.en+'</span>';
$('vCombo').textContent=G.matchMaxCombo;$('vPts').textContent='+'+(pts+bonus);$('vWins').textContent=STATS.wins;
G.victoryChar=winner.char;setScreen('victory');AU.setIntensity('victory');AU.sfx('champ');
{const sv=$('scrVictory');if(sv&&G.celebrate)sv.classList.add('champ');}
for(let i=0;i<12;i++)setTimeout(()=>addFirework(rnd(200,WORLD-200),rnd(90,340)),i*130);return;}
STATS.points+=bonus;saveJSON('sf7_stats',STATS);
vt.textContent='晋级 ADVANCE';vt.className='v-title win';
$('vSub').textContent='下一轮：'+tourRoundName(TOUR.round+1)+' · 额外 +40 积分';
$('btnRematch').innerHTML='继续赛程 ▶ <small>ENTER</small>';$('btnChange').textContent='查看赛程';AU.sfx('advance');}
else{vt.textContent='淘汰 ELIMINATED';vt.className='v-title lose';
$('vSub').textContent='止步 '+tourRoundName(TOUR.round)+' · 仍可观看余下赛程';
$('btnRematch').innerHTML='查看赛程 ▶ <small>ENTER</small>';$('btnChange').textContent='再来一届';AU.sfx('eliminate');}
$('vName').innerHTML=winner.CH.name+' <span>'+winner.CH.en+'</span>';
$('vCombo').textContent=G.matchMaxCombo;$('vPts').textContent='+'+(pts+bonus);$('vWins').textContent=STATS.wins;
G.victoryChar=winner.char;setScreen('victory');AU.setIntensity('menu');return;}
$('vSub').textContent='';$('btnChange').textContent='更换斗士';
if(G.mode==='kof'&&G.kof){const k=G.kof;
 if(G.matchWinner===0){k.stage++;
  if(k.stage>=k.teams.length){unlockAch('kofclear');G.celebrate=true;vt.textContent='拳皇之路 · 通关!';vt.className='v-title champ';$('vSub').innerHTML='击败全部 '+k.teams.length+' 支队伍 · 最终 BOSS 队已倒下<br><span class="kof-after">'+KOF_STORY[KOF_STORY.length-1].after+'</span>';$('btnRematch').innerHTML='再战拳皇之路 ↻ <small>ENTER</small>';G.kof=null;G.kofRestart=true;}
  else{const nx=k.teams[k.stage],doneCh=KOF_STORY[k.stage-1],nextCh=KOF_STORY[k.stage];k.next=nx;vt.textContent=doneCh.title+' · 突破';vt.className='v-title win';$('vSub').innerHTML='<span class="kof-after">'+doneCh.after+'</span><br><b>'+nextCh.title+'</b> · 下一队「'+nextCh.teamName+'」：'+nx.map(c=>CHARS[c].name).join(' / ');$('btnRematch').innerHTML='进入下一幕 ▶ <small>ENTER</small>';}}
 else{vt.textContent='拳皇之路 止步';vt.className='v-title lose';$('vSub').innerHTML='倒在 <b>'+kofStory().title+'</b>（'+kofStory().teamName+'）<br><span class="kof-after">'+kofStory().before+'</span>';$('btnRematch').innerHTML='重新挑战 ↻ <small>ENTER</small>';G.kof=null;G.kofRestart=true;}
 $('vName').innerHTML=winner.CH.name+' <span>'+winner.CH.en+'</span>';$('vCombo').textContent=G.matchMaxCombo;$('vPts').textContent='+'+pts;$('vWins').textContent=STATS.wins;
 G.victoryChar=winner.char;setScreen('victory');AU.setIntensity(G.kof?'tour':'menu');AU.sfx(humanWon?'win':'lose');
 {const sv=$('scrVictory');if(sv&&G.celebrate)sv.classList.add('champ');}
 return;}
if(G.gauntlet&&humanWon){G.gauntlet.stage++;
if(G.gauntlet.stage>=GAUNTLET.length){unlockAch('gauntlet');G.bossUnlocked=true;G.gauntlet=null;
vt.textContent='通关 CLEAR!';vt.className='v-title win';$('btnRematch').innerHTML='再战一场 <small>ENTER</small>';}
else{const nc=GAUNTLET[G.gauntlet.stage];vt.textContent='第 '+G.gauntlet.stage+' 关 突破';vt.className='v-title win';
$('btnRematch').innerHTML='下一关 ▶ <small>ENTER</small>';G.gauntlet.next=nc;G.gauntlet.hero=G.f[0].char;}}
else{$('btnRematch').innerHTML='再战一场 <small>ENTER</small>';
if(G.mode==='versus'){vt.textContent=(wId===0?'P1':'P2')+' 胜利';vt.className='v-title '+(wId===0?'p1':'p2');}
else{vt.textContent=humanWon?'胜利 VICTORY':'败北 DEFEAT';vt.className='v-title '+(humanWon?'win':'lose');}}
$('vName').innerHTML=winner.CH.name+' <span>'+winner.CH.en+' · '+winner.CH.style+'</span>';
$('vCombo').textContent=G.matchMaxCombo;$('vPts').textContent='+'+pts;$('vWins').textContent=STATS.wins;
G.victoryChar=winner.char;setScreen('victory');AU.setIntensity('menu');AU.sfx(humanWon?'win':'lose');}
function victoryPrimary(){
if(G.mode==='kof'&&G.kof&&G.kof.next!==undefined){nextKof();return;}
if(G.mode==='kof'&&G.kofRestart){G.kofRestart=false;startKof();return;}
if((G.mode==='tournament'||G.mode==='tourteam')&&TOUR.on){if(TOUR.over){if(TOUR.champ===TOUR.pIdx&&TOUR.type!=='swiss'&&TOUR.type!=='team'&&TOUR.type!=='major')buildTour(TOUR.size,TOUR.pChar);setScreen('bracket');return;}tourSettle();setScreen('bracket');return;}
if(G.gauntlet&&G.gauntlet.next!==undefined){nextGauntlet();return;}
if(G.surv){startSurvival(G.f[0].char);return;}
if(G.ta){startTimeAttack(G.f[0].char);return;}
if(G.training){resetTraining();setScreen('fight');return;}
startMatch(G.f[0].char,G.f[1].char,{keepTeams:!!G.teams});}
function victorySecondary(){
if((G.mode==='tournament'||G.mode==='tourteam')&&TOUR.on){if(TOUR.type==='team'){if(TOUR.over)buildTourTeam(TOUR.pTeam);setScreen('bracket');return;}
 if(!TOUR.over&&TOUR.pAlive){setScreen('bracket');return;}if(TOUR.over&&TOUR.champ===TOUR.pIdx){setScreen('bracket');return;}buildTour(TOUR.size,TOUR.pChar);setScreen('bracket');return;}
G.kof=null;G.kofRestart=false;G.teams=null;SEL.l1=SEL.l2=false;SEL.active=1;SEL.step=2;setScreen('select');}
function nextGauntlet(){const g=G.gauntlet;if(!g||g.next===undefined)return;
 const hero=g.hero,next=g.next,stage=g.stage;
 /* 状态不继承：每一关都从满体力、零斗气重新开始 */
 startMatch(hero,next,{keepGauntlet:true});G.gauntlet={stage,next,hero};}
function startSurvival(ch){G.mode='survival';G.surv={wave:1,score:0,hpRatio:1};G.ta=null;G.training=null;
startMatch(ch,pick(POOL),{keepSurv:true});}
function startTimeAttack(ch){G.mode='timeattack';G.ta={t:90*60,kills:0,score:0};G.surv=null;G.training=null;
startMatch(ch,pick(POOL),{keepTA:true});}
function startTraining(ch){G.mode='training';G.training={dummy:'stand',infDrive:true,infMeter:false,autoHeal:true};G.surv=null;G.ta=null;
startMatch(ch,SEL.p2===ch?(ch+1)%10:SEL.p2,{keepTraining:true});}
function startChaos(ch){G.mode='chaos';G.surv=null;G.ta=null;G.training=null;startMatch(ch,SEL.p2);}
function startDemo(){G.demo=true;G.paused=false;G.gauntlet=null;G.teams=null;G.watch=null;G.surv=null;G.ta=null;G.training=null;clearMod();
const pool=POOL.concat([PERFECT]);let c0=pick(pool),c1=pick(pool);if(Math.random()<.3)c0=PERFECT;
G.f=[new Fighter(0,c0,WORLD/2-230,null),new Fighter(1,c1,WORLD/2+230,null)];
G.f[0].pal=getPal(c0,false);G.f[1].pal=getPal(c1,true);
G.demoAIs=[new AI(G.f[0],2,true),new AI(G.f[1],2,true)];
G.wins=[0,0];G.round=1;G.projectiles.length=0;G.announce.length=0;resetRound();}
function demoReset(){setStage(Math.floor(rnd(STAGES.length)));const pool=POOL.concat([PERFECT]);
let c0=pick(pool),c1=pick(pool);if(Math.random()<.25)c0=PERFECT;
for(const[i,ch]of[[0,c0],[1,c1]]){const f=G.f[i];f.char=ch;f.CH=CHARS[ch];f.MV=mvTable(ch);f.PS=CHARS[ch].passive||{};f.pal=getPal(ch,i===1);}
G.demoAIs=[new AI(G.f[0],2,true),new AI(G.f[1],2,true)];G.wins=[0,0];G.round=1;resetRound();}
