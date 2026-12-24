/* =====================================================
★ 数据配置区 · VER 11.0 群英降临
   36 位斗士 · 稀有度分级（勇者/史诗/传说/无双）· 专属特技 KIT · 皮肤系统 · 元素特效 · 15 张地图
（角色特技特性定义于 engine.js 的 KIT 表，按键位 weapon 对应）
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
{name:'苍岚',en:'SOULAN',style:'苍风剑道',hp:980,walk:3.7,jump:-16.6,grav:.86,scale:1,weight:1,dash:11.5,stats:[3.5,4,3,4.5],weapon:'sword',hair:'pony',aura:'wind',heavyPose:'slash',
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
bio:'王冠加冕，真龙盘身。一剑可断山河——但这一剑，也挡得住。'},

/* ===== VER7.0 新斗士 12~17 ===== */
{name:'墨白',en:'MOBAI',style:'水墨笔锋·书画杀',hp:980,walk:3.6,jump:-16.5,grav:.85,scale:1,weight:1,dash:11.5,stats:[3.5,4,3,4.5],weapon:'brush',hair:'pony',aura:'ink',heavyPose:'slash',altHue:200,
u:{shape:'ink',name:'墨龙点睛',spd:8,dmg:56},ex:{hits:2,dmg:44,pattern:'twin',shape:'ink'},o:{kind:'pass',name:'笔走龙蛇',dmg:112},sup:{arch:'ink',name:'奥义·泼墨山河',hits:6,dmg:40,gap:7},kanji:'墨',
mech:{id:'ink',name:'墨韵',max:5,desc:'每次命中积 1 层墨。满 5 层时下一个武技/EX/斗气爆发化为「泼墨」：伤害 +45%、判定 +40%，消耗全部墨层。'},
pal:{suit:'#16161e',arm:'#d8cfc0',leg:'#101018',vest:'#ece7da',vest2:'#a8a294',trim:'#ff3b3b',glove:'#f2ede0',boot:'#22222c',head:'#1a1a22',eye:'#ff3b3b',aura:'#e8e4d8',fx:'#f4f0e4',fx2:'#ff3b3b',hair:'#1c1c26',scarf:'#ff3b3b',metal:'#cfc9ba'},
bio:'一笔落纸，山河成形。他说胜负不过是留白的位置。'},
{name:'磁曜',en:'CIYAO',style:'磁轨工学·极性战斗',hp:940,walk:3.7,jump:-16.6,grav:.85,scale:.98,weight:1.02,dash:12,agile:true,stats:[3,4.5,3,4.5],weapon:'railgun',hair:'mohawk',aura:'spark',heavyPose:'overhead',altHue:150,
u:{shape:'rail',name:'磁轨弹',spd:13,dmg:48,mark:true},ex:{hits:3,dmg:30,pattern:'rapid',shape:'rail',pull:true},o:{kind:'rush',name:'斥极冲撞',dmg:110,armor:true,push:16},sup:{arch:'rail',name:'奥义·超磁轨贯穿',hits:4,dmg:56,gap:10},kanji:'磁',
mech:{id:'polarity',name:'极性标记',max:1,desc:'磁轨弹命中给对手贴上 6 秒磁极。被标记时：EX 会把对手吸到面前，斥极冲撞则造成双倍击退与壁咚。'},
pal:{suit:'#0e1626',arm:'#b8c4d8',leg:'#0a1020',vest:'#2b3f66',vest2:'#16233d',trim:'#22e6ff',glove:'#ff2d78',boot:'#141d33',head:'#101828',eye:'#22e6ff',aura:'#22e6ff',fx:'#38e8ff',fx2:'#ff2d78',hair:'#ff2d78',scarf:'#22e6ff',metal:'#d8dde8'},
bio:'她把整条街的路灯拆了，只为造一门能击穿胜负的炮。'},
{name:'雷鼓',en:'LEIGU',style:'战鼓律动·音波拳',hp:1120,walk:3.3,jump:-15.6,grav:.92,scale:1.1,weight:.8,dash:10.8,stats:[4.5,2.5,4.5,3],weapon:'drumstick',hair:'wild',aura:'ember',heavyPose:'overhead',altHue:250,
u:{shape:'sonic',name:'鼓震波',spd:6.5,dmg:62,wavy:true},ex:{hits:2,dmg:48,pattern:'twin',shape:'sonic'},o:{kind:'spin',name:'回旋鼓击',dmg:118},sup:{arch:'drum',name:'奥义·万鼓雷动',hits:7,dmg:34,gap:6},kanji:'鼓',
mech:{id:'beat',name:'节拍 ON BEAT',max:1,desc:'全场 120BPM 节拍环。在拍点 ±6 帧内出招 → ON BEAT：伤害 +25%、硬直 +6、斗气 +15。跟着鼓点打，越打越重。'},
pal:{suit:'#2a1408',arm:'#d89a6a',leg:'#1c0e06',vest:'#c2410c',vest2:'#7a2408',trim:'#ffb02e',glove:'#ffd166',boot:'#3a1c0c',head:'#241408',eye:'#ffd166',aura:'#ffb02e',fx:'#ff8a1f',fx2:'#ffe9a8',hair:'#ffb02e',scarf:'#c2410c',metal:'#e8c98a'},
bio:'鼓声一响，人心就跟着跳。他从不抢拍——他本身就是拍。'},
{name:'青藤',en:'QINGTENG',style:'万藤操术·束缚流',hp:920,walk:3.75,jump:-16.8,grav:.83,scale:.96,weight:1.06,dash:12,agile:true,female:true,stats:[2.5,4.5,3,4.5],weapon:'vine',hair:'buns',aura:'petal',heavyPose:'slash',altHue:120,
u:{shape:'seed',name:'藤种弹',spd:7.5,dmg:50,root:1},ex:{hits:3,dmg:32,pattern:'fan',shape:'seed',root:1},o:{kind:'rise',name:'荆棘升腾',dmg:106,root:2},sup:{arch:'bloom',name:'奥义·万藤绞界',hits:6,dmg:40,gap:8},kanji:'藤',
mech:{id:'root',name:'缠绕',max:3,desc:'武技与荆棘命中叠缠绕层。满 3 层 → 对手禁足 90 帧：不能跳跃、冲刺、奔跑，移速减半。'},
pal:{suit:'#0e2018',arm:'#e0c8a8',leg:'#0a1810',vest:'#2bbd6a',vest2:'#14663a',trim:'#3bff9e',glove:'#8affb8',boot:'#123a24',head:'#f0dcc8',eye:'#3bff9e',aura:'#3bff9e',fx:'#4dff9e',fx2:'#c8a8ff',hair:'#2bd97c',scarf:'#8b5cf6',metal:'#d8ffe8'},
bio:'她种下的不是花，是牢。等你察觉时，脚踝已经开出了叶。'},
{name:'镜华',en:'JINGHUA',style:'镜遁幻术·八面镜牢',hp:890,walk:4,jump:-17,grav:.82,scale:.95,weight:1.08,dash:12.5,agile:true,female:true,stats:[2.5,5,2,5],weapon:'mirror',hair:'long',aura:'star',heavyPose:'slash',altHue:170,
u:{shape:'glass',name:'镜刃',spd:9,dmg:50},ex:{hits:3,dmg:31,pattern:'spiral',shape:'glass'},o:{kind:'teleport',name:'幻影镜袭',dmg:104},sup:{arch:'mirror',name:'奥义·八面镜牢',hits:8,dmg:28,gap:5},kanji:'鏡',
mech:{id:'mirror',name:'镜盾',max:3,desc:'最多 3 面镜（每 4 秒回 1，精准防御 +1）。受到未防御伤害时自动碎镜：伤害 -70%、瞬移到攻击者身后并获得无敌。'},
pal:{suit:'#141826',arm:'#e8d4dc',leg:'#0e1220',vest:'#9fd8e8',vest2:'#4a7a90',trim:'#9ff2ff',glove:'#ff9ecf',boot:'#1c2436',head:'#f4dce4',eye:'#9ff2ff',aura:'#9ff2ff',fx:'#b8f4ff',fx2:'#ff9ecf',hair:'#e8f4ff',scarf:'#ff9ecf',metal:'#e8f0ff'},
bio:'你在镜里看到的她，永远比真正的她慢半拍——那半拍就是死期。'},
{name:'判官',en:'PANGUAN',style:'律令锁枷·天罚流',hp:1200,walk:3.15,jump:-15.2,grav:.95,scale:1.13,weight:.72,dash:10.5,stats:[5,2,5,3],weapon:'gavel',hair:'hood',cape:true,aura:'ember',heavyPose:'overhead',altHue:190,
u:{shape:'bell',name:'锁魂铃',spd:7,dmg:64,pull:true},ex:{hits:2,dmg:50,pattern:'twin',shape:'bell'},o:{kind:'rush',name:'枷锁冲锋',dmg:126,armor:true},sup:{arch:'judgement',name:'奥义·天罚判词',hits:5,dmg:50,gap:9},kanji:'判',
mech:{id:'verdict',name:'罪印',max:3,desc:'对手每防住你一击 +1 罪印。满 3 印时：你的投技不可解且伤害 ×1.6，斗气爆发必定破防。命中或判决后清零。'},
pal:{suit:'#1a1712',arm:'#c0a888',leg:'#12100c',vest:'#3a3630',vest2:'#22201c',trim:'#ffd166',glove:'#ff3b3b',boot:'#2a2620',head:'#1c1a16',eye:'#ff3b3b',aura:'#ffd166',fx:'#ffc23f',fx2:'#ff3b3b',hair:'#2a2620',scarf:'#8a1a1a',metal:'#d8c088'},
 bio:'他不问对错，只记次数。挡得越多，判得越重。'},

 /* ===== VER9.0 新斗士 18~23（含 1 位传说级） ===== */
 {name:'胧',en:'OBORU',style:'影遁·残影双刃',hp:900,walk:4.1,jump:-17,grav:.84,scale:.95,weight:1.08,dash:12.5,agile:true,female:true,stats:[3,5,2.5,4.5],weapon:'shadow',aura:'shadow',heavyPose:'slash',altHue:180,
 u:{shape:'shuriken',name:'影手里剑',spd:10,dmg:44},ex:{hits:3,dmg:29,pattern:'fan',shape:'shuriken'},o:{kind:'teleport',name:'影遁·瞬斩',dmg:104},sup:{arch:'shadow',name:'奥义·百影乱舞',hits:7,dmg:30,gap:5},kanji:'胧',
 mech:{id:'echo',name:'残影',max:1,desc:'每次使用武技 / EX / 下段武技，都会在原地留下一道残影，26 帧后残影会再放一次同样的招式（伤害 55%）；影遁·瞬斩命中后残影追加一次影刃。'},
 pal:{suit:'#120c24',arm:'#d8c8f0',leg:'#0e0a1c',vest:'#6a3ad9',vest2:'#3a1e8a',trim:'#c8a8ff',glove:'#9a6cff',boot:'#1c1440',head:'#f4e4ec',eye:'#e0c8ff',aura:'#b48aff',fx:'#a87fff',fx2:'#e8dcff',hair:'#2a1a4a',scarf:'#6a3ad9',metal:'#d8d0f0'},
 bio:'她比影子更快。你看到的那个她，永远是 26 帧之前的残影。'},
 {name:'熔',en:'RONG',style:'熔岩枪术·灼烧',hp:1120,walk:3.3,jump:-15.6,grav:.92,scale:1.1,weight:.8,dash:10.8,stats:[4.5,2.5,4.5,3.5],weapon:'spear',aura:'ember',heavyPose:'slash',altHue:200,
 u:{shape:'magma',name:'熔岩弹',spd:7.5,dmg:58},ex:{hits:2,dmg:44,pattern:'twin',shape:'magma'},o:{kind:'rush',name:'熔枪·贯穿',dmg:120,armor:true},sup:{arch:'magma',name:'奥义·地心喷发',hits:5,dmg:44,gap:8},kanji:'熔',
 mech:{id:'burn',name:'灼烧',max:3,desc:'任何命中都会给对手叠加灼烧（最多 3 层），每 30 帧造成一次无视防御的灼烧伤害；熔枪·贯穿命中时引爆全部灼烧层，每层追加 14 点伤害并清零。'},
 pal:{suit:'#1f0d08',arm:'#c98060',leg:'#180a06',vest:'#ff6a1f',vest2:'#a8300c',trim:'#ffd166',glove:'#ff8a2b',boot:'#30140a',head:'#1f100a',eye:'#ffd166',aura:'#ff7a1f',fx:'#ff7a1f',fx2:'#ffe08a',hair:'#ff5a1f',scarf:'#a8300c',metal:'#d8c8b8'},
 bio:'地心最后一炉铁水锻成的枪。枪尖所指，石头都会流汗。'},
 {name:'潮',en:'CHAO',style:'潮汐戟术·涨落',hp:940,walk:3.8,jump:-16.6,grav:.85,scale:.98,weight:1.02,dash:11.8,female:true,stats:[3,4,3.5,4.5],weapon:'trident',aura:'tide',heavyPose:'slash',altHue:160,
 u:{shape:'tidal',name:'潮刃',spd:7.8,dmg:52,wavy:true},ex:{hits:2,dmg:40,pattern:'twin',shape:'tidal',wavy:true},o:{kind:'rise',name:'怒涛升',dmg:110,invuln:12},sup:{arch:'tide',name:'奥义·沧溟覆海',hits:5,dmg:42,gap:8},kanji:'潮',
 mech:{id:'tide',name:'潮汐',max:1,desc:'每 6 秒在「涨潮 / 退潮」间切换。涨潮：所有伤害 +20%、弹道体积 +30%；退潮：移速 +25%、后撤步无敌 +10 帧，命中时回复 6 点体力。'},
 pal:{suit:'#081a26',arm:'#b8d8e8',leg:'#061420',vest:'#1f8ad9',vest2:'#0f4a8a',trim:'#8ff2ff',glove:'#3fd0ff',boot:'#0e2c40',head:'#f0e0d8',eye:'#8ff2ff',aura:'#5fd8ff',fx:'#3fd0ff',fx2:'#d8fbff',hair:'#8fe0f0',scarf:'#1f8ad9',metal:'#d8f4ff'},
 bio:'深海听见她的戟，就会涨潮。潮水退去时，你已经输了。'},
 {name:'千机',en:'QIANJI',style:'千机傀儡·机关术',hp:960,walk:3.6,jump:-16.4,grav:.86,scale:1,weight:1,dash:11.5,stats:[3.5,3.5,3,4.5],weapon:'threads',aura:'spark',heavyPose:'overhead',altHue:210,
 u:{shape:'gear',name:'齿轮镖',spd:8.5,dmg:50},ex:{hits:3,dmg:31,pattern:'spiral',shape:'gear'},o:{kind:'pass',name:'千机·穿线',dmg:110},sup:{arch:'gear',name:'奥义·机关万箭',hits:8,dmg:27,gap:5},kanji:'機',
 mech:{id:'turret',name:'机关兽',max:1,desc:'施放武技 / EX 时，在原地留下一台机关兽（持续 8 秒）：每 45 帧自动向对手发射一枚齿轮镖（伤害 14）。场上最多 1 台，重新施放会替换。'},
 pal:{suit:'#1a1610',arm:'#d8c090',leg:'#14100a',vest:'#c9a23f',vest2:'#7a5a1a',trim:'#ffe08a',glove:'#ffb02e',boot:'#2a2010',head:'#1c1810',eye:'#ffe08a',aura:'#ffc23f',fx:'#ffc23f',fx2:'#fff2c0',hair:'#3a2e1a',scarf:'#7a5a1a',metal:'#e8d8a8'},
 bio:'他从不亲自出手。线一牵，机关兽替你把仗打完。'},
 {name:'爻',en:'YAO',style:'命运牌术·赌局',hp:910,walk:4,jump:-16.8,grav:.83,scale:.96,weight:1.06,dash:12.2,agile:true,stats:[3,4.5,2.5,4.5],weapon:'cards',aura:'star',heavyPose:'slash',altHue:140,
 u:{shape:'card',name:'命运牌',spd:9,dmg:50},ex:{hits:3,dmg:30,pattern:'fan',shape:'card'},o:{kind:'teleport',name:'千术·换牌',dmg:102},sup:{arch:'fate',name:'奥义·命运轮盘',hits:6,dmg:36,gap:7},kanji:'爻',
 mech:{id:'dice',name:'命运骰',max:6,desc:'每次使用武技 / EX / 斗气爆发前掷一次骰子：1 点伤害 -40%，2~5 点逐步提升，6 点「天胡」伤害 +70% 并追加 2 张追踪牌。纯看运气——但命运从不亏待赌徒。'},
 pal:{suit:'#1a0e24',arm:'#f0d8c8',leg:'#140a1c',vest:'#e8e0f0',vest2:'#8a7aa8',trim:'#ffd166',glove:'#ff2d78',boot:'#2a1838',head:'#1a1024',eye:'#ffd166',aura:'#ffd166',fx:'#ffd166',fx2:'#ff2d78',hair:'#f4f0ff',scarf:'#ff2d78',metal:'#f4f0ff'},
 bio:'他把胜负写在牌面上。翻开之前，谁也不知道是同花顺还是废牌。'},
 {name:'时渊',en:'SHIYUAN',style:'传说·时之镰',hp:1150,walk:3.9,jump:-16.6,grav:.86,scale:1.08,weight:.82,dash:12,legendary:true,cape:true,stats:[4.5,4.5,4,5],weapon:'scythe',aura:'chrono',heavyPose:'overhead',altHue:180,
 u:{shape:'chrono',name:'时之轮',spd:8.5,dmg:60},ex:{hits:2,dmg:46,pattern:'twin',shape:'chrono'},o:{kind:'pass',name:'刹那·时停斩',dmg:126},sup:{arch:'chrono',name:'传说奥义·时渊终焉',hits:6,dmg:46,gap:7},kanji:'時',
 mech:{id:'chrono',name:'时之砂',max:100,desc:'命中与受伤都会积攒时之砂。满 100 时「刹那·时停斩」让对手陷入 70 帧时停（无法行动、无法防御）。被动「回溯」：每回合一次，体力跌破 35% 时时间倒流，回到 3 秒前的体力并获得 40 帧无敌。'},
 pal:{suit:'#0e1220',arm:'#e8e0c8',leg:'#0a0e18',vest:'#3fd0c8',vest2:'#1a6a78',trim:'#fff2c0',glove:'#ffd166',boot:'#18203a',head:'#10141f',eye:'#8ffff0',aura:'#8ffff0',fx:'#5ff0e0',fx2:'#fff2c0',hair:'#e8f8ff',scarf:'#3fd0c8',metal:'#fff8e0'},
  bio:'传说级。时间缝隙里走出来的镰刀客——他出刀的那一刻，你的下一秒已经被改写。'},
 /* ===== VER 10 新增：3 普通 / 1 传说 / 1 史诗 / 1 无双 ===== */
 {name:'弦月',en:'XIANYUE',style:'月弓·满月箭',hp:900,walk:4.0,jump:-16.8,grav:.84,scale:.96,weight:1.06,dash:12.2,agile:true,female:true,tier:'brave',stats:[3,4.5,2.5,5],weapon:'bow',aura:'moon',heavyPose:'roundhouse',altHue:160,
  u:{shape:'arrow',name:'弦月矢',spd:11,dmg:48},ex:{hits:3,dmg:30,pattern:'fan',shape:'arrow'},o:{kind:'teleport',name:'月步·后跃射',dmg:100},sup:{arch:'barrage',name:'奥义·月华千箭',hits:9,dmg:24,gap:4},kanji:'月',
  mech:{id:'moon',name:'满月箭',max:3,desc:'每射出第 3 支箭化为「满月箭」：体积 +40%、伤害 +25%，贯穿对手并在命中处爆裂。'},
  pal:{suit:'#141a2e',arm:'#f2e2d0',leg:'#0e1322',vest:'#4a5aa8',vest2:'#27306a',trim:'#ffe9a8',glove:'#2a3358',boot:'#1a2038',head:'#10142a',eye:'#ffd166',aura:'#ffe9a8',fx:'#ffe07a',fx2:'#bcd0ff',hair:'#e8ecff',scarf:'#4a5aa8',metal:'#dfe6ff'},
  bio:'她把月亮拉成弓弦。第三支箭射出时，连月光都会裂开。'},
 {name:'铁壁',en:'TIEBI',style:'盾拳·反制',hp:1240,walk:3.1,jump:-15.4,grav:.94,scale:1.14,weight:.72,dash:10.6,tier:'brave',stats:[4.5,2,5,2.5],weapon:'shield',aura:'steel',heavyPose:'overhead',altHue:200,
  u:{shape:'rivet',name:'铆钉弹',spd:8,dmg:56},ex:{hits:2,dmg:42,pattern:'twin',shape:'rivet'},o:{kind:'rush',name:'盾冲·崩撞',dmg:122,armor:true},sup:{arch:'rush',name:'奥义·不落壁垒',hits:6,dmg:40,gap:6},kanji:'壁',
  mech:{id:'shield',name:'盾反',max:1,desc:'任何防御成功（普防 / 精准防御 / 架招）后 40 帧内自动盾击反击并回复斗气。'},
  pal:{suit:'#1c2026',arm:'#d8c8b4',leg:'#14171c',vest:'#5a6470',vest2:'#333a44',trim:'#ffb02e',glove:'#3a4048',boot:'#1a1e24',head:'#15181e',eye:'#ffb02e',aura:'#ffb02e',fx:'#ffb02e',fx2:'#dfe6ee',hair:'#3a3f48',scarf:'#5a6470',metal:'#c8d2dc'},
  bio:'他举盾的时候没有人能越过那条线——然后盾就砸到了你脸上。'},
 {name:'爆',en:'BAO',style:'爆破手·陷阱',hp:960,walk:3.7,jump:-16.4,grav:.86,scale:1,weight:1,dash:11.5,tier:'brave',stats:[3.5,3.5,3,4.5],weapon:'bomb',aura:'blast',heavyPose:'overhead',altHue:140,
  u:{shape:'bomb',name:'爆裂弹',spd:8,dmg:54},ex:{hits:2,dmg:40,pattern:'twin',shape:'bomb'},o:{kind:'meteor',name:'引爆·地火',dmg:132},sup:{arch:'rain',name:'奥义·弹幕轰炸',hits:7,dmg:36,gap:8},kanji:'爆',
  mech:{id:'bomb',name:'延时炸弹',max:3,desc:'武技 / EX 会在原地留下延时炸弹（3 秒后爆炸），最多 3 颗；命中对手会提前引爆最近的炸弹。'},
  pal:{suit:'#241a14',arm:'#e2c8a8',leg:'#1a120e',vest:'#b04818',vest2:'#6a2a10',trim:'#ffd166',glove:'#3a2a20',boot:'#1e1510',head:'#1a120e',eye:'#ff7a1f',aura:'#ff7a1f',fx:'#ff7a1f',fx2:'#ffe07a',hair:'#ff8a3a',scarf:'#b04818',metal:'#c8b8a8'},
  bio:'他笑呵呵地满地放炮，然后告诉你那不是烟花。'},
 {name:'修罗',en:'XIULUO',style:'传说·双刃杀意',hp:1080,walk:4.1,jump:-16.8,grav:.85,scale:1.04,weight:.9,dash:12.6,legendary:true,tier:'legend',cape:true,stats:[5,4.5,3.5,3],weapon:'twinblade',aura:'crimson',heavyPose:'slash',altHue:180,
  u:{shape:'blade',name:'血刃波',spd:9.5,dmg:52},ex:{hits:3,dmg:32,pattern:'fan',shape:'blade'},o:{kind:'drush',name:'修罗·瞬狱',dmg:128,armor:true},sup:{arch:'blitz',name:'传说奥义·修罗万刃',hits:9,dmg:30,gap:4},kanji:'修',
  mech:{id:'shura',name:'杀意',max:50,desc:'连击越高伤害越高（最高 +50%）；每 8 连击追加一道「修罗斩」。体力低于 50% 进入修罗形态：伤害再 +15% 并燃起血焰。'},
  pal:{suit:'#1a0c10',arm:'#d8c0b0',leg:'#12080a',vest:'#8a1020',vest2:'#4a0812',trim:'#ff4d6d',glove:'#2a0c12',boot:'#160a0c',head:'#14080a',eye:'#ff2d4d',aura:'#ff2d4d',fx:'#ff2d4d',fx2:'#ffb0b8',hair:'#f0e8e8',scarf:'#8a1020',metal:'#e8d8d8'},
  bio:'传说级。杀意越盛，刀越快——他数着自己的连击，也数着你的呼吸。'},
 {name:'鲲鹏',en:'KUNPENG',style:'史诗·北冥化形',hp:1180,walk:3.6,jump:-16.4,grav:.86,scale:1.1,weight:.8,dash:12,tier:'epic',stats:[4.5,4,4.5,4],weapon:'glaive',aura:'abyss',heavyPose:'slash',altHue:170,
  u:{shape:'feather',name:'北冥羽刃',spd:8.2,dmg:58},ex:{hits:3,dmg:34,pattern:'spiral',shape:'feather'},o:{kind:'rise',name:'化形·扶摇',dmg:120,invuln:14},sup:{arch:'aerial',name:'史诗奥义·鲲鹏展翼',hits:7,dmg:42,gap:6,unblockable:true,reach:340,box:[-70,150,-170,-6]},kanji:'鲲',
  mech:{id:'form',name:'化形',max:2,desc:'斗气爆发在「鲲 / 鹏」间切换。鲲：受伤 -20%、命中吸血 12%；鹏：移速 +20%、弹道追踪、可空中冲刺。'},
  pal:{suit:'#0c1a2a',arm:'#d8e4ee',leg:'#081220',vest:'#1f6a8a',vest2:'#0e3a52',trim:'#8ff2ff',glove:'#123a52',boot:'#0a1a28',head:'#0a1622',eye:'#8ff2ff',aura:'#8ff2ff',fx:'#3fd0ff',fx2:'#d8fbff',hair:'#bfe8ff',scarf:'#1f6a8a',metal:'#dfeaf2'},
  bio:'史诗级。北冥有鱼，其名为鲲；化而为鸟，其名为鹏。他两者都是。'},
 {name:'神化·许文磊',en:'DIVINE XU WENLEI',style:'无双·神化龙神',hp:1320,walk:4.0,jump:-16.8,grav:.85,scale:1.16,weight:.66,dash:12.5,tier:'mythic',boss:true,perfect:true,divine:true,cape:true,stats:[5,5,5,5],weapon:'divine',aura:'divine',heavyPose:'overhead',altHue:180,
  u:{shape:'divine',name:'神威·龙炎',spd:9,dmg:72},ex:{hits:3,dmg:50,pattern:'fan',shape:'divine'},o:{kind:'meteor',name:'神罚·天陨',dmg:150},sup:{arch:'divine',name:'神奥义·万象归一',hits:8,dmg:44,gap:6},kanji:'神',
  mech:{id:'divine',name:'神威',max:300,desc:'命中与受伤积攒神威（0~300），分三段：① 光翼：每段伤害 +6%；② 神技连携：指令技→升龙→震地 依次使用触发「创世·三连神罚」；③ 神域：对手斗气流失、自身回复。被动「神佑」每回合一次免死并震退对手。'},
  pal:{suit:'#0a0a18',arm:'#f4ead8',leg:'#080812',vest:'#ffd166',vest2:'#b8862a',trim:'#8ff2ff',glove:'#fff2c0',boot:'#14142a',head:'#0c0c1c',eye:'#8ff2ff',aura:'#ffd166',fx:'#ffd166',fx2:'#8ff2ff',hair:'#fff8e0',scarf:'#ffd166',metal:'#fff8e0'},
  bio:'无双级。完全体的再一次神化——龙皇的骨、神明的光。他抬手之间，天地重开。'},
 /* ===== VER 11 新增：三勇者 / 两史诗 / 一传说 ===== */
 {name:'霆羽',en:'THUNDERWING',style:'雷拳·雷印',hp:1010,walk:4.1,jump:-16.9,grav:.85,scale:1.02,weight:.94,dash:12.4,tier:'brave',stats:[4.5,4.5,3.5,3],weapon:'thunderfist',aura:'thunder',heavyPose:'overhead',altHue:150,
  u:{shape:'bullet',name:'霆羽弹',spd:10,dmg:50},ex:{hits:3,dmg:33,pattern:'fan',shape:'bullet'},o:{kind:'rush',name:'霆羽·雷冲',dmg:118,armor:true},sup:{arch:'barrage',name:'奥义·万雷贯空',hits:9,dmg:32,gap:4},kanji:'霆',
  mech:{id:'thunder',name:'雷印',max:4,desc:'命中叠加雷印（最多 4 层），满 4 层引落天雷：追加伤害并短暂麻痹对手。'},
  pal:{suit:'#0f1830',arm:'#f0d4b8',leg:'#0a1024',vest:'#2747a8',vest2:'#122a66',trim:'#ffe066',glove:'#ffd43b',boot:'#1a2440',head:'#0d1428',eye:'#ffe066',aura:'#ffe066',fx:'#ffd43b',fx2:'#7dd3ff',hair:'#ffe066',scarf:'#3b82f6',metal:'#cfe0ff'},
  bio:'他的拳头里藏着一场雷暴——第四道雷印亮起时，天就替他出手。'},
 {name:'冷月',en:'FROSTMOON',style:'冰刃·寒霜',hp:930,walk:4.0,jump:-16.8,grav:.84,scale:.97,weight:1.05,dash:12.3,female:true,agile:true,tier:'brave',stats:[3.5,4.5,2.5,4.5],weapon:'frostblade',aura:'ice',heavyPose:'roundhouse',altHue:160,
  u:{shape:'feather',name:'霜月刃',spd:9,dmg:50},ex:{hits:3,dmg:32,pattern:'fan',shape:'feather'},o:{kind:'drush',name:'冷月·霜闪',dmg:116,armor:true},sup:{arch:'field',name:'奥义·霜月冰界',hits:6,dmg:36,gap:6},kanji:'霜',
  mech:{id:'frost',name:'寒霜',max:5,desc:'命中叠加寒霜，令对手减速；叠满 5 层瞬间冻结。'},
  pal:{suit:'#0e1a2a',arm:'#f4dccb',leg:'#091220',vest:'#3f7fb8',vest2:'#1c4468',trim:'#e6f6ff',glove:'#9fd8ff',boot:'#16283c',head:'#0c1826',eye:'#9fe0ff',aura:'#8fd0ff',fx:'#8fd0ff',fx2:'#e6f6ff',hair:'#eaf6ff',scarf:'#5fb8e8',metal:'#dff2ff'},
  bio:'她走过的地方，连呼吸都会结霜。'},
 {name:'赤鸦',en:'CRIMSONCROW',style:'火爪·灼羽',hp:1000,walk:4.0,jump:-16.8,grav:.86,scale:1,weight:1,dash:12.2,tier:'brave',stats:[4.5,4,3.5,3.5],weapon:'emberclaw',aura:'fire',heavyPose:'slash',altHue:140,
  u:{shape:'petal',name:'鸦羽火',spd:9,dmg:50},ex:{hits:3,dmg:33,pattern:'fan',shape:'petal'},o:{kind:'pass',name:'赤鸦·焚羽斩',dmg:120},sup:{arch:'magma',name:'奥义·鸦羽焚天',hits:6,dmg:40,gap:6},kanji:'鸦',
  mech:{id:'crow',name:'灼羽',max:3,desc:'命中点燃对手（灼烧持续伤害）；斗气爆发会引爆灼烧层数造成额外爆炸。'},
  pal:{suit:'#1c0f10',arm:'#e8b994',leg:'#140a0c',vest:'#b3261e',vest2:'#5c120f',trim:'#ffd166',glove:'#ff7a1f',boot:'#221012',head:'#160b0c',eye:'#ffd166',aura:'#ff5a1f',fx:'#ff6a2a',fx2:'#ffd166',hair:'#201214',scarf:'#ff3b30',metal:'#ffb27a'},
  bio:'他像一片燃着的羽毛落在人群里，然后所有人都开始跑。'},
 {name:'天罡',en:'STARAXE',style:'星斧·星甲',hp:1210,walk:3.3,jump:-15.8,grav:.93,scale:1.13,weight:.74,dash:11,tier:'epic',stats:[5,2.5,4.5,3.5],weapon:'staraxe',aura:'star',heavyPose:'overhead',altHue:180,
  u:{shape:'axe',name:'星罡斧',spd:8,dmg:58},ex:{hits:2,dmg:42,pattern:'twin',shape:'axe'},o:{kind:'spin',name:'天罡·星环斩',dmg:128,armor:true},sup:{arch:'drum',name:'史诗奥义·星罡震穹',hits:7,dmg:40,gap:6},kanji:'罡',
  mech:{id:'starguard',name:'星甲',max:4,desc:'命中 4 次凝成一层「星甲」：下一次受伤 -35% 并震退对手。'},
  pal:{suit:'#14122c',arm:'#e8d0c0',leg:'#0d0c1e',vest:'#6d4fc4',vest2:'#33246e',trim:'#ffd166',glove:'#c8a8ff',boot:'#221c44',head:'#100e24',eye:'#ffd166',aura:'#a87fff',fx:'#c8a8ff',fx2:'#ffe9a8',hair:'#e8dcff',scarf:'#8b5cff',metal:'#ffe9a8'},
  bio:'史诗级。他的斧头劈开过星辰，也劈开过不相信神话的人。'},
 {name:'玄冥',en:'VOIDSCYTHE',style:'冥镰·幽冥',hp:1140,walk:3.7,jump:-16.6,grav:.86,scale:1.06,weight:.82,dash:12,tier:'epic',stats:[4.5,4,4,4],weapon:'voidscythe',aura:'void',heavyPose:'slash',altHue:170,
  u:{shape:'shard',name:'冥河碎',spd:8.6,dmg:56},ex:{hits:3,dmg:36,pattern:'spiral',shape:'shard'},o:{kind:'pass',name:'玄冥·断魂',dmg:132},sup:{arch:'shadow',name:'史诗奥义·冥府开',hits:8,dmg:40,gap:5},kanji:'冥',
  mech:{id:'void',name:'幽冥',max:3,desc:'命中吸取对手 18 点斗气转为自身斗气；对手斗气越少，幽冥伤害越高（最高 +30%）。'},
  pal:{suit:'#0c0c1a',arm:'#b8a8d8',leg:'#08080f',vest:'#3a2a6a',vest2:'#1a1238',trim:'#b48aff',glove:'#8ff2ff',boot:'#14142a',head:'#0a0a18',eye:'#b48aff',aura:'#8b5cff',fx:'#b48aff',fx2:'#8ff2ff',hair:'#d8d0ff',scarf:'#4a2a8a',metal:'#c8b8ff'},
  bio:'史诗级。冥河没有渡船，只有他手里那把镰。'},
 {name:'独孤',en:'ZENBLADE',style:'传说·剑圣剑意',hp:1100,walk:4.15,jump:-17,grav:.84,scale:1.03,weight:.84,dash:12.8,legendary:true,tier:'legend',cape:true,stats:[5,5,3.5,4],weapon:'zenblade',aura:'zen',heavyPose:'slash',altHue:190,
  u:{shape:'blade',name:'剑意·飞刃',spd:10,dmg:56},ex:{hits:3,dmg:36,pattern:'fan',shape:'blade'},o:{kind:'pass',name:'独孤·一剑',dmg:136},sup:{arch:'blitz',name:'传说奥义·独孤九剑',hits:9,dmg:34,gap:4},kanji:'剑',
  mech:{id:'zen',name:'剑意',max:5,desc:'连续命中积累剑意（每层 +4% 伤害，最高 +20%）；被击中时消耗 1 层剑意自动反斩。'},
  pal:{suit:'#101418',arm:'#e8d8c8',leg:'#0a0e12',vest:'#2a4a44',vest2:'#142824',trim:'#ffd166',glove:'#d8f0e8',boot:'#182026',head:'#0c1014',eye:'#a8ffe0',aura:'#7dffd4',fx:'#7dffd4',fx2:'#ffe9a8',hair:'#f4f0e8',scarf:'#7dffd4',metal:'#e8f8f4'},
  bio:'传说级。他没有招式名——见过的人都没能活着复述。'},
 /* ===== VER 12 新增：中国之龙 / 中国之虎（无双）+ 四名特色斗士 ===== */
 {name:'许文乐',en:'XU WENLE · DRAGON',style:'无双·中国之龙·醉拳',hp:1260,walk:4.4,jump:-17.2,grav:.84,scale:1.1,weight:.76,dash:13.6,tier:'mythic',legendary:true,cape:true,stats:[5,5,4,5],weapon:'jadedragon',aura:'dragon',heavyPose:'slash',entrance:'wine',altHue:180,
  u:{shape:'wave',name:'醉龙波',spd:10,dmg:64},ex:{hits:4,dmg:32,pattern:'spiral',shape:'wave'},o:{kind:'drush',name:'点尘·醉龙',dmg:138,invuln:12,armor:true},sup:{arch:'blitz',name:'三气大招·龙腾爆爆回',hits:12,dmg:40,gap:3},kanji:'樂',
  mech:{id:'wine',name:'酒意·一酒即醉',max:3,desc:'后+K「饮酒」叠酒意（最多 3 层）：① 一酒即达旧版三酒之境——伤害 +55%、减伤 14%、命中回气、奥义进化「三气大招·龙腾爆爆回」，并解锁点尘·醉龙（破防击飞 + 龙炎爆裂 + 弹道灼烧）；② 两酒解锁全新技能「醉龙·吞江」（前+O：碧龙气劲贯穿并爆裂）；③ 三酒觉醒新形态「真龙帝形态」：伤害再 +15%、减伤再 +10%、移速 +15%、每 3 秒回复 2% 体力，命中追加龙炎爪与破甲。饮酒自带霸体、震退对手并回复 40 斗气。'},
  pal:{suit:'#141018',arm:'#f0d8c0',leg:'#0c0a10',vest:'#1a7a4a',vest2:'#0c3a24',trim:'#ffd166',glove:'#ffe9a8',boot:'#1a1418',head:'#120e14',eye:'#ffd166',aura:'#ffd166',fx:'#3bff9e',fx2:'#ffd166',hair:'#f4f0e4',scarf:'#1a7a4a',metal:'#ffe9a8'},
  bio:'无双级·中国之龙。葫芦不离手，醉意越浓拳越沉——第三口酒下肚，龙就醒了。'},
 {name:'许乐',en:'XU LE · TIGER',style:'无双·中国之虎·御虎',hp:1360,walk:4.35,jump:-17,grav:.86,scale:1.12,weight:.7,dash:13.2,tier:'mythic',legendary:true,cape:true,stats:[5,5,4.5,4],weapon:'tigerfist',aura:'tiger',heavyPose:'overhead',entrance:'tiger',altHue:170,
  u:{shape:'wave',name:'虎啸冲击波',spd:10,r:18,dmg:64},ex:{hits:3,dmg:38,pattern:'fan',shape:'blade'},o:{kind:'drush',name:'白虎·神兽冲阵',dmg:142,invuln:12},sup:{arch:'drum',name:'无双奥义·白虎天降',hits:9,dmg:48,gap:5},kanji:'虎',
  mech:{id:'tiger',name:'骑虎·虎意',max:3,desc:'白虎坐骑随行：命中满 3 层白虎扑杀。斗气爆发「骑虎」骑乘白虎 300 帧：移速 +30%、受伤 -20%、普攻带虎裂流血；骑乘时虎意积攒翻倍。'},
  pal:{suit:'#1c1420',arm:'#f2dcc8',leg:'#120c16',vest:'#e8e2f0',vest2:'#5a4a6a',trim:'#ffb02e',glove:'#ffd166',boot:'#221a26',head:'#140e18',eye:'#ffe066',aura:'#ffb02e',fx:'#ffd166',fx2:'#b48aff',hair:'#f0e8d8',scarf:'#8b5cff',metal:'#ffe9a8'},
  bio:'无双级·中国之虎。他走到哪里，白虎就跟到哪里——那不是宠物，是坐骑。'},
 {name:'朔风',en:'SHUOFENG',style:'传说·蓄力剑气',hp:1060,walk:4.0,jump:-16.8,grav:.85,scale:1.03,weight:.88,dash:12.2,tier:'legend',stats:[4.5,4,3.5,4.5],weapon:'windblade',aura:'wind',heavyPose:'slash',altHue:160,
  u:{shape:'blade',name:'风刃',spd:9.5,dmg:52},ex:{hits:2,dmg:40,pattern:'twin',shape:'blade'},o:{kind:'pass',name:'朔风·一闪',dmg:124},sup:{arch:'blitz',name:'传说奥义·朔风千刃',hits:8,dmg:34,gap:4},kanji:'朔',
  mech:{id:'charge',name:'蓄气',max:1,desc:'斗气爆发后进入蓄气态：下一发武技/EX 巨大化（+40% 伤害、贯穿并爆裂）。'},
  pal:{suit:'#101a1c',arm:'#ecd4bc',leg:'#0a1214',vest:'#2a8a8a',vest2:'#0e4444',trim:'#d8fff4',glove:'#7dffd4',boot:'#162224',head:'#0c1416',eye:'#7dffd4',aura:'#7dffd4',fx:'#7dffd4',fx2:'#e8fff8',hair:'#cfeee6',scarf:'#2a8a8a',metal:'#d8fff4'},
  bio:'传说级。他不动的时候像一棵树，动的时候你只听得见风。'},
 {name:'绯蜂',en:'FEIFENG',style:'史诗·毒蜂连刺',hp:1000,walk:4.15,jump:-16.8,grav:.85,scale:1.0,weight:.98,dash:12.6,tier:'epic',stats:[4.5,4.5,3,4],weapon:'stinger',aura:'blood',heavyPose:'roundhouse',altHue:150,
  u:{shape:'spike',name:'蜂刺',spd:10,dmg:50},ex:{hits:4,dmg:28,pattern:'rapid',shape:'spike'},o:{kind:'rush',name:'绯蜂·千针刺',dmg:122,armor:true},sup:{arch:'summon',name:'史诗奥义·蜂群狂舞',hits:8,dmg:38,gap:5},kanji:'蜂',
  mech:{id:'poison',name:'蜂毒',max:3,desc:'命中注入蜂毒（持续伤害并减速）；叠满 3 层引爆毒刺造成额外伤害。'},
  pal:{suit:'#1a1018',arm:'#f0d4c0',leg:'#120a10',vest:'#d81b60',vest2:'#6a0a30',trim:'#ffd166',glove:'#ff2d78',boot:'#22101a',head:'#140c14',eye:'#ffd166',aura:'#ff2d78',fx:'#ff2d78',fx2:'#ffd166',hair:'#2a1a22',scarf:'#d81b60',metal:'#ffd166'},
  bio:'史诗级。蜂后从不亲自出手——但她出手时，整片天空都是嗡嗡声。'},
 {name:'焰罗',en:'YANLUO',style:'史诗·炎狱连斩',hp:1080,walk:3.9,jump:-16.6,grav:.86,scale:1.05,weight:.9,dash:12.0,tier:'epic',stats:[4.5,4,4,4],weapon:'flamedge',aura:'fire',heavyPose:'slash',altHue:140,
  u:{shape:'petal',name:'焰刃',spd:9,dmg:52},ex:{hits:3,dmg:34,pattern:'fan',shape:'petal'},o:{kind:'spin',name:'焰罗·炎狱轮',dmg:128,armor:true},sup:{arch:'magma',name:'史诗奥义·炎狱炼狱',hits:7,dmg:40,gap:6},kanji:'焰',
  mech:{id:'blaze',name:'炎狱',max:3,desc:'命中叠加炎狱印记（灼烧，每层 +25% 灼烧伤害）；爆发命中引燃全部层数。'},
  pal:{suit:'#1a0e0c',arm:'#e8c0a0',leg:'#120808',vest:'#ff5a1f',vest2:'#7a2008',trim:'#ffe066',glove:'#ffb02e',boot:'#221008',head:'#140a08',eye:'#ffe066',aura:'#ff5a1f',fx:'#ff7a1f',fx2:'#ffe066',hair:'#ff9a3a',scarf:'#ff3b30',metal:'#ffd166'},
  bio:'史诗级。他把整条街都点着了，然后问你要不要一起烤火。'},
 {name:'磐岳',en:'PANYUE',style:'传说·玄铁霸体',hp:1300,walk:3.0,jump:-15.4,grav:.94,scale:1.16,weight:.66,dash:10.4,tier:'legend',stats:[5,2,5,3],weapon:'ironfist',aura:'earth',heavyPose:'overhead',altHue:200,
  u:{shape:'rivet',name:'玄铁弹',spd:8,dmg:60},ex:{hits:2,dmg:44,pattern:'twin',shape:'rivet'},o:{kind:'rush',name:'磐岳·崩山',dmg:136,armor:true},sup:{arch:'drum',name:'传说奥义·山崩地裂',hits:6,dmg:44,gap:6},kanji:'岳',
  mech:{id:'bulwark',name:'磐石',max:3,desc:'每承受 2 次攻击获得 1 层磐石（最多 3 层）：每层减伤 8%，叠满 3 层时下一次受击震退对手并回复体力。'},
  pal:{suit:'#1a1814',arm:'#d8c0a0',leg:'#12100c',vest:'#5a6a48',vest2:'#2a3220',trim:'#ffd166',glove:'#8a9a70',boot:'#22201a',head:'#14120e',eye:'#ffe066',aura:'#ffd166',fx:'#ffb02e',fx2:'#d8e8c0',hair:'#2a2a20',scarf:'#5a6a48',metal:'#c8d0b8'},
  bio:'传说级。别人练拳，他练山。你想推倒他，先问问自己推不推得动一座山。'}
];
const BOSS=10,PERFECT=11,LEGEND=23,DIVINE=29;
const ROSTER_ORDER=[0,1,2,3,4,5,6,7,8,9,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,30,31,32,33,34,35,36,37,38,39,40,41,10,11,29];
const NEWCHARS=[12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41];
const V9CHARS=[18,19,20,21,22,23];
const V10CHARS=[24,25,26,27,28,29];
const V11CHARS=[30,31,32,33,34,35];
const V12CHARS=[36,37,38,39,40,41];

