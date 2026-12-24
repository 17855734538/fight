/* ================= 锦标赛 ================= */
const NICKS=['赤鬼','疾风','铁壁','孤星','夜叉','雷公','雪女','花蝶','狂牙','幽影','星咏','石佛','断月','流火','苍隼','霜刃','焚天','踏雪','惊鸿','沉渊'];
const SWISS_ROUNDS=5;
const TOUR={on:false,type:'elim',size:8,round:0,ents:[],rounds:[],champ:-1,pIdx:0,pAlive:true,flawless:true,log:[],busy:false,over:false,diff:1,pChar:0,met:{}};
function tourRoundName(r){if(TOUR.type==='swiss')return '瑞士轮 第 '+(r+1)+' / '+SWISS_ROUNDS+' 轮';const base=TOUR.playoffBase||TOUR.size;const left=base>>r;return left===2?'决赛 FINAL':left===4?'半决赛 SEMI':left+' 强';}
function seedOrder(n){let a=[1,2];while(a.length<n){const m=a.length*2+1,nx=[];for(const v of a){nx.push(v);nx.push(m-v);}a=nx;}return a;}
function tourPower(e){const C=CHARS[e.char];return C.hp/1000+(C.stats[0]+C.stats[1]+C.stats[2]+C.stats[3])/4*.55+e.rating/100*.9+(C.boss?.3:0);}
function buildTour(size,pChar){
if(size>=32){buildTourSwiss(pChar);return;}
TOUR.on=true;TOUR.type='elim';TOUR.met={};TOUR.size=size;TOUR.round=0;TOUR.champ=-1;TOUR.pAlive=true;TOUR.flawless=true;TOUR.log=[];TOUR.busy=false;TOUR.over=false;TOUR.diff=G.diff;TOUR.pChar=pChar;
G.watch=null;G.surv=null;G.ta=null;G.training=null;
const pool=POOL.slice();if(G.bossUnlocked)pool.push(BOSS,PERFECT);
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
CFG.tourSize=size;saveJSON('sf7_cfg',CFG);}
function swissKey(a,b){return Math.min(a,b)+'-'+Math.max(a,b);}
function swissRecord(i){let w=0,l=0;TOUR.rounds.forEach(r=>r.forEach(m=>{if(m.done){if(m.w===i)w++;else if(m.a===i||m.b===i)l++;}}));return {w,l};}
function swissPts(i){return swissRecord(i).w;}
function swissActive(){return TOUR.ents.filter(e=>{const r=swissRecord(e.idx);return r.w<3&&r.l<3;}).map(e=>e.idx);}
function swissPair(order){const arr=order.slice(),pairs=[],used=new Set();
 for(let i=0;i<arr.length;i++){if(used.has(arr[i]))continue;let j=i+1;
  while(j<arr.length&&(used.has(arr[j])||TOUR.met[swissKey(arr[i],arr[j])]))j++;
  if(j>=arr.length){for(j=i+1;j<arr.length;j++)if(!used.has(arr[j]))break;}
  if(j<arr.length){used.add(arr[i]);used.add(arr[j]);pairs.push({a:arr[i],b:arr[j],sa:0,sb:0,w:-1,done:false});}}
 return pairs;}
function swissStandings(){const ents=TOUR.ents;const rec={};ents.forEach(e=>{rec[e.idx]=swissRecord(e.idx);});
 const opp=ents.map(()=>[]);TOUR.rounds.forEach(r=>r.forEach(m=>{if(m.a>=0&&m.b>=0&&m.done){opp[m.a].push(m.b);opp[m.b].push(m.a);}}));
 const rows=ents.map(e=>({i:e.idx,w:rec[e.idx].w,l:rec[e.idx].l,omw:0,omw2:0,seed:e.seed}));
 rows.forEach(r=>{r.omw=opp[r.i].reduce((s,j)=>s+(rec[j]?rec[j].w:0),0);});
 const omwMap={};rows.forEach(r=>{omwMap[r.i]=r.omw;});
 rows.forEach(r=>{r.omw2=opp[r.i].reduce((s,j)=>s+(omwMap[j]||0),0);});
 rows.sort((a,b)=>b.w-a.w||a.l-b.l||b.omw-a.omw||b.omw2-a.omw2||a.seed-b.seed);return rows.map(r=>r.i);}
