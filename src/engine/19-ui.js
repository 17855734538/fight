/* ================= UI ================= */
const SEL={p1:0,p2:1,l1:false,l2:false,active:1,cursor:0,team1:[],team2:[],teamPick:1,step:1,page:0};
const ROSTER_PAGE=12;
function pageCount(){return Math.max(1,Math.ceil(ORDER.length/ROSTER_PAGE));}
function setRosterPage(pg){SEL.page=(pg+pageCount())%pageCount();AU.sfx('select');refreshSelect();}
const MODE_ORDER=['single','versus','team','kof','tourteam','tournament','gauntlet','survival','timeattack','chaos','training'];
const MODE_NAMES={single:'单人挑战',versus:'双人对战',team:'3v3 组队赛',kof:'拳皇之路 3v3',tourteam:'3v3 锦标赛',tournament:'锦标赛',gauntlet:'连战闯关',survival:'无尽生存',timeattack:'限时速攻',chaos:'乱数乱斗',training:'修行道场'};
function selCanNext(){if(G.mode==='kof'||G.mode==='tourteam')return SEL.team1.length>=3;if(G.mode==='team')return SEL.team1.length>=3&&SEL.team2.length>=3;if((SEL.p1===BOSS||SEL.p1===PERFECT)&&!G.bossUnlocked)return false;if(SEL.p1===DIVINE&&!G.divineUnlocked)return false;return true;}
function selGoto(n){n=clamp(n,1,3);if(n===2){const _ci=ORDER.indexOf(SEL.cursor);if(_ci>=0)SEL.page=Math.floor(_ci/ROSTER_PAGE);}if(n>=3&&!selCanNext()){AU.sfx('deny');const tm=(G.mode==='kof'||G.mode==='tourteam'||G.mode==='team');sysToast(tm?'还需选择斗士':'当前斗士未解锁',tm?('3v3 需选满 3 名斗士（当前 '+SEL.team1.length+'/3）'):'请选择其他斗士','#ff8a8a');return;}SEL.step=n;AU.sfx('select');refreshSelect();}
function setModeQuick(k){if(MODE_ORDER.indexOf(k)<0)return;G.mode=k;CFG.mode=k;saveJSON('sf7_cfg',CFG);SEL.l1=SEL.l2=false;if(k==='team'){SEL.team1=[];SEL.team2=[];SEL.teamPick=1;}if(k==='kof'||k==='tourteam'){SEL.team1=[];SEL.teamPick=1;}if(k!=='kof'){G.kof=null;G.kofRestart=false;}G.teams=null;TOUR.on=false;AU.sfx('select');refreshSelect();}
const MODE_IDS={single:'modeSingle',versus:'modeVersus',team:'modeTeam',kof:'modeKof',tourteam:'modeTourTeam',gauntlet:'modeGauntlet',tournament:'modeTournament',survival:'modeSurvival',timeattack:'modeTimeAttack',training:'modeTraining',chaos:'modeChaos'};
function setScreen(name){G.screen=name;
 document.body.classList.toggle('is-title',name==='title');
 ['scrTitle','scrSelect','scrVS','scrVictory','scrBracket'].forEach(id=>$(id).classList.remove('active'));
const map={title:'scrTitle',select:'scrSelect',vs:'scrVS',victory:'scrVictory',bracket:'scrBracket'};
if(map[name])$(map[name]).classList.add('active');
$('btnPauseTop').classList.toggle('hidden',name!=='fight');
$('p2keys').classList.toggle('hidden',!(name==='fight'&&G.mode==='versus')&&name!=='select');
$('trainBar').classList.toggle('hidden',!(name==='fight'&&!!G.training));
 const db=$('demoBadge');if(db)db.classList.add('hidden');
 if(name==='title'){AU.setIntensity('title');refreshTitleStats();G.demo=false;G.f=[];G.projectiles.length=0;G.particles.length=0;}
if(name==='select'){G.demo=false;refreshSelect();AU.setIntensity('menu');}
if(name==='bracket'){G.demo=false;AU.setIntensity('tour');renderBracket();}
if(name!=='fight'){G.paused=false;$('scrPause').classList.remove('active');AU.duck(false);}
 if(name!=='victory'){G.celebrate=false;const sv=$('scrVictory');if(sv)sv.classList.remove('champ');}
IN.press.length=0;}
