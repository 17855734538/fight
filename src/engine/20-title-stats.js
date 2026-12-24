/* ================= 主界面 · 生涯战绩与积分卡（VER 14 重做） ================= */
let _ptsShown=-1;
function fmtPts(n){n=Math.max(0,Math.round(Number(n)||0));if(n>=10000000)return (n/10000).toFixed(0)+'万';return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,',');}
function setPtsText(v){const pe=$('stPoints');if(!pe)return;const s=fmtPts(v);pe.textContent=s;const L=s.length;pe.style.fontSize=(L<=4?24:L===5?21:L===6?18:L===7?16:14)+'px';}
function refreshTitleStats(){updateBgmLabel();
 const pts=Math.max(0,Math.round(Number(STATS.points)||0));STATS.points=pts;
 $('stWins').textContent=STATS.wins;$('stCombo').textContent=STATS.maxCombo;
 $('stWave').textContent=STATS.bestWave||0;
 /* —— 段位与积分卡：宽卡显示、千分位、自适应字号、进位动画、下一段位进度条 —— */
 let ri=0;for(let i=0;i<RANKS.length;i++)if(pts>=RANKS[i][0])ri=i;
 const rank=RANKS[ri][1],rkEl=$('stRank');if(rkEl){rkEl.textContent=rank;rkEl.style.fontSize=(rank.length>=4?11.5:rank.length===3?13.5:16)+'px';}
 const card=$('stPointsCard'),pe=$('stPoints');
 if(pe){
  const target=pts,start=_ptsShown;
  if(card)card.title='段位积分 '+pts+' · '+rank;
  if(start<0||start===target){setPtsText(target);_ptsShown=target;}
  else{
   const t0=performance.now(),dur=720,from=start,to=target;
   if(card){card.classList.remove('pts-pop');void card.offsetWidth;card.classList.add('pts-pop');}
   const tick=()=>{const k=clamp((performance.now()-t0)/dur,0,1),e=1-Math.pow(1-k,3);if(!card||G.screen!=='title'){setPtsText(to);_ptsShown=to;return;}setPtsText(Math.round(from+(to-from)*e));if(k<1)requestAnimationFrame(tick);else _ptsShown=to;};
   requestAnimationFrame(tick);
  }
  const nxt=RANKS[ri+1],bar=$('stPointsBar'),hint=$('stPointsHint');
  if(nxt){const lo=RANKS[ri][0],span=Math.max(1,nxt[0]-lo),prog=clamp((pts-lo)/span,0,1);
   if(bar)bar.style.width=Math.max(5,Math.round(prog*100))+'%';
   if(hint)hint.textContent='距「'+nxt[1]+'」还差 '+(nxt[0]-pts)+' 分';
  }else{if(bar)bar.style.width='100%';if(hint)hint.textContent='已达最高段位 · 觉醒纪元';}
 }
 refreshAchCount();
 const ub=$('unlockBar');if(ub){if(G.divineUnlocked){ub.innerHTML='🔱 <b>神化·许文磊已降临</b> · 无双级斗士参战';ub.classList.add('done');}
 else if(G.bossUnlocked){ub.innerHTML='👑 <b>双许文磊已解锁</b> · 以完全体击败创世神可唤醒「神化」';ub.classList.add('done');}
else{ub.innerHTML='🔒 通关「连战闯关」'+GAUNTLET.length+' 关，解锁 <b>创世神 & 完全体·许文磊</b>';ub.classList.remove('done');}}}
function buildRoster(){const ro=$('roster');ro.innerHTML='';
 ORDER.forEach(i=>{const t=document.createElement('div');const tier=TIER_OF[i]||'brave';
 t.className='tile t-'+tier+(i===PERFECT?' perfect':i===BOSS?' boss':'');t.id='tile'+i;t.dataset.kanji=CHARS[i].kanji;
 const cv=document.createElement('canvas');cv.width=160;cv.height=160;t.appendChild(cv);
 const nm=document.createElement('div');nm.className='tn';nm.textContent=i===PERFECT?'完全体':CHARS[i].name;t.appendChild(nm);
 const en=document.createElement('div');en.className='te';en.textContent=i===PERFECT?'许文磊 · PERFECT':CHARS[i].en;t.appendChild(en);
 const tg=document.createElement('div');tg.className='tg';tg.id='tg'+i;t.appendChild(tg);
 const nb=document.createElement('div');nb.className='tiertag t-'+tier;nb.textContent=TIER_INFO[tier].name;t.appendChild(nb);
 if(CHARS[i].is3D){const gl=document.createElement('div');gl.className='badge3d';gl.textContent='3D';t.appendChild(gl);}
 if(CHARS[i].agile){const ag=document.createElement('div');ag.className='agile';ag.textContent='空冲';t.appendChild(ag);}
 t.addEventListener('click',()=>tileClick(i));
 t.addEventListener('pointerenter',()=>{SEL.cursor=i;refreshPreview();AU.sfx('hover');});
 ro.appendChild(t);tileCtx[i]=cv.getContext('2d');});}