function swissNextRound(){const act=swissActive();if(!act.length)return;const rec={};act.forEach(i=>{rec[i]=swissRecord(i);});
 act.sort((a,b)=>rec[b].w-rec[a].w||rec[a].l-rec[b].l||TOUR.ents[a].seed-TOUR.ents[b].seed);
 TOUR.rounds.push(swissPair(act));}
/* 瑞士轮结束 → 16 强单败淘汰赛（CS Major 式：3 胜晋级 / 3 负淘汰） */
function startMajorPlayoff(){
 const adv=TOUR.ents.filter(e=>swissRecord(e.idx).w>=3).sort((a,b)=>{const ra=swissRecord(a.idx),rb=swissRecord(b.idx);return rb.w-ra.w||ra.l-rb.l||a.seed-b.seed;}).map(e=>e.idx);
 const size=adv.length;TOUR.type='major';TOUR.playoff=true;TOUR.playoffBase=size;TOUR.round=0;TOUR.champ=-1;TOUR.over=false;TOUR.busy=false;TOUR.flawless=false;
 TOUR.pAlive=adv.includes(TOUR.pIdx);
 const r0=[];for(let i=0;i<size/2;i++)r0.push({a:adv[i],b:adv[size-1-i],sa:0,sb:0,w:-1,done:false});
 TOUR.rounds=[r0];let cnt=size/4;while(cnt>=1){const arr=[];for(let i=0;i<cnt;i++)arr.push({a:-1,b:-1,sa:0,sb:0,w:-1,done:false});TOUR.rounds.push(arr);cnt=cnt/2;}
 TOUR.log=['瑞士轮结束：'+size+' 队晋级淘汰赛'];
 if(TOUR.pAlive){unlockAch('swiss32');sysToast('🏅 晋级淘汰赛','瑞士轮 '+swissRecord(TOUR.pIdx).w+' 胜 '+swissRecord(TOUR.pIdx).l+' 负 · 16 强单败','#ffd166');}
 else sysToast('🏁 止步瑞士轮','战绩 '+swissRecord(TOUR.pIdx).w+' 胜 '+swissRecord(TOUR.pIdx).l+' 负 · 仍可观战淘汰赛','#ff8a8a');
}
function buildTourSwiss(pChar){
 TOUR.on=true;TOUR.type='swiss';TOUR.playoff=false;TOUR.playoffBase=0;TOUR.size=32;TOUR.round=0;TOUR.champ=-1;TOUR.pAlive=true;TOUR.flawless=true;TOUR.log=[];TOUR.busy=false;TOUR.over=false;TOUR.diff=G.diff;TOUR.pChar=pChar;TOUR.met={};
 G.watch=null;G.surv=null;G.ta=null;G.training=null;
 const pool=POOL.slice();if(G.bossUnlocked)pool.push(BOSS,PERFECT);
 const nicks=NICKS.slice();for(let i=nicks.length-1;i>0;i--){const j=Math.floor(rnd(i+1));[nicks[i],nicks[j]]=[nicks[j],nicks[i]];}
 while(nicks.length<32)nicks.push('挑战者'+(nicks.length+1));
 const ents=[{char:pChar,nick:'你',rating:clamp(60+Math.floor(STATS.points/90),60,99),isP:true}];const used=[];
 for(let i=1;i<32;i++){let ch=pick(pool);let guard=0;while(used.filter(x=>x===ch).length>=2&&guard++<30)ch=pick(pool);used.push(ch);ents.push({char:ch,nick:nicks[(i-1)%nicks.length],rating:Math.floor(rnd(52,97)),isP:false});}
 ents.forEach((e,i)=>{e.idx=i;});
 const ranked=ents.slice().sort((a,b)=>b.rating-a.rating);ranked.forEach((e,i)=>{e.seed=i+1;});
 TOUR.ents=ents;TOUR.pIdx=0;TOUR.rounds=[];
 TOUR.rounds.push(swissPair(ranked.map(e=>e.idx)));
 CFG.tourSize=32;saveJSON('sf7_cfg',CFG);}
