/* ================= simulation ================= */
function getCtrls(){
if(G.demo)return [G.demoAIs[0].ctrl(G.f[1]),G.demoAIs[1].ctrl(G.f[0])];
if(G.watch){IN.press.length=0;return [G.f[0].ai.ctrl(G.f[1]),G.f[1].ai.ctrl(G.f[0])];}
const [c1,c2]=buildCtrls();
if(G.training)return [c1,dummyCtrl(G.f[1],G.f[0])];
return [c1,G.mode!=='versus'?G.f[1].ai.ctrl(G.f[0]):c2];}
function fightSim(){updateFx();
if(G.freeze){G.freeze.t++;IN.press.length=0;if(G.freeze.t>=G.freeze.dur){const f=G.freeze.f;G.freeze=null;deliverSuper(f);}return;}
if(G.hitstop>0){G.hitstop--;return;}
if(G.cinema){try{G.cinema.inp=buildCtrls();}catch(e){}cinemaStep();return;}
G.phaseT++;const [a,b]=G.f;
switch(G.phase){
case 'intro':a.update(EMPTY,b);b.update(EMPTY,a);
if(G.phaseT===70){pushAnnounce('FIGHT!','开战','#ffd166',96,42);AU.sfx('fight');}
 if(G.phaseT>=100){G.phase='fight';a.state='idle';b.state='idle';}
break;
case 'fight':{
if(G.training){/* 无计时 */}
else if(G.ta){G.ta.t--;if(G.ta.t<=0){G.ta.t=0;G.phase='matchend';G.phaseT=0;G.matchWinner=0;AU.sfx('ko');pushAnnounce('TIME OVER','速攻结束','#ffd166',72,80);break;}
if(G.ta.t%60===0&&G.ta.t<=600)AU.sfx('tick');}
else{G.timerF++;if(G.timerF>=60){G.timerF=0;G.timer--;if(G.timer<=10&&G.timer>0)AU.sfx('tick');if(G.timer<=0){timeoutRound();break;}}}
if(G.f.some(f=>f.PS.beat)&&G.frame%30===0&&!G.demo)AU.sfx('beat');
const ctrls=getCtrls();a.update(ctrls[0],b);b.update(ctrls[1],a);pushCollision();meleeHits();updateProjectiles();
G.combo.forEach(c=>{if(c.t>0)c.t--;});break;}
case 'ko':{a.update(EMPTY,b);b.update(EMPTY,a);const winner=G.f[G.koWinner];
if(G.phaseT===46&&!G.cinema){winner.state='win';winner.move=null;winner.vx=0;}
if(G.phaseT===60&&winner.hp===winner.maxHp&&!G.surv&&!G.ta&&!G.training){pushAnnounce('PERFECT','完美胜利','#ffd166',66,70);if(G.mode==='versus'||G.koWinner===0)G.perfect=true;}
if(G.phaseT>=(G.surv||G.ta||G.training?70:115))tallyRound();break;}
case 'draw':a.update(EMPTY,b);b.update(EMPTY,a);if(G.phaseT>=90)resetRound();break;
case 'matchend':a.update(EMPTY,b);b.update(EMPTY,a);if(G.phaseT>=35)showVictory();break;}}
function victorySim(){updateFx();G.f.forEach(f=>f.animT++);if(G.frame%20===0)addFirework(rnd(240,WORLD-240),rnd(120,330));
 if(G.celebrate){if(G.frame%5===0)addFirework(rnd(160,WORLD-160),rnd(80,330));if(G.frame%36===0){addRing(rnd(220,WORLD-220),GROUND-16,'#ffd166',190);addPillar(rnd(220,WORLD-220),'#ffd166',40);shake(4);}}}
