/* ============================================================
   tiance.js · VER 16 新角色：天可汗-李世民（传说级）
   定位：中距离枪术压制 + 「玄甲军令」蓄势骑兵冲锋
   ============================================================ */
const TIANCE_CHAR={
 name:'天可汗-李世民',en:'LI SHIMING · HEAVENLY KHAGAN',style:'传说·天可汗·玄甲龙枪',kanji:'唐',
 hp:1220,walk:3.75,jump:-16.4,grav:.88,weight:.82,dash:11.8,scale:1.1,
 stats:[4.8,3.8,4.4,4.4],weapon:'spear',tiance:true,tier:'legend',
 u:{shape:'spike',name:'天策·破阵枪',spd:10.5,dmg:72,r:16},
 ex:{hits:3,dmg:40,pattern:'fan',shape:'spike',name:'EX·玄甲三连骑'},
 o:{kind:'drush',name:'玄甲·破阵冲',dmg:134,armor:true,invuln:12},
 sup:{arch:'judgement',name:'传说奥义·天可汗·万国来朝',hits:9,dmg:42,gap:5},
 sig:{cmd:'大唐·破阵枪',aa:'天可汗·龙升',lowu:'地走·裂土枪',exlow:'EX·双龙破阵',quake:'天可汗·震九州',airu:'空中·回马枪',dive:'天降·玄甲坠',lp2:'唐·连环刺',step:'龙骧步',parry:'横枪格挡',dashlp:'疾唐刺',route:'连携·贞观'},
 mech:{id:'tiance',name:'天可汗·玄甲军令',max:4,desc:'命中与格挡积攒「玄甲军令」（最多 4 层）：每层伤害 +4%、减伤 +2%；满 4 层时下一记技能/EX 触发「玄甲军冲锋」——重骑冲阵造成 118 点不可防御伤害、破防击飞并回复 12% 体力。'},
 passive:{tiance:true,dmgMul:1.03,defMul:.96,meterMul:1.05,dregen:.3},
 mv:{
  mk:{dmg:72},hk:{dmg:118,startup:12},step:{dmg:74},
  cmd:{dmg:110,startup:12,armor:[4,20]},
  aa:{dmg:102},dive:{dmg:102},
  quake:{dmg:126,box:[-98,104,-44,0]},
  parry:{riposte:100},
  o:{},
  ex:{hits:3,dmg:40,pattern:'fan',shape:'spike',name:'EX·玄甲三连骑'}
 },
 pal:{suit:'#2a1608',arm:'#f0d0b0',leg:'#1c0e06',vest:'#c9962e',vest2:'#6a3a0a',trim:'#ffd166',glove:'#ffe9a8',boot:'#3a1c0a',head:'#24140a',eye:'#ffe066',aura:'#ffd166',fx:'#ffcc33',fx2:'#fff2c8',hair:'#1c1410',scarf:'#b3121f',metal:'#ffe9b0',belt:'#14131a'},
 bio:'传说级·天可汗。玄甲铁骑踏碎群雄，一杆龙枪定鼎长安——「朕即天下」不是宣言，是战绩。'
};
const TIANCE_SKINS=[
 {name:'贞观·明君',fx:'gold',desc:'贞观之治 · 金甲龙枪 日月同辉',pal:{hair:'#231a12',suit:'#e8c86a',leg:'#3a2408',vest:'#fff2c0',vest2:'#8a5a10',trim:'#ffffff',glove:'#fff6d8',boot:'#5a3a10',head:'#2a1a08',eye:'#ffd166',aura:'#ffe9a8',fx:'#ffe066',fx2:'#ffffff',scarf:'#c8102e',metal:'#fff3c4',arm:'#f4dcc0'}},
 {name:'玄甲·夜巡',fx:'thunder',desc:'玄甲夜巡 · 铁骑黑金 雷动长安',pal:{hair:'#1a1a26',suit:'#14161f',leg:'#0e1018',vest:'#2a2e40',vest2:'#0a0c14',trim:'#ffd166',glove:'#c8ccdc',boot:'#12141c',head:'#10121a',eye:'#8ff2ff',aura:'#7f8cff',fx:'#6f8cff',fx2:'#ffd166',scarf:'#8ff2ff',metal:'#dfe6ff',arm:'#e6c2a0'}},
 {name:'盛世·霓裳',fx:'petal',desc:'开元盛世 · 白袍玉枪 花满长安',pal:{hair:'#2a1a16',suit:'#f2ece0',leg:'#d8c8a8',vest:'#fffaf0',vest2:'#b08a3a',trim:'#ffd166',glove:'#fff2c0',boot:'#e8dcc0',head:'#2a1c10',eye:'#ffd166',aura:'#ffd9e6',fx:'#ff9ecb',fx2:'#ffe9a8',scarf:'#ff9ecb',metal:'#fff2c0',arm:'#f4dcc0'}}
];