function renderSwiss(){const wrap=$('brWrap');if(!wrap)return;wrap.innerHTML='';
 const st=swissStandings();
 const col=document.createElement('div');col.className='br-col swiss-col';col.innerHTML='<div class="br-rt">瑞士轮积分榜 · 3 胜晋级 / 3 负淘汰</div>';
 st.forEach((ei,k)=>{const e=TOUR.ents[ei];const r=swissRecord(ei);const tag=r.w>=3?'<b class="sw-q">晋级</b>':r.l>=3?'<b class="sw-x">淘汰</b>':'<b class="sw-live">'+r.w+'胜'+r.l+'负</b>';
  const row=document.createElement('div');row.className='sw-row'+(e.isP?' you':'')+(r.w>=3?' top':'')+(r.l>=3?' out':'');
  row.innerHTML='<span class="sw-rk">'+(k+1)+'</span><span class="sw-nm">'+(e.isP?'你':e.nick)+' <em>'+CHARS[e.char].name+'</em></span><span class="sw-rec">'+r.w+' - '+r.l+'</span>'+tag;col.appendChild(row);});
 wrap.appendChild(col);
 const r=TOUR.rounds[TOUR.round]||[];
 const col2=document.createElement('div');col2.className='br-col swiss-col';col2.innerHTML='<div class="br-rt">'+tourRoundName(TOUR.round)+' · 本轮对阵</div>';
 r.forEach(m=>{const card=document.createElement('div');const live=!m.done&&(m.a===TOUR.pIdx||m.b===TOUR.pIdx)&&!TOUR.over;
  card.className='br-match'+(m.done?' done':'')+(live?' live':'');
  [m.a,m.b].forEach((ei,side)=>{const e=tourEnt(ei);const row=document.createElement('div');let cls='br-slot';if(m.done)cls+=(m.w===ei?' win':' lose');if(e&&e.isP)cls+=' you';row.className=cls;
   const rr=e?swissRecord(ei):null;
   row.innerHTML='<span class="br-seed">'+(e?e.seed:'-')+'</span><span class="br-nm">'+(e?(e.isP?'你':e.nick)+' <em>'+CHARS[e.char].name+'</em>':'待定')+'</span><span class="br-sc">'+(m.done?(side===0?m.sa:m.sb):(rr?rr.w+'-'+rr.l:''))+'</span>';card.appendChild(row);});
  col2.appendChild(card);});
 wrap.appendChild(col2);
 const cc=document.createElement('div');cc.className='br-col';cc.style.maxWidth='210px';
 cc.innerHTML='<div class="br-rt">淘汰赛 CHAMPION</div><div class="br-champ"><div class="cup">'+(TOUR.champ>=0?'🏆':'❔')+'</div><b>'+(TOUR.champ>=0?tourName(TOUR.champ):'虚位以待')+'</b><small>'+(TOUR.champ>=0?CHARS[TOUR.ents[TOUR.champ].char].style:'MAJOR TOP 16')+'</small></div>';
 wrap.appendChild(cc);
 $('brTitle').innerHTML='<span class="br-swiss-tag">瑞士轮</span> 32 人 Major <span>'+DIFFS[TOUR.diff].name+' · 3 胜晋级 / 3 负淘汰 · 16 强单败</span>';
 const pm=tourPlayerMatch();const prec=swissRecord(TOUR.pIdx);
 $('brSub').textContent=TOUR.over?('最终冠军：'+tourName(TOUR.champ)):
  (prec.w>=3)?('已晋级 16 强淘汰赛（'+prec.w+' 胜 '+prec.l+' 负）· 等待瑞士轮结束 ｜ S 跳过余下场次'):
  (prec.l>=3)?('瑞士轮止步（'+prec.w+' 胜 '+prec.l+' 负）· 你已被淘汰 ｜ V 观战余下赛程 · S 跳过至冠军'):
  ('第 '+(TOUR.round+1)+' / '+SWISS_ROUNDS+' 轮 · 战绩 '+prec.w+' 胜 '+prec.l+' 负 · 对手：'+tourName(pm?(pm.a===TOUR.pIdx?pm.b:pm.a):-1)+' ｜ Enter 比赛 · V 观战 · S 跳过本轮其余场次');
 $('brLog').innerHTML=TOUR.log.length?('最近战报：'+TOUR.log.join(' ｜ ')):'CS Major 赛制：5 轮瑞士轮，3 胜晋级 16 强单败淘汰赛，3 负淘汰。';
 const nb=$('btnBrNext'),nw=$('btnBrWatch'),ns=$('btnBrSkip'),watchable=tourNextWatchable();
 if(TOUR.busy){nb.classList.add('hidden');nw.classList.add('hidden');ns.classList.add('hidden');}
 else if(TOUR.over){nb.classList.remove('hidden');nb.innerHTML='再来一届 ↻ <small>ENTER</small>';nw.classList.add('hidden');ns.classList.add('hidden');}
 else{if(TOUR.pAlive&&pm&&!pm.done){nb.classList.remove('hidden');nb.innerHTML='进入比赛 ▶ <small>ENTER</small>';}else nb.classList.add('hidden');
  if(watchable){nw.classList.remove('hidden');ns.classList.remove('hidden');ns.innerHTML=TOUR.pAlive?'⏩ 跳过其余场次 <small>S</small>':'⏩ 跳过至冠军 <small>S</small>';}else{nw.classList.add('hidden');ns.classList.add('hidden');}}}