/* ===== 备用配色自动生成 ===== */
function shiftPal(p,deg){const o={};for(const k in p){const c=p[k];
if(typeof c!=='string'||c[0]!=='#'||c.length<7){o[k]=c;continue;}
const r=parseInt(c.slice(1,3),16)/255,g=parseInt(c.slice(3,5),16)/255,b=parseInt(c.slice(5,7),16)/255;
const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,d=mx-mn;let h=0,s=0;
if(d){s=d/(1-Math.abs(2*l-1)||1);h=mx===r?((g-b)/d+(g<b?6:0)):mx===g?((b-r)/d+2):((r-g)/d+4);h*=60;}
h=(h+deg+360)%360;const C=(1-Math.abs(2*l-1))*s,X=C*(1-Math.abs((h/60)%2-1)),m=l-C/2;
const t=[[C,X,0],[X,C,0],[0,C,X],[0,X,C],[X,0,C],[C,0,X]][Math.floor(h/60)%6];
o[k]='#'+t.map(v=>Math.round(clampN((v+m)*255)).toString(16).padStart(2,'0')).join('');}
return o;}
function clampN(v){return v<0?0:v>255?255:v;}
CHARS.forEach(C=>{if(!C.alt)C.alt=shiftPal(C.pal,C.altHue||150);});

