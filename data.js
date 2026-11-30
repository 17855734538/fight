/* =====================================================
★ 数据配置区 · VER 6.2 —— 以后更新只改这个文件！
CHARS  角色：血量/移速/跳跃/配色/奥义名
本版：① 苍岚奥义·范围内无视防御+判定扩大  ② 星璃全面强化+三星连坠+女性建模(female:true)
===================================================== */
const CHARS=[
{name:'炎武',en:'ENMU',style:'烈火流·空手',hp:1050,walk:3.4,jump:-16.2,grav:.85,scale:1.05,weight:.92,dash:11,stats:[4.5,3,4.5,3],weapon:'fist',hair:'flame',aura:'ember',heavyPose:'roundhouse',
u:{shape:'orb',name:'波动拳',spd:7.5,dmg:60},ex:{hits:2,dmg:44,pattern:'twin'},o:{kind:'rush',name:'烈焰冲拳',dmg:112},sup:{arch:'rush',name:'奥义·烈焰崩拳',hits:5,dmg:44,gap:7},kanji:'炎',
pal:{suit:'#3a1220',arm:'#e8955f',leg:'#2a0e18',vest:'#ff5a1f',vest2:'#c21807',trim:'#ffd166',glove:'#ff3b30',boot:'#5a1610',head:'#241019',eye:'#ffd166',aura:'#ff9a1f',fx:'#ff7a1f',fx2:'#ffd166',hair:'#ff9a1f',scarf:'#ff5a1f',metal:'#ffd166'},
alt:{suit:'#33102a',arm:'#e88fb0',leg:'#26081e',vest:'#d81b60',vest2:'#8e0e40',trim:'#ff9ecf',glove:'#ff2d78',boot:'#4a1030',head:'#220a1c',eye:'#ff9ecf',aura:'#ff2d78',fx:'#ff2d78',fx2:'#ff9ecf',hair:'#ff2d78',scarf:'#d81b60',metal:'#ff9ecf'},
bio:'创世神捏出的第一簇火。烧过荒原，也照亮长夜。'},
{name:'雷牙',en:'RAIGA',style:'雷遁·忍法',hp:950,walk:3.95,jump:-16.8,grav:.88,scale:.97,weight:1.05,dash:12,agile:true,stats:[3,4.5,3,4.5],weapon:'claw',hair:'pony',scarf:true,aura:'spark',heavyPose:'roundhouse',
u:{shape:'kunai',name:'雷光苦无',spd:9.5,dmg:52},ex:{hits:3,dmg:34,pattern:'fan'},o:{kind:'teleport',name:'雷遁·影闪',dmg:105},sup:{arch:'blitz',name:'奥义·雷光千刃',hits:6,dmg:38,gap:8},kanji:'雷',
pal:{suit:'#101a30',arm:'#7fa8d9',leg:'#0c1426',vest:'#1f3a6f',vest2:'#122448',trim:'#22e6ff',glove:'#22e6ff',boot:'#16233d',head:'#0d1526',eye:'#22e6ff',aura:'#22e6ff',fx:'#22e6ff',fx2:'#8b5cff',hair:'#22e6ff',scarf:'#8b5cff',metal:'#bfefff'},
alt:{suit:'#0e2418',arm:'#7fd9a8',leg:'#0a1c12',vest:'#1f6f3a',vest2:'#124828',trim:'#3bff9e',glove:'#3bff9e',boot:'#143524',head:'#0c1f14',eye:'#3bff9e',aura:'#3bff9e',fx:'#3bff9e',fx2:'#baffdd',hair:'#3bff9e',scarf:'#2bd97c',metal:'#d8ffe8'},
bio:'吞下惊雷的忍者。空中双击前进可再冲刺一次。'},
{name:'苍岚',en:'SOULAN',style:'苍风剑道',hp:980,walk:3.7,jump:-16.6,grav:.86,scale:1.0,weight:1,dash:11.5,stats:[3.5,4,3,4.5],weapon:'sword',hair:'pony',aura:'wind',heavyPose:'slash',
u:{shape:'wave',name:'苍风剑气',spd:8.5,dmg:58},ex:{hits:2,dmg:43,pattern:'twin'},o:{kind:'pass',name:'燕返·贯闪',dmg:110},
sup:{arch:'aerial',name:'奥义·天翔龙闪',hits:5,dmg:44,gap:8,unblockable:true,reach:340,box:[-70,150,-170,-6]},kanji:'岚',
pal:{suit:'#0e2226',arm:'#c9a87f',leg:'#0a181c',vest:'#1f8a7a',vest2:'#0f4a42',trim:'#7dffd4',glove:'#2bd9a8',boot:'#123a34',head:'#12262a',eye:'#7dffd4',aura:'#7dffd4',fx:'#4de8c2',fx2:'#c8fff0',hair:'#e8f6ff',scarf:'#4de8c2',metal:'#d8fff4'},
alt:{suit:'#26200e',arm:'#c9a87f',leg:'#1c180a',vest:'#8a7a1f',vest2:'#4a420f',trim:'#ffe97d',glove:'#d9c22b',boot:'#3a3412',head:'#262412',eye:'#ffe97d',aura:'#ffe97d',fx:'#e8d24d',fx2:'#fff8c8',hair:'#fff',scarf:'#e8d24d',metal:'#fff4d8'},
bio:'守碑人一族最后的剑士。天翔龙闪一出，340 步内防御无效，唯快可避。'},
{name:'玄霜',en:'XUANSHUANG',style:'极寒古拳',hp:1020,walk:3.35,jump:-16,grav:.86,scale:1.02,weight:.95,dash:11,stats:[3.5,3,4,4],weapon:'ice',hair:'long',aura:'snow',heavyPose:'roundhouse',
u:{shape:'shard',name:'冰棱刺',spd:8,dmg:56,freeze:26,low:true},ex:{hits:2,dmg:41,freeze:30,pattern:'twin',low:true},o:{kind:'pass',name:'冰径滑斩',dmg:108,low:true},sup:{arch:'field',name:'奥义·绝对零度',hits:5,dmg:42,freeze:50,gap:8},kanji:'霜',
pal:{suit:'#101c33',arm:'#a8c9e8',leg:'#0c1426',vest:'#3a6fd9',vest2:'#1a3a8a',trim:'#bfe8ff',glove:'#7fc4ff',boot:'#1a2c52',head:'#101c30',eye:'#bfe8ff',aura:'#bfe8ff',fx:'#8fd0ff',fx2:'#ffffff',hair:'#e8f4ff',scarf:'#7fc4ff',metal:'#e8f8ff'},
alt:{suit:'#1c1033',arm:'#c9a8e8',leg:'#140c26',vest:'#6f3ad9',vest2:'#3a1a8a',trim:'#e0bfff',glove:'#b47fff',boot:'#2c1a52',head:'#1c1030',eye:'#e0bfff',aura:'#e0bfff',fx:'#c08fff',fx2:'#fff',hair:'#f4e8ff',scarf:'#b47fff',metal:'#f4e8ff'},
bio:'北境的雪落了千年。冰径滑斩贴地突进，必须蹲防。'},
{name:'绯樱',en:'HIOU',style:'花舞扇术',hp:900,walk:4.15,jump:-17,grav:.84,scale:.94,weight:1.1,dash:12,agile:true,stats:[2.5,5,2.5,4],weapon:'fan',hair:'buns',aura:'petal',heavyPose:'slash',
u:{shape:'petal',name:'樱吹雪',spd:6.5,dmg:50,wavy:true},ex:{hits:3,dmg:31,wavy:true,pattern:'spiral'},o:{kind:'teleport',name:'花蝶乱舞',dmg:102},sup:{arch:'storm',name:'奥义·千本樱葬',hits:8,dmg:26,gap:5},kanji:'樱',
pal:{suit:'#2b0e1e',arm:'#f0c0a8',leg:'#200a16',vest:'#ff5c9e',vest2:'#b02458',trim:'#ffc2dd',glove:'#ff8ab8',boot:'#4a1430',head:'#2b1020',eye:'#ffc2dd',aura:'#ff8ab8',fx:'#ff6ca8',fx2:'#ffd8e8',hair:'#ff9ec4',scarf:'#ffc2dd',metal:'#ffe0ee'},
alt:{suit:'#0e2b1e',arm:'#f0c0a8',leg:'#0a2016',vest:'#5cff9e',vest2:'#24b058',trim:'#c2ffdd',glove:'#8affb8',boot:'#144a30',head:'#102b20',eye:'#c2ffdd',aura:'#8affb8',fx:'#6cffa8',fx2:'#d8ffe8',hair:'#9effc4',scarf:'#c2ffdd',metal:'#e0ffee'},
bio:'花街最艳的一把扇。扇开是春，扇合是杀。'},
{name:'铁罡',en:'TIEGANG',style:'重装崩山流',hp:1180,walk:3.05,jump:-15,grav:.95,scale:1.16,weight:.7,dash:10.5,stats:[5,1.5,5,2.5],weapon:'hammer',hair:'mohawk',aura:'ember',heavyPose:'overhead',
u:{shape:'axe',name:'裂地飞斧',spd:6,dmg:76,arc:true},ex:{hits:2,dmg:54,pattern:'twin',arc:true},o:{kind:'rush',name:'崩山冲撞',dmg:125,armor:true},sup:{arch:'grab',name:'奥义·大地粉碎',hits:3,dmg:88,gap:10},kanji:'罡',
pal:{suit:'#241a10',arm:'#c98a5f',leg:'#1c140c',vest:'#8a5a2b',vest2:'#5a3a1a',trim:'#ffb02e',glove:'#d98a2b',boot:'#3a2a14',head:'#241c12',eye:'#ffb02e',aura:'#ffb02e',fx:'#ff9a3f',fx2:'#ffd166',hair:'#d95a2b',scarf:'#8a5a2b',metal:'#c9c9d4'},
alt:{suit:'#101a24',arm:'#8fb0c9',leg:'#0c141c',vest:'#2b5a8a',vest2:'#1a3a5a',trim:'#2ec4ff',glove:'#2b8ad9',boot:'#142a3a',head:'#121c24',eye:'#2ec4ff',aura:'#2ec4ff',fx:'#3fa8ff',fx2:'#a8d8ff',hair:'#2b6ad9',scarf:'#2b5a8a',metal:'#d4d4e8'},
bio:'走得慢，但崩山冲撞带全程霸体，一步就能到你面前。'},
{name:'夜枭',en:'YEOWLU',style:'暗影枪械术',hp:880,walk:3.85,jump:-16.8,grav:.85,scale:.96,weight:1.08,dash:12,agile:true,stats:[3,4.5,2,5],weapon:'gun',hair:'hood',cape:true,aura:'spark',heavyPose:'roundhouse',
u:{shape:'bullet',name:'穿甲弹',spd:14,dmg:44},ex:{hits:3,dmg:29,pattern:'rapid'},o:{kind:'teleport',name:'影鸦突袭',dmg:104},sup:{arch:'barrage',name:'奥义·午夜弹幕',hits:8,dmg:28,gap:5},kanji:'枭',
pal:{suit:'#14101f',arm:'#8a7fa8',leg:'#100c1a',vest:'#3a2b5c',vest2:'#241a3a',trim:'#b48aff',glove:'#8a5cff',boot:'#1c1430',head:'#141020',eye:'#b48aff',aura:'#8a5cff',fx:'#9a6cff',fx2:'#d8c8ff',hair:'#3a2b5c',scarf:'#5c3a8a',metal:'#c8c8e0'},
alt:{suit:'#1f1410',arm:'#a8897f',leg:'#1a100c',vest:'#5c3a2b',vest2:'#3a241a',trim:'#ff9a8a',glove:'#ff6c5c',boot:'#301c14',head:'#201410',eye:'#ff9a8a',aura:'#ff6c5c',fx:'#ff7c6c',fx2:'#ffd8c8',hair:'#5c3a2b',scarf:'#8a5c3a',metal:'#e0c8c8'},
bio:'兜帽下无人见过的脸。影鸦突袭可无视距离贴脸。'},
{name:'白泽',en:'BAIZE',style:'灵符圣术',hp:930,walk:3.55,jump:-16.4,grav:.84,scale:.98,weight:1.02,dash:11,stats:[3,3.5,3,4.5],weapon:'talisman',hair:'long',aura:'petal',heavyPose:'slash',
u:{shape:'charm',name:'镇灵符',spd:7,dmg:54,homing:true},ex:{hits:2,dmg:41,homing:true,pattern:'twin'},o:{kind:'rise',name:'圣光升腾',dmg:112},sup:{arch:'summon',name:'奥义·百鬼夜行',hits:6,dmg:38,gap:7},kanji:'泽',
pal:{suit:'#232014',arm:'#e8c9a0',leg:'#1a180e',vest:'#e8e0c8',vest2:'#b0a880',trim:'#ffd166',glove:'#ffd166',boot:'#3a3420',head:'#23201a',eye:'#ffd166',aura:'#ffe9a8',fx:'#ffd97f',fx2:'#fff8e0',hair:'#f4ecd8',scarf:'#e8e0c8',metal:'#fff2c8'},
alt:{suit:'#142023',arm:'#a0c9e8',leg:'#0e181a',vest:'#c8e0e8',vest2:'#80a8b0',trim:'#66d1ff',glove:'#66d1ff',boot:'#20343a',head:'#1a2023',eye:'#66d1ff',aura:'#a8e9ff',fx:'#7fd9ff',fx2:'#e0f8ff',hair:'#d8ecf4',scarf:'#c8e0e8',metal:'#c8f2ff'},
bio:'通晓万妖之名的行者。符纸落处，百鬼俯首。'},
{name:'烬',en:'JIN',style:'狱火狂战',hp:1080,walk:3.55,jump:-16,grav:.9,scale:1.07,weight:.88,dash:11.5,stats:[4.5,3.5,3.5,2.5],weapon:'chain',hair:'wild',aura:'ember',heavyPose:'slash',
u:{shape:'spike',name:'锁链钩爪',spd:9,dmg:60,pull:true},ex:{hits:2,dmg:45,pull:true,pattern:'twin'},o:{kind:'spin',name:'狂焰回旋',dmg:115},sup:{arch:'chain',name:'奥义·炼狱锁魂',hits:6,dmg:38,gap:6},kanji:'烬',
pal:{suit:'#1f0e0e',arm:'#c97f6a',leg:'#180a0a',vest:'#a82b1f',vest2:'#6a1410',trim:'#ff6a3f',glove:'#ff4a2b',boot:'#301410',head:'#1f1010',eye:'#ff6a3f',aura:'#ff5a2b',fx:'#ff5030',fx2:'#ffb08a',hair:'#ff3a1f',scarf:'#a82b1f',metal:'#b0a8a0'},
alt:{suit:'#0e1f14',arm:'#7fc99a',leg:'#0a180e',vest:'#1fa84a',vest2:'#106a2a',trim:'#3fff7a',glove:'#2bff5a',boot:'#103018',head:'#101f14',eye:'#3fff7a',aura:'#2bff5a',fx:'#30ff60',fx2:'#8affb0',hair:'#1fff4a',scarf:'#1fa84a',metal:'#a8b0aa'},
bio:'锁链的另一端，拴着他不肯死的魂。钩爪命中会把人拉过来。'},
{name:'星璃',en:'SEIRI',style:'星辉占卜术',hp:900,walk:3.65,jump:-16.6,grav:.82,scale:.95,weight:1.05,dash:12,agile:true,female:true,stats:[3,4,2.5,5],weapon:'orbstaff',hair:'twintail',aura:'star',heavyPose:'slash',
u:{shape:'star',name:'双星坠',spd:7.2,dmg:34,hits:2,pattern:'twin',arc:true},ex:{hits:5,dmg:26,arc:true,pattern:'fan'},o:{kind:'rise',name:'星屑爆发',dmg:110},sup:{arch:'rain',name:'奥义·银河倾泻',hits:6,dmg:38,gap:9},kanji:'星',
pal:{suit:'#141030',arm:'#e8cfe8',leg:'#100c26',vest:'#7a4fe8',vest2:'#4a2ab0',trim:'#c8a8ff',glove:'#9a6cff',boot:'#201448',head:'#f4dce8',eye:'#c8a8ff',aura:'#b48aff',fx:'#a87fff',fx2:'#ffe9a8',hair:'#e0b8ff',scarf:'#c8a8ff',metal:'#ffe9a8'},
alt:{suit:'#301014',arm:'#f0d4dc',leg:'#260c10',vest:'#d93a5c',vest2:'#8a1a3a',trim:'#ffa8c8',glove:'#ff6c9a',boot:'#481420',head:'#f4dce0',eye:'#ffa8c8',aura:'#ff8ab4',fx:'#ff7fa8',fx2:'#a8ffe9',hair:'#ffb0c8',scarf:'#ff5c8a',metal:'#a8ffe9'},
bio:'她把星空折进袖口，长发缀满星屑。银河倾泻每隔半息坠下一颗巨星，共三颗。'},
{name:'许文磊',en:'XU WENLEI',style:'创世龙皇',hp:1220,walk:3.8,jump:-16.5,grav:.85,scale:1.1,weight:.78,dash:11.5,stats:[4.5,4.5,4.5,5],weapon:'dragonclaw',hair:'dragonhorn',cape:true,aura:'dragon',boss:true,heavyPose:'roundhouse',
u:{shape:'dragon',name:'龙息·苍炎',spd:8,dmg:68},ex:{hits:2,dmg:52,pattern:'twin'},o:{kind:'rise',name:'升龙破',dmg:118,invuln:14},sup:{arch:'dragon',name:'真奥义·创世龙临',hits:6,dmg:42,gap:7},kanji:'龍',
pal:{suit:'#1c1408',arm:'#e8c088',leg:'#141006',vest:'#d9a520',vest2:'#8a5a10',trim:'#ffd166',glove:'#ffb02e',boot:'#3a2a10',head:'#1c1610',eye:'#ffe9a8',aura:'#ffd166',fx:'#ffc23f',fx2:'#fff2c8',hair:'#ffd166',scarf:'#b02458',metal:'#ffe9a8'},
alt:{suit:'#08141c',arm:'#88c0e8',leg:'#061014',vest:'#20a5d9',vest2:'#105a8a',trim:'#66e0ff',glove:'#2ec4ff',boot:'#103a3a',head:'#10161c',eye:'#a8f0ff',aura:'#66e0ff',fx:'#3fd0ff',fx2:'#c8f8ff',hair:'#66e0ff',scarf:'#1a5a8a',metal:'#c8f8ff'},
bio:'以龙形劈开混沌的创世神。封印神力，只为等一个值得出手的对手。'},
{name:'完全体·许文磊',en:'PERFECT FORM',style:'真龙剑皇·创世完全体',hp:1280,walk:3.65,jump:-16,grav:.9,scale:1.14,weight:.66,dash:11.5,stats:[4.5,4,4.5,5],weapon:'greatsword',hair:'crown',cape:true,aura:'dragon',boss:true,perfect:true,coil:true,heavyPose:'overhead',
u:{shape:'greatwave',name:'真龙·大剑气',spd:7,dmg:80,r:30},ex:{hits:1,dmg:100,pattern:'twin',shape:'gsword',spd:11,r:22,push:16,wallSplat:true},o:{kind:'meteor',name:'天坠·龙皇爆',dmg:140},sup:{arch:'genesis',name:'真奥义·龙皇天临',hits:6,dmg:42,gap:7},kanji:'皇',
pal:{suit:'#241a06',arm:'#f0d0a0',leg:'#1a1204',vest:'#ffc23f',vest2:'#b07a10',trim:'#ffe9a8',glove:'#ffd166',boot:'#4a3410',head:'#241c10',eye:'#fff2c8',aura:'#ffd166',fx:'#ffc23f',fx2:'#fff8e0',hair:'#ffd166',scarf:'#b02458',metal:'#fff2c8'},
alt:{suit:'#06141c',arm:'#a0d0f0',leg:'#04101a',vest:'#3fd0ff',vest2:'#107ab0',trim:'#a8f0ff',glove:'#66e0ff',boot:'#10344a',head:'#101c24',eye:'#c8f8ff',aura:'#66e0ff',fx:'#3fd0ff',fx2:'#e0f8ff',hair:'#66e0ff',scarf:'#1a5a8a',metal:'#c8f8ff'},
bio:'王冠加冕，真龙盘身。一剑可断山河——但这一剑，也挡得住。'}
];
const BOSS=10,PERFECT=11;
/* ================= VER6 · 角色强化 / 专属指令 ================= */
const CHAR_PATCH=[
/* 0 炎武 */{passive:{meterMul:1.06},
sig:{cmd:'炎崩·贯拳',aa:'焰之升龙',lowu:'地火喷',exlow:'EX·地火三连',quake:'烈焰震地',airu:'空中火球',dive:'流星坠踢'},
mv:{hk:{dmg:110},ex:{hits:2,dmg:46},cmd:{dmg:100,armor:[5,16]},quake:{dmg:108},dive:{dmg:92}}},
/* 1 雷牙 */{passive:{dregen:.30},
sig:{cmd:'雷牙·突刺',aa:'雷升斩',lowu:'地走雷',exlow:'EX·雷网',quake:'落雷阵',airu:'空中苦无',dive:'雷鹰坠'},
mv:{lp:{startup:3},mk:{startup:6},ex:{hits:3,dmg:36},cmd:{startup:9,dmg:88,recovery:17},aa:{startup:5},dive:{dmg:84}}},
/* 2 苍岚 */{passive:{meterMul:1.08},
sig:{cmd:'燕返·突',aa:'升月斩',lowu:'地走剑气',exlow:'EX·双地剑',quake:'剑压震地',airu:'空中剑气',dive:'落燕斩'},
mv:{hk:{box:[24,92,-100,-58]},ex:{hits:2,dmg:46},cmd:{dmg:98,box:[16,96,-104,-46]},aa:{dmg:96}}},
/* 3 玄霜 */{passive:{defMul:.96},
sig:{cmd:'冰锤·突',aa:'霜柱升',lowu:'冰棱贴地',exlow:'EX·冰河',quake:'绝对冰震',airu:'空中冰棱',dive:'冰锥坠'},
mv:{chk:{freezeFx:18},ex:{hits:2,dmg:44,freeze:34},quake:{dmg:104,freezeFx:34},cmd:{dmg:96,startup:13}}},
/* 4 绯樱 */{passive:{dregen:.32},
sig:{cmd:'花蝶·突',aa:'樱之升舞',lowu:'花吹雪·地',exlow:'EX·樱乱舞',quake:'千本樱落',airu:'空中樱弹',dive:'蝶坠'},
mv:{lp:{startup:3},mk:{startup:5},ex:{hits:3,dmg:33},cmd:{startup:9,dmg:84},dive:{dmg:82},quake:{dmg:94}}},
/* 5 铁罡 */{passive:{defMul:.90,dregen:.24},
sig:{cmd:'崩山·铁肩',aa:'举鼎',lowu:'地裂斧',exlow:'EX·裂地双斧',quake:'大地粉碎',airu:'空中飞斧',dive:'重锤坠'},
mv:{hk:{dmg:120,startup:13},cmd:{dmg:118,armor:[3,20],startup:14},quake:{dmg:132,box:[-100,104,-44,0]},
aa:{dmg:104},dive:{dmg:104},exlow:{hits:2,dmg:52}}},
/* 6 夜枭 */{passive:{meterMul:1.10},
sig:{cmd:'影袭·枪托',aa:'影鸦升',lowu:'低射穿甲',exlow:'EX·地面扫射',quake:'震爆弹',airu:'空中射击',dive:'夜枭俯冲'},
mv:{ex:{hits:4,dmg:26,pattern:'rapid'},cmd:{startup:10,dmg:86},dive:{dmg:88},quake:{dmg:92},airu:{startup:8}}},
/* 7 白泽 */{passive:{dregen:.34},
sig:{cmd:'灵符·突',aa:'圣光升',lowu:'地缚符',exlow:'EX·镇魂符',quake:'百鬼震',airu:'空中灵符',dive:'天符坠'},
mv:{ex:{hits:3,dmg:36,homing:true},quake:{dmg:100},aa:{dmg:98,invuln:12},cmd:{dmg:92}}},
/* 8 烬 */{passive:{dmgMul:1.05,defMul:1.03},
sig:{cmd:'狂焰·链冲',aa:'狱火升',lowu:'地链钩',exlow:'EX·双链锁',quake:'炼狱爆',airu:'空中链钩',dive:'狂焰坠'},
mv:{hk:{dmg:112},ex:{hits:2,dmg:48,pull:true},cmd:{dmg:104,lunge:[3,18,12]},quake:{dmg:112},dive:{dmg:96}}},
/* 9 星璃 · VER6.2 强化：更多组合技 + 双星/五连扇/三连速射 */{passive:{meterMul:1.15,dregen:.30},
sig:{cmd:'星辉·突',aa:'星屑升',lowu:'地流星',exlow:'EX·星雨',quake:'银河崩',airu:'空中三连星',dive:'彗星坠'},
mv:{lp:{startup:3,dmg:42},mk:{startup:5,dmg:64},hk:{dmg:100},
clp:{dmg:38},cmk:{dmg:62},chk:{dmg:92},
ex:{hits:5,dmg:26,pattern:'fan'},
cmd:{dmg:96,startup:9,lunge:[3,18,12]},
aa:{dmg:100,invuln:12,rise:-12.5},
lowu:{knockdown:true,lowKd:true},
exlow:{hits:3,dmg:30,pattern:'rapid'},
quake:{dmg:110,box:[-96,102,-46,0]},
airu:{hits:3,dmg:22,pattern:'fan',dmgMul:1.1},
dive:{dmg:96},
dashatk:{dmg:92},slide:{dmg:66}}},
/* 10 许文磊·本体（大幅强化，仍弱于完全体） */{hp:1320,walk:3.95,dash:12,stats:[4.8,4.5,4.6,5],
u:{shape:'dragon',name:'龙息·苍炎',spd:8.6,dmg:74,r:16},
ex:{hits:3,dmg:40,pattern:'rapid',shape:'dragon',spd:9.4,r:15},
o:{kind:'drush',name:'龙影突袭',dmg:132,armor:true},
sup:{arch:'dragon',name:'真奥义·创世龙临',hits:6,dmg:44,gap:6},
passive:{defMul:.92,dregen:.34,meterMul:1.15},
sig:{cmd:'龙爪·三连裂',aa:'苍龙升天',lowu:'龙尾·地裂',exlow:'EX·地龙三息',quake:'龙威·震天',airu:'空中龙息',dive:'龙坠·裂空'},
mv:{lp:{dmg:44},mk:{dmg:74},hk:{dmg:114},chk:{dmg:96},
cmd:{dmg:126,armor:[3,22],hits:3,box:[14,92,-108,-40],lunge:[3,20,13]},
aa:{dmg:112,invuln:16,rise:-13},
lowu:{knockdown:true,lowKd:true},
exlow:{hits:3,dmg:38,pattern:'rapid'},
quake:{dmg:124,box:[-96,100,-46,0]},
dive:{dmg:104},airu:{dmgMul:1.1}},
bio:'以龙形劈开混沌的创世神。龙鳞护体、龙影瞬身——封印之下，依然是神。'},
/* 11 完全体 */{hp:1420,
u:{shape:'greatwave',name:'真龙·大剑气',spd:7.2,dmg:88,r:30},
ex:{hits:1,dmg:110,pattern:'twin',shape:'gsword',spd:11,r:22,push:16,wallSplat:true},
o:{kind:'meteor',name:'天坠·龙皇爆',dmg:150},
sup:{arch:'genesis',name:'真奥义·龙皇天临',hits:6,dmg:46,gap:7},
passive:{defMul:.88,dregen:.40,meterMul:1.25,dmgMul:1.05},
sig:{cmd:'真龙·断空斩',aa:'龙皇升天',lowu:'真龙·地裂剑',exlow:'EX·地裂双剑',quake:'龙皇·天崩',airu:'空中大剑气',dive:'天坠龙皇'},
mv:{cmd:{dmg:138,armor:[3,24],box:[14,100,-112,-38]},aa:{dmg:124,invuln:18},
quake:{dmg:142,box:[-104,110,-48,0]},dive:{dmg:118},lowu:{knockdown:true,lowKd:true}}}
];
CHAR_PATCH.forEach((p,i)=>{const C=CHARS[i];
for(const k in p){if(k==='mv'||k==='sig'||k==='passive')C[k]=p[k];else C[k]=p[k];}
C.passive=C.passive||{};C.sig=C.sig||{};C.mv=C.mv||{};});
/* ===== VER6.3 · 星璃奥义「银河倾泻」：预警 → 巨星坠落 → 落地结算 ×3 ===== */
(function(){
  const C=CHARS[9],S=C.sup;
  S._rainPatched=true;
  S.arch='rain';S.hits=3;S.dmg=118;S.gap=30;
  S.hitTimes=[30,60,90];   /* 巨星落地帧＝伤害结算帧 */
  S.cinemaDur=126;
  S.noLaunch=true;

  const F=()=>window.SFFX||null;   /* 运行时取桥接，缺省安全降级 */

  function skyStar(a,d,lead){
    const E=F();if(!E)return;
    const tx=E.clamp(d.x,90,E.WORLD-90),y0=E.GROUND-430,y1=E.GROUND-52;
    E.addMark(tx,a.pal.fx,lead+6);E.AU.sfx('warn');
    E.addTracer(tx,y0,tx,y1,a.pal.fx2);
    for(let i=0;i<lead;i++){
      const k=i/lead;
      E.addP({type:'meteor',x:tx+E.rnd(-6,6),y:y0+(y1-y0)*k,vx:0,vy:(y1-y0)/lead*.9,
        life:lead-i+3,max:lead+3,size:13,col:i%2?a.pal.fx:a.pal.fx2});
      if(i%2===0)E.addP({type:'ember',x:tx+E.rnd(-26,26),y:y0+(y1-y0)*k,
        vx:E.rnd(-.5,.5),vy:E.rnd(1,3),life:18,max:18,size:E.rnd(1.6,3),col:a.pal.fx2});
    }
  }

  function starBoom(a,d){
    const E=F();if(!E)return;
    E.addRing(d.x,E.GROUND-10,'#fff',70);E.addRing(d.x,E.GROUND-10,a.pal.fx,120);
    E.addPillar(d.x,a.pal.fx,54);E.addPillar(d.x,a.pal.fx2,26);
    E.sparks(d.x,E.GROUND-46,a.pal.fx2,18,11);E.sparks(d.x,E.GROUND-20,'#fff',10,7);
    E.addDust(d.x,E.GROUND,10);E.shake(11);
    E.G.flash=Math.max(E.G.flash,.22);E.G.flashColor=a.pal.fx;
    E.AU.sfx('meteorfall');E.AU.sfx('quake');
  }

  S.onTick=function(a,d,c){
    const E=F();if(!E)return;
    const t=c.t;
    d.stun=99;d.stunType='hit';d.state='hit';d.hitLevel='mid';
    d.move=null;d.y=0;d.vy=0;d.vx=0;d.downPending=false;   /* 钉在原地吃满三星 */
    if(t===6||t===36||t===66)skyStar(a,d,24);              /* 提前 24 帧起坠 */
    if(t%2===0&&t<100){
      E.addP({type:'ember',x:d.x+E.rnd(-150,150),y:E.GROUND-E.rnd(180,380),
        vx:E.rnd(-.4,.4),vy:E.rnd(2.5,5.5),life:26,max:26,
        size:E.rnd(1.5,3.2),col:t%4?a.pal.fx:a.pal.fx2});
    }
    if(t===104){
      E.addRing(d.x,E.GROUND-70,'#fff',150);E.addRing(d.x,E.GROUND-70,a.pal.fx,200);
      E.addPillar(d.x,a.pal.fx,80);
      E.G.flash=Math.max(E.G.flash,.35);E.G.flashColor=a.pal.fx;
      E.shake(14);E.AU.sfx('roar');
    }
  };

  S.onHit=function(a,d){starBoom(a,d);};
})();
const BURNPAL={suit:'#2a2a33',arm:'#8a8a94',leg:'#22222a',vest:'#4a4a55',vest2:'#33333d',trim:'#9a9aa5',glove:'#6a6a75',boot:'#2a2a33',head:'#1c1c24',eye:'#ff5a5a',aura:'#6a6a75',fx:'#9a9aa5',fx2:'#6a6a75',hair:'#55555f',scarf:'#55555f',metal:'#8a8a94'};
const DIFFS=[
{name:'新手',interval:26,block:.2,aa:.22,chain:.28,aggr:.42,special:.22,super:.1,throw:.14,ex:.12,impact:.12},
{name:'格斗家',interval:16,block:.5,aa:.5,chain:.6,aggr:.6,special:.4,super:.22,throw:.22,ex:.3,impact:.26},
{name:'大师',interval:9,block:.78,aa:.75,chain:.88,aggr:.78,special:.55,super:.34,throw:.3,ex:.45,impact:.4},
{name:'宗师',interval:6,block:.9,aa:.88,chain:.95,aggr:.86,special:.65,super:.42,throw:.36,ex:.55,impact:.5},
{name:'龙皇',interval:4,block:.97,aa:.96,chain:1,aggr:.94,special:.75,super:.5,throw:.42,ex:.7,impact:.62}];
const RANKS=[[0,'新手'],[300,'街头新星'],[800,'格斗家'],[1500,'烈拳大师'],[2500,'霓虹传说'],[4000,'屠龙者'],[6000,'真龙剑皇']];
const GAUNTLET=[0,4,7,2,3,8,5,6,1,BOSS,PERFECT];
const ACHS=[
{id:'first',ic:'🥊',name:'初阵告捷',desc:'赢得第一场对战'},
{id:'combo10',ic:'🔥',name:'十连烈拳',desc:'单次连击达到 10 HITS'},
{id:'counter5',ic:'⚡',name:'破招专家',desc:'一场比赛触发 5 次 COUNTER'},
{id:'perfect',ic:'💎',name:'无伤神话',desc:'以 PERFECT 赢下一回合'},
{id:'superfin',ic:'🌟',name:'奥义终结',desc:'用超必杀奥义完成 K.O.'},
{id:'burnwin',ic:'🩸',name:'力竭反杀',desc:'在 BURNOUT 状态下获胜'},
{id:'slayer',ic:'🐉',name:'屠龙勇士',desc:'击败创世神·许文磊'},
{id:'gauntlet',ic:'👑',name:'闯关之王',desc:'通关连战闯关全部 11 关'},
{id:'teamwin',ic:'🛡️',name:'团队之魂',desc:'赢得一场 3v3 组队赛'},
{id:'allchars',ic:'🎭',name:'全员集结',desc:'使用全部 12 位斗士出战'},
{id:'godhand',ic:'✨',name:'神之一手',desc:'在龙皇难度下获胜'},
{id:'throw10',ic:'🤼',name:'摔投大师',desc:'累计成功投技 10 次'},
{id:'wins20',ic:'🏆',name:'街头传奇',desc:'累计胜场达到 20'},
{id:'points3000',ic:'💠',name:'霓虹之巅',desc:'段位积分达到 3000'},
{id:'trueking',ic:'👑',name:'真龙加冕',desc:'使用完全体·许文磊赢得对战'},
{id:'genesisfin',ic:'🐲',name:'创世终焉',desc:'用真奥义·龙皇天临完成 K.O.'},
{id:'just10',ic:'🛡',name:'铜墙铁壁',desc:'累计触发 10 次精准防御'},
{id:'tourney8',ic:'🏆',name:'八强登顶',desc:'赢得 8 人锦标赛冠军'},
{id:'tourney16',ic:'👑',name:'十六人王者',desc:'赢得 16 人锦标赛冠军'},
{id:'tourflawless',ic:'💠',name:'全程无失局',desc:'一局未失夺得锦标赛冠军'},
{id:'tourgod',ic:'🐲',name:'龙皇级冠军',desc:'在龙皇难度下夺得锦标赛冠军'},
{id:'tour3',ic:'🎖️',name:'三连冠',desc:'累计 3 次锦标赛冠军'},
{id:'explorer',ic:'🗺️',name:'地图巡礼',desc:'在全部 8 张地图对战过'}];