function tourPlayerMatch(){const r=TOUR.rounds[TOUR.round];if(!r)return null;return r.find(m=>m.a===TOUR.pIdx||m.b===TOUR.pIdx)||null;}
function tourEnt(i){return i>=0?TOUR.ents[i]:null;}
function tourName(i){const e=tourEnt(i);if(!e)return '待定';if(e.team)return (e.isP?'你 · ':'')+e.team.map(c=>CHARS[c].name).join('/');return e.isP?'你 · '+CHARS[e.char].name:e.nick;}
function simTourMatch(m){const A=TOUR.ents[m.a],B=TOUR.ents[m.b];let pa=tourPower(A),pb=tourPower(B),sa=0,sb=0;
while(sa<2&&sb<2){const p=clamp(pa/(pa+pb)+rnd(-.13,.13),.12,.88);if(Math.random()<p)sa++;else sb++;}
m.sa=sa;m.sb=sb;m.w=sa>sb?m.a:m.b;m.done=true;if(m.a>=0&&m.b>=0)TOUR.met[swissKey(m.a,m.b)]=1;
TOUR.log.push('<b>'+tourName(m.a)+'</b> '+sa+' : '+sb+' <b>'+tourName(m.b)+'</b>');if(TOUR.log.length>6)TOUR.log.shift();return m.w;}
function tourFillNext(r){const cur=TOUR.rounds[r],nxt=TOUR.rounds[r+1];if(!nxt)return;
cur.forEach((m,i)=>{const t=nxt[Math.floor(i/2)];if(i%2===0)t.a=m.w;else t.b=m.w;});}
function tourStageFor(r){const base=TOUR.playoffBase||TOUR.size;const left=base>>r;if(left===2)return 1;const order=[0,4,2,5,3,6,7,8];return order[r%order.length];}
function tourStartMatch(){const m=tourPlayerMatch();if(!m||m.done||TOUR.busy)return;
const oppIdx=m.a===TOUR.pIdx?m.b:m.a,opp=TOUR.ents[oppIdx];
if(TOUR.type==='team'){
 let pt=TOUR.pTeam.slice(0,3);if(TOUR.carry){const ci=Math.min(2,Math.max(0,TOUR.carry.idx|0));pt=pt.slice(ci).concat(pt.slice(0,ci));}
 G.mode='tourteam';G.diff=TOUR.diff;G.teams=[pt,opp.team.slice(0,3)];G.teamIdx=[0,0];
 startMatch(pt[0],opp.team[0],{keepTour:true,keepTeams:true,stage:tourStageFor(TOUR.round),tourOpp:opp});
 if(TOUR.carry){const f0=G.f[0];f0.hp=Math.max(1,Math.round(f0.maxHp*TOUR.carry.hp));f0.ghostHp=f0.hp;f0.meter=TOUR.carry.meter||0;}
 return;}
G.mode='tournament';G.diff=TOUR.diff;startMatch(TOUR.pChar,opp.char,{keepTour:true,stage:tourStageFor(TOUR.round),tourOpp:opp});}
/* 3v3 锦标赛：8 支三人队单败淘汰，队伍状态继承到下一回合 */
function buildTourTeam(team){
 TOUR.on=true;TOUR.type='team';TOUR.size=8;TOUR.round=0;TOUR.champ=-1;TOUR.pAlive=true;TOUR.flawless=true;TOUR.log=[];TOUR.busy=false;TOUR.over=false;TOUR.diff=G.diff;TOUR.pChar=team[0];TOUR.met={};TOUR.carry=null;TOUR.playoffBase=0;
 TOUR.pTeam=team.slice(0,3);
 G.watch=null;G.surv=null;G.ta=null;G.training=null;
 const pool=POOL.slice();if(G.bossUnlocked)pool.push(BOSS,PERFECT);
 const nicks=NICKS.slice();for(let i=nicks.length-1;i>0;i--){const j=Math.floor(rnd(i+1));[nicks[i],nicks[j]]=[nicks[j],nicks[i]];}
 const ents=[{char:team[0],team:team.slice(0,3),nick:'你',rating:clamp(60+Math.floor(STATS.points/90),60,99),isP:true}];
 for(let i=1;i<8;i++){const t=[];for(let k=0;k<3;k++){let ch=pick(pool),g=0;while(t.includes(ch)&&g++<20)ch=pick(pool);t.push(ch);}
  ents.push({char:t[0],team:t,nick:nicks[(i-1)%nicks.length],rating:Math.floor(rnd(55,95)),isP:false});}
 ents.forEach((e,i)=>{e.idx=i;});
 const ranked=ents.slice().sort((a,b)=>b.rating-a.rating);ranked.forEach((e,i)=>{e.seed=i+1;});
 TOUR.ents=ents;TOUR.pIdx=0;TOUR.rounds=[];
 const r0=[];const order=seedOrder(8);for(let i=0;i<8;i+=2){const a=ranked[order[i]-1],b=ranked[order[i+1]-1];r0.push({a:a.idx,b:b.idx,sa:0,sb:0,w:-1,done:false});}
 TOUR.rounds.push(r0);let cnt=2;while(cnt>=1){const arr=[];for(let i=0;i<cnt;i++)arr.push({a:-1,b:-1,sa:0,sb:0,w:-1,done:false});TOUR.rounds.push(arr);cnt=cnt/2;}
 CFG.tourSize=8;saveJSON('sf7_cfg',CFG);}