/* ================= 角色强化 / 专属指令 ================= */
const CHAR_PATCH=[
{passive:{meterMul:1.06},sig:{cmd:'炎崩·贯拳',aa:'焰之升龙',lowu:'地火喷',exlow:'EX·地火三连',quake:'烈焰震地',airu:'空中火球',dive:'流星坠踢',lp2:'炎·连拳',step:'焰步进',parry:'焰之架',dashlp:'疾炎拳',route:'连携·焚天'},
mv:{hk:{dmg:110},ex:{hits:2,dmg:46},cmd:{dmg:100,armor:[5,16]},quake:{dmg:108},dive:{dmg:92}}},
{passive:{dregen:.30},sig:{cmd:'雷牙·突刺',aa:'雷升斩',lowu:'地走雷',exlow:'EX·雷网',quake:'落雷阵',airu:'空中苦无',dive:'雷鹰坠',lp2:'雷·连拳',step:'雷步进',parry:'雷之架',dashlp:'疾雷拳',route:'连携·千雷'},
mv:{lp:{startup:3},mk:{startup:6},ex:{hits:3,dmg:36},cmd:{startup:9,dmg:88,recovery:17},aa:{startup:5},dive:{dmg:84}}},
{passive:{meterMul:1.08},sig:{cmd:'燕返·突',aa:'升月斩',lowu:'地走剑气',exlow:'EX·双地剑',quake:'剑压震地',airu:'空中剑气',dive:'落燕斩',lp2:'风·连拳',step:'燕步进',parry:'剑之架',dashlp:'疾风拳',route:'连携·断风'},
mv:{hk:{box:[24,92,-100,-58]},ex:{hits:2,dmg:46},cmd:{dmg:98,box:[16,96,-104,-46]},aa:{dmg:96}}},
{passive:{defMul:.96},sig:{cmd:'冰锤·突',aa:'霜柱升',lowu:'冰棱贴地',exlow:'EX·冰河',quake:'绝对冰震',airu:'空中冰棱',dive:'冰锥坠',lp2:'霜·连拳',step:'冰步进',parry:'霜之架',dashlp:'疾霜拳',route:'连携·封河'},
mv:{chk:{freezeFx:18},ex:{hits:2,dmg:44,freeze:34},quake:{dmg:104,freezeFx:34},cmd:{dmg:96,startup:13}}},
{passive:{dregen:.32},sig:{cmd:'花蝶·突',aa:'樱之升舞',lowu:'花吹雪·地',exlow:'EX·樱乱舞',quake:'千本樱落',airu:'空中樱弹',dive:'蝶坠',lp2:'樱·连拳',step:'花步进',parry:'扇之架',dashlp:'疾樱拳',route:'连携·樱葬'},
mv:{lp:{startup:3},mk:{startup:5},ex:{hits:3,dmg:33},cmd:{startup:9,dmg:84},dive:{dmg:82},quake:{dmg:94}}},
{passive:{defMul:.90,dregen:.24},sig:{cmd:'崩山·铁肩',aa:'举鼎',lowu:'地裂斧',exlow:'EX·裂地双斧',quake:'大地粉碎',airu:'空中飞斧',dive:'重锤坠',lp2:'罡·连拳',step:'铁步进',parry:'铁壁架',dashlp:'疾铁拳',route:'连携·崩岳'},
mv:{hk:{dmg:120,startup:13},cmd:{dmg:118,armor:[3,20],startup:14},quake:{dmg:132,box:[-100,104,-44,0]},aa:{dmg:104},dive:{dmg:104},exlow:{hits:2,dmg:52}}},
{passive:{meterMul:1.10},sig:{cmd:'影袭·枪托',aa:'影鸦升',lowu:'低射穿甲',exlow:'EX·地面扫射',quake:'震爆弹',airu:'空中射击',dive:'夜枭俯冲',lp2:'影·连拳',step:'影步进',parry:'影之架',dashlp:'疾影拳',route:'连携·午夜'},
mv:{ex:{hits:4,dmg:26,pattern:'rapid'},cmd:{startup:10,dmg:86},dive:{dmg:88},quake:{dmg:92},airu:{startup:8}}},
{passive:{dregen:.34},sig:{cmd:'灵符·突',aa:'圣光升',lowu:'地缚符',exlow:'EX·镇魂符',quake:'百鬼震',airu:'空中灵符',dive:'天符坠',lp2:'灵·连拳',step:'符步进',parry:'符之架',dashlp:'疾符拳',route:'连携·百鬼'},
mv:{ex:{hits:3,dmg:36,homing:true},quake:{dmg:100},aa:{dmg:98,invuln:12},cmd:{dmg:92}}},
{passive:{dmgMul:1.05,defMul:1.03},sig:{cmd:'狂焰·链冲',aa:'狱火升',lowu:'地链钩',exlow:'EX·双链锁',quake:'炼狱爆',airu:'空中链钩',dive:'狂焰坠',lp2:'烬·连拳',step:'链步进',parry:'链之架',dashlp:'疾链拳',route:'连携·炼狱'},
mv:{hk:{dmg:112},ex:{hits:2,dmg:48,pull:true},cmd:{dmg:104,lunge:[3,18,12]},quake:{dmg:112},dive:{dmg:96}}},
{passive:{meterMul:1.15,dregen:.30},sig:{cmd:'星辉·突',aa:'星屑升',lowu:'地流星',exlow:'EX·星雨',quake:'银河崩',airu:'空中三连星',dive:'彗星坠',lp2:'星·连拳',step:'星步进',parry:'星之架',dashlp:'疾星拳',route:'连携·银河'},
mv:{lp:{startup:3,dmg:42},mk:{startup:5,dmg:64},hk:{dmg:100},clp:{dmg:38},cmk:{dmg:62},chk:{dmg:92},
ex:{hits:5,dmg:26,pattern:'fan'},cmd:{dmg:96,startup:9,lunge:[3,18,12]},aa:{dmg:100,invuln:12,rise:-12.5},
lowu:{knockdown:true,lowKd:true},exlow:{hits:3,dmg:30,pattern:'rapid'},quake:{dmg:110,box:[-96,102,-46,0]},
airu:{hits:3,dmg:22,pattern:'fan',dmgMul:1.1},dive:{dmg:96},dashatk:{dmg:92},slide:{dmg:66}}},
{hp:1320,walk:3.95,dash:12,stats:[4.8,4.5,4.6,5],
u:{shape:'dragon',name:'龙息·苍炎',spd:8.6,dmg:74,r:16},ex:{hits:3,dmg:40,pattern:'rapid',shape:'dragon',spd:9.4,r:15},
o:{kind:'drush',name:'龙影突袭',dmg:132,armor:true},sup:{arch:'dragon',name:'真奥义·创世龙临',hits:6,dmg:44,gap:6},
passive:{defMul:.92,dregen:.34,meterMul:1.15},
 sig:{cmd:'龙爪·三连裂',aa:'苍龙升天',lowu:'龙爪·地裂',exlow:'EX·地龙三息',quake:'龙威·震天',airu:'空中龙息',dive:'龙坠·裂空',lp2:'龙·连爪',step:'龙步进',parry:'龙鳞架',dashlp:'疾龙爪',route:'连携·创世'},
mv:{lp:{dmg:44},mk:{dmg:74},hk:{dmg:114},chk:{dmg:96},cmd:{dmg:126,armor:[3,22],hits:3,box:[14,92,-108,-40],lunge:[3,20,13]},
aa:{dmg:112,invuln:16,rise:-13},lowu:{knockdown:true,lowKd:true},exlow:{hits:3,dmg:38,pattern:'rapid'},
quake:{dmg:124,box:[-96,100,-46,0]},dive:{dmg:104},airu:{dmgMul:1.1}},
bio:'以龙形劈开混沌的创世神。龙鳞护体、龙影瞬身——封印之下，依然是神。'},
{hp:1420,u:{shape:'greatwave',name:'真龙·大剑气',spd:7.2,dmg:88,r:30},
ex:{hits:1,dmg:110,pattern:'twin',shape:'gsword',spd:11,r:22,push:16,wallSplat:true},
o:{kind:'meteor',name:'天坠·龙皇爆',dmg:150},sup:{arch:'genesis',name:'真奥义·龙皇天临',hits:6,dmg:46,gap:7},
passive:{defMul:.88,dregen:.40,meterMul:1.25,dmgMul:1.05},
sig:{cmd:'真龙·断空斩',aa:'龙皇升天',lowu:'真龙·地裂剑',exlow:'EX·地裂双剑',quake:'龙皇·天崩',airu:'空中大剑气',dive:'天坠龙皇',lp2:'皇·连斩',step:'皇步进',parry:'真龙架',dashlp:'疾皇剑',route:'连携·天临'},
mv:{cmd:{dmg:138,armor:[3,24],box:[14,100,-112,-38]},aa:{dmg:124,invuln:18},quake:{dmg:142,box:[-104,110,-48,0]},dive:{dmg:118},lowu:{knockdown:true,lowKd:true}}},

/* ===== 新斗士指令与数值 ===== */
{passive:{meterMul:1.10,dregen:.28,ink:true},
sig:{cmd:'笔锋·突',aa:'挑笔升',lowu:'地走墨',exlow:'EX·泼墨双笔',quake:'墨海崩',airu:'空中墨点',dive:'落笔坠',lp2:'墨·连点',step:'笔步进',parry:'留白架',dashlp:'疾笔锋',route:'连携·山河'},
mv:{lp:{startup:3,dmg:40},mk:{startup:6,dmg:66},hk:{dmg:104,box:[22,90,-100,-56]},
ex:{hits:2,dmg:46},cmd:{dmg:98,startup:10,box:[16,94,-104,-46]},aa:{dmg:96,invuln:12},
lowu:{knockdown:true,lowKd:true},quake:{dmg:108},dive:{dmg:92},step:{dmg:66},parry:{riposte:86}}},
{passive:{dregen:.30,polarity:true,meterMul:1.08},
sig:{cmd:'磁轨·突刺',aa:'极性升',lowu:'地走磁弹',exlow:'EX·吸引三连',quake:'磁场震',airu:'空中磁弹',dive:'磁坠',lp2:'磁·连击',step:'轨步进',parry:'磁场架',dashlp:'疾轨拳',route:'连携·贯穿'},
mv:{lp:{startup:3},ex:{hits:3,dmg:32,pattern:'rapid',pull:true},cmd:{startup:9,dmg:90},
o:{push:18},quake:{dmg:96},dive:{dmg:86},step:{dmg:60,startup:6},parry:{riposte:74}}},
{passive:{defMul:.94,dregen:.26,beat:true},
sig:{cmd:'鼓槌·突',aa:'升鼓击',lowu:'地鼓波',exlow:'EX·双击鼓',quake:'万鼓震',airu:'空中鼓波',dive:'重鼓坠',lp2:'鼓·连击',step:'踏拍步',parry:'节拍架',dashlp:'疾鼓拳',route:'连携·雷动'},
mv:{hk:{dmg:118,startup:13},mk:{dmg:70},cmd:{dmg:112,armor:[4,20],startup:13},
quake:{dmg:126,box:[-98,104,-44,0]},aa:{dmg:100},dive:{dmg:100},step:{dmg:72},parry:{riposte:96}}},
{passive:{dregen:.32,root:true,meterMul:1.06},
sig:{cmd:'藤鞭·突',aa:'荆棘升',lowu:'地缠藤',exlow:'EX·三重藤',quake:'万藤崩',airu:'空中藤种',dive:'藤坠',lp2:'藤·连鞭',step:'藤步进',parry:'缠架',dashlp:'疾藤鞭',route:'连携·绞界'},
mv:{lp:{startup:3,dmg:38},mk:{startup:5,dmg:62},ex:{hits:3,dmg:33,pattern:'fan'},
cmd:{startup:9,dmg:86},aa:{dmg:94,invuln:12},lowu:{knockdown:true,lowKd:true},
quake:{dmg:100},dive:{dmg:84},step:{dmg:58,startup:5},parry:{riposte:72}}},
{passive:{meterMul:1.12,dregen:.30,mirror:true},
sig:{cmd:'镜刃·突',aa:'镜升斩',lowu:'地走镜刃',exlow:'EX·螺旋镜',quake:'镜牢崩',airu:'空中镜刃',dive:'镜坠',lp2:'镜·连刃',step:'幻步进',parry:'镜面架',dashlp:'疾镜刃',route:'连携·八面'},
mv:{lp:{startup:3,dmg:36},mk:{startup:5,dmg:60},hk:{dmg:94},
ex:{hits:3,dmg:32,pattern:'spiral'},cmd:{startup:8,dmg:84},aa:{dmg:92,invuln:14},
quake:{dmg:96},dive:{dmg:86},step:{dmg:56,startup:5},parry:{riposte:78}}},
{passive:{defMul:.90,dregen:.24,verdict:true},
sig:{cmd:'枷锁·突',aa:'判词升',lowu:'地锁链',exlow:'EX·双锁枷',quake:'天罚震',airu:'空中锁铃',dive:'判官坠',lp2:'判·连击',step:'律步进',parry:'律令架',dashlp:'疾枷拳',route:'连携·天罚'},
 mv:{hk:{dmg:122,startup:14},mk:{dmg:72},cmd:{dmg:120,armor:[3,22],startup:14},
 quake:{dmg:134,box:[-100,106,-46,0]},aa:{dmg:106},dive:{dmg:106},step:{dmg:74},parry:{riposte:100}}},

 /* ===== VER9 六位新斗士指令与数值 ===== */
 {passive:{dregen:.32,echo:true,meterMul:1.08},
 sig:{cmd:'影袭·双刃',aa:'影升斩',lowu:'地走影镖',exlow:'EX·影网',quake:'影遁·地裂',airu:'空中影镖',dive:'影坠',lp2:'影·连刃',step:'影步进',parry:'影之架',dashlp:'疾影刃',route:'连携·百影'},
 mv:{lp:{startup:3,dmg:36},mk:{startup:5,dmg:60},hk:{dmg:94},
 cmd:{startup:8,dmg:84},aa:{dmg:92,invuln:14},lowu:{knockdown:true,lowKd:true},
 quake:{dmg:96},dive:{dmg:84},step:{dmg:58,startup:5},parry:{riposte:78}}},
 {passive:{defMul:.94,dregen:.26,burn:true},
 sig:{cmd:'熔枪·突',aa:'炎柱升',lowu:'地火枪',exlow:'EX·双熔弹',quake:'熔岩震',airu:'空中熔弹',dive:'陨铁坠',lp2:'熔·连枪',step:'踏焰步',parry:'熔甲架',dashlp:'疾熔枪',route:'连携·喷发'},
 mv:{hk:{dmg:116,startup:13},mk:{dmg:70},cmd:{dmg:114,armor:[4,20],startup:13},
 quake:{dmg:124,box:[-98,104,-44,0]},aa:{dmg:100},dive:{dmg:100},step:{dmg:72},parry:{riposte:96}}},
 {passive:{dregen:.30,tide:true,meterMul:1.06},
 sig:{cmd:'潮戟·突',aa:'怒涛升',lowu:'地潮刃',exlow:'EX·双潮',quake:'海啸震',airu:'空中潮刃',dive:'坠浪',lp2:'潮·连戟',step:'踏浪步',parry:'潮之架',dashlp:'疾潮戟',route:'连携·覆海'},
 mv:{lp:{startup:3,dmg:38},mk:{startup:5,dmg:62},
 cmd:{startup:9,dmg:88},aa:{dmg:96,invuln:12},lowu:{knockdown:true,lowKd:true},
 quake:{dmg:100},dive:{dmg:86},step:{dmg:60,startup:5},parry:{riposte:76}}},
 {passive:{dregen:.28,turret:true,meterMul:1.10},
 sig:{cmd:'千机·突',aa:'提线升',lowu:'地走齿镖',exlow:'EX·齿轮回旋',quake:'机关震',airu:'空中齿镖',dive:'坠锤',lp2:'机·连击',step:'机步进',parry:'机关架',dashlp:'疾齿拳',route:'连携·万箭'},
 mv:{lp:{startup:3,dmg:38},mk:{startup:6,dmg:64},hk:{dmg:100,box:[22,90,-100,-56]},
 cmd:{startup:10,dmg:92,box:[16,94,-104,-46]},aa:{dmg:94,invuln:12},
 lowu:{knockdown:true,lowKd:true},quake:{dmg:102},dive:{dmg:88},step:{dmg:62},parry:{riposte:82}}},
 {passive:{dregen:.32,dice:true,meterMul:1.10},
 sig:{cmd:'千术·突',aa:'王牌升',lowu:'地走牌',exlow:'EX·同花顺',quake:'轮盘震',airu:'空中牌',dive:'王牌坠',lp2:'牌·连击',step:'滑步进',parry:'千术架',dashlp:'疾牌',route:'连携·天胡'},
 mv:{lp:{startup:3,dmg:36},mk:{startup:5,dmg:60},hk:{dmg:92},
 cmd:{startup:8,dmg:82},aa:{dmg:90,invuln:14},
 lowu:{knockdown:true,lowKd:true},quake:{dmg:94},dive:{dmg:82},step:{dmg:56,startup:5},parry:{riposte:80}}},
 {passive:{defMul:.92,dregen:.34,meterMul:1.15,chrono:true},
 sig:{cmd:'时镰·突',aa:'溯流升',lowu:'地走时轮',exlow:'EX·双时轮',quake:'时渊震',airu:'空中时轮',dive:'刹那坠',lp2:'時·连斩',step:'时步进',parry:'时之架',dashlp:'疾时镰',route:'连携·终焉'},
 mv:{lp:{startup:3,dmg:42},mk:{startup:5,dmg:66},hk:{dmg:110},clp:{dmg:38},cmk:{dmg:62},chk:{dmg:94},
 cmd:{dmg:112,startup:10,box:[16,96,-106,-44]},aa:{dmg:104,invuln:14},
  lowu:{knockdown:true,lowKd:true},quake:{dmg:116,box:[-98,104,-46,0]},dive:{dmg:98},step:{dmg:68},parry:{riposte:90}}},

 /* ===== VER10 六位新斗士指令与数值 ===== */
 {passive:{dregen:.30,meterMul:1.08,moon:true},
  sig:{cmd:'弦月·三连矢',aa:'月轮升',lowu:'地走月矢',exlow:'EX·月幕',quake:'月华震',airu:'空中月矢',dive:'坠月踢',lp2:'月·连射',step:'月步进',parry:'月之架',dashlp:'疾月矢',route:'连携·满月'},
  mv:{lp:{startup:3,dmg:34},mk:{startup:5,dmg:58},hk:{dmg:92},cmd:{startup:8,dmg:82},aa:{dmg:88,invuln:12},
  quake:{dmg:92},dive:{dmg:82},step:{dmg:56,startup:5},parry:{riposte:76}}},
 {passive:{defMul:.88,dregen:.24,shield:true},
  sig:{cmd:'盾击·崩',aa:'举盾升',lowu:'地走铆钉',exlow:'EX·双铆钉',quake:'震地盾',airu:'空中铆钉',dive:'坠盾击',lp2:'壁·连拳',step:'铁步进',parry:'不动架',dashlp:'疾盾拳',route:'连携·壁垒'},
  mv:{lp:{startup:4,dmg:40},mk:{startup:6,dmg:66},hk:{dmg:118,startup:14},cmd:{dmg:116,armor:[4,22],startup:14},
  quake:{dmg:128,box:[-100,106,-46,0]},aa:{dmg:100},dive:{dmg:104},step:{dmg:72},parry:{riposte:96}}},
 {passive:{dregen:.28,meterMul:1.06,bomb:true},
  sig:{cmd:'抛投·爆',aa:'火线升',lowu:'地走雷',exlow:'EX·双雷',quake:'连环爆',airu:'空中炸弹',dive:'坠爆',lp2:'爆·连拳',step:'滑步进',parry:'防爆架',dashlp:'疾爆拳',route:'连携·轰鸣'},
  mv:{lp:{startup:3,dmg:36},mk:{startup:5,dmg:60},hk:{dmg:98},cmd:{dmg:90,startup:10},aa:{dmg:94},
  quake:{dmg:108},dive:{dmg:90},step:{dmg:60},parry:{riposte:80}}},
 {passive:{dmgMul:1.04,dregen:.30,shura:true},
  sig:{cmd:'修罗·连斩',aa:'血月升',lowu:'地走血刃',exlow:'EX·血网',quake:'杀意震',airu:'空中血刃',dive:'修罗坠',lp2:'修·连刃',step:'鬼步进',parry:'杀意架',dashlp:'疾血刃',route:'连携·修罗'},
  mv:{lp:{startup:2,dmg:38},mk:{startup:4,dmg:64},hk:{dmg:104},cmd:{startup:8,dmg:96},aa:{dmg:98,invuln:12},
  quake:{dmg:104},dive:{dmg:92},step:{dmg:62,startup:4},parry:{riposte:88}}},
 {passive:{defMul:.94,dregen:.30,form:true},
  sig:{cmd:'北冥·破浪',aa:'扶摇升',lowu:'地走羽刃',exlow:'EX·羽幕',quake:'沧溟震',airu:'空中羽刃',dive:'垂天坠',lp2:'鲲·连击',step:'潜步进',parry:'化形架',dashlp:'疾羽击',route:'连携·逍遥'},
  mv:{lp:{startup:3,dmg:40},mk:{startup:5,dmg:64},hk:{dmg:108},cmd:{dmg:104,startup:10},aa:{dmg:102,invuln:14},
  quake:{dmg:112},dive:{dmg:98},step:{dmg:66},parry:{riposte:86}}},
 {passive:{defMul:.86,dregen:.40,meterMul:1.25,dmgMul:1.06,divine:true},
  sig:{cmd:'神威·龙皇破',aa:'神龙升天',lowu:'地走神炎',exlow:'EX·三神炎',quake:'神罚·震天地',airu:'空中神炎',dive:'神陨·坠天',lp2:'神·连击',step:'神步进',parry:'神域架',dashlp:'疾神击',route:'连携·万象'},
  mv:{lp:{startup:2,dmg:44},mk:{startup:4,dmg:70},hk:{dmg:120},cmd:{dmg:124,armor:[4,22],startup:10,box:[16,104,-116,-40]},
  aa:{dmg:116,invuln:18},quake:{dmg:140,box:[-110,116,-52,0]},dive:{dmg:116},step:{dmg:76,startup:4},parry:{riposte:110}}},

 /* ===== VER11 六位新斗士指令与数值 ===== */
 {passive:{meterMul:1.06,thunder:true},
  sig:{cmd:'霆羽·贯雷',aa:'雷升拳',lowu:'地走雷',exlow:'EX·双雷',quake:'万雷震',airu:'空中雷弹',dive:'雷坠',lp2:'霆·连拳',step:'雷步进',parry:'雷之架',dashlp:'疾雷拳',route:'连携·雷狱'},
  mv:{lp:{startup:3,dmg:36},ex:{hits:3,dmg:33,pattern:'fan'},cmd:{startup:9,dmg:88},aa:{startup:5,dmg:92},dive:{dmg:86}}},
 {passive:{dregen:.30,frost:true},
  sig:{cmd:'冷月·霜刃',aa:'霜月升',lowu:'地走霜刃',exlow:'EX·双霜',quake:'冰封震',airu:'空中霜刃',dive:'霜坠',lp2:'霜·连刃',step:'霜步进',parry:'霜之架',dashlp:'疾霜刃',route:'连携·冰狱'},
  mv:{lp:{startup:3,dmg:36},ex:{hits:3,dmg:32,pattern:'fan'},cmd:{startup:9,dmg:86},aa:{startup:5,dmg:90},dive:{dmg:84}}},
 {passive:{dregen:.28,crow:true},
  sig:{cmd:'赤鸦·焚爪',aa:'鸦羽升',lowu:'地走火羽',exlow:'EX·双焚羽',quake:'灼羽震',airu:'空中火羽',dive:'鸦坠',lp2:'鸦·连爪',step:'滑步进',parry:'灼羽架',dashlp:'疾鸦爪',route:'连携·焚天'},
  mv:{lp:{startup:3,dmg:36},ex:{hits:3,dmg:33,pattern:'fan'},cmd:{startup:9,dmg:90},aa:{startup:5},dive:{dmg:86}}},
 {passive:{defMul:.92,starguard:true},
  sig:{cmd:'天罡·裂星',aa:'星环升',lowu:'地走星轮',exlow:'EX·双星轮',quake:'星穹震',airu:'空中星轮',dive:'星坠',lp2:'罡·连击',step:'铁步进',parry:'星甲架',dashlp:'疾罡斧',route:'连携·星陨'},
  mv:{hk:{dmg:120,startup:13},mk:{dmg:70},cmd:{dmg:116,armor:[4,20],startup:13},quake:{dmg:128,box:[-100,106,-46,0]},aa:{dmg:102},dive:{dmg:102},step:{dmg:72},parry:{riposte:96}}},
 {passive:{defMul:.94,void:true,meterMul:1.08},
  sig:{cmd:'玄冥·勾魂',aa:'冥河升',lowu:'地走冥刃',exlow:'EX·双冥刃',quake:'黄泉震',airu:'空中冥刃',dive:'冥坠',lp2:'冥·连斩',step:'鬼步进',parry:'幽冥架',dashlp:'疾冥镰',route:'连携·黄泉'},
  mv:{lp:{startup:3,dmg:38},mk:{startup:5,dmg:64},hk:{dmg:104},cmd:{dmg:98,startup:9},aa:{dmg:96,invuln:12},quake:{dmg:104},dive:{dmg:90},step:{dmg:62,startup:5},parry:{riposte:84}}},
 {passive:{dmgMul:1.04,zen:true,dregen:.32},
  sig:{cmd:'独孤·断水',aa:'剑鸣升',lowu:'地走剑气',exlow:'EX·双剑气',quake:'剑域震',airu:'空中剑气',dive:'剑坠',lp2:'剑·连斩',step:'剑步进',parry:'见切架',dashlp:'疾剑',route:'连携·无我'},
  mv:{lp:{startup:2,dmg:38},mk:{startup:4,dmg:64},hk:{dmg:108,box:[22,92,-100,-56]},cmd:{dmg:108,startup:8},aa:{dmg:100,invuln:14},quake:{dmg:106},dive:{dmg:94},step:{dmg:64,startup:4},parry:{riposte:100}}},

 /* ===== VER12 六位新斗士指令与数值 ===== */
 {passive:{dmgMul:1.08,defMul:.94,dregen:.36,meterMul:1.18,wine:true},
  sig:{wineO:'醉龙·吞江',cmd:'点尘·醉龙',aa:'龙升天',lowu:'地走龙炎',exlow:'EX·双龙炎',quake:'龙吟震地',airu:'空中龙炎',dive:'龙坠',lp2:'龙·连拳',step:'龙步进',parry:'饮酒',dashlp:'龙拳',route:'连携·醉龙'},
  mv:{lp:{startup:2,dmg:42},mk:{startup:4,dmg:70},hk:{dmg:118,box:[22,96,-104,-54]},cmd:{dmg:126,startup:8,box:[18,112,-112,-34],armor:[2,26],knockdown:true},aa:{dmg:110,invuln:14},
  quake:{dmg:118},dive:{dmg:104},step:{dmg:70,startup:4},parry:{riposte:104,window:[2,18]}}},
 {passive:{defMul:.90,dregen:.34,meterMul:1.1,tiger:true},
  sig:{cmd:'猛虎爪',aa:'虎啸升',lowu:'地走虎爪',exlow:'EX·双虎爪',quake:'虎威震',airu:'空中虎啸',dive:'虎坠',lp2:'虎·连爪',step:'虎步进',parry:'虎架',dashlp:'疾虎爪',route:'连携·虎啸'},
  mv:{lp:{startup:3,dmg:40},mk:{startup:5,dmg:66},hk:{dmg:116,startup:13},cmd:{dmg:118,armor:[4,20],startup:12},aa:{dmg:104,invuln:14},
  quake:{dmg:120,box:[-100,104,-46,0]},dive:{dmg:100},step:{dmg:68},parry:{riposte:96}}},
 {passive:{meterMul:1.06,charge:true},
  sig:{cmd:'朔风·裂空',aa:'风升斩',lowu:'地走风刃',exlow:'EX·双风刃',quake:'风压震',airu:'空中风刃',dive:'风坠',lp2:'风·连斩',step:'风步进',parry:'风之架',dashlp:'疾风刃',route:'连携·朔风'},
  mv:{lp:{startup:2,dmg:36},mk:{startup:4,dmg:62},hk:{dmg:102},cmd:{dmg:104,startup:8},aa:{dmg:98,invuln:12},quake:{dmg:102},dive:{dmg:90},step:{dmg:62},parry:{riposte:88}}},
 {passive:{dregen:.30,poison:true,meterMul:1.08},
  sig:{cmd:'绯蜂·毒刺',aa:'蜂尾升',lowu:'地走毒刺',exlow:'EX·双毒刺',quake:'蜂群震',airu:'空中毒刺',dive:'蜂坠',lp2:'蜂·连刺',step:'疾步进',parry:'蜂之架',dashlp:'疾蜂刺',route:'连携·蜂群'},
  mv:{lp:{startup:3,dmg:34},mk:{startup:4,dmg:60},hk:{dmg:96},cmd:{dmg:98,startup:8},aa:{dmg:94,invuln:12},quake:{dmg:98},dive:{dmg:86},step:{dmg:58,startup:4},parry:{riposte:84}}},
 {passive:{dregen:.28,blaze:true,dmgMul:1.02},
  sig:{cmd:'焰罗·斩',aa:'炎狱升',lowu:'地走炎刃',exlow:'EX·双炎刃',quake:'炎狱震',airu:'空中炎刃',dive:'炎坠',lp2:'焰·连斩',step:'焰步进',parry:'炎之架',dashlp:'疾炎刃',route:'连携·炎狱'},
  mv:{lp:{startup:3,dmg:38},mk:{startup:5,dmg:64},hk:{dmg:106},cmd:{dmg:106,startup:9},aa:{dmg:98,invuln:12},quake:{dmg:108},dive:{dmg:92},step:{dmg:62},parry:{riposte:86}}},
 {passive:{defMul:.86,dregen:.26,bulwark:true},
  sig:{cmd:'磐岳·崩',aa:'山岳升',lowu:'地走岩块',exlow:'EX·双重岩',quake:'山崩震',airu:'空中岩块',dive:'岩坠',lp2:'岳·连拳',step:'沉步进',parry:'磐石架',dashlp:'疾岳拳',route:'连携·山崩'},
  mv:{lp:{startup:4,dmg:44},mk:{startup:6,dmg:70},hk:{dmg:122,startup:14},cmd:{dmg:124,armor:[3,22],startup:14},aa:{dmg:104},quake:{dmg:136,box:[-104,108,-48,0]},dive:{dmg:104},step:{dmg:74},parry:{riposte:100}}}
];
CHAR_PATCH.forEach((p,i)=>{const C=CHARS[i];if(!C)return;
for(const k in p){if(k==='mv'||k==='sig'||k==='passive')C[k]=Object.assign(C[k]||{},p[k]);else C[k]=p[k];}
 C.passive=C.passive||{};C.sig=C.sig||{};C.mv=C.mv||{};});