function refreshPreview(){const C=CHARS[SEL.cursor],tier=TIER_OF[SEL.cursor]||'brave',TI=TIER_INFO[tier],SP=skinPal(C.pal,SEL.cursor,skinIdx(SEL.cursor));
 $('pvName').innerHTML=C.name+' <span>'+C.en+(C.divine?' · 无双隐藏':C.perfect?' · 真·隐藏':C.boss?' · 隐藏 BOSS':'')+'</span><em class="pv-tier t-'+tier+'">'+TI.name+'</em>';
$('pvName').style.color=C.boss?'#ffd166':SP.fx;
const _skl=SKINS[SEL.cursor]||[],_si=skinIdx(SEL.cursor);
const _sft=skinFeat(SEL.cursor,_si);
$('pvStyle').textContent=C.style+(C.agile?' · 空中冲刺':'')+' · '+(_si>0&&_skl[_si-1]?'皮肤「'+_skl[_si-1].name+'」':'原皮')+(_si>0?' · 特色「'+_sft.name+'」':'')+(_si>0&&TIER_OF[SEL.cursor]==='mythic'?' · ❖无双臻品':'');
 for(let i=0;i<6;i++){const b=$('skinChip'+i);if(!b)continue;const sft=skinFeat(SEL.cursor,i);b.textContent=i===0?'原皮':((_skl[i-1]&&_skl[i-1].name)||('皮肤'+i));b.title=i===0?'默认造型':('皮肤特色：'+sft.name+' — '+sft.desc);b.classList.toggle('on',i===_si);b.style.display=(i>0&&!_skl[i-1])?'none':'';}
const labels=['力量','速度','体力','射程'],el=$('pvStats');el.innerHTML='';
labels.forEach((lb,k)=>{const row=document.createElement('div');row.className='srow';
row.innerHTML='<label>'+lb+'</label><div class="bar"><i style="width:'+(C.stats[k]/5*100)+'%;background:linear-gradient(90deg,'+SP.fx+','+SP.fx2+')"></i></div>';el.appendChild(row);});
 const kt=(typeof galKitOf==='function'&&galKitOf({CH:C}))||KIT[C.weapon];
 const cut=(s,n)=>{s=String(s||'');return s.length>n?s.slice(0,n)+'…':s;};
 $('pvMech').innerHTML=(C.mech?'<b>◈ '+C.mech.name+'</b> '+cut(C.mech.desc,46):'<b>◈ 基础型</b> 无额外机制，纯粹的拳脚与指令。')+(kt&&kt.trait?'<br><b class="tr">◆ 特技</b> '+cut(kt.trait,40):'');
{const kb=$('kofStoryBox');if(kb){if(G.mode==='kof'){kb.classList.remove('hidden');kb.innerHTML='<b>📖 龙皇杯 · 十幕剧情</b>'+KOF_STORY.map((ch,i)=>'<div>'+(i+1)+'. '+ch.title+'（'+ch.teamName+'）</div>').join('');}else{kb.textContent='';kb.classList.add('hidden');}}}
 if($('pvMoves'))$('pvMoves').innerHTML='';if($('pvBio'))$('pvBio').textContent='';}