/* 拳皇 97 模式：3 人一队，连续击破多支三人队后挑战最终 BOSS 队 */
const KOF_STAGES=7;
function kofRandomTeam(){const pool=POOL.slice();const t=[];for(let i=0;i<3;i++){let ch=pick(pool),g=0;while(t.includes(ch)&&g++<20)ch=pick(pool);t.push(ch);}return t;}
/* 拳皇之路 · 剧情章节（7 幕） */
const KOF_STORY=[
 {title:'第一幕 · 雨夜赌局',teamName:'霓虹清道夫',chars:[6,8,13],before:'霓虹下的地下拳场灯火通明。神秘人向你递来一封「龙皇杯」邀请函：赢下去，就能见到失踪的龙皇。第一场，对手是收钱办事的街头清道夫。',after:'清道夫倒下时丢下一句：「别查了……龙皇是被『神』带走的。」你握紧了拳。'},
 {title:'第二幕 · 霜刃试炼',teamName:'霜刃教团',chars:[3,31,24],before:'邀请函背面写着下一站的坐标：极寒山庄。守庄的霜刃教团擅长冻结一切闯入者。',after:'破冰而出的你解开冰棺上的锁链——里面掉出一枚刻着龙纹的铜牌。'},
 {title:'第三幕 · 赤沙擂台',teamName:'烈阳武馆',chars:[0,32,5],before:'穿过峡谷，赤沙擂台的战鼓已经敲响。烈阳武馆的拳手从不防守——只进攻。',after:'武馆馆主抱拳认输，坦言这场大会的真正目的：为「创世神」挑选降临的容器。'},
 {title:'第四幕 · 影之迷宫',teamName:'影鸦刺客盟',chars:[18,1,21],before:'夜色骤暗，四周只剩脚步声。影鸦刺客盟最擅长以残影与幻术玩弄猎物。',after:'你识破了影子的真假。刺客首领指向王都：「他们会在星穹回廊截杀你。」'},
 {title:'第五幕 · 星穹回廊',teamName:'星轨守护者',chars:[9,16,22],before:'星光落在悬空回廊上。星轨守护者低声警告：再往前，凡人无法承受神域的威压。',after:'星辉碎裂成门。门后传来的心跳声，属于完全体·许文磊。'},
 {title:'第六幕 · 王座前夜',teamName:'龙皇近卫',chars:[23,27,17],before:'王座大厅前，时渊、修罗与判官并肩而立——这是人类最强的三道关卡。',after:'三强倒下，殿门缓缓开启。神光之中，三道身影同时睁开了眼睛……'},
 {title:'第七幕 · 长安月下',teamName:'天可汗亲军',chars:[(typeof TIANCE_CHAR!=='undefined'?CHARS.indexOf(TIANCE_CHAR):33),33,19],before:'硝烟未散，金鼓声自西而来。天可汗-李世民亲率玄甲亲军立于月下：「勇者，可敢接朕三枪？」亲军铁骑列阵，枪缨如林。',after:'最后一杆唐枪插入地面，李世民收枪颔首：「好身手。朕的玄甲军，认得真正的强者。」他递来一枚刻着「天可汗」的金牌。'},
 {title:'第八幕 · 醉虎闹市',teamName:'醉虎双绝',chars:[36,37,40],before:'穿过长安西门，霓虹酒肆人声鼎沸。醉龙与虎尊正喝到兴头上，见你走来，一个晃着酒葫芦、一个身后白虎低吼：「来得正好，陪我们活动活动筋骨！」',after:'酒坛碎了一地，白虎趴在地上打起了呼噜。醉龙把最后半壶酒抛给你：「不错！喝了这口，上路更有劲。」'},
 {title:'第九幕 · 跨世群英',teamName:'霓虹群英',chars:[42,43,38],before:'通往神域的最后一道门前，三道不属于这个时代的身影拦住去路：球王、龙的传人、朔风剑客——跨越时空的群英，只为验一验你的成色。',after:'三英相视而笑，让开了道路。龙的传人拍了拍你的肩：「门后那三位，就交给你了。」'},
 {title:'终幕 · 弑神之巅',teamName:'创世三神',chars:[BOSS,PERFECT,DIVINE],before:'「凡人的极限，到此为止。」创世神、完全体与神化之躯同时降临。这一战，赌上人类的黎明。',after:'神光熄灭，龙皇的真身从王座后走来，向你伸出了手：「这一关，你替凡人打过去了。」'}
];
function kofStory(){return G.kof?(KOF_STORY[Math.min(G.kof.stage,KOF_STORY.length-1)]||KOF_STORY[0]):KOF_STORY[0];}
function startKof(){let my=SEL.team1.slice(0,3);
 if(my.length<3){const fill=[SEL.p1,0,1,2,3].filter(c=>!my.includes(c));while(my.length<3)my.push(fill.shift());}
 const teams=KOF_STORY.map(ch=>ch.chars.slice());G.kofRestart=false;
 G.kof={stage:0,teams,my:my.slice(0,3),next:undefined};G.kofRestart=false;G.celebrate=false;
 G.mode='kof';G.teams=[my.slice(0,3),teams[0].slice(0,3)];G.teamIdx=[0,0];
 startMatch(my[0],teams[0][0],{keepTeams:true,keepKof:true});}