/* ===== U / I / O 招式去同质化（判官 → 焰罗，千机除外）：每位角色专属弹道形态 / 行为 / 爆发招式 ===== */
const UIO_OVERRIDE={
 17:{u:{shape:'bullet',spd:6.2,r:22,dmg:62,name:'重槌飞弹',explode:.35},ex:{hits:3,pattern:'wall',shape:'rivet',dmg:28,name:'EX·法槌连审'},o:{kind:'rise',name:'天平静世·升槌',dmg:126,invuln:12}},
 18:{u:{shape:'kunai',spd:12,dmg:44,name:'幽影苦无',zig:true},ex:{hits:5,pattern:'fan',shape:'kunai',dmg:22,name:'EX·影分身扇镖'},o:{kind:'drush',name:'胧影·背刺',dmg:124,invuln:10}},
 19:{u:{shape:'spike',spd:8.5,dmg:62,name:'熔岩标枪',lob:true},ex:{hits:3,pattern:'rapid',shape:'spike',dmg:30,name:'EX·三段投枪'},o:{kind:'drush',name:'熔岩·穿刺',dmg:126,invuln:10}},
 20:{u:{shape:'wave',spd:8,dmg:54,name:'潮涌波刃',wavy:true},ex:{hits:3,pattern:'wall',shape:'wave',dmg:26,name:'EX·三叉潮涌'},o:{kind:'spin',name:'怒潮·海旋',dmg:124,armor:true}},
 22:{u:{shape:'card',spd:10,dmg:48,name:'命运占卜牌',zig:true},ex:{hits:4,pattern:'fan',shape:'card',dmg:26,name:'EX·四色同花'},o:{kind:'teleport',name:'命运·洗牌',dmg:116,invuln:12}},
 23:{u:{shape:'blade',spd:7.5,dmg:60,name:'时轮·缓飞',pierce:true},ex:{hits:4,pattern:'spiral',shape:'shard',dmg:28,name:'EX·时空回旋'},o:{kind:'pass',name:'时隙断斩',dmg:126}},
 24:{u:{shape:'arrow',spd:12,dmg:52,name:'满月矢'},ex:{hits:3,pattern:'fan',shape:'arrow',dmg:32,name:'EX·月雨三矢'},o:{kind:'teleport',name:'月步·流星坠',dmg:112,invuln:12}},
 25:{u:{shape:'bomb',spd:6.5,r:18,dmg:64,name:'盾炮铁弹',grav:.18},ex:{hits:3,pattern:'wall',shape:'rivet',dmg:30,name:'EX·三连铆钉'},o:{kind:'rush',name:'盾墙·碾压',dmg:132,armor:true}},
 26:{u:{shape:'bomb',lob:true,dmg:62,name:'高抛炸弹'},ex:{hits:3,pattern:'fan',shape:'bomb',dmg:34,name:'EX·扇面地雷',explode:.4},o:{kind:'meteor',name:'引爆·天火流星',dmg:136}},
 27:{u:{shape:'blade',spd:11,dmg:52,name:'十字血刃'},ex:{hits:4,pattern:'rapid',shape:'blade',dmg:24,name:'EX·修罗千刃'},o:{kind:'pass',name:'修罗·无间一闪',dmg:128}},
 28:{u:{shape:'feather',spd:8.5,dmg:56,name:'鲲鹏羽刃',pierce:true},ex:{hits:5,pattern:'ring',shape:'feather',dmg:24,name:'EX·羽幕回旋'},o:{kind:'rise',name:'鲲鹏·扶摇破天',dmg:126,invuln:14}},
 30:{u:{shape:'bullet',spd:11,dmg:54,name:'雷暴光球',explode:.3},ex:{hits:3,pattern:'wall',shape:'bullet',dmg:28,name:'EX·雷网电网'},o:{kind:'meteor',name:'霆雷·天罚落雷',dmg:132}},
 31:{u:{shape:'icewave',spd:8.5,dmg:52,name:'冰棱斩',chill:120},ex:{hits:3,pattern:'fan',shape:'shard',dmg:30,chill:90,name:'EX·霜花冰晶'},o:{kind:'spin',name:'霜月·冰岚旋风',dmg:120}},
 32:{u:{shape:'petal',spd:10,dmg:50,name:'赤鸦火羽',wavy:true},ex:{hits:4,pattern:'spiral',shape:'petal',dmg:25,name:'EX·火羽乱舞'},o:{kind:'drush',name:'赤鸦·火羽瞬杀',dmg:128,invuln:12}},
 33:{u:{shape:'axe',spd:7,dmg:62,name:'星罡回旋斧',pierce:true},ex:{hits:3,pattern:'fan',shape:'axe',dmg:32,name:'EX·双星飞斧'},o:{kind:'meteor',name:'天罡·星陨裂地',dmg:144}},
 34:{u:{shape:'shard',spd:6.5,dmg:50,name:'幽冥鬼火',homing:true},ex:{hits:4,pattern:'spiral',shape:'shard',dmg:28,name:'EX·黄泉碎片'},o:{kind:'drush',name:'玄冥·黄泉引',dmg:130,invuln:12}},
 35:{u:{shape:'blade',spd:15,r:9,dmg:54,name:'剑气·寸芒',pierce:true},ex:{hits:3,pattern:'wall',shape:'blade',dmg:30,name:'EX·剑气纵横',pierce:true},o:{kind:'pass',name:'独孤·破剑式',dmg:130}},
 36:{u:{shape:'wave',spd:10,dmg:64,name:'醉龙波'},ex:{hits:4,pattern:'spiral',shape:'wave',dmg:32,name:'EX·双龙戏珠'},o:{kind:'drush',name:'点尘·醉龙',dmg:138,invuln:12,armor:true}},
 37:{u:{shape:'wave',spd:10,r:18,dmg:64,name:'虎啸冲击波',explode:.3},ex:{hits:3,pattern:'fan',shape:'blade',dmg:38,name:'EX·白虎三连牙'},o:{kind:'drush',name:'白虎·神兽冲阵',dmg:142,invuln:12,armor:true}},
 38:{u:{shape:'blade',spd:10.5,dmg:54,name:'风灵剑气',pierce:true},ex:{hits:5,pattern:'fan',shape:'blade',dmg:22,name:'EX·风切五连'},o:{kind:'drush',name:'朔风·龙卷一闪',dmg:126,invuln:12}},
 39:{u:{shape:'spike',spd:12,dmg:44,name:'毒蜂尾针',zig:true},ex:{hits:5,pattern:'rapid',shape:'spike',dmg:20,name:'EX·蜂群乱刺'},o:{kind:'rush',name:'绯蜂·女王突刺',dmg:120,armor:true}},
 40:{u:{shape:'gsword',spd:8.5,dmg:60,name:'烈焰刀波',explode:.3},ex:{hits:4,pattern:'spiral',shape:'petal',dmg:30,name:'EX·火焰龙卷'},o:{kind:'pass',name:'焰罗·炼狱断',dmg:134}}
};
for(const k in UIO_OVERRIDE){const i=+k,C=CHARS[i],ov=UIO_OVERRIDE[i];if(!C)continue;
 C.u=Object.assign({},C.u,ov.u);C.ex=Object.assign({},C.ex,ov.ex);C.o=Object.assign({},C.o,ov.o);
 C.mv=C.mv||{};C.mv.o=Object.assign({},C.mv.o||{});
 C.mv.ex=Object.assign({},C.mv.ex||{},ov.ex);
 C.mech=C.mech||{};}

