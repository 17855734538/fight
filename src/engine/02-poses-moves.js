/* ================= poses & moves ================= */
const POSES={
idle:[-52,0,.08,-10,-72,18,-80,-13,0,15,0,0,0],crouch:[-30,0,.22,-8,-52,18,-56,-16,0,18,0,0,0],
jump:[-58,0,.10,-16,-80,20,-88,-10,-22,16,-16,0,0],fall:[-56,0,.02,-14,-84,18,-90,-12,-12,14,-6,0,0],
jab:[-52,0,.30,-14,-72,48,-82,-14,0,18,0,0,0],jabW:[-52,0,.12,-12,-74,6,-78,-13,0,15,0,0,0],
jab2:[-52,0,.34,-16,-70,52,-86,-12,0,18,0,0,0],jab2W:[-52,0,.16,-14,-72,14,-80,-13,0,15,0,0,0],
frontkick:[-56,0,-.12,-18,-84,10,-70,-10,0,50,-58,0,0],frontkickW:[-52,0,.05,-12,-76,14,-78,-12,0,10,-30,0,0],
step:[-54,0,-.06,-18,-80,16,-74,-12,0,46,-40,0,0],stepW:[-50,0,.10,-12,-74,18,-78,-12,0,14,-24,0,0],
roundhouse:[-58,0,-.28,-24,-64,6,-88,-8,0,52,-84,0,0],roundhouseW:[-52,0,-.10,-16,-70,12,-84,-14,0,8,-20,0,0],
cjab:[-30,0,.30,-10,-52,42,-54,-16,0,18,0,0,0],ckick:[-30,0,.18,-10,-54,14,-56,-14,0,44,-8,0,0],ckickW:[-30,0,.24,-8,-52,16,-56,-16,0,12,-14,0,0],
sweep:[-26,0,.35,-16,-40,12,-46,-14,0,52,-4,0,0],sweepW:[-30,0,.30,-12,-46,10,-50,-16,0,10,-8,0,0],
airkick:[-58,0,.25,-18,-86,14,-72,-12,-26,42,-34,0,0],airkickW:[-58,0,.12,-16,-82,16,-80,-10,-24,12,-20,0,0],
hadouken:[-50,0,.24,36,-74,42,-70,-18,0,20,0,0,0],hadoukenW:[-52,0,-.06,-24,-64,-18,-58,-16,0,14,0,0,0],
slash:[-50,0,.34,-18,-68,52,-64,-18,0,24,0,0,0],slashW:[-52,0,-.12,-14,-88,10,-96,-16,0,12,0,0,0],
overhead:[-50,0,.36,-18,-58,46,-30,-18,0,24,0,0,0],overheadW:[-54,0,-.14,-12,-96,14,-112,-16,0,12,0,0,0],
shoot:[-52,0,.14,-12,-74,44,-80,-16,0,16,0,0,0],shootW:[-52,0,.06,-12,-74,20,-78,-14,0,14,0,0,0],
impact:[-50,0,.50,-26,-60,24,-88,-20,0,26,0,0,0],impactW:[-52,0,-.15,-20,-70,-6,-76,-18,0,12,0,0,0],
quake:[-28,0,.42,20,-20,26,-16,-18,0,20,0,0,0],quakeW:[-54,0,-.10,-16,-100,14,-104,-16,0,14,0,0,0],
rise:[-56,0,-.18,-16,-60,20,-116,-12,0,14,-4,0,0],riseW:[-32,0,.30,-14,-40,16,-44,-16,0,18,0,0,0],
reach:[-52,0,.20,30,-78,36,-70,-14,0,18,0,0,0],slam:[-40,0,.45,26,-34,32,-28,-16,0,20,0,0,0],
hitHigh:[-50,0,-.30,-20,-60,8,-66,-16,0,10,0,-4,0],hitLow:[-40,0,-.20,-14,-50,10,-56,-14,0,12,0,-3,0],
hitAir:[-56,0,-.50,-24,-70,0,-84,-16,-14,6,-2,-4,0],block:[-52,0,-.04,-2,-84,14,-72,-14,0,12,0,0,0],
parry:[-50,0,-.10,10,-88,26,-64,-16,0,14,0,0,0],parryW:[-52,0,-.06,-6,-82,10,-76,-14,0,12,0,0,0],
blockCrouch:[-30,0,.10,-2,-60,14,-50,-16,0,18,0,0,0],down:[-10,-7,-1.53,-22,-10,-6,-9,20,-2,36,-4,0,0],
win:[-54,0,-.06,-14,-118,16,-120,-13,0,15,0,0,0],intro:[-52,0,.15,6,-76,14,-78,-13,0,15,0,0,0],
superW:[-36,0,.10,-26,-46,-20,-40,-18,0,16,0,0,0],superRush:[-50,0,.40,-20,-66,56,-80,-20,0,24,0,0,0],
dash:[-48,0,.45,-22,-64,18,-74,-22,0,26,-6,0,0],backdash:[-54,0,-.25,-14,-78,16,-84,-18,-8,10,-4,0,0]};
function lerpPose(a,b,t){const o=[];for(let i=0;i<13;i++)o[i]=a[i]+(b[i]-a[i])*t;return o;}
function breath(p,a){const o=p.slice();o[0]+=a*.5;o[4]+=a;o[6]+=a;return o;}
const MOVES={
lp:{chain:1,startup:4,active:3,recovery:8,total:15,dmg:40,hs:14,bs:9,push:2.5,level:'mid',box:[18,60,-90,-70],pose:'jab',hitstop:5,shake:2,sfx:'hitL'},
lp2:{chain:1.5,startup:4,active:3,recovery:10,total:17,dmg:34,hs:16,bs:10,push:2,level:'mid',box:[18,64,-88,-66],pose:'jab2',hitstop:5,shake:3,sfx:'hitL'},
mk:{chain:2,startup:7,active:4,recovery:12,total:23,dmg:68,hs:18,bs:12,push:4.5,level:'mid',box:[22,74,-72,-44],pose:'frontkick',hitstop:7,shake:4,sfx:'hitM'},
step:{chain:2.5,startup:7,active:4,recovery:14,total:25,dmg:62,hs:20,bs:13,push:5,level:'mid',box:[20,80,-76,-42],pose:'step',lunge:[2,12,8],hitstop:7,shake:4,sfx:'hitM'},
hk:{chain:3,startup:11,active:4,recovery:18,total:33,dmg:104,hs:24,bs:16,push:8,level:'mid',box:[24,80,-98,-60],pose:'roundhouse',hitstop:11,shake:7,sfx:'hitH'},
clp:{chain:1,crouch:true,startup:4,active:3,recovery:8,total:15,dmg:35,hs:13,bs:9,push:2,level:'mid',box:[16,56,-60,-42],pose:'cjab',hitstop:5,shake:2,sfx:'hitL'},
cmk:{chain:2,crouch:true,startup:6,active:4,recovery:11,total:21,dmg:58,hs:17,bs:11,push:4,level:'low',box:[20,66,-20,-2],pose:'ckick',hitstop:7,shake:4,sfx:'hitM'},
chk:{chain:3,crouch:true,startup:9,active:4,recovery:20,total:33,dmg:88,hs:26,bs:14,push:6,level:'low',box:[22,80,-16,0],pose:'sweep',knockdown:true,hitstop:10,shake:6,sfx:'hitH'},
aj:{air:true,chain:0,startup:5,active:8,recovery:40,total:53,dmg:58,hs:18,bs:11,push:3.5,level:'high',box:[14,60,-56,-20],pose:'airkick',hitstop:6,shake:3,sfx:'hitM'},
ak:{air:true,chain:0,startup:7,active:8,recovery:40,total:55,dmg:76,hs:21,bs:13,push:5,level:'high',box:[14,62,-58,-20],pose:'airkick',hitstop:8,shake:5,sfx:'hitM'},
al:{air:true,chain:0,startup:9,active:8,recovery:40,total:57,dmg:94,hs:24,bs:15,push:7,level:'high',box:[14,64,-60,-18],pose:'airkick',hitstop:10,shake:7,sfx:'hitH'},
proj:{chain:4,special:true,startup:14,active:0,recovery:22,total:36,spawn:14,pose:'hadouken'},
ex:{chain:4,special:true,ex:true,cost:200,startup:12,active:0,recovery:20,total:32,spawn:12,pose:'hadouken'},
impact:{special:true,cost:100,chain:3.5,startup:13,active:5,recovery:22,total:40,dmg:112,hs:32,bs:14,push:10,level:'mid',box:[16,68,-94,-46],pose:'impact',armor:[3,24],lunge:[5,24,12],guardcrush:true,knockdown:true,hitstop:12,shake:9,sfx:'hitH'},
parry:{chain:0,cost:50,startup:3,active:0,recovery:24,total:27,pose:'parry',parry:[3,13],riposte:80},
throw:{throw:true,chain:0,startup:5,active:0,recovery:20,total:25,pose:'reach',range:70},
dashlp:{chain:1.5,startup:5,active:4,recovery:12,total:21,dmg:46,hs:17,bs:11,push:3,level:'mid',box:[16,70,-88,-62],pose:'jab2',lunge:[1,12,9],hitstop:6,shake:3,sfx:'hitL'},
dashatk:{chain:3,startup:8,active:5,recovery:19,total:32,dmg:88,hs:22,bs:15,push:9,level:'mid',box:[14,86,-92,-40],pose:'impact',lunge:[1,15,9],hitstop:9,shake:6,sfx:'hitH'},
slide:{chain:2,startup:7,active:5,recovery:16,total:28,dmg:62,hs:19,bs:12,push:6,level:'low',box:[16,80,-26,-2],pose:'sweep',lunge:[1,14,8],hitstop:7,shake:4,sfx:'hitM'},
super:{super:true,special:true,chain:5,startup:14,active:6,recovery:34,total:54,dmg:0,hs:0,bs:16,push:10,level:'mid',box:[10,66,-98,-38],pose:'superRush',lunge:[10,26,11],chip:30}};
const EMPTY={left:false,right:false,up:false,down:false,guard:false,run:false,e:{}};
const MVT=[];
function mvTable(ch){return MVT[ch]||(MVT[ch]=buildMoveTable(ch));}
function buildMoveTable(ch){const C=CHARS[ch],T={};
for(const k in MOVES)T[k]=Object.assign({},MOVES[k]);
const pw=1+(C.stats[0]-3.5)*.055,sp=1-(C.stats[1]-3.5)*.04;
const tune=m=>{if(m.dmg)m.dmg=Math.round(m.dmg*pw);m.startup=Math.max(3,Math.round(m.startup*sp));m.recovery=Math.max(4,Math.round(m.recovery*sp));};
['lp','lp2','mk','step','hk','clp','cmk','chk','aj','ak','al','dashlp','dashatk','slide'].forEach(k=>tune(T[k]));
T.hk.pose=C.heavyPose||'roundhouse';
const w=C.weapon;
 const projPose=(w==='sword'||w==='fan'||w==='claw'||w==='chain'||w==='dragonclaw'||w==='greatsword'||w==='brush'||w==='vine'||w==='mirror'||w==='shadow'||w==='spear'||w==='trident'||w==='scythe'||w==='twinblade'||w==='glaive'||w==='divine'||w==='frostblade'||w==='voidscythe'||w==='zenblade'||w==='windblade'||w==='stinger'||w==='flamedge')?'slash':(w==='gun'||w==='railgun'||w==='cards'||w==='bow'||w==='bomb')?'shoot':(w==='drumstick'||w==='gavel'||w==='shield'||w==='staraxe'||w==='ironfist')?'overhead':'hadouken';
T.proj.pose=projPose;T.ex.pose=(C.ex&&C.ex.shape==='gsword')?'slash':projPose;
const o=C.o,I=T.impact;
I.quakeFx=false;I.spinFx=false;I.rise=null;I.teleport=false;I.meteor=false;I.invuln=0;I.armor=[3,24];I.guardcrush=true;I.knockdown=true;I.lunge=null;I.level='mid';I.kin=o.kind;
if(o.kind==='rush'){I.pose='impact';I.startup=13;I.active=5;I.recovery=22;I.box=[14,70,-96,-44];I.lunge=[5,24,12];I.dmg=o.dmg||112;I.armor=o.armor?[2,26]:[3,22];}
else if(o.kind==='pass'){I.pose='slash';I.startup=10;I.active=13;I.recovery=20;I.box=[0,74,-100,-24];I.lunge=[3,28,13];I.dmg=o.dmg||110;I.armor=[2,18];if(o.low){I.level='low';I.box=[0,76,-40,-2];I.pose='sweep';}}
else if(o.kind==='spin'){I.pose='roundhouse';I.startup=10;I.active=9;I.recovery=22;I.box=[-74,80,-106,-14];I.dmg=o.dmg||115;I.armor=[3,20];I.spinFx=true;}
else if(o.kind==='rise'){I.pose='rise';I.startup=8;I.active=9;I.recovery=26;I.box=[0,54,-128,-28];I.dmg=o.dmg||112;I.armor=null;I.invuln=o.invuln||12;I.rise=-12.5;}
else if(o.kind==='meteor'){I.pose='quake';I.startup=19;I.active=6;I.recovery=26;I.box=[-100,100,-76,0];I.dmg=o.dmg||140;I.armor=null;I.meteor=true;I.invuln=34;}
else if(o.kind==='drush'){I.pose='impact';I.startup=9;I.active=8;I.recovery=20;I.box=[10,78,-104,-34];I.dmg=o.dmg||126;I.armor=[2,26];I.teleport=true;I.invuln=10;I.lunge=[4,22,11];}
else{I.pose='dash';I.startup=8;I.active=7;I.recovery=18;I.box=[10,64,-98,-38];I.dmg=o.dmg||104;I.armor=null;I.teleport=true;I.invuln=8;}
if(o.push)I.push=o.push;
T.cmd={chain:3,startup:12,active:5,recovery:20,dmg:96,hs:26,bs:16,push:9,level:'high',box:[16,84,-104,-46],pose:'overhead',lunge:[4,16,10],hitstop:10,shake:7,sfx:'hitH'};
T.aa={chain:3,startup:6,active:8,recovery:26,dmg:92,hs:28,bs:14,push:6,level:'mid',box:[-8,54,-132,-28],pose:'rise',rise:-11.5,invuln:10,knockdown:true,hitstop:10,shake:7,sfx:'hitH'};
T.lowu={chain:4,special:true,startup:13,active:0,recovery:22,spawn:13,pose:'sweep',lowProj:true};
T.exlow={chain:4,special:true,ex:true,cost:200,startup:12,active:0,recovery:22,spawn:12,pose:'sweep',lowProj:true};
T.quake={chain:4,special:true,cost:150,startup:16,active:6,recovery:26,dmg:104,hs:30,bs:16,push:8,level:'low',box:[-86,92,-42,0],pose:'quake',knockdown:true,quakeFx:true,hitstop:12,shake:11,sfx:'hitH'};
T.airu={air:true,chain:0,special:true,startup:10,active:0,recovery:26,spawn:10,pose:projPose,airProj:true};
T.dive={air:true,chain:0,special:true,cost:100,startup:8,active:16,recovery:16,dmg:88,hs:24,bs:14,push:5,level:'high',box:[8,58,-66,-4],pose:'airkick',dive:true,hitstop:9,shake:6,sfx:'hitH'};
['cmd','aa','quake','dive'].forEach(k=>tune(T[k]));
if(C.stats[0]>=4.5&&!T.cmd.armor)T.cmd.armor=[4,16];
const ov=C.mv||{};for(const k in ov){T[k]=Object.assign(T[k]||{},ov[k]);}
for(const k in T){const m=T[k];m.total=m.startup+(m.active||0)+m.recovery;if(C.sig[k])m.cname=C.sig[k];}
T.throw.range=70+(C.scale-1)*40;return T;}