function nextKof(){const k=G.kof;if(!k||!k.next)return;const opp=k.next.slice(0,3);k.next=undefined;G.teams=[k.my.slice(0,3),opp];G.teamIdx=[0,0];G.mode='kof';startMatch(k.my[0],opp[0],{keepTeams:true,keepKof:true});}
function tourRecordPlayer(won,score){const m=tourPlayerMatch();if(!m)return;
m.sa=m.a===TOUR.pIdx?score[0]:score[1];m.sb=m.b===TOUR.pIdx?score[0]:score[1];
m.w=won?TOUR.pIdx:(m.a===TOUR.pIdx?m.b:m.a);m.done=true;if(score[1]>0)TOUR.flawless=false;
if(TOUR.type==='swiss'){TOUR.pAlive=swissRecord(TOUR.pIdx).l<3;}else TOUR.pAlive=won;
if(m.a>=0&&m.b>=0)TOUR.met[swissKey(m.a,m.b)]=1;
TOUR.log.push('<b>你</b> '+m.sa+' : '+m.sb+' <b>'+tourName(m.w===TOUR.pIdx?(m.a===TOUR.pIdx?m.b:m.a):m.w)+'</b>');if(TOUR.log.length>6)TOUR.log.shift();}
function tourPendingOthers(){const r=TOUR.rounds[TOUR.round];if(!r)return [];return r.filter(m=>!m.done&&m.a>=0&&m.b>=0&&m.a!==TOUR.pIdx&&m.b!==TOUR.pIdx);}
function tourNextWatchable(){if(TOUR.over||TOUR.busy)return null;
const others=tourPendingOthers();if(others.length)return {r:TOUR.round,m:others[0]};
if(!TOUR.pAlive){for(let r=TOUR.round;r<TOUR.rounds.length;r++){const m=TOUR.rounds[r].find(m=>!m.done&&m.a>=0&&m.b>=0);if(m)return {r,m};}}
return null;}
function tourSettle(){if(TOUR.over){renderBracket();return;}
const r=TOUR.rounds[TOUR.round];if(!r)return;
if(r.some(m=>!m.done)){renderBracket();return;}
if(TOUR.type==='swiss'){
 if(swissActive().length===0||TOUR.round>=SWISS_ROUNDS-1){startMajorPlayoff();AU.sfx('advance');renderBracket();return;}
 swissNextRound();TOUR.round++;AU.sfx('advance');renderBracket();return;}
tourFillNext(TOUR.round);
if(TOUR.round>=TOUR.rounds.length-1){const fin=r[0];TOUR.champ=fin.w;TOUR.over=true;
if(TOUR.champ!==TOUR.pIdx){AU.sfx('eliminate');sysToast('🏁 本届冠军 · '+tourName(TOUR.champ),'你的征程止步于 '+tourRoundName(TOUR.round),'#ff8a8a');}
renderBracket();return;}
TOUR.round++;AU.sfx('advance');renderBracket();}
function startWatchMatch(w){if(!w||TOUR.busy)return;const m=w.m,A=TOUR.ents[m.a],B=TOUR.ents[m.b];
G.watch={r:w.r,m};G.mode=TOUR.type==='team'?'tourteam':'tournament';startMatch(A.char,B.char,{keepTour:true,stage:tourStageFor(w.r)});}
function skipWatch(){if(!G.watch)return;const m=G.watch.m;G.watch=null;simTourMatch(m);AU.sfx('bracket');
sysToast('⏩ 已跳过本场',tourName(m.a)+' '+m.sa+' : '+m.sb+' '+tourName(m.b),'#ffb02e');tourSettle();setScreen('bracket');}
function tourSkipOthers(){if(TOUR.busy||TOUR.over)return;
 TOUR.busy=true;renderBracket();
 const step=()=>{if(!TOUR.on){TOUR.busy=false;return;}
  if(TOUR.type==='swiss'){
   for(const m of TOUR.rounds[TOUR.round]){if(m.a>=0&&m.b>=0&&!m.done)simTourMatch(m);}
   if(swissActive().length===0||TOUR.round>=SWISS_ROUNDS-1){startMajorPlayoff();}
   else{swissNextRound();TOUR.round++;}
   if(TOUR.type==='swiss'){TOUR.busy=false;renderBracket();return;}
  }
  if(!TOUR.pAlive){
   let rr=TOUR.round;
   while(rr<TOUR.rounds.length){TOUR.rounds[rr].forEach(m=>{if(m.a>=0&&m.b>=0&&!m.done)simTourMatch(m);});tourFillNext(rr);rr++;}
   const fin=TOUR.rounds[TOUR.rounds.length-1][0];TOUR.champ=fin.w;TOUR.over=true;TOUR.busy=false;
   AU.sfx('eliminate');renderBracket();sysToast('🏁 本届冠军 · '+tourName(TOUR.champ),'已跳过余下全部赛程','#ff8a8a');return;}
  const others=tourPendingOthers();
  if(others.length){simTourMatch(others[0]);AU.sfx('bracket');renderBracket();setTimeout(step,40);return;}
  TOUR.busy=false;tourSettle();};
 setTimeout(step,60);}