/* ===== 稀有度级别（按强度）：勇者 / 史诗 / 传说 / 无双 ===== */
const TIER_INFO={brave:{name:'勇者',en:'R',col:'#8fa3c8'},epic:{name:'史诗',en:'SR',col:'#c77dff'},legend:{name:'传说',en:'SSR',col:'#ffd166'},mythic:{name:'无双',en:'UR',col:'#ff4d6d'}};
const TIER_OVERRIDE={5:'epic',9:'epic',14:'epic',16:'epic',17:'epic',19:'epic',22:'epic',23:'legend',27:'legend',28:'legend',10:'mythic',11:'mythic',29:'mythic',33:'epic',34:'epic',35:'legend',36:'mythic',37:'mythic',38:'legend',39:'epic',40:'epic',41:'legend'};
const TIER_OF=CHARS.map((c,i)=>TIER_OVERRIDE[i]||c.tier||(c.legendary?'legend':'brave'));

/* ===== 皮肤系统：每位斗士 1 款专属皮肤（不仅是换色，还附带专属粒子 / 光效 / 眼部辉光） ===== */
const SKINS_A=[
 {name:'炽龙战纹',fx:'flame',desc:'龙炎缠身 · 出拳带起赤金火星',pal:{vest:'#ff2d1a',vest2:'#6a0a00',trim:'#fff0a8',fx:'#ff3b1a',fx2:'#fff0a8',aura:'#ff5a1f',eye:'#fff0a8',scarf:'#ffd166'}},
 {name:'紫电雷忍',fx:'thunder',desc:'紫电缠刃 · 周身跳动电弧',pal:{vest:'#5a2fbf',vest2:'#2a1060',trim:'#e0c8ff',fx:'#b48aff',fx2:'#e8dcff',aura:'#b48aff',eye:'#e8dcff',scarf:'#b48aff'}},
 {name:'苍穹剑羽',fx:'wind',desc:'风羽流转 · 剑气化作青色残影',pal:{vest:'#1f8a8a',vest2:'#0c3a3a',trim:'#d8fff4',fx:'#7dffd4',fx2:'#e8fff8',aura:'#7dffd4',eye:'#d8fff4',scarf:'#7dffd4'}},
 {name:'极光冰晶',fx:'ice',desc:'极光体表 · 冰晶微粒环绕',pal:{vest:'#6ad0ff',vest2:'#1a4a7a',trim:'#ffffff',fx:'#bfe8ff',fx2:'#ffffff',aura:'#8fd0ff',eye:'#ffffff',scarf:'#bfe8ff'}},
 {name:'夜樱蝶',fx:'petal',desc:'樱瓣纷飞 · 双扇带起夜樱暗香',pal:{vest:'#ff6aa8',vest2:'#5a1038',trim:'#ffe0f0',fx:'#ff9ecf',fx2:'#fff0f8',aura:'#ff7ab8',eye:'#ffe0f0',scarf:'#ff9ecf'}},
 {name:'熔金重甲',fx:'gold',desc:'熔金铸体 · 重锤落处金屑四溅',pal:{vest:'#ffb02e',vest2:'#6a3a05',trim:'#fff4c0',fx:'#ffc23f',fx2:'#fff4c0',aura:'#ffb02e',eye:'#fff4c0',scarf:'#ffc23f'}},
 {name:'暗夜猎手',fx:'void',desc:'暗影护目 · 枪口带起紫色残像',pal:{vest:'#2a2a4a',vest2:'#0e0e1e',trim:'#8b9cff',fx:'#8b9cff',fx2:'#d8dcff',aura:'#5a6aaa',eye:'#b8c8ff',scarf:'#3a3a6a'}},
 {name:'祥瑞灵兽',fx:'star',desc:'祥瑞灵光 · 符纸化作流光星屑',pal:{vest:'#fff0c8',vest2:'#8a6a2a',trim:'#ffe9a8',fx:'#fff0c8',fx2:'#ffe9a8',aura:'#fff0c8',eye:'#ffe9a8',scarf:'#ffd166'}},
 {name:'余烬锁链',fx:'flame',desc:'余烬重燃 · 铁链拖出暗红火尾',pal:{vest:'#8a2a1a',vest2:'#2a0a08',trim:'#ff9a3a',fx:'#ff7a1f',fx2:'#ffd166',aura:'#ff5a1f',eye:'#ffd166',scarf:'#ff5a1f'}},
 {name:'银河星辉',fx:'star',desc:'星河披身 · 星屑如瀑垂落',pal:{vest:'#8b5cff',vest2:'#2a1060',trim:'#d8c8ff',fx:'#c8a8ff',fx2:'#ffffff',aura:'#b48aff',eye:'#ffffff',scarf:'#a87fff'}},
 {name:'龙皇真魂',fx:'gold',desc:'真魂金焰 · 龙气化作金色雷纹',pal:{vest:'#ffd166',vest2:'#7a4a0a',trim:'#fffbe0',fx:'#ffe08a',fx2:'#ffffff',aura:'#ffd166',eye:'#fffbe0',scarf:'#ff8a2a'}},
 {name:'龙皇神铠',fx:'gold',desc:'神铠全开 · 金羽与龙鳞齐鸣',pal:{vest:'#fff0c0',vest2:'#8a5a10',trim:'#ffffff',fx:'#fff2c8',fx2:'#ffe9a8',aura:'#ffe9a8',eye:'#ffffff',scarf:'#ffd166'}},
 {name:'水墨丹青',fx:'ink',desc:'浓墨泼洒 · 墨滴凝成游龙',pal:{vest:'#3a3a48',vest2:'#15151c',trim:'#f0f0f8',fx:'#e8e8f4',fx2:'#ff5a5a',aura:'#9a9ab0',eye:'#ffffff',scarf:'#2a2a36'}},
 {name:'赤磁星环',fx:'thunder',desc:'磁暴环绕 · 轨道火花四溅',pal:{vest:'#ff2d78',vest2:'#5a0a24',trim:'#ffd166',fx:'#ff4d8d',fx2:'#ffe9a8',aura:'#ff2d78',eye:'#ffe9a8',scarf:'#ff2d78'}},
 {name:'雷鸣战鼓',fx:'thunder',desc:'雷电缠鼓 · 每一下鼓点炸出电花',pal:{vest:'#ffd166',vest2:'#6a3a05',trim:'#8ff2ff',fx:'#ffe066',fx2:'#8ff2ff',aura:'#ffd166',eye:'#8ff2ff',scarf:'#8ff2ff'}},
 {name:'花神之息',fx:'petal',desc:'花神祝福 · 藤蔓间飘落花瓣',pal:{vest:'#3bff9e',vest2:'#0e5a3a',trim:'#d8ffe8',fx:'#7dffb8',fx2:'#ffe0f0',aura:'#3bff9e',eye:'#ffe0f0',scarf:'#ff9ecf'}},
 {name:'琉璃水镜',fx:'ice',desc:'琉璃镜面 · 镜片折射冰蓝光晕',pal:{vest:'#a8f0ff',vest2:'#2a5a7a',trim:'#ffffff',fx:'#d8f6ff',fx2:'#ffffff',aura:'#a8f0ff',eye:'#ffffff',scarf:'#8ff2ff'}},
 {name:'阎罗金印',fx:'gold',desc:'金印加身 · 罪印化作金色雷纹',pal:{vest:'#6a1a2a',vest2:'#2a0810',trim:'#ffd166',fx:'#ffb02e',fx2:'#ffe9a8',aura:'#ffd166',eye:'#ffe9a8',scarf:'#ffd166'}},
 {name:'夜雾幽影',fx:'void',desc:'幽影重重 · 身后拖出紫色雾影',pal:{vest:'#3a2a5a',vest2:'#140e24',trim:'#c8a8ff',fx:'#b48aff',fx2:'#e8dcff',aura:'#8b5cff',eye:'#e8dcff',scarf:'#5a3a8a'}},
 {name:'熔岩之心',fx:'flame',desc:'熔岩沸腾 · 周身冒出岩浆火星',pal:{vest:'#ff4d1a',vest2:'#6a1800',trim:'#ffd166',fx:'#ff7a1f',fx2:'#ffe066',aura:'#ff4d1a',eye:'#ffe066',scarf:'#ff5a1f'}},
 {name:'深海潮汐',fx:'bubble',desc:'深海之歌 · 水泡与潮光环绕',pal:{vest:'#1f8ad8',vest2:'#0a3a6a',trim:'#d8fbff',fx:'#3fd0ff',fx2:'#d8fbff',aura:'#3fd0ff',eye:'#d8fbff',scarf:'#3fd0ff'}},
 {name:'黄金机巧',fx:'gold',desc:'黄金齿轮 · 机关运转金光四射',pal:{vest:'#d8a020',vest2:'#6a4a08',trim:'#fff2c0',fx:'#ffd166',fx2:'#fff2c0',aura:'#ffd166',eye:'#fff2c0',scarf:'#ffb02e'}},
 {name:'命运之骰',fx:'star',desc:'星命轮转 · 身边浮现金色星点',pal:{vest:'#ffd166',vest2:'#6a2a4a',trim:'#ffffff',fx:'#ffe9a8',fx2:'#ffffff',aura:'#ffd166',eye:'#ffffff',scarf:'#ff4d8d'}},
 {name:'逆流时砂',fx:'void',desc:'时砂倒溯 · 淡紫光粒向上升腾',pal:{vest:'#4a3a8a',vest2:'#1a1238',trim:'#c8b8ff',fx:'#b48aff',fx2:'#d8e8ff',aura:'#8b5cff',eye:'#d8e8ff',scarf:'#6a4ab0'}},
 {name:'银月神射',fx:'star',desc:'银月加护 · 箭矢拖出月华星屑',pal:{vest:'#4a5aa8',vest2:'#1a2250',trim:'#fff8e0',fx:'#fff0b8',fx2:'#e8f0ff',aura:'#fff0b8',eye:'#fff0b8',scarf:'#4a5aa8'}},
 {name:'圣盾守卫',fx:'gold',desc:'圣盾光辉 · 盾面流转金白圣光',pal:{vest:'#d8c8a8',vest2:'#6a5a40',trim:'#ffe066',fx:'#ffd166',fx2:'#fff8e0',aura:'#ffd166',eye:'#fff8e0',scarf:'#ffd166'}},
 {name:'烟火大师',fx:'flame',desc:'烟火齐放 · 身边劈啪作响的火星',pal:{vest:'#ff7a1f',vest2:'#6a2a08',trim:'#ffe066',fx:'#ffb02e',fx2:'#ffe066',aura:'#ff7a1f',eye:'#ffe066',scarf:'#ff3b30'}},
 {name:'血狱修罗',fx:'blood',desc:'血狱缠身 · 血色煞气升腾',pal:{vest:'#ff1f3d',vest2:'#5a0810',trim:'#ffb0b8',fx:'#ff2d4d',fx2:'#ffd0d8',aura:'#ff2d4d',eye:'#ffd0d8',scarf:'#ff2d4d'}},
 {name:'星海鲲影',fx:'bubble',desc:'星海遨游 · 水泡与星辉同浮',pal:{vest:'#1f6a8a',vest2:'#0a2a44',trim:'#8ff2ff',fx:'#3fd0ff',fx2:'#d8fbff',aura:'#8ff2ff',eye:'#d8fbff',scarf:'#1f6a8a'}},
 {name:'创世神辉',fx:'gold',desc:'神辉普照 · 金白光粒环绕升腾',pal:{vest:'#ffe9a8',vest2:'#8a6a2a',trim:'#ffffff',fx:'#ffd166',fx2:'#8ff2ff',aura:'#ffd166',eye:'#ffffff',scarf:'#ffd166'}},
 {name:'金雷圣翼',fx:'thunder',desc:'金雷圣翼 · 电光环绕双拳',pal:{vest:'#c8a020',vest2:'#4a3808',trim:'#fff4c0',fx:'#ffe066',fx2:'#ffffff',aura:'#ffe066',eye:'#ffffff',scarf:'#ffe066'}},
 {name:'极光雪姬',fx:'ice',desc:'极光雪舞 · 冰晶微粒环绕飘散',pal:{vest:'#7dffd4',vest2:'#1a5a6a',trim:'#ffffff',fx:'#a8fff0',fx2:'#ffffff',aura:'#7dffd4',eye:'#ffffff',scarf:'#a8fff0'}},
 {name:'凤凰之羽',fx:'flame',desc:'凤凰涅槃 · 火羽缠绕升腾',pal:{vest:'#ff5a1a',vest2:'#6a1a00',trim:'#ffe066',fx:'#ff8a2a',fx2:'#ffe066',aura:'#ff7a1f',eye:'#ffe066',scarf:'#ffd166'}},
 {name:'星穹战神',fx:'star',desc:'星穹披挂 · 星屑环绕斧刃旋转',pal:{vest:'#a87fff',vest2:'#2a1060',trim:'#ffe9a8',fx:'#c8a8ff',fx2:'#ffe9a8',aura:'#c8a8ff',eye:'#ffe9a8',scarf:'#c8a8ff'}},
 {name:'幽冥之主',fx:'void',desc:'幽冥加冕 · 黑紫光粒环绕升腾',pal:{vest:'#2a1a5a',vest2:'#0a0618',trim:'#b48aff',fx:'#b48aff',fx2:'#8ff2ff',aura:'#8b5cff',eye:'#8ff2ff',scarf:'#5a2a9a'}},
 {name:'无我剑心',fx:'wind',desc:'无我之境 · 青色剑气流光环身',pal:{vest:'#7dffd4',vest2:'#0e4a44',trim:'#ffffff',fx:'#7dffd4',fx2:'#ffffff',aura:'#7dffd4',eye:'#ffffff',scarf:'#7dffd4'}}
];