function refreshSelect(){
 for(let i=1;i<=3;i++){const pg=$('selStep'+i);if(pg)pg.classList.toggle('hidden',SEL.step!==i);}
 const sbar=$('selSteps');if(sbar&&sbar.querySelectorAll){sbar.querySelectorAll('.sdot').forEach(d=>{const k=+d.dataset.stp;d.classList.toggle('on',k===SEL.step);d.classList.toggle('done',k<SEL.step);});}
const rbtn=$('btnRandom');if(rbtn)rbtn.style.visibility=SEL.step===2?'visible':'hidden';
for(const k in MODE_IDS)$(MODE_IDS[k]).classList.toggle('on',G.mode===k);
$('tourRow').classList.toggle('hidden',G.mode!=='tournament');
updateHudStyleLabels();
$('sz8').classList.toggle('on',CFG.tourSize===8);$('sz16').classList.toggle('on',CFG.tourSize===16);$('sz32').classList.toggle('on',CFG.tourSize===32);
updateSkinLabels();
$('diffRow').classList.toggle('dim',G.mode==='versus');
const dbx=$('diffBox');if(dbx)dbx.classList.toggle('hidden',G.mode==='versus');
const dd=$('diffDesc');if(dd)dd.textContent=['轻松热身 · AI 反应温和','标准对抗 · 攻守均衡（默认）','极高强度 · 高速读招 + 体力伤害加成'][G.diff]||'';
for(let i=0;i<3;i++)$('diff'+i).classList.toggle('on',G.diff===i);
const ts=$('turboSel');ts.classList.toggle('on',G.turbo);ts.querySelector('i').textContent=G.turbo?'ON':'OFF';
const qs=$('qualSel');qs.querySelector('i').textContent=qualLabel();qs.classList.toggle('on',!QUAL.auto);
$('teamStrip').classList.toggle('hidden',G.mode!=='team'&&G.mode!=='kof'&&G.mode!=='tourteam');
const titles={team:'组建战队 <span>TEAM · 各选 3 人</span>',kof:'拳皇之路 · 3v3 闯关 <span>KOF · 选 3 人一路打穿</span>',tourteam:'3v3 锦标赛 · 选 3 人 <span>TEAM TOURNAMENT · 单败 8 队</span>',gauntlet:'选择闯关斗士 <span>GAUNTLET · '+GAUNTLET.length+' 关</span>',tournament:'锦标赛 · 选择斗士 <span>TOURNAMENT</span>',survival:'无尽生存 <span>SURVIVAL · 波次递增</span>',timeattack:'限时速攻 <span>TIME ATTACK · 90s</span>',training:'修行道场 <span>TRAINING · 自由练习</span>',chaos:'乱数乱斗 <span>CHAOS · 随机突变</span>'};
$('selTitle').innerHTML=SEL.step===1?'选择模式 <span>STEP 1 / 3 · MODE</span>':(SEL.step===3?'对战设置 <span>STEP 3 / 3 · SETTINGS</span>':((titles[G.mode]||'选择斗士 <span>CHOOSE YOUR FIGHTER</span>')+' <span>STEP 2 / 3</span>'));
{const _pc=pageCount();SEL.page=clamp(SEL.page,0,_pc-1);
 const dots=$('pgDots');if(dots){let h='';for(let k=0;k<_pc;k++)h+='<i class="'+(k===SEL.page?'on':'')+'" data-pg="'+k+'"></i>';dots.innerHTML=h;}
 const pl=$('pgLabel');if(pl)pl.textContent='第 '+(SEL.page+1)+' / '+_pc+' 页 · 每页 '+ROSTER_PAGE+' 位';}
ORDER.forEach((i,ki)=>{const t=$('tile'+i);if(!t)return;t.classList.toggle('pg-off',Math.floor(ki/ROSTER_PAGE)!==SEL.page);
const isTeamMode=(G.mode==='team'||G.mode==='kof'||G.mode==='tourteam');
const isP1=isTeamMode?SEL.team1.includes(i):SEL.p1===i;
const isP2=G.mode==='team'?SEL.team2.includes(i):(SEL.p2===i&&(G.mode==='versus'||SEL.l1));
t.classList.toggle('cur-p1',isP1);t.classList.toggle('cur-p2',isP2);
t.classList.toggle('locked',(SEL.p1===i&&SEL.l1)||(SEL.p2===i&&SEL.l2&&G.mode==='versus'));
 const bossLocked=(i===BOSS||i===PERFECT)&&!G.bossUnlocked;
 const divLocked=i===DIVINE&&!G.divineUnlocked;
 t.classList.toggle('locked-tile',bossLocked||divLocked);t.classList.toggle('unlocked-boss',(i===BOSS||i===PERFECT)&&G.bossUnlocked);
 t.classList.toggle('divine-tile',i===DIVINE&&G.divineUnlocked);
const tg=$('tg'+i);tg.innerHTML='';
if(isP1)tg.innerHTML+='<em class="p1">P1</em>';
if(isP2)tg.innerHTML+=G.mode==='versus'||G.mode==='team'?'<em class="p2">P2</em>':'<em class="cpu">CPU</em>';});
if(G.mode==='team'||G.mode==='kof'||G.mode==='tourteam'){$('teamList1').textContent=SEL.team1.map(i=>CHARS[i].name).join(' → ')||'（点击选择 3 名斗士）';
$('teamList2').textContent=G.mode==='team'?(SEL.team2.map(i=>CHARS[i].name).join(' → ')||'（点击选择）'):(G.mode==='kof'?'对手：6 支随机队伍 + 最终 BOSS':'对手：7 支随机三人队');}
const hints={team:'依次为 <b style="color:#22e6ff">P1</b> 与 <b style="color:#ff2d78">P2</b> 各点选 3 名斗士',kof:'拳皇 97 模式：点选 <b>3 名斗士</b>，连续击败 6 支随机三人队，最后挑战 BOSS 队（创世神 / 完全体 / 神化）',tourteam:'点选 <b>3 名斗士</b>组成队伍 · 8 队单败淘汰 · 队伍剩余体力与斗气继承到下一回合',
gauntlet:'连战 '+GAUNTLET.length+' 关，先破创世神，再战 <b style="color:#ffd166">完全体·许文磊</b>',
tournament:'选定斗士生成 '+CFG.tourSize+' 人赛程 · 可观战 / 跳过',
survival:'一波接一波，敌人越来越强 · 每 5 波精英 · 击败后回复 22% 体力',
timeattack:'全局 90 秒 · 击败 +20s · 被击败 -10s · 追求最高击杀数',
training:'无限资源与假人设置 · 战斗中底部控制台随时调整 · R 键重置',
chaos:'每回合随机 2 条突变规则（重力 / 伤害 / 体型 / 精防窗口…）',
versus:'P1：<span class="kbd">A/D</span>+<span class="kbd">J</span> ｜ P2：<span class="kbd">←/→</span>+<span class="kbd">1</span>'};
$('selHint').innerHTML=SEL.step===1?'<span class="kbd">A/D</span> 切换模式 · <span class="kbd">Enter</span> 下一步':(SEL.step===3?'<span class="kbd">Enter</span> 开战 · <span class="kbd">Esc</span> 返回上一步':((hints[G.mode]||'<span class="kbd">A/D</span> 选择 · <span class="kbd">J</span> 确认 · 双击前进＝冲刺，按住＝奔跑')+(G.bossUnlocked?'':' · <b style="color:#ff8a8a">两位许文磊需通关闯关解锁</b>')+' <span class="kbd">Enter</span> 下一步'));
const sum=$('selSummary');if(sum){const isTm=(G.mode==='kof'||G.mode==='tourteam'||G.mode==='team');const nm=isTm?SEL.team1.map(i=>CHARS[i].name).join(' / ')||'（未选）':CHARS[SEL.p1].name;const sk=skinIdx(isTm?(SEL.team1[0]||0):SEL.p1);const skl=SKINS[isTm?(SEL.team1[0]||0):SEL.p1]||[];sum.innerHTML='<div class="cfg-label">出战确认 SUMMARY</div><div class="sum-line"><b>模式</b><span>'+(MODE_NAMES[G.mode]||G.mode)+(G.mode==='tournament'?' · '+CFG.tourSize+' 人':'')+'</span></div>'+(isTm?'<div class="sum-line"><b>队伍</b><span>'+nm+'</span></div>':'<div class="sum-line"><b>斗士</b><span>'+nm+'</span></div>')+'<div class="sum-line"><b>皮肤</b><span>'+(sk>0&&skl[sk-1]?skl[sk-1].name+'（'+skinFeat(isTm?(SEL.team1[0]||0):SEL.p1,sk).name+'）':'原皮')+'</span></div><div class="sum-line"><b>难度</b><span>'+DIFFS[G.diff].name+'</span></div><div class="sum-line"><b>地图</b><span>'+(G.stageSel<0?'随机':STAGES[G.stageSel].name)+'</span></div>';}
refreshPreview();refreshStagePicker();}
function tileClick(i){
 if((i===BOSS||i===PERFECT)&&!G.bossUnlocked){AU.sfx('deny');addToastLocked(i);return;}
 if(i===DIVINE&&!G.divineUnlocked){AU.sfx('deny');sysToast('🔒 ？？？','隐藏角色 · 需要以完全体·许文磊击败创世神·许文磊','#8ff2ff');return;}
if(G.mode==='team'){if(SEL.teamPick===1){SEL.team1.push(i);if(SEL.team1.length>=3)SEL.teamPick=2;}else SEL.team2.push(i);
AU.sfx(SEL.team1.length>=3&&SEL.team2.length>=3?'confirm':'select');SEL.cursor=i;refreshSelect();return;}
if(G.mode==='kof'||G.mode==='tourteam'){if(SEL.team1.length>=3)SEL.team1.shift();SEL.team1.push(i);SEL.cursor=i;AU.sfx(SEL.team1.length>=3?'confirm':'select');refreshSelect();return;}
if(G.mode!=='versus'){SEL.p1=i;SEL.l1=true;SEL.p2=POOL[(POOL.indexOf(i)+1)%POOL.length];SEL.l2=true;AU.sfx('confirm');}
else{if(!SEL.l1){SEL.p1=i;SEL.l1=true;SEL.active=2;AU.sfx('confirm');}
else if(!SEL.l2){SEL.p2=i;SEL.l2=true;AU.sfx('confirm');}
else{SEL.l1=false;SEL.l2=false;SEL.p1=i;SEL.l1=true;SEL.active=2;AU.sfx('select');}}
SEL.cursor=i;refreshSelect();}
function sysToast(title,sub,color){const t=document.createElement('div');t.className='toast';if(color){t.style.borderColor=color;t.style.color=color;}
t.innerHTML=title+(sub?' <small>'+sub+'</small>':'');$('toasts').appendChild(t);
setTimeout(()=>{t.style.opacity='0';t.style.transition='opacity .5s';setTimeout(()=>t.remove(),500);},3000);}
function addToastLocked(i){const nm=i===PERFECT?'完全体·许文磊':'创世神·许文磊';
sysToast('🔒 '+nm+' 尚未解锁','通关「连战闯关」全部 '+GAUNTLET.length+' 关后同时解锁','#ff8a8a');}
function launchFight(){
 if((SEL.p1===BOSS||SEL.p1===PERFECT)&&!G.bossUnlocked){AU.sfx('deny');addToastLocked(SEL.p1);SEL.p1=0;SEL.cursor=0;SEL.l1=false;refreshSelect();return;}
 if(SEL.p1===DIVINE&&!G.divineUnlocked){AU.sfx('deny');sysToast('🔒 ？？？','隐藏角色尚未解锁','#8ff2ff');SEL.p1=0;SEL.cursor=0;SEL.l1=false;refreshSelect();return;}
if(G.mode==='versus'&&(SEL.p2===BOSS||SEL.p2===PERFECT)&&!G.bossUnlocked){AU.sfx('deny');addToastLocked(SEL.p2);SEL.p2=1;SEL.l2=false;refreshSelect();return;}
if(G.mode==='kof'){startKof();return;}
if(G.mode==='tourteam'){const t=SEL.team1.slice(0,3);if(t.length<3){AU.sfx('deny');sysToast('需要选择 3 名斗士','点击名册加入队伍','#ff8a8a');return;}buildTourTeam(t);AU.sfx('confirm');setScreen('bracket');return;}
if(G.mode==='tournament'){buildTour(CFG.tourSize||8,SEL.p1);AU.sfx('confirm');setScreen('bracket');return;}
if(G.mode==='team'){while(SEL.team1.length<3)SEL.team1.push(pick(POOL));while(SEL.team2.length<3)SEL.team2.push(pick(POOL));
G.teams=[SEL.team1.slice(),SEL.team2.slice()];G.teamIdx=[0,0];startMatch(G.teams[0][0],G.teams[1][0],{keepTeams:true});return;}
if(G.mode==='gauntlet'){G.gauntlet={stage:0,hero:SEL.p1};startMatch(SEL.p1,GAUNTLET[0],{keepGauntlet:true});return;}
if(G.mode==='survival'){startSurvival(SEL.p1);return;}
if(G.mode==='timeattack'){startTimeAttack(SEL.p1);return;}
if(G.mode==='training'){startTraining(SEL.p1);return;}
if(G.mode==='chaos'){startChaos(SEL.p1);return;}
if(!SEL.l1)SEL.l1=true;
if(G.mode==='single'){SEL.p2=POOL[(POOL.indexOf(SEL.p1)+1)%POOL.length];SEL.l2=true;}else if(!SEL.l2)SEL.l2=true;
startMatch(SEL.p1,SEL.p2);}
function pauseGame(v){if(G.screen!=='fight')return;G.paused=v;$('scrPause').classList.toggle('active',v);
$('btnPauseTop').textContent=v?'▶ 继续':'⏸ 暂停';AU.duck(v);if(v)AU.sfx('select');IN.press.length=0;}
function autoPause(){if(G.screen==='fight'&&!G.paused&&!G.guideOpen&&!G.storyOpen)pauseGame(true);}
function restartCurrent(){G.paused=false;$('scrPause').classList.remove('active');
if(G.training){resetTraining();return;}
if(G.watch){startWatchMatch(G.watch);return;}
if(G.surv){startSurvival(G.f[0].char);return;}
if(G.ta){startTimeAttack(G.f[0].char);return;}
if(G.mode==='kof'&&G.kof){const k=G.kof;G.teams=[k.my.slice(0,3),k.teams[k.stage].slice(0,3)];G.teamIdx=[0,0];startMatch(k.my[0],G.teams[1][0],{keepTeams:true,keepKof:true});return;}
if((G.mode==='tournament'||G.mode==='tourteam')&&TOUR.on){const pm=tourPlayerMatch();if(pm&&!pm.done){tourStartMatch();return;}startMatch(G.f[0].char,G.f[1].char,{keepTour:true,stage:tourStageFor(TOUR.round)});return;}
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
'<h4>第一章 · 霓虹纪元</h4><p>创世之后，许文磊封印神力，化作凡人行走于霓虹街头，留下十块 <span class="c">「觉醒石碑」</span>：能以拳意唤醒者，可得他一缕创世之力。十位觉醒者齐聚街头，为创世之力而战。</p>'+
'<h4>第二章 · 新的规矩</h4><p><b>其一</b>：奥义之力用尽需 <span class="r">冷却九息</span>。<b>其二</b>：任何奥义都 <span class="g">可被防御、可被打断</span>。<b>其三</b>：在攻击及身前一刻侧身沉气者，可得 <span class="g">「精准防御」</span> 之赐，反夺其力。</p>'+
'<h4>第三章 · 觉醒纪元</h4><p>石碑裂开的那夜，六道新的影子走上街头——</p>'+
'<p><span class="m">墨白</span> 以笔为刃，五层墨韵一笔泼尽；<span class="c">磁曜</span> 拆了满街路灯造炮，贴上磁极的人逃不出她的射程；<span class="m">雷鼓</span> 的鼓点就是心跳，踩准拍子的拳会重上三成；<span class="c">青藤</span> 在你脚踝种下三层缠绕，然后你再也跳不起来；<span class="m">镜华</span> 碎一面镜换一条命，落点永远在你身后；<span class="c">判官</span> 只记次数——你挡得越多，他判得越重。</p>'+
 '<p>与此同时，街头开出了新的赌局：<b>无尽生存</b> 的波次、<b>限时速攻</b> 的秒表、<b>乱数乱斗</b> 的骰子，以及供人磨拳的 <b>修行道场</b>。</p>'+
 '<h4>第四章 · 六星降临</h4><p>虚空裂隙撕开街口的那一夜，六道身影踏光而来——</p>'+
 '<p><span class="m">胧</span> 的残影永远比她慢 26 帧，于是你总被打两次；<span class="c">熔</span> 的枪尖带着地心的火，烧到第三层就该逃了；<span class="m">潮</span> 涨潮时一切变大，退潮时一切变快；<span class="c">千机</span> 从不亲自出手，线一牵，机关兽替你把仗打完；<span class="m">爻</span> 把胜负写在牌面上，掷出六点就是天胡。</p>'+
 '<p>而最后一位，连创世神都未曾见过——<span class="god">传说级 · 时渊</span>。他从时间的缝隙里走出，镰刀落下之前，你的下一秒已经被改写。</p>'+
'<h4>终章 · 完全体降临</h4><p>当有人连破 '+GAUNTLET.length+' 关，封印彻底碎裂。王冠自虚空落定，真龙大剑出鞘——<span class="god">完全体·许文磊</span> 登场。但即便是神，也遵守自己立下的规矩：这一剑，挡得住。</p>'+
'<p style="color:#ffd166">「让我看看，你们把我的火，烧成了什么样子。」——许文磊</p>';}
AU.titleTracks=['title','heir','menu','victory','overture'];
function updateBgmLabel(){const names={title:'龙虎序曲',menu:'都市夜行',heir:'龙的传人',victory:'凯旋进行曲',dragon:'赤龙战歌',battle:'霓虹激斗',clash:'霓虹冲突',blaze:'烈焰擂台',thunder:'雷光疾走',dread:'暗夜压迫',boss:'龙皇降临',final:'终焉决战',tour:'赛场进行曲',surv:'无尽狂潮',emperor:'龙皇·苍炎战歌',genesis:'创世天临',divine:'万象归一',jade:'醉卧龙渊',tiger:'白虎啸风',overture:'天穹序曲',tiance:'天可汗·万国来朝'};const el=$('bgmTrackName');if(el)el.textContent=names[AU.intensity]||AU.intensity;const b=$('btnBgmToggle');if(b){b.textContent=AU.on?'ON':'OFF';b.title=AU.on?'BGM 开启':'BGM 关闭';}}
function cycleTitleBgm(){AU.unlock();AU.setOn(true);const list=AU.titleTracks;AU.titleTrackIdx=((AU.titleTrackIdx||0)+1)%list.length;AU.intensity=list[AU.titleTrackIdx];AU.step=0;if(AU.ctx)AU.nextNote=AU.ctx.currentTime+.05;updateBgmLabel();AU.sfx('select');}
function toggleBgmOnly(){AU.unlock();AU.setOn(!AU.on);updateBgmLabel();}
function updateSoundLabels(){updateBgmLabel();$('btnSound').textContent=AU.on?'🔊 音效 ON':'🔇 已静音';
const pl=$('soundPauseLabel');pl.textContent=AU.on?'ON':'OFF';pl.classList.toggle('off',!AU.on);}
function updateTurboLabels(){G.turbo=!G.turbo;CFG.turbo=G.turbo;saveJSON('sf7_cfg',CFG);
const tl=$('turboPauseLabel');tl.textContent=G.turbo?'ON':'OFF';tl.classList.toggle('off',!G.turbo);
const ts=$('turboSel');ts.classList.toggle('on',G.turbo);ts.querySelector('i').textContent=G.turbo?'ON':'OFF';AU.sfx('select');}
function qualLabel(){return QUAL.auto?'自动·'+['低','中','高'][QUAL.level]:['低','中','高'][QUAL.level];}
function cycleQual(){const order=[-1,2,1,0];const cur=QUAL.auto?-1:QUAL.level;const next=order[(order.indexOf(cur)+1)%4];
if(next<0){QUAL.auto=true;}else{QUAL.auto=false;QUAL.level=next;}
CFG.qual=QUAL.auto?-1:QUAL.level;saveJSON('sf7_cfg',CFG);QUAL.hi=0;QUAL.lo=0;updateQualLabels();AU.sfx('select');}
function updateQualLabels(){const l=qualLabel();$('qualPauseLabel').textContent=l;
const qs=$('qualSel');qs.querySelector('i').textContent=l;qs.classList.toggle('on',!QUAL.auto);}
function togglePad(){CFG.p2pad=!CFG.p2pad;saveJSON('sf7_cfg',CFG);updatePadLabels();AU.sfx('select');}
function updateSkinLabels(){const s=$('skinSel');if(s){s.classList.toggle('on',CFG.skin);s.querySelector('i').textContent=CFG.skin?'ON':'OFF';}}
function hudName(){return CFG.hudSkin===2?'第二套 · 卡通风':CFG.hudSkin===3?'第三套 · 赛博朋克':'第一套 · 经典街机';}
function toggleHudStyle(){CFG.hudSkin=CFG.hudSkin===2?3:CFG.hudSkin===3?1:2;saveJSON('sf7_cfg',CFG);updateHudStyleLabels();AU.sfx('select');sysToast('对战 UI 已切换',hudName(),'#ffd166');}
function updateHudStyleLabels(){const nm=CFG.hudSkin===2?'卡通':CFG.hudSkin===3?'赛博':'经典';const s=CFG.hudSkin===2?'UI: 卡通':CFG.hudSkin===3?'UI: 赛博':'UI: 经典';const b=$('btnHudStyle');if(b)b.textContent=s;const b2=$('hudStyleSel');if(b2){b2.classList.toggle('on',CFG.hudSkin!==1);b2.querySelector('i').textContent=nm;}}
function toggleSkin(){CFG.skin=!CFG.skin;saveJSON('sf7_cfg',CFG);AU.sfx('select');updateSkinLabels();if(G.screen==='select')refreshSelect();}
function updatePadLabels(){const ps=$('padSel');if(ps){ps.classList.toggle('on',CFG.p2pad);ps.querySelector('i').textContent=CFG.p2pad?'ON':'OFF';}
const pl=$('padPauseLabel');if(pl){pl.textContent=CFG.p2pad?'ON':'OFF';pl.classList.toggle('off',!CFG.p2pad);}}
function buildStagePicker(){const g=$('stageGrid');if(g){g.innerHTML='';
const mk=(label,sub,idx)=>{const b=document.createElement('button');b.className='stage-chip';b.innerHTML=label+' <i>'+sub+'</i>';
b.addEventListener('click',()=>{G.stageSel=idx;CFG.stage=idx;saveJSON('sf7_cfg',CFG);refreshStagePicker();AU.sfx('select');});g.appendChild(b);};
mk('随机','RANDOM',-1);STAGES.forEach((s,i)=>mk(s.name,s.en,i));}
const d=$('stageSelDrop');if(d){d.innerHTML='';const opt=(v,t)=>{const o=document.createElement('option');o.value=v;o.textContent=t;d.appendChild(o);};opt(-1,'🎲 随机地图');STAGES.forEach((s,i)=>opt(i,s.name+' · '+s.en));d.onchange=()=>{G.stageSel=+d.value;CFG.stage=G.stageSel;saveJSON('sf7_cfg',CFG);refreshStagePicker();AU.sfx('select');};}
refreshStagePicker();}
function refreshStagePicker(){const g=$('stageGrid');if(g)Array.prototype.forEach.call(g.children,(b,i)=>b.classList.toggle('on',(i-1)===G.stageSel));
const d=$('stageSelDrop');if(d)d.value=String(G.stageSel);
const sn=$('stageName');if(sn)sn.textContent=G.stageSel<0?'每场随机地图':STAGES[G.stageSel].name+' · '+STAGES[G.stageSel].en;}
function guideTab(id){const tab=$('gTab');if(!tab)return;
 tab.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x.dataset.pane===id));
 document.querySelectorAll('#scrGuide .g-pane').forEach(p=>p.classList.toggle('on',p.id===id));}