function tourChampionRewards(){STATS.tourWins=(STATS.tourWins||0)+1;saveJSON('sf7_stats',STATS);
if(TOUR.type==='major')unlockAch('majorchamp');if(TOUR.type==='team')unlockAch('teamchamp');
if(TOUR.type!=='team')unlockAch(TOUR.size>=16?'tourney16':'tourney8');if(TOUR.flawless&&TOUR.type!=='major'&&TOUR.type!=='team')unlockAch('tourflawless');if(TOUR.diff>=2)unlockAch('tourgod');if(STATS.tourWins>=3)unlockAch('tour3');}
function quitTour(){TOUR.on=false;G.watch=null;setScreen('title');}
function bracketPrimary(){if(TOUR.busy)return;
if(TOUR.over){if(TOUR.type==='team')buildTourTeam(TOUR.pTeam);else buildTour(TOUR.size,TOUR.pChar);AU.sfx('confirm');setScreen('bracket');return;}
const pm=tourPlayerMatch();
if(TOUR.pAlive&&pm&&!pm.done){tourStartMatch();return;}
const w=tourNextWatchable();if(w){startWatchMatch(w);return;}
tourSettle();}
function renderBracket(){if(TOUR.type==='swiss'){renderSwiss();return;}const wrap=$('brWrap');if(!wrap)return;wrap.innerHTML='';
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
const ttl=(TOUR.type==='major'?'<span class="br-swiss-tag">16 强淘汰赛</span> ':'')+TOUR.size+' 人锦标赛 <span>'+DIFFS[TOUR.diff].name+' · '+STAGES[tourStageFor(TOUR.round)].name+'</span>';
$('brTitle').innerHTML=ttl;
const pm=tourPlayerMatch();
$('brSub').textContent=TOUR.over?('本届冠军：'+tourName(TOUR.champ)):
TOUR.pAlive?('第 '+(TOUR.round+1)+' 轮 · '+tourRoundName(TOUR.round)+' · 对手：'+tourName(pm?(pm.a===TOUR.pIdx?pm.b:pm.a):-1)+' ｜ Enter 比赛 · V 观战 · S 跳过'):
'你已被淘汰 ｜ V 观战余下赛程 · S 跳过至冠军';
$('brLog').innerHTML=TOUR.log.length?('最近战报：'+TOUR.log.join(' ｜ ')):'赛程已生成，祝武运昌隆。';
const nb=$('btnBrNext'),nw=$('btnBrWatch'),ns=$('btnBrSkip');
const watchable=tourNextWatchable();
if(TOUR.busy){nb.classList.add('hidden');nw.classList.add('hidden');ns.classList.add('hidden');}
else if(TOUR.over){nb.classList.remove('hidden');nb.innerHTML='再来一届 ↻ <small>ENTER</small>';nw.classList.add('hidden');ns.classList.add('hidden');}
else{if(TOUR.pAlive&&pm&&!pm.done){nb.classList.remove('hidden');nb.innerHTML='进入比赛 ▶ <small>ENTER</small>';}else nb.classList.add('hidden');
if(watchable){nw.classList.remove('hidden');ns.classList.remove('hidden');ns.innerHTML=TOUR.pAlive?'⏩ 跳过其他场次 <small>S</small>':'⏩ 跳过至冠军 <small>S</small>';}
else{nw.classList.add('hidden');ns.classList.add('hidden');}}}