/* 新角色第一套皮肤 */
SKINS_A.push(
 {name:'醉龙金袍',fx:'flame',desc:'金龙缠身 · 醉意化作金焰升腾',pal:{vest:'#ffd166',vest2:'#7a4a0a',trim:'#fff8e0',fx:'#ffd166',fx2:'#3bff9e',aura:'#ffd166',eye:'#fff8e0',scarf:'#ffd166'}},
 {name:'白虎战袍',fx:'gold',desc:'白虎神光 · 金白星屑环绕',pal:{vest:'#ffffff',vest2:'#8a8aa0',trim:'#b48aff',fx:'#ffffff',fx2:'#b48aff',aura:'#ffffff',eye:'#ffffff',scarf:'#b48aff'}},
 {name:'风王之息',fx:'wind',desc:'风王之翼 · 青色风刃绕体',pal:{vest:'#7dffd4',vest2:'#0e5a4a',trim:'#ffffff',fx:'#7dffd4',fx2:'#ffffff',aura:'#7dffd4',eye:'#ffffff',scarf:'#7dffd4'}},
 {name:'女王蜂',fx:'blood',desc:'蜂后之怒 · 血色毒雾升腾',pal:{vest:'#ff2d78',vest2:'#5a0a2a',trim:'#ffd166',fx:'#ff4d8d',fx2:'#ffd166',aura:'#ff2d78',eye:'#ffd166',scarf:'#ff2d78'}},
 {name:'炎狱王',fx:'flame',desc:'炎狱之王 · 熔火缠身',pal:{vest:'#ff5a1f',vest2:'#6a1a00',trim:'#ffe066',fx:'#ff7a1f',fx2:'#ffe066',aura:'#ff5a1f',eye:'#ffe066',scarf:'#ff3b30'}},
 {name:'山岳神',fx:'gold',desc:'山岳之神 · 金岩微粒环绕',pal:{vest:'#c8a020',vest2:'#4a3a08',trim:'#fff4c0',fx:'#ffd166',fx2:'#d8e8c0',aura:'#ffd166',eye:'#fff4c0',scarf:'#ffd166'}}
);
/* ===== 第二套皮肤（42 人各 1 款，特效全面升级） ===== */
const SKINS_B=[
 {name:'曜日龙拳',fx:'gold',desc:'曜日加身 · 金焰如日轮升腾',pal:{vest:'#ffb02e',vest2:'#7a3a05',trim:'#fffbe0',fx:'#ffd166',fx2:'#fffbe0',aura:'#ffb02e',eye:'#fffbe0',scarf:'#ff7a1f'}},
 {name:'雷帝紫电',fx:'thunder',desc:'雷帝降世 · 紫电如网缠身',pal:{vest:'#7a3aff',vest2:'#2a0e6a',trim:'#e8dcff',fx:'#b48aff',fx2:'#ffffff',aura:'#b48aff',eye:'#ffffff',scarf:'#b48aff'}},
 {name:'岚月剑心',fx:'wind',desc:'岚月交辉 · 青白剑气绕身',pal:{vest:'#3bd8c8',vest2:'#0c4a4a',trim:'#ffffff',fx:'#7dffd4',fx2:'#ffffff',aura:'#7dffd4',eye:'#ffffff',scarf:'#7dffd4'}},
 {name:'雪帝玄冰',fx:'ice',desc:'雪帝之威 · 冰晶暴雪环身',pal:{vest:'#bfe8ff',vest2:'#1a4a7a',trim:'#ffffff',fx:'#e8f8ff',fx2:'#ffffff',aura:'#bfe8ff',eye:'#ffffff',scarf:'#e8f8ff'}},
 {name:'彼岸樱',fx:'petal',desc:'彼岸花开 · 血色花瓣纷飞',pal:{vest:'#ff1f5a',vest2:'#4a0820',trim:'#ffe0e8',fx:'#ff4d7a',fx2:'#ffd0d8',aura:'#ff2d78',eye:'#ffe0e8',scarf:'#ff4d7a'}},
 {name:'玄铁金刚',fx:'gold',desc:'金刚不坏 · 金铁火星四溅',pal:{vest:'#d8a020',vest2:'#5a3a08',trim:'#fff8e0',fx:'#ffd166',fx2:'#fff8e0',aura:'#ffd166',eye:'#fff8e0',scarf:'#ffc23f'}},
 {name:'鸦羽夜幕',fx:'void',desc:'夜幕之翼 · 黑羽与紫雾齐飞',pal:{vest:'#22223a',vest2:'#08080f',trim:'#8b9cff',fx:'#8b9cff',fx2:'#c8d0ff',aura:'#5a6aaa',eye:'#c8d0ff',scarf:'#2a2a4a'}},
 {name:'天书神兽',fx:'star',desc:'天书启灵 · 金字符文环绕',pal:{vest:'#fff4d0',vest2:'#8a6a2a',trim:'#ffd166',fx:'#ffe9a8',fx2:'#ffffff',aura:'#ffe9a8',eye:'#ffffff',scarf:'#ffd166'}},
 {name:'炽焰锁魂',fx:'flame',desc:'锁魂烈焰 · 暗红火链拖尾',pal:{vest:'#ff3b1a',vest2:'#3a0a06',trim:'#ff9a3a',fx:'#ff5a1f',fx2:'#ffd166',aura:'#ff3b1a',eye:'#ffd166',scarf:'#ff5a1f'}},
 {name:'星海女神',fx:'star',desc:'星海加冕 · 万千星屑垂落',pal:{vest:'#e0d0ff',vest2:'#3a1a80',trim:'#ffffff',fx:'#ffffff',fx2:'#c8a8ff',aura:'#e0d0ff',eye:'#ffffff',scarf:'#c8a8ff'}},
 {name:'混沌神龙',fx:'gold',desc:'混沌龙气 · 金黑雷纹缠身',pal:{vest:'#ffe066',vest2:'#4a2a05',trim:'#ffffff',fx:'#ffd166',fx2:'#ffffff',aura:'#ffe066',eye:'#ffffff',scarf:'#ff5a1f'}},
 {name:'终焉龙皇',fx:'gold',desc:'终焉降临 · 金焰羽翼环身',pal:{vest:'#ffffff',vest2:'#8a6a2a',trim:'#ffe9a8',fx:'#fff2c8',fx2:'#ffe9a8',aura:'#ffffff',eye:'#ffffff',scarf:'#ffd166'}},
 {name:'丹青画卷',fx:'ink',desc:'画卷展开 · 墨龙游走周身',pal:{vest:'#2a2a36',vest2:'#0c0c12',trim:'#ffffff',fx:'#f0f0f8',fx2:'#ff5a5a',aura:'#c8c8d8',eye:'#ffffff',scarf:'#1a1a24'}},
 {name:'超磁暴',fx:'thunder',desc:'磁暴核心 · 电弧噼啪作响',pal:{vest:'#ff2d78',vest2:'#4a0a24',trim:'#8ff2ff',fx:'#ff4d8d',fx2:'#8ff2ff',aura:'#ff2d78',eye:'#8ff2ff',scarf:'#8ff2ff'}},
 {name:'霹雳战鼓',fx:'thunder',desc:'霹雳雷鼓 · 鼓点炸出雷花',pal:{vest:'#ffe066',vest2:'#5a3005',trim:'#ffd166',fx:'#fff06a',fx2:'#ffd166',aura:'#ffe066',eye:'#ffd166',scarf:'#ffd166'}},
 {name:'花神',fx:'petal',desc:'花神降世 · 花瓣如雨落下',pal:{vest:'#ffb0d0',vest2:'#5a2040',trim:'#ffffff',fx:'#ffd0e8',fx2:'#ffffff',aura:'#ffb0d0',eye:'#ffffff',scarf:'#ff9ecf'}},
 {name:'冰琉璃',fx:'ice',desc:'冰琉璃界 · 棱镜折射寒光',pal:{vest:'#e8fbff',vest2:'#2a6a8a',trim:'#ffffff',fx:'#ffffff',fx2:'#bfe8ff',aura:'#e8fbff',eye:'#ffffff',scarf:'#bfe8ff'}},
 {name:'阎王殿',fx:'gold',desc:'阎罗金印 · 金焰判词环绕',pal:{vest:'#8a1a2a',vest2:'#2a0810',trim:'#ffe066',fx:'#ffb02e',fx2:'#ffe066',aura:'#ffd166',eye:'#ffe066',scarf:'#ffd166'}},
 {name:'雾隐夜行',fx:'void',desc:'雾隐之术 · 紫雾缭绕不散',pal:{vest:'#2a1a4a',vest2:'#0e0818',trim:'#c8a8ff',fx:'#c8a8ff',fx2:'#e8dcff',aura:'#8b5cff',eye:'#ffffff',scarf:'#5a3a8a'}},
 {name:'地心熔岩',fx:'flame',desc:'地心熔流 · 岩浆火雨升腾',pal:{vest:'#ff6a1a',vest2:'#5a1400',trim:'#ffe066',fx:'#ff8a2a',fx2:'#ffe066',aura:'#ff5a1f',eye:'#ffe066',scarf:'#ff7a1f'}},
 {name:'海神怒涛',fx:'bubble',desc:'海神之怒 · 潮泡与水光环绕',pal:{vest:'#3fd0ff',vest2:'#0a2a5a',trim:'#e8fbff',fx:'#8ff2ff',fx2:'#ffffff',aura:'#3fd0ff',eye:'#ffffff',scarf:'#3fd0ff'}},
 {name:'天工开物',fx:'gold',desc:'天工造物 · 金齿轮光影流转',pal:{vest:'#ffe066',vest2:'#5a3a05',trim:'#fff8e0',fx:'#ffd166',fx2:'#fff8e0',aura:'#ffe066',eye:'#fff8e0',scarf:'#ffb02e'}},
 {name:'天命轮盘',fx:'star',desc:'天命轮转 · 星盘光粒旋绕',pal:{vest:'#ffd166',vest2:'#4a1a3a',trim:'#ffffff',fx:'#fff0b8',fx2:'#ffffff',aura:'#ffd166',eye:'#ffffff',scarf:'#ff4d8d'}},
 {name:'时之尽头',fx:'void',desc:'时之尽头 · 紫金时砂逆流',pal:{vest:'#6a4ac8',vest2:'#1a0e3a',trim:'#ffe066',fx:'#c8a8ff',fx2:'#ffe066',aura:'#8b5cff',eye:'#ffe066',scarf:'#6a4ab0'}},
 {name:'月神银华',fx:'star',desc:'月神之辉 · 银月星屑绕箭',pal:{vest:'#e8f0ff',vest2:'#2a3a7a',trim:'#ffffff',fx:'#ffffff',fx2:'#bfd0ff',aura:'#e8f0ff',eye:'#ffffff',scarf:'#bfd0ff'}},
 {name:'不落坚城',fx:'gold',desc:'不落坚城 · 金盾圣光护体',pal:{vest:'#ffe9a8',vest2:'#6a5a2a',trim:'#ffffff',fx:'#ffe066',fx2:'#ffffff',aura:'#ffe066',eye:'#ffffff',scarf:'#ffd166'}},
 {name:'烟火大师',fx:'flame',desc:'烟火齐鸣 · 火星四溅 ',pal:{vest:'#ffb02e',vest2:'#6a2a08',trim:'#fff0a8',fx:'#ff7a1f',fx2:'#fff0a8',aura:'#ffb02e',eye:'#fff0a8',scarf:'#ff3b30'}},
 {name:'血海修罗',fx:'blood',desc:'血海无涯 · 血色煞焰冲天',pal:{vest:'#c81030',vest2:'#3a0408',trim:'#ffd0d8',fx:'#ff2d4d',fx2:'#ffd0d8',aura:'#ff2d4d',eye:'#ffd0d8',scarf:'#ff2d4d'}},
 {name:'北冥之神',fx:'bubble',desc:'北冥之神 · 星海气泡环绕沉浮',pal:{vest:'#3fd0ff',vest2:'#0a2a4a',trim:'#e8fbff',fx:'#8ff2ff',fx2:'#ffffff',aura:'#8ff2ff',eye:'#ffffff',scarf:'#3fd0ff'}},
 {name:'万象神辉',fx:'gold',desc:'万象神辉 · 金白光羽漫天',pal:{vest:'#fffbe0',vest2:'#8a7a2a',trim:'#ffffff',fx:'#fff2c8',fx2:'#8ff2ff',aura:'#fff2c8',eye:'#ffffff',scarf:'#ffd166'}},
 {name:'雷帝战翼',fx:'thunder',desc:'雷帝战翼 · 金雷羽翼电蛇乱舞',pal:{vest:'#ffe066',vest2:'#4a3808',trim:'#ffffff',fx:'#ffe066',fx2:'#ffffff',aura:'#ffe066',eye:'#ffffff',scarf:'#ffe066'}},
 {name:'雪帝冰姬',fx:'ice',desc:'雪帝冰姬 · 冰晶风暴旋身',pal:{vest:'#e8fbff',vest2:'#1a5a6a',trim:'#ffffff',fx:'#ffffff',fx2:'#bfe8ff',aura:'#e8fbff',eye:'#ffffff',scarf:'#bfe8ff'}},
 {name:'朱雀火羽',fx:'flame',desc:'朱雀涅槃 · 火羽漫天升腾',pal:{vest:'#ff3b1a',vest2:'#5a0a00',trim:'#ffe066',fx:'#ff6a2a',fx2:'#ffe066',aura:'#ff3b1a',eye:'#ffe066',scarf:'#ffd166'}},
 {name:'星穹巨神',fx:'star',desc:'星穹巨神 · 星河绕斧旋转',pal:{vest:'#e0d0ff',vest2:'#2a1060',trim:'#ffe9a8',fx:'#ffffff',fx2:'#ffe9a8',aura:'#c8a8ff',eye:'#ffe9a8',scarf:'#c8a8ff'}},
 {name:'冥府之主',fx:'void',desc:'冥府之主 · 黑紫冥火绕身升腾',pal:{vest:'#3a1a7a',vest2:'#0a0418',trim:'#c8a8ff',fx:'#c8a8ff',fx2:'#8ff2ff',aura:'#8b5cff',eye:'#8ff2ff',scarf:'#6a3aba'}},
 {name:'剑神无我',fx:'wind',desc:'剑神之境 · 青白剑气流光绕体',pal:{vest:'#e8fff8',vest2:'#0e5a50',trim:'#ffffff',fx:'#a8fff0',fx2:'#ffffff',aura:'#7dffd4',eye:'#ffffff',scarf:'#7dffd4'}},
 {name:'醉龙帝',fx:'flame',desc:'醉龙帝君 · 金龙烈焰冲天',pal:{vest:'#ffd166',vest2:'#6a3a05',trim:'#ffffff',fx:'#ffd166',fx2:'#ff7a1f',aura:'#ffd166',eye:'#ffffff',scarf:'#ff7a1f'}},
 {name:'虎神降临',fx:'gold',desc:'虎神降临 · 金白雷纹环绕虎啸',pal:{vest:'#fff8e0',vest2:'#6a5a8a',trim:'#b48aff',fx:'#ffe066',fx2:'#b48aff',aura:'#ffe066',eye:'#ffffff',scarf:'#b48aff'}},
 {name:'风王',fx:'wind',desc:'风王领域 · 无数风刃绕身旋转',pal:{vest:'#a8fff0',vest2:'#0a5a4a',trim:'#ffffff',fx:'#a8fff0',fx2:'#ffffff',aura:'#7dffd4',eye:'#ffffff',scarf:'#7dffd4'}},
 {name:'毒蜂女王',fx:'blood',desc:'毒蜂女王 · 血色毒雾漫天',pal:{vest:'#ff2d78',vest2:'#4a0a2a',trim:'#ffd166',fx:'#ff2d78',fx2:'#ffd166',aura:'#ff2d78',eye:'#ffd166',scarf:'#ff2d78'}},
 {name:'炎狱罗刹',fx:'flame',desc:'炎狱罗刹 · 地狱业火缠身',pal:{vest:'#ff3b1a',vest2:'#4a0a00',trim:'#ffe066',fx:'#ff5a1f',fx2:'#ffe066',aura:'#ff3b1a',eye:'#ffe066',scarf:'#ff3b30'}},
 {name:'山岳之神',fx:'gold',desc:'山岳之神 · 金岩微粒与圣光环绕',pal:{vest:'#ffe066',vest2:'#4a3a08',trim:'#ffffff',fx:'#ffd166',fx2:'#d8e8c0',aura:'#ffe066',eye:'#ffffff',scarf:'#ffd166'}}
];
const SKINS=SKINS_A.map((s,i)=>[s,SKINS_B[i]]);