function wireGuideTabs(){const tab=$('gTab');if(!tab)return;
 tab.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{guideTab(b.dataset.pane);AU.sfx('select');}));}
function buildCharMoves(){const el=$('charMv');if(!el)return;
el.innerHTML=ORDER.map(i=>{const C=CHARS[i],sig=C.sig||{};
const _kk=(typeof galKitOf==='function'&&galKitOf({CH:C}))||((C.tiance&&typeof TIANCE_KIT!=='undefined')?TIANCE_KIT:KIT[C.weapon]);const trait=_kk?_kk.trait:'';
return '<div class="cm-card"><h4 style="color:'+C.pal.fx+'">'+C.name+'<span>'+C.en+' · '+C.style+'</span></h4><div class="l">'+
(C.mech?'<b class="mech">◈ '+C.mech.name+'</b> '+C.mech.desc+'<br>':'')+
(trait?'<b class="tr">◆ 特技</b> '+trait+'<br>':'')+
'<b>U</b> '+C.u.name+' · <b>I</b> EX'+(C.ex.hits>1?'×'+C.ex.hits:'')+' · <b>O</b> '+C.o.name+'<br>'+
'<b>P</b> '+C.sup.name+'（'+C.sup.hits+'×'+C.sup.dmg+(C.sup.unblockable?'·不可防':'')+'）<br>'+
'<b>前+L</b> '+(sig.cmd||'突进重击')+' · <b>后+L</b> '+(sig.aa||'对空升击')+'<br>'+
'<b>S+U</b> '+(sig.lowu||'下段武技')+' · <b>S+I</b> '+(sig.exlow||'EX下段')+'<br>'+
'<b>S+O</b> '+(sig.quake||'震地爆发')+' · <b>空U</b> '+(sig.airu||'空中武技')+' · <b>空O</b> '+(sig.dive||'俯冲坠击')+'<br>'+
'<b>前+K</b> '+(sig.step||'步进踢')+' · <b>后+K</b> '+(sig.parry||'架招')+' · <b>J→J</b> '+(sig.lp2||'连拳')+' · <b>冲刺J</b> '+(sig.dashlp||'疾风拳')+'<br>'+
'<b class="mech">连携</b> '+(sig.route||'连携终结')+'（轻→中→重命中后接必杀 ×1.3）'+
'</div></div>';}).join('');}
function buildMechPane(){const el=$('mechList');if(!el)return;
el.innerHTML=ORDER.map(i=>{const C=CHARS[i],kt=(typeof galKitOf==='function'&&galKitOf({CH:C}))||KIT[C.weapon]||{};
return '<div class="cm-card"><h4 style="color:'+C.pal.fx+'">'+C.name+' · '+(C.mech?C.mech.name:'专属特技')+'<span>'+C.en+'</span></h4><div class="l">'+
(C.mech?'<b class="mech">◈ '+C.mech.name+'</b> '+C.mech.desc+'<br>':'')+
(kt.trait?'<b class="tr">◆ 特技</b> '+kt.trait+'<br>':'')+
'<b>定位</b> '+C.style+' · 体力 '+C.hp+' · '+(C.agile?'空中二段冲刺':'标准机动')+'</div></div>';}).join('');}
function refreshTrainBar(){const t=G.training;if(!t)return;
document.querySelectorAll('#trainBar [data-dummy]').forEach(b=>b.classList.toggle('on',b.dataset.dummy===t.dummy));
document.querySelectorAll('#trainBar [data-flag]').forEach(b=>{const v=!!t[b.dataset.flag];b.classList.toggle('on',v);b.querySelector('i').textContent=v?'ON':'OFF';});}
function handleUIKey(e){const code=e.code;
if(code==='KeyM'){AU.setOn(!AU.on);return;}
if(G.guideOpen){if(code==='Escape'||code==='Enter'||code==='KeyH')closeGuide();return;}
if(G.storyOpen){if(code==='Escape'||code==='Enter')closeStory();return;}
const onBtn=document.activeElement&&document.activeElement.tagName==='BUTTON';
switch(G.screen){
case 'title':if(code==='Enter'&&!onBtn){AU.sfx('confirm');SEL.step=1;setScreen('select');}else if(code==='KeyH'||code==='Slash')openGuide();break;
case 'select':{
if(SEL.step===1){if(code==='KeyA'||code==='ArrowLeft'){const i=MODE_ORDER.indexOf(G.mode);setModeQuick(MODE_ORDER[(i+MODE_ORDER.length-1)%MODE_ORDER.length]);}
 else if(code==='KeyD'||code==='ArrowRight'){const i=MODE_ORDER.indexOf(G.mode);setModeQuick(MODE_ORDER[(i+1)%MODE_ORDER.length]);}
 else if(code==='Enter'&&!onBtn)selGoto(2);
 else if(code==='Escape')setScreen('title');break;}
if(SEL.step===3){if(code==='Enter'&&!onBtn)launchFight();else if(code==='Escape')selGoto(2);else if(code==='KeyH'||code==='Slash')openGuide();break;}
const idx=ORDER.indexOf(SEL.cursor);
if(code==='KeyA'||(G.mode!=='versus'&&code==='ArrowLeft')){SEL.cursor=ORDER[(idx+ORDER.length-1)%ORDER.length];SEL.page=Math.floor(ORDER.indexOf(SEL.cursor)/ROSTER_PAGE);if(G.mode!=='team'){SEL.p1=SEL.cursor;SEL.l1=false;}AU.sfx('select');refreshSelect();}
else if(code==='KeyD'||(G.mode!=='versus'&&code==='ArrowRight')){SEL.cursor=ORDER[(idx+1)%ORDER.length];SEL.page=Math.floor(ORDER.indexOf(SEL.cursor)/ROSTER_PAGE);if(G.mode!=='team'){SEL.p1=SEL.cursor;SEL.l1=false;}AU.sfx('select');refreshSelect();}
else if(code==='KeyW'||code==='ArrowUp'&&G.mode!=='versus'){SEL.cursor=ORDER[(idx+ORDER.length-6)%ORDER.length];SEL.page=Math.floor(ORDER.indexOf(SEL.cursor)/ROSTER_PAGE);if(G.mode!=='team'){SEL.p1=SEL.cursor;SEL.l1=false;}AU.sfx('select');refreshSelect();}
else if(code==='KeyS'){SEL.cursor=ORDER[(idx+6)%ORDER.length];SEL.page=Math.floor(ORDER.indexOf(SEL.cursor)/ROSTER_PAGE);if(G.mode!=='team'){SEL.p1=SEL.cursor;SEL.l1=false;}AU.sfx('select');refreshSelect();}
else if(code==='PageUp'||code==='KeyQ'||code==='BracketLeft'){setRosterPage(SEL.page-1);}
else if(code==='PageDown'||code==='KeyE'||code==='BracketRight'){setRosterPage(SEL.page+1);}
else if(code==='KeyJ')tileClick(SEL.cursor);
else if(code==='ArrowLeft'&&G.mode==='versus'){if(!SEL.l2){SEL.p2=ORDER[(ORDER.indexOf(SEL.p2)+ORDER.length-1)%ORDER.length];AU.sfx('select');refreshSelect();}}
else if(code==='ArrowRight'&&G.mode==='versus'){if(!SEL.l2){SEL.p2=ORDER[(ORDER.indexOf(SEL.p2)+1)%ORDER.length];AU.sfx('select');refreshSelect();}}
else if((code==='Digit1'||code==='Numpad1')&&G.mode==='versus'){if(!SEL.l2){SEL.l2=true;AU.sfx('confirm');refreshSelect();}}
else if(code==='Enter'&&!onBtn)selGoto(3);
else if(code==='Escape'){if(G.mode==='team'&&(SEL.team1.length||SEL.team2.length)){SEL.team1=[];SEL.team2=[];SEL.teamPick=1;refreshSelect();AU.sfx('select');}
else if(G.mode==='kof'||G.mode==='tourteam'){SEL.team1=[];SEL.teamPick=1;refreshSelect();AU.sfx('select');}
else{SEL.l1=SEL.l2=false;SEL.active=1;selGoto(1);}}
else if(code==='KeyH'||code==='Slash')openGuide();break;}
case 'vs':if(code==='Enter'||code==='Escape'||code==='Space')G.vsT=0;break;
case 'bracket':if(code==='Enter'&&!onBtn)bracketPrimary();
else if(code==='KeyV'){const w=tourNextWatchable();if(w)startWatchMatch(w);}
else if(code==='KeyS')tourSkipOthers();
else if(code==='Escape')quitTour();break;
case 'fight':
if(code==='Space'||code==='Escape'){if(code==='Escape'&&performance.now()-lastFsExit<260)return;pauseGame(!G.paused);}
else if(G.paused){if(code==='KeyR')restartCurrent();else if(code==='Enter'&&!onBtn)pauseGame(false);}
else if(code==='Enter'&&G.watch)skipWatch();
else if(code==='KeyR'&&G.training){resetTraining();sysToast('↻ 道场已重置','位置 / 体力 / 斗气全部复位','#22e6ff');}
else if(code==='KeyH'||code==='Slash')openGuide();break;
case 'victory':if((code==='Enter'&&!onBtn)||code==='KeyR')victoryPrimary();else if(code==='Escape')quitTour();break;}}
function wireUI(){const on=(id,fn)=>{const el=$(id);if(el)el.addEventListener('click',fn);};
document.querySelectorAll('button').forEach(b=>{b.addEventListener('pointerenter',()=>AU.sfx('hover'));b.addEventListener('click',()=>b.blur());});
const goMode=m=>{G.mode=m;CFG.mode=m;G.kof=null;G.kofRestart=false;G.teams=null;TOUR.on=false;saveJSON('sf7_cfg',CFG);SEL.l1=SEL.l2=false;SEL.active=1;
if(m==='team'||m==='kof'||m==='tourteam'){SEL.team1=[];SEL.team2=[];SEL.teamPick=1;}SEL.step=2;AU.sfx('confirm');setScreen('select');};
on('btnKof',()=>goMode('kof'));on('btnTourTeam',()=>goMode('tourteam'));
 for(let i=0;i<6;i++)on('skinChip'+i,()=>{CFG.skins=CFG.skins||{};if(i===0)delete CFG.skins[SEL.cursor];else CFG.skins[SEL.cursor]=i;saveJSON('sf7_cfg',CFG);AU.sfx('select');refreshPreview();});
on('btnStart',()=>goMode('single'));
on('btnTournament',()=>goMode('tournament'));
on('btnGauntlet',()=>goMode('gauntlet'));
on('btnTeam',()=>goMode('team'));
on('btnVersus',()=>goMode('versus'));
on('btnSurvival',()=>goMode('survival'));
on('btnTimeAttack',()=>goMode('timeattack'));
on('btnTraining',()=>goMode('training'));
on('btnChaos',()=>goMode('chaos'));
on('btnStory',()=>{fillStory();openStory();});
on('btnStoryTop',()=>{if(G.storyOpen)closeStory();else{fillStory();openStory();}});
on('btnAch',openAch);
on('btnAchTop',()=>{if(G.storyOpen)closeStory();else openAch();});
on('btnStoryClose',closeStory);
 on('btnGuideTitle',openGuide);
 on('btnPvMore',()=>{openGuide();guideTab('gChars');});
on('btnGuideTop',()=>{if(G.guideOpen)closeGuide();else openGuide();});
on('btnGuideClose',closeGuide);
on('btnPauseTop',()=>{if(G.guideOpen)closeGuide();if(G.storyOpen)closeStory();pauseGame(!G.paused);});
on('btnSound',()=>{AU.unlock();AU.setOn(!AU.on);});
on('btnBgmNext',cycleTitleBgm);on('btnBgmToggle',toggleBgmOnly);
on('btnFull',()=>{AU.unlock();toggleFullscreen();});
['fullscreenchange','webkitfullscreenchange'].forEach(ev=>document.addEventListener(ev,onFsChange));
onFsChange();
on('btnSelBack',()=>{if(SEL.step>1){selGoto(SEL.step-1);}else{AU.sfx('select');setScreen('title');}});
on('btnStep1Next',()=>selGoto(2));on('btnSelPrev2',()=>selGoto(1));on('btnSelNext',()=>selGoto(3));on('btnSelPrev3',()=>selGoto(2));
on('btnRandom',()=>{SEL.cursor=pick(POOL);SEL.p1=SEL.cursor;SEL.l1=false;SEL.page=Math.floor(ORDER.indexOf(SEL.cursor)/ROSTER_PAGE);AU.sfx('select');refreshSelect();});
on('btnPgPrev',()=>setRosterPage(SEL.page-1));on('btnPgNext',()=>setRosterPage(SEL.page+1));
{const pd=$('pgDots');if(pd)pd.addEventListener('click',ev=>{const t=ev.target;const pg=t&&t.dataset?t.dataset.pg:null;if(pg!==null&&pg!==undefined)setRosterPage(+pg);});}
for(const k in MODE_IDS)on(MODE_IDS[k],()=>{G.mode=k;CFG.mode=k;saveJSON('sf7_cfg',CFG);SEL.l1=SEL.l2=false;
if(k==='team'){SEL.team1=[];SEL.team2=[];SEL.teamPick=1;}if(k==='kof'||k==='tourteam'){SEL.team1=[];SEL.teamPick=1;}
if(k!=='kof'){G.kof=null;G.kofRestart=false;}G.teams=null;TOUR.on=false;SEL.step=2;AU.sfx('confirm');refreshSelect();});
on('sz8',()=>{CFG.tourSize=8;saveJSON('sf7_cfg',CFG);AU.sfx('select');refreshSelect();});
on('sz16',()=>{CFG.tourSize=16;saveJSON('sf7_cfg',CFG);AU.sfx('select');refreshSelect();});
on('sz32',()=>{CFG.tourSize=32;saveJSON('sf7_cfg',CFG);AU.sfx('select');refreshSelect();});
for(let i=0;i<3;i++)on('diff'+i,()=>{G.diff=i;CFG.diff=i;saveJSON('sf7_cfg',CFG);AU.sfx('select');refreshSelect();});
on('turboSel',updateTurboLabels);on('qualSel',cycleQual);on('hudStyleSel',toggleHudStyle);on('btnHudStyle',toggleHudStyle);on('btnPauseQual',cycleQual);on('padSel',togglePad);on('btnPausePad',togglePad);
on('btnFight',launchFight);
on('btnMoreCfg',()=>{const b=$('cfgMoreBox');if(b){b.classList.toggle('hidden');$('btnMoreCfg').textContent=b.classList.contains('hidden')?'⚙ 更多设置（画质 / 极速 / 小键盘）▾':'收起更多设置 ▴';}});
const vs=$('scrVS');if(vs)vs.addEventListener('pointerdown',()=>{G.vsT=0;});
on('btnResume',()=>pauseGame(false));on('btnPauseGuide',openGuide);on('btnRestart',restartCurrent);
on('btnPauseTurbo',updateTurboLabels);on('btnPauseSound',()=>{AU.unlock();AU.setOn(!AU.on);});
on('btnQuit',()=>{AU.sfx('select');if(G.watch){G.watch=null;setScreen('bracket');}else setScreen('title');});
on('btnRematch',victoryPrimary);on('btnChange',victorySecondary);
on('btnMenu',()=>{AU.sfx('select');setScreen('title');});
on('btnBrNext',bracketPrimary);
on('btnBrWatch',()=>{const w=tourNextWatchable();if(w)startWatchMatch(w);});
on('btnBrSkip',tourSkipOthers);
on('btnBrBack',quitTour);on('btnBrMenu',quitTour);
document.querySelectorAll('#trainBar [data-dummy]').forEach(b=>b.addEventListener('click',()=>{if(!G.training)return;G.training.dummy=b.dataset.dummy;refreshTrainBar();AU.sfx('select');}));
document.querySelectorAll('#trainBar [data-flag]').forEach(b=>b.addEventListener('click',()=>{if(!G.training)return;const k=b.dataset.flag;G.training[k]=!G.training[k];refreshTrainBar();AU.sfx('select');}));
on('btnTrainReset',()=>{resetTraining();AU.sfx('confirm');});}