/* ===== 无双角色专属皮肤重制：高对比配色 + 强设计感（发色/服装/鞋靴/金属/特效全换） ===== */
const MYTHIC_SKINS={
 /* 创世神·许文磊 */
 10:[
  {name:'熔金烈阳',fx:'flame',desc:'神龙浴火 · 赤金神炎吞天',pal:{hair:'#ff5a1f',suit:'#4a1208',leg:'#2a0a05',vest:'#ff7a1f',vest2:'#8a2500',trim:'#ffe066',glove:'#ffb02e',boot:'#3a1206',head:'#2a0c06',eye:'#fff2b0',aura:'#ff6a1f',fx:'#ff5a1f',fx2:'#ffe066',scarf:'#ff3b30',metal:'#ffd166',arm:'#f0c8a0'}},
  {name:'星陨深渊',fx:'void',desc:'深渊星蚀 · 紫渊吞光暗雷环身',pal:{hair:'#8b5cff',suit:'#0c0a1e',leg:'#07061a',vest:'#3a1e7a',vest2:'#160a36',trim:'#8ff2ff',glove:'#b48aff',boot:'#0e0a24',head:'#0a0818',eye:'#8ff2ff',aura:'#8b5cff',fx:'#9d6bff',fx2:'#8ff2ff',scarf:'#3fd0ff',metal:'#c8b8ff',arm:'#d8ccf0'}},
  {name:'苍雷·龙皇',fx:'thunder',desc:'苍雷降世 · 紫电金鳞 雷龙啸天',pal:{hair:'#c8d4ff',suit:'#0e1436',leg:'#090d26',vest:'#2a3a8a',vest2:'#0c1236',trim:'#9fe8ff',glove:'#bcd6ff',boot:'#121a44',head:'#0a0e2a',eye:'#9ff2ff',aura:'#5f8cff',fx:'#5b7bff',fx2:'#9ff2ff',scarf:'#7fe3ff',metal:'#e0ecff',arm:'#e8c4a8',belt:'#0e1638'}}
 ],
 /* 完全体·许文磊 */
 11:[
  {name:'圣白龙皇',fx:'gold',desc:'纯白圣铠 · 金色神辉洒落',pal:{hair:'#ffffff',suit:'#f0f4ff',leg:'#d8e0f4',vest:'#fff8e0',vest2:'#c8a860',trim:'#ffd166',glove:'#ffffff',boot:'#e8ecf8',head:'#f4f6ff',eye:'#ffd166',aura:'#ffe9a8',fx:'#fff2c8',fx2:'#ffd166',scarf:'#ffd166',metal:'#fffbe0',arm:'#f8f0e0'}},
  {name:'暗狱血龙',fx:'blood',desc:'暗狱血纹 · 赤黑龙魂咆哮',pal:{hair:'#ff2d4d',suit:'#12060c',leg:'#0c0408',vest:'#5a0a18',vest2:'#24040a',trim:'#ff4d6d',glove:'#ff2d4d',boot:'#1a0810',head:'#0e0508',eye:'#ffd166',aura:'#ff2d4d',fx:'#ff2d4d',fx2:'#ffb0b8',scarf:'#8a0a1a',metal:'#ff8a9a',arm:'#c8b0b8'}},
  {name:'青岚·龙皇',fx:'wind',desc:'青岚御风 · 翠玉剑辉 龙啸九霄',pal:{hair:'#d8ffee',suit:'#0c2a22',leg:'#08201a',vest:'#1f8a6a',vest2:'#0a3a2c',trim:'#f2fff8',glove:'#c8ffe8',boot:'#0e3028',head:'#08201c',eye:'#a8fff0',aura:'#5fffc0',fx:'#5fffc0',fx2:'#f2fff8',scarf:'#7dffd4',metal:'#e8fff8',arm:'#f0d8c0'}}
 ],
 /* 神化·许文磊 */
 29:[
  {name:'创世·金辉',fx:'gold',desc:'创世神辉 · 万金神羽加冕',pal:{hair:'#fffbe0',suit:'#6a4a10',leg:'#3a2a08',vest:'#ffe066',vest2:'#a87a1a',trim:'#ffffff',glove:'#fff2c0',boot:'#5a3a0a',head:'#2a1c05',eye:'#ffffff',aura:'#ffd166',fx:'#ffd166',fx2:'#ffffff',scarf:'#ff7a1f',metal:'#fff8d8',arm:'#f4e8d8'}},
  {name:'星河·神域',fx:'star',desc:'星河神域 · 幽蓝星海环绕',pal:{hair:'#a8e0ff',suit:'#0c1436',leg:'#080e28',vest:'#2a4ac8',vest2:'#101a54',trim:'#8ff2ff',glove:'#d8e8ff',boot:'#101840',head:'#080c22',eye:'#8ff2ff',aura:'#5a8aff',fx:'#5a8aff',fx2:'#c8e8ff',scarf:'#7dffd4',metal:'#e0f0ff',arm:'#dce4f4'}},
  {name:'混沌·太初',fx:'void',desc:'混沌初开 · 紫金星渊 神魔同体',pal:{hair:'#d8c8ff',suit:'#140a2a',leg:'#0c0620',vest:'#4a2a9a',vest2:'#1c0e44',trim:'#ffd166',glove:'#e0d0ff',boot:'#180e38',head:'#0e0824',eye:'#ffd166',aura:'#a070ff',fx:'#a070ff',fx2:'#ffd166',scarf:'#c8a8ff',metal:'#fff2c0',arm:'#f0dcc8'}}
 ],
 /* 中国之龙·许文乐 */
 36:[
  {name:'金龙醉帝',fx:'gold',desc:'金龙醉帝 · 金袍赤焰 龙气冲天',pal:{hair:'#ffe066',suit:'#5a1a08',leg:'#3a1006',vest:'#ffd166',vest2:'#a8500a',trim:'#fff8e0',glove:'#ffe9a8',boot:'#4a1406',head:'#2a0e06',eye:'#fff8e0',aura:'#ffd166',fx:'#ffd166',fx2:'#ff6a1f',scarf:'#ff3b30',metal:'#fff0c8',arm:'#f2d8c0'}},
  {name:'紫雷醉龙',fx:'thunder',desc:'紫雷醉龙 · 玄紫雷袍 雷龙缠身',pal:{hair:'#c8a8ff',suit:'#1a1038',leg:'#100a24',vest:'#7a3aff',vest2:'#2e1668',trim:'#8ff2ff',glove:'#c8a8ff',boot:'#160e30',head:'#0e0a22',eye:'#8ff2ff',aura:'#8b5cff',fx:'#b48aff',fx2:'#8ff2ff',scarf:'#8b5cff',metal:'#d8ccff',arm:'#e8dcf0'}},
  {name:'青莲·醉龙',fx:'petal',desc:'青莲剑气 · 碧荷酒气 醉步生莲',pal:{hair:'#bff2d8',suit:'#0c2a22',leg:'#08201a',vest:'#2aa87a',vest2:'#0e4234',trim:'#ffe9a8',glove:'#d8ffe8',boot:'#0e3028',head:'#082420',eye:'#ffd166',aura:'#5fffb0',fx:'#5fffb0',fx2:'#ffd166',scarf:'#ff9ecb',metal:'#e8ffe8',arm:'#f2d6bc'}}
 ],
 /* 中国之虎·许乐 */
 37:[
  {name:'白虎神君',fx:'gold',desc:'白虎神君 · 银白圣虎 金辉加身',pal:{hair:'#ffffff',suit:'#f4f0e4',leg:'#e0d8c8',vest:'#fff8e8',vest2:'#b08a3a',trim:'#ffd166',glove:'#fff2c0',boot:'#e8dcc0',head:'#f4f0e4',eye:'#ffd166',aura:'#ffe066',fx:'#ffe066',fx2:'#ffffff',scarf:'#ffb02e',metal:'#fff8e0',arm:'#f4e0cc'}},
  {name:'玄夜魔虎',fx:'blood',desc:'玄夜魔虎 · 黑紫赤纹 魔虎噬夜',pal:{hair:'#2a1a2a',suit:'#140a14',leg:'#0c060c',vest:'#3a1030',vest2:'#1c0618',trim:'#ff2d78',glove:'#ff4d8d',boot:'#1a0a18',head:'#100812',eye:'#ff4d6d',aura:'#ff2d78',fx:'#ff2d78',fx2:'#b48aff',scarf:'#8b5cff',metal:'#ff9ab0',arm:'#d4c0c8'}},
  {name:'赤焰·虎尊',fx:'flame',desc:'赤焰虎尊 · 燎原虎爪 焰尾扫八荒',pal:{hair:'#ffe0c8',suit:'#2a0e08',leg:'#1c0806',vest:'#c8401a',vest2:'#4a1608',trim:'#ffe066',glove:'#ffd0a8',boot:'#3a1208',head:'#2a0e08',eye:'#fff2b0',aura:'#ff7a2a',fx:'#ff6a2a',fx2:'#ffe066',scarf:'#ffd166',metal:'#ffe9b0',arm:'#f4d2b0'}}
 ]
};
for(const k in MYTHIC_SKINS){SKINS[+k]=MYTHIC_SKINS[k];}

/* ===== 星璃奥义「银河倾泻」：预警 → 巨星坠落 ×3 ===== */
(function(){
const C=CHARS[9],S=C.sup;
S.arch='rain';S.hits=3;S.dmg=118;S.gap=30;S.hitTimes=[30,60,90];S.cinemaDur=126;S.noLaunch=true;
const F=()=>window.SFFX||null;
function skyStar(a,d,lead){const E=F();if(!E)return;
const tx=E.clamp(d.x,90,E.WORLD-90),y0=E.GROUND-430,y1=E.GROUND-52;
E.addMark(tx,a.pal.fx,lead+6);E.AU.sfx('warn');E.addTracer(tx,y0,tx,y1,a.pal.fx2);
for(let i=0;i<lead;i++){const k=i/lead;
E.addP({type:'meteor',x:tx+E.rnd(-6,6),y:y0+(y1-y0)*k,vx:0,vy:(y1-y0)/lead*.9,life:lead-i+3,max:lead+3,size:13,col:i%2?a.pal.fx:a.pal.fx2});
if(i%2===0)E.addP({type:'ember',x:tx+E.rnd(-26,26),y:y0+(y1-y0)*k,vx:E.rnd(-.5,.5),vy:E.rnd(1,3),life:18,max:18,size:E.rnd(1.6,3),col:a.pal.fx2});}}
function starBoom(a,d){const E=F();if(!E)return;
E.addRing(d.x,E.GROUND-10,'#fff',70);E.addRing(d.x,E.GROUND-10,a.pal.fx,120);
E.addPillar(d.x,a.pal.fx,54);E.addPillar(d.x,a.pal.fx2,26);
E.sparks(d.x,E.GROUND-46,a.pal.fx2,18,11);E.sparks(d.x,E.GROUND-20,'#fff',10,7);
E.addDust(d.x,E.GROUND,10);E.shake(11);E.G.flash=Math.max(E.G.flash,.22);E.G.flashColor=a.pal.fx;
E.AU.sfx('meteorfall');E.AU.sfx('quake');}
S.onTick=function(a,d,c){const E=F();if(!E)return;const t=c.t;
d.stun=99;d.stunType='hit';d.state='hit';d.hitLevel='mid';d.move=null;d.y=0;d.vy=0;d.vx=0;d.downPending=false;
if(t===6||t===36||t===66)skyStar(a,d,24);
if(t%2===0&&t<100)E.addP({type:'ember',x:d.x+E.rnd(-150,150),y:E.GROUND-E.rnd(180,380),vx:E.rnd(-.4,.4),vy:E.rnd(2.5,5.5),life:26,max:26,size:E.rnd(1.5,3.2),col:t%4?a.pal.fx:a.pal.fx2});
if(t===104){E.addRing(d.x,E.GROUND-70,'#fff',150);E.addRing(d.x,E.GROUND-70,a.pal.fx,200);E.addPillar(d.x,a.pal.fx,80);
E.G.flash=Math.max(E.G.flash,.35);E.G.flashColor=a.pal.fx;E.shake(14);E.AU.sfx('roar');}};
S.onHit=function(a,d){starBoom(a,d);};
})();

const BURNPAL={suit:'#2a2a33',arm:'#8a8a94',leg:'#22222a',vest:'#4a4a55',vest2:'#33333d',trim:'#9a9aa5',glove:'#6a6a75',boot:'#2a2a33',head:'#1c1c24',eye:'#ff5a5a',aura:'#6a6a75',fx:'#9a9aa5',fx2:'#6a6a75',hair:'#55555f',scarf:'#55555f',metal:'#8a8a94'};
const DIFFS=[
{name:'新手',interval:14,block:.55,aa:.5,chain:.62,aggr:.62,special:.42,super:.24,throw:.2,ex:.32,impact:.26,parry:.08,read:.3},
{name:'高手',interval:6,block:.88,aa:.85,chain:.94,aggr:.86,special:.68,super:.46,throw:.38,ex:.6,impact:.52,parry:.24,read:.6},
{name:'宗师',interval:2,block:.995,aa:.99,chain:1,aggr:.99,special:.92,super:.74,throw:.55,ex:.88,impact:.82,parry:.52,read:.95}];
const RANKS=[[0,'新手'],[300,'街头新星'],[800,'格斗家'],[1500,'烈拳大师'],[2500,'霓虹传说'],[4000,'屠龙者'],[6000,'真龙剑皇'],[9000,'觉醒纪元']];
const GAUNTLET=[0,4,12,7,2,13,3,8,14,5,6,15,16,17,18,19,20,21,22,24,25,26,1,27,28,30,31,32,33,34,35,38,39,40,41,36,37,LEGEND,BOSS,PERFECT];

/* ===== 乱数乱斗 · 突变规则 ===== */
const CHAOS_MODS=[
{id:'lowg',ic:'🌙',name:'月引力',desc:'重力 -40%，空中连段更容易',set:{grav:.6}},
{id:'glass',ic:'💥',name:'玻璃大炮',desc:'双方伤害 +60%',set:{dmg:1.6}},
{id:'vamp',ic:'🩸',name:'嗜血',desc:'命中回复 20% 伤害',set:{vamp:.2}},
{id:'meter',ic:'⚡',name:'气涌',desc:'奥义蓄积 ×2.5',set:{meter:2.5}},
{id:'giant',ic:'🗿',name:'巨化',desc:'体型 +25%，体力 +25%',set:{scale:1.25,hp:1.25}},
{id:'tiny',ic:'🐜',name:'微缩',desc:'体型 -20%，移速 +35%',set:{scale:.8,speed:1.35}},
{id:'just',ic:'🛡',name:'明镜',desc:'精准防御窗口 ×2',set:{just:2}},
{id:'super',ic:'🌟',name:'满气开局',desc:'每回合奥义槽全满',set:{superstart:1}},
{id:'noproj',ic:'🚫',name:'禁弹',desc:'禁用飞行道具，斗气回复 ×2',set:{noproj:1,dregen:2}},
{id:'turbo',ic:'⏩',name:'疾速',desc:'移速 +25%，重力 +15%',set:{speed:1.25,grav:1.15}},
{id:'iron',ic:'🧱',name:'铁壁',desc:'双方受伤 -35%，回合更久',set:{dmg:.65}},
{id:'rich',ic:'💠',name:'斗气洪流',desc:'斗气回复 ×3',set:{dregen:3}}];

const ACHS=[
{id:'first',ic:'🥊',name:'初阵告捷',desc:'赢得第一场对战'},
{id:'combo10',ic:'🔥',name:'十连烈拳',desc:'单次连击达到 10 HITS'},
{id:'combo15',ic:'☄️',name:'十五连极',desc:'单次连击达到 15 HITS'},
{id:'counter5',ic:'⚡',name:'破招专家',desc:'一场比赛触发 5 次 COUNTER'},
{id:'perfect',ic:'💎',name:'无伤神话',desc:'以 PERFECT 赢下一回合'},
{id:'superfin',ic:'🌟',name:'奥义终结',desc:'用超必杀奥义完成 K.O.'},
{id:'burnwin',ic:'🩸',name:'力竭反杀',desc:'在 BURNOUT 状态下获胜'},
{id:'slayer',ic:'🐉',name:'屠龙勇士',desc:'击败创世神·许文磊'},
 {id:'gauntlet',ic:'👑',name:'闯关之王',desc:'通关连战闯关全部 '+GAUNTLET.length+' 关'},
 {id:'teamwin',ic:'🛡️',name:'团队之魂',desc:'赢得一场 3v3 组队赛'},
 {id:'allchars',ic:'🎭',name:'全员集结',desc:'使用全部 '+CHARS.length+' 位斗士出战'},
 {id:'newblood',ic:'🆕',name:'觉醒世代',desc:'使用全部 '+NEWCHARS.length+' 位新世代斗士出战'},
 {id:'sixnew',ic:'🌠',name:'六星降临',desc:'使用全部 6 位 VER9 新斗士出战'},
 {id:'legendwin',ic:'⏳',name:'时渊之主',desc:'使用传说级·时渊赢得对战'},
{id:'godhand',ic:'✨',name:'神之一手',desc:'在宗师难度下获胜'},
{id:'throw10',ic:'🤼',name:'摔投大师',desc:'累计成功投技 10 次'},
{id:'wins20',ic:'🏆',name:'街头传奇',desc:'累计胜场达到 20'},
{id:'points3000',ic:'💠',name:'霓虹之巅',desc:'段位积分达到 3000'},
{id:'trueking',ic:'👑',name:'真龙加冕',desc:'使用完全体·许文磊赢得对战'},
{id:'genesisfin',ic:'🐲',name:'创世终焉',desc:'用真奥义·龙皇天临完成 K.O.'},
{id:'just10',ic:'🛡',name:'铜墙铁壁',desc:'累计触发 10 次精准防御'},
{id:'pjust5',ic:'🌠',name:'明镜止水',desc:'累计触发 5 次 PERFECT JUST'},
{id:'parry20',ic:'🥋',name:'架招宗师',desc:'累计成功架招 20 次'},
{id:'route50',ic:'🔗',name:'连携编织者',desc:'累计打出 50 次连携终结'},
{id:'wave10',ic:'🌊',name:'十波不倒',desc:'无尽生存达成 10 波'},
{id:'wave20',ic:'🌀',name:'二十波传说',desc:'无尽生存达成 20 波'},
{id:'ta15',ic:'⏱️',name:'疾风十五',desc:'限时速攻单场击败 15 人'},
{id:'chaoswin',ic:'🎲',name:'乱数主宰',desc:'赢得一场乱数乱斗'},
{id:'tourney8',ic:'🏆',name:'八强登顶',desc:'赢得 8 人锦标赛冠军'},
{id:'tourney16',ic:'👑',name:'十六人王者',desc:'赢得 16 人锦标赛冠军'},
{id:'tourflawless',ic:'💠',name:'全程无失局',desc:'一局未失夺得锦标赛冠军'},
{id:'tourgod',ic:'🐲',name:'龙皇级冠军',desc:'在宗师难度下夺得锦标赛冠军'},
{id:'tour3',ic:'🎖️',name:'三连冠',desc:'累计 3 次锦标赛冠军'},
  {id:'explorer',ic:'🗺️',name:'地图巡礼',desc:'在全部地图对战过'},
 {id:'v10six',ic:'🌌',name:'十代降临',desc:'使用全部 6 位 VER10 新斗士出战'},
 {id:'epicwin',ic:'🌀',name:'史诗之证',desc:'使用史诗级斗士赢得对战'},
 {id:'divineunlock',ic:'🔱',name:'神格觉醒',desc:'解锁隐藏的无双级·神化许文磊'},
 {id:'divinewin',ic:'✨',name:'万象归一',desc:'使用神化·许文磊赢得对战'},
 {id:'v11six',ic:'🎇',name:'群英降临',desc:'使用全部 6 位 VER11 新斗士出战'},
 {id:'swiss32',ic:'🏅',name:'瑞士轮之王',desc:'赢得 32 人瑞士轮锦标赛冠军'},
 {id:'skinwin',ic:'👗',name:'盛装登场',desc:'穿着皮肤赢得一场对战'},
 {id:'v12six',ic:'🐉',name:'龙虎风云',desc:'使用全部 6 位 VER12 新斗士出战'},
 {id:'majorchamp',ic:'🏆',name:'Major 冠军',desc:'赢得 32 人 Major 淘汰赛冠军'},
 {id:'kofclear',ic:'👊',name:'拳皇之路',desc:'通关 3v3 闯关并击败最终 BOSS'},
 {id:'teamchamp',ic:'🛡',name:'铁三角',desc:'赢得 3v3 锦标赛冠军'}];
/* ===== VER16：醉龙·许文乐 新技能「醉龙·吞江」（两酒解锁） ===== */
CHARS[36].mv.wineO={dmg:78,startup:14,active:6,recovery:22,special:true,cost:100,box:[16,96,-112,-34],lunge:[3,16,14],armor:[2,18],knockdown:true,hitstop:10,shake:7,push:9,hs:28,bs:16,level:'mid',sfx:'hitH'};
/* ===== VER13：接入 cr7.js（C.Ronaldo） ===== */
if(typeof CR7_CHAR!=='undefined'){
 CHARS.push(CR7_CHAR);const _CR7I=CHARS.length-1;
 TIER_OF.push('mythic');
 SKINS[_CR7I]=CR7_SKINS;
 ROSTER_ORDER.splice(ROSTER_ORDER.indexOf(10),0,_CR7I);
 NEWCHARS.push(_CR7I);
 ACHS.push({id:'siu',ic:'⚽',name:'SIUUU!',desc:'使用 C.Ronaldo 完成一次「Siuuu! 信仰之跃」'},{id:'goat',ic:'🐐',name:'GOAT·足球之王',desc:'使用 C.Ronaldo 赢得一场对战'},{id:'cr7ult',ic:'🏆',name:'世界进球先生',desc:'用隐藏奥义「世界进球先生」命中对手'});
}
const V13CHARS=(typeof CR7_CHAR!=='undefined')?[CHARS.length-1]:[];
/* ===== VER14：接入 wenlei.js（龙的传人-许文磊 · 无双级） ===== */
if(typeof WL_CHAR!=='undefined'){
 CHARS.push(WL_CHAR);const _WLI=CHARS.length-1;
 TIER_OF.push('mythic');
 SKINS[_WLI]=WL_SKINS;
 ROSTER_ORDER.splice(ROSTER_ORDER.indexOf(10),0,_WLI);
 NEWCHARS.push(_WLI);
 ACHS.push(
  {id:'wlwin',ic:'🐉',name:'龙的传人',desc:'使用 龙的传人-许文磊 赢得一场对战'},
  {id:'wlwake',ic:'🔥',name:'真龙觉醒',desc:'触发一次「真龙觉醒」（龙魂满 100）'},
  {id:'wlcombo',ic:'👊',name:'游龙三式',desc:'用 游龙探爪→游龙摆尾→游龙出海 完整打完一套'},
  {id:'wlsuper',ic:'🌊',name:'龙腾四海',desc:'用奥义「龙腾四海」完成 K.O.'}
 );
}
const V14CHARS=(typeof WL_CHAR!=='undefined')?[CHARS.length-1]:[];
/* ===== VER16：接入 tiance.js（天可汗-李世民 · 传说级） ===== */
if(typeof TIANCE_CHAR!=='undefined'){
	CHARS.push(TIANCE_CHAR);const _TII=CHARS.length-1;
	TIER_OF.push('legend');
	SKINS[_TII]=TIANCE_SKINS;
	ROSTER_ORDER.splice(ROSTER_ORDER.indexOf(10),0,_TII);
	NEWCHARS.push(_TII);
	ACHS.push(
		{id:'tiancewin',ic:'👑',name:'天可汗',desc:'使用 天可汗-李世民 赢得一场对战'},
		{id:'tiancecharge',ic:'🐎',name:'玄甲冲锋',desc:'用满层玄甲军令触发一次玄甲军冲锋'},
		{id:'tiancesuper',ic:'🌄',name:'万国来朝',desc:'用奥义「天可汗·万国来朝」完成 K.O.'}
	);
}
const V16CHARS=(typeof TIANCE_CHAR!=='undefined')?[CHARS.length-1]:[];
