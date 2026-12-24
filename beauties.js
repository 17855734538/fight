/* ============================================================
   beauties.js —— VER 17.0 · 群芳再临
   ① 绯樱 / 星璃 / 青藤 / 潮 / 弦月 / 冷月：专属 2.5D 漫画建模、身形与皮肤重制
   ② 六人专属机制强化：千樱印 / 星轨十二宫 / 万藤花牢 / 朔望潮汐 / 月相朔望 / 霜华冰晶
   ③ CR7 皇马罗、曼联罗皮肤；龙的传人·许文磊 皇帝 / 帝国元帅皮肤
   ④ 新角色「姝」：珍品 / 御姐 / 黑丝 / 夜蔷薇契约
   本文件在 data.js 之后、engine.js 之前载入：先补全角色与皮肤数据，
   再由 engine.js 调用 galKitOf / galDrawFighter / galUpdateFighter 等钩子。
   ============================================================ */

/* ================= 稀有度：新增「珍品」 ================= */
(function(){
 if(typeof TIER_INFO!=='undefined'){
  TIER_INFO.treasure={name:'珍品',en:'EX',col:'#ff7ab8'};
 }
})();

/* ================= 六位女主角数据强化 ================= */
(function(){
 const C=CHARS;
 /* —— 绯樱：千樱印 —— */
 Object.assign(C[4],{female:true,hp:970,walk:4.25,jump:-17.1,grav:.83,stats:[3.2,5,3.1,4.4],galLook:'hiou'});
 Object.assign(C[4].u,{shape:'petal',name:'樱吹雪',spd:6.9,dmg:56,wavy:true});
 Object.assign(C[4].ex,{hits:4,dmg:31,wavy:true,pattern:'spiral',name:'EX·樱岚乱舞'});
 Object.assign(C[4].o,{kind:'teleport',name:'花蝶乱舞',dmg:116});
 Object.assign(C[4].sup,{arch:'storm',name:'奥义·千本樱葬',hits:9,dmg:29,gap:4});
 Object.assign(C[4].passive||(C[4].passive={}),{name:'千樱印',dmgMul:1.05,defMul:.95,meterMul:1.14,dregen:.37});
 Object.assign(C[4].sig,{route:'连携·千本樱',quake:'千本樱落',dashlp:'疾樱·花吹雪'});
 Object.assign(C[4].mech||(C[4].mech={}),{id:'sakura',name:'千樱印',max:3,desc:'每次命中刻下 1 枚花印（最多 3 枚）。花印满 3 时绽放「千本樱」：追加 30% 伤害、束缚对手并回复自身 5 点体力。樱吹雪分裂为四枚追踪花瓣；EX·樱岚乱舞再分裂三枚花瓣；花蝶乱舞释放六只追踪花蝶。'});
 Object.assign(C[4].mv,{lp:{pose:'jab',startup:3,dmg:40},mk:{dmg:62,startup:5},hk:{dmg:104,pose:'slash'},cmd:{dmg:90,pose:'slash',startup:9},ex:{hits:4,dmg:31,wavy:true,pattern:'spiral',pose:'slash'},o:{pose:'slash',dmg:116,teleport:true,invuln:10}});
 Object.assign(C[4].ex,{hits:4,dmg:31,wavy:true,pattern:'spiral'});

 /* —— 星璃：星轨十二宫 —— */
 Object.assign(C[9],{hp:980,walk:3.85,jump:-16.8,grav:.81,dash:12.6,stats:[3.4,4.2,3.1,5],galLook:'seiri'});
 Object.assign(C[9].u,{shape:'star',name:'双星坠',spd:7.6,dmg:38,hits:2,pattern:'twin',arc:true});
 Object.assign(C[9].ex,{hits:5,dmg:28,arc:true,pattern:'fan',name:'EX·十二宫星雨'});
 Object.assign(C[9].o,{kind:'rise',name:'星屑爆发',dmg:118});
 Object.assign(C[9].sup,{arch:'rain',name:'奥义·银河倾泻',hits:7,dmg:40,gap:8});
 Object.assign(C[9].passive||(C[9].passive={}),{name:'星轨十二宫',dmgMul:1.05,defMul:.94,meterMul:1.18,dregen:.36});
 Object.assign(C[9].sig,{route:'连携·银河',cmd:'星辉·贯星',aa:'星屑升',dashlp:'疾星·流星'});
 Object.assign(C[9].mech||(C[9].mech={}),{id:'astrolabe',name:'星轨十二宫',max:3,desc:'每次命中积 1 点星轨（最多 3 点）。星轨满盈时，下一记技能 / EX / 星屑爆发获得「十二宫」强化：伤害 +28%、范围扩大，并召唤五颗追踪星屑。双星坠与EX命中分裂更多追踪星，星屑爆发追加星雨。'});
 Object.assign(C[9].mv,{lp:{startup:3,dmg:42},mk:{startup:5,dmg:66},hk:{dmg:102},cmd:{dmg:100,startup:9},aa:{dmg:104,invuln:14},ex:{hits:5,dmg:28,pattern:'fan'}});

 /* —— 青藤：万藤花牢 —— */
 Object.assign(C[15],{hp:1000,walk:3.95,jump:-16.8,grav:.83,stats:[3.2,4.6,3.8,4.5],galLook:'qingteng'});
 Object.assign(C[15].u,{shape:'seed',name:'藤种弹',spd:8.2,dmg:54,root:1});
 Object.assign(C[15].ex,{hits:4,dmg:34,pattern:'fan',shape:'seed',root:1,name:'EX·万藤华盖'});
 Object.assign(C[15].o,{kind:'rise',name:'荆棘升腾',dmg:118,root:2});
 Object.assign(C[15].sup,{arch:'bloom',name:'奥义·万藤绞界',hits:7,dmg:43,gap:7});
 Object.assign(C[15].passive||(C[15].passive={}),{name:'万藤花牢',dmgMul:1.05,defMul:.93,meterMul:1.12,dregen:.38});
 Object.assign(C[15].sig,{route:'连携·华盖',cmd:'藤鞭·缚',aa:'荆棘·升莲',dashlp:'疾藤·缠丝'});
 Object.assign(C[15].mech||(C[15].mech={}),{id:'root',name:'万藤·花牢',max:3,desc:'藤系命中叠加缠绕；满 3 层禁足 90 帧并种下「万藤花牢」：花牢每 24 帧以荆棘反噬被禁足的敌人（10 点伤害）并为青藤回复 2 点体力。对手被禁足时，青藤所有伤害 +12%；升腾直接追加 2 层缠绕。'});
 Object.assign(C[15].mv,{lp:{startup:3,dmg:38},mk:{startup:5,dmg:64},hk:{dmg:98},cmd:{dmg:92,startup:9},aa:{dmg:100,invuln:14},ex:{hits:4,dmg:34,pattern:'fan'}});

 /* —— 潮：朔望潮汐 —— */
 Object.assign(C[20],{hp:1020,walk:3.95,jump:-16.7,grav:.85,dash:12,stats:[3.6,4.3,4.1,4.6],galLook:'chao'});
 Object.assign(C[20].u,{shape:'wave',name:'潮涌波刃',spd:8.2,dmg:56,wavy:true});
 Object.assign(C[20].ex,{hits:3,dmg:34,pattern:'wall',shape:'wave',name:'EX·三叉潮涌'});
 Object.assign(C[20].o,{kind:'spin',name:'怒潮·海旋',dmg:122,armor:true});
 Object.assign(C[20].sup,{arch:'tide',name:'奥义·沧溟覆海',hits:6,dmg:45,gap:7});
 Object.assign(C[20].passive||(C[20].passive={}),{name:'朔望潮汐',dmgMul:1.08,defMul:.94,meterMul:1.12,dregen:.36});
 Object.assign(C[20].sig,{route:'连携·朔望',quake:'海啸震',dashlp:'疾潮·逐浪'});
 Object.assign(C[20].mech||(C[20].mech={}),{id:'tide',name:'朔望潮汐',max:3,desc:'每 6 秒在涨潮 / 退潮之间切换。涨潮：全部伤害 +20%、弹道 +30% 并在命中时追加 22% 潮击；退潮：移速 +25%、后撤步无敌 +10 帧、受到的伤害 -6% 且命中回复 8 点体力。每次命中积蓄 1 点潮涌，满 3 点时下一记技能进化为「沧溟·朔望」：伤害 +25%、范围扩大并追加海啸爆发。'});
 Object.assign(C[20].mv,{lp:{startup:3,dmg:40},mk:{startup:5,dmg:64},hk:{dmg:104},cmd:{dmg:92,startup:9},aa:{dmg:100,invuln:12},ex:{hits:3,dmg:34,pattern:'wall',shape:'wave'},o:{dmg:122,kin:'spin'}});

 /* —— 弦月：月相·朔望 —— */
 Object.assign(C[24],{hp:980,walk:4.1,jump:-16.9,grav:.83,dash:12.6,stats:[3.6,4.8,3.1,5],galLook:'xianyue'});
 Object.assign(C[24].u,{shape:'arrow',name:'月华矢',spd:11.5,dmg:54});
 Object.assign(C[24].ex,{hits:4,dmg:32,pattern:'fan',shape:'arrow',name:'EX·月雨三连'});
 Object.assign(C[24].o,{kind:'teleport',name:'月步·流星坠',dmg:116,invuln:12});
 Object.assign(C[24].sup,{arch:'barrage',name:'奥义·月华千箭',hits:10,dmg:27,gap:4});
 Object.assign(C[24].passive||(C[24].passive={}),{name:'月相·朔望',dmgMul:1.05,defMul:.94,meterMul:1.12,dregen:.36});
 Object.assign(C[24].sig,{route:'连携·朔望',quake:'月蚀震'});
 Object.assign(C[24].mech||(C[24].mech={}),{id:'moon',name:'月相·满月箭',max:3,desc:'每第三支箭化为「满月箭」：体积 +50%、伤害 +32%、三段贯穿并在命中处爆裂出三支追踪月牙。被月华命中的敌人会留下 4 秒「月蚀印记」，弦月对其伤害 +10%；奥义月华千箭全程享受月蚀增伤。'});
 Object.assign(C[24].mv,{lp:{startup:3,dmg:36},mk:{startup:5,dmg:60},hk:{dmg:94},cmd:{dmg:86,startup:8},aa:{dmg:94,invuln:12},ex:{hits:4,dmg:32,pattern:'fan'}});

 /* —— 冷月：霜华·冰晶绽放 —— */
 Object.assign(C[31],{hp:1020,walk:4.1,jump:-16.8,grav:.84,dash:12.6,stats:[4,4.7,3.4,4.6],galLook:'frostmoon'});
 Object.assign(C[31].u,{shape:'feather',name:'霜月刃',spd:9.4,dmg:56});
 Object.assign(C[31].ex,{hits:4,dmg:36,pattern:'fan',shape:'feather',name:'EX·霜华四片'});
 Object.assign(C[31].o,{kind:'drush',name:'冷月·霜闪',dmg:124,armor:true});
 Object.assign(C[31].sup,{arch:'field',name:'奥义·霜月冰界',hits:7,dmg:40,gap:6});
 Object.assign(C[31].passive||(C[31].passive={}),{name:'霜华·冰晶绽放',dmgMul:1.06,defMul:.93,meterMul:1.12,dregen:.36});
 Object.assign(C[31].sig,{route:'连携·冰晶',quake:'冰封震'});
 Object.assign(C[31].mech||(C[31].mech={}),{id:'frost',name:'霜华·冰晶绽放',max:5,desc:'命中叠加寒霜并令对手减速；叠满 5 层瞬间冻结并绽放冰晶：冻结延长至 56 帧、回复 8 点体力、获得 18 点奥义，召唤两枚追踪冰晶并追加冰爆伤害。对冰冻或 3 层以上寒霜的对手，冷月伤害 +14%。'});
 Object.assign(C[31].mv,{lp:{startup:3,dmg:38},mk:{startup:5,dmg:64},hk:{dmg:102},cmd:{dmg:92,startup:9},aa:{dmg:94,invuln:12},ex:{hits:4,dmg:36,pattern:'fan'}});
 /* 让六位女主角拥有健康自然的肤色与更干净的底色 */
 Object.assign(C[4].pal,{arm:'#f4cdb8',head:'#28101c'});
 Object.assign(C[9].pal,{arm:'#f4d6d2',head:'#f4dce8',hair:'#dab4ff'});
 Object.assign(C[15].pal,{arm:'#f3d5bd',head:'#10241b',hair:'#3ad58c',vest:'#2fc27f',trim:'#d6ffe9'});
 Object.assign(C[20].pal,{arm:'#f3d6c8',head:'#f0e0d8',hair:'#86def0'});
 Object.assign(C[24].pal,{arm:'#f4dfd0',head:'#10142a'});
 Object.assign(C[31].pal,{arm:'#f5ded0',head:'#0c1826'});
})();

/* ================= 六位女主角皮肤重制（各 3 套） ================= */
(function(){
 const bp=(i,o)=>Object.assign({},CHARS[i].pal,o);
 SKINS[4]=[
  {name:'夜樱蝶',fx:'petal',desc:'夜樱蝶舞 · 粉黛和服与追踪花蝶',pal:bp(4,{hair:'#ff8fc2',arm:'#f5d0bc',suit:'#2b0e1e',vest:'#ff5c9e',vest2:'#8f1f4e',trim:'#ffd8ea',glove:'#ff9bc4',boot:'#551630',head:'#3a1228',eye:'#ffd1e8',aura:'#ff8ab8',fx:'#ff6ca8',fx2:'#ffe3f1',scarf:'#ff9ecf',metal:'#ffe4f0'})},
  {name:'彼岸樱',fx:'blood',desc:'彼岸花开 · 赤焰花魁与血色花瓣',pal:bp(4,{hair:'#f4e6ec',arm:'#f6d6c4',suit:'#2a0714',vest:'#e8144a',vest2:'#660922',trim:'#ffd0d8',glove:'#ff3b6b',boot:'#4a0a1e',head:'#260812',eye:'#ffe0e8',aura:'#ff2d5a',fx:'#ff2d5a',fx2:'#ffd6de',scarf:'#ff4d7a',metal:'#ffd6e0'})},
  {name:'白樱·神乐舞',fx:'gold',desc:'白樱神乐 · 金铃巫女与黄金开场',pal:bp(4,{hair:'#ffe0ec',arm:'#f8dccf',suit:'#3a2030',vest:'#fff5fa',vest2:'#e3a4be',trim:'#ffd166',glove:'#fff0f5',boot:'#b14a70',head:'#3a1f2e',eye:'#ffd166',aura:'#ffe0ec',fx:'#ffd0e6',fx2:'#ffe9a8',scarf:'#ffd166',metal:'#fff2c0'})}
 ];
 SKINS[9]=[
  {name:'银河星辉',fx:'star',desc:'银河披身 · 星屑如瀑垂落',pal:bp(9,{hair:'#d8b0ff',arm:'#f2d8e8',suit:'#141030',vest:'#7a4fe8',vest2:'#2a1668',trim:'#ffe9a8',glove:'#bca6ff',boot:'#2a1a5a',head:'#1a103e',eye:'#ffe9a8',aura:'#b48aff',fx:'#a87fff',fx2:'#ffe9a8',scarf:'#c8a8ff',metal:'#fff2c8'})},
  {name:'星海女神',fx:'ice',desc:'星海加冕 · 银蓝星霜与冰晶护佑',pal:bp(9,{hair:'#fff0ff',arm:'#f2d8e8',suit:'#2a1245',vest:'#e9d8ff',vest2:'#6a3ac8',trim:'#ffffff',glove:'#ffffff',boot:'#3a2468',head:'#2a123f',eye:'#ffe9a8',aura:'#e8d4ff',fx:'#d8f4ff',fx2:'#ffffff',scarf:'#c8a8ff',metal:'#fff2c8'})},
  {name:'星界·辉夜',fx:'thunder',desc:'星界辉夜 · 金蓝星轨与落雷',pal:bp(9,{hair:'#bfe8ff',arm:'#f0d8dc',suit:'#0e1234',vest:'#263c9e',vest2:'#141a52',trim:'#ffe066',glove:'#b8d8ff',boot:'#10173e',head:'#090c28',eye:'#8ff2ff',aura:'#7fa8ff',fx:'#7faeff',fx2:'#ffe9a8',scarf:'#9fdcff',metal:'#f5e8c8',outfit:'starknight'})}
 ];
 SKINS[15]=[
  {name:'花神之息',fx:'petal',desc:'花神祝福 · 翡翠藤蔓与花瓣',pal:bp(15,{hair:'#3be59a',arm:'#f0d4bc',suit:'#0e2a1e',vest:'#37d486',vest2:'#125238',trim:'#d8ffe8',glove:'#a8ffd0',boot:'#19503a',head:'#10241b',eye:'#ffe0f0',aura:'#5affb0',fx:'#68ffb0',fx2:'#ffe0f0',scarf:'#ff9ecf',metal:'#d8ffe8'})},
  {name:'花神',fx:'star',desc:'花神降世 · 白纱绿藤与星屑护佑',pal:bp(15,{hair:'#c8ffe0',arm:'#f6dccc',suit:'#183a2c',vest:'#bff5d6',vest2:'#4fae86',trim:'#fff2c0',glove:'#ffffff',boot:'#28664e',head:'#16342b',eye:'#ffd1e2',aura:'#ffd0e8',fx:'#ffd0e8',fx2:'#ffffff',scarf:'#ffd8e8',metal:'#fff2c8'})},
  {name:'荆棘·女王',fx:'blood',desc:'荆棘女王 · 玄夜血藤与荆棘噬血',pal:bp(15,{hair:'#ff7a96',arm:'#f2ceb4',suit:'#230b17',vest:'#8a1438',vest2:'#143a2a',trim:'#ffd166',glove:'#b61c45',boot:'#3f0e20',head:'#1e0a13',eye:'#ffe066',aura:'#ff2d5a',fx:'#ff4970',fx2:'#a8ffd0',scarf:'#2bbd6a',metal:'#ffe9a8',outfit:'thornqueen'})}
 ];
 SKINS[20]=[
  {name:'深海潮汐',fx:'bubble',desc:'深海之歌 · 青蓝海战服与潮光',pal:bp(20,{hair:'#66dff2',arm:'#f0ded8',suit:'#081a2c',vest:'#1f8ad9',vest2:'#0b3f72',trim:'#d8fbff',glove:'#58d2f2',boot:'#0e3048',head:'#0a1d30',eye:'#8ff2ff',aura:'#3fd0ff',fx:'#3fd0ff',fx2:'#d8fbff',scarf:'#1f8ad9',metal:'#e8fbff'})},
  {name:'海神怒涛',fx:'star',desc:'海神之怒 · 金冠海后与珍珠星辉',pal:bp(20,{hair:'#d8fbff',arm:'#f2decf',suit:'#07162a',vest:'#2b6bd9',vest2:'#0d2b63',trim:'#ffe9a8',glove:'#a8e8ff',boot:'#0a2242',head:'#07162a',eye:'#ffe9a8',aura:'#7fe8ff',fx:'#6fe0ff',fx2:'#ffffff',scarf:'#3fd0ff',metal:'#fff2c8'})},
  {name:'汐月·人鱼',fx:'gold',desc:'汐月人鱼 · 月白纱鳍与黄金开场',pal:bp(20,{hair:'#f2f0ff',arm:'#f4dfd6',suit:'#15324a',vest:'#c8f4f0',vest2:'#3a8aa8',trim:'#ffe9a8',glove:'#e8ffff',boot:'#2c6480',head:'#0e2638',eye:'#6fe8ff',aura:'#a8f4ff',fx:'#b8fbff',fx2:'#ffe9a8',scarf:'#8fe8ff',metal:'#fff8e0',outfit:'mermaid'})}
 ];
 SKINS[24]=[
  {name:'银月神射',fx:'star',desc:'银月加护 · 银发月弓与月华星屑',pal:bp(24,{hair:'#e8ecff',arm:'#f4e2d4',suit:'#141a2e',vest:'#4a5aa8',vest2:'#232b66',trim:'#ffe9a8',glove:'#596a9c',boot:'#1a2038',head:'#10142a',eye:'#ffd166',aura:'#ffe9a8',fx:'#ffe07a',fx2:'#bcd0ff',scarf:'#4a5aa8',metal:'#dfe6ff'})},
  {name:'月神银华',fx:'ice',desc:'月神之辉 · 银白月神弓与霜辉',pal:bp(24,{hair:'#fff8e8',arm:'#f6e4d8',suit:'#1a2148',vest:'#e8f0ff',vest2:'#5568b8',trim:'#ffffff',glove:'#bcd0ff',boot:'#2a3568',head:'#111632',eye:'#bfd8ff',aura:'#e8f0ff',fx:'#d8f0ff',fx2:'#ffffff',scarf:'#bfd0ff',metal:'#fff8e0'})},
  {name:'月蚀·黑弓',fx:'blood',desc:'月蚀黑弓 · 玄紫魔月与血色箭雨',pal:bp(24,{hair:'#8c76ff',arm:'#f2d7d4',suit:'#140b1e',vest:'#3a1458',vest2:'#09050f',trim:'#ff4d78',glove:'#7a2b6a',boot:'#1a0c22',head:'#110816',eye:'#ff4d78',aura:'#a85cff',fx:'#ff4d78',fx2:'#c8a8ff',scarf:'#3a1458',metal:'#ffe9a8',outfit:'eclipse'})}
 ];
 SKINS[31]=[
  {name:'极光雪姬',fx:'ice',desc:'极光雪舞 · 冰晶微粒环绕飘散',pal:bp(31,{hair:'#eaf6ff',arm:'#f4dcd0',suit:'#0e1a2e',vest:'#4fa6d9',vest2:'#1c4a70',trim:'#e6f6ff',glove:'#c0e8ff',boot:'#1c334c',head:'#0b182a',eye:'#9fe0ff',aura:'#8fd0ff',fx:'#8fd8ff',fx2:'#e6f8ff',scarf:'#5fb8e8',metal:'#e8f8ff'})},
  {name:'雪帝冰姬',fx:'petal',desc:'雪帝冰姬 · 白纱冰裙与花吹雪',pal:bp(31,{hair:'#ffffff',arm:'#f8e6e0',suit:'#16243a',vest:'#e8fbff',vest2:'#6ab8d8',trim:'#ffffff',glove:'#ffffff',boot:'#2a4c66',head:'#101c2e',eye:'#bfefff',aura:'#fff2ff',fx:'#ffe6fa',fx2:'#ffffff',scarf:'#ffe6fa',metal:'#fff8e8'})},
  {name:'霜华·白夜',fx:'gold',desc:'霜华白夜 · 白金冰晶与黄金开场',pal:bp(31,{hair:'#fff8e0',arm:'#f6e2d6',suit:'#17233c',vest:'#d9edff',vest2:'#3a5a9a',trim:'#ffd166',glove:'#fff2c8',boot:'#243a62',head:'#101b30',eye:'#ffd166',aura:'#e8f8ff',fx:'#d8f4ff',fx2:'#ffe9a8',scarf:'#c8e8ff',metal:'#fff2c8',outfit:'frostgold'})}
 ];
})();

/* ================= CR7 两款新皮肤 / 龙的传人两款新皮肤 ================= */
(function(){
 if(Array.isArray(SKINS[42])){
  SKINS[42].push(
   {name:'皇马·白衣7号',fx:'gold',desc:'白衣荣光 · 银河战舰 7 号 金边白袍',pal:{hair:'#1d1616',suit:'#f4f4f8',leg:'#f1f2f7',vest:'#d4af37',vest2:'#1c2a5a',trim:'#d4af37',glove:'#ffffff',boot:'#f7f5ee',head:'#2a1c14',eye:'#fff3c4',aura:'#ffe6a3',fx:'#d4af37',fx2:'#ffffff',scarf:'#1e3b8f',metal:'#ffe9a8',arm:'#e9c09a',outfit:'madrid'}},
   {name:'曼联·梦剧场7号',fx:'flame',desc:'红魔之心 · 梦剧场 7 号 烈焰红袍',pal:{hair:'#1a1414',suit:'#c8102e',leg:'#f0f0f2',vest:'#111827',vest2:'#7a0a18',trim:'#ffe9a8',glove:'#ffffff',boot:'#15151c',head:'#261912',eye:'#ffe066',aura:'#ff3b3b',fx:'#ff3b3b',fx2:'#ffe9a8',scarf:'#111827',metal:'#ffd166',arm:'#ecc09a',outfit:'united'}}
  );
 }
 if(Array.isArray(SKINS[43])){
  SKINS[43].push(
   {name:'皇帝·紫微龙袍',fx:'gold',desc:'九五之尊 · 紫金龙袍 冕旒垂珠 威加四海',pal:{hair:'#15131c',suit:'#d6a61c',leg:'#8a5a12',vest:'#7a2a9a',vest2:'#3a165a',trim:'#ffe066',glove:'#fff2c0',boot:'#2a1420',head:'#1a1622',eye:'#ffd166',aura:'#ffe066',fx:'#ffd166',fx2:'#fff2c8',scarf:'#6a1fa8',metal:'#ffe9a8',arm:'#f0c8a4',belt:'#4a1a6a'}},
   {name:'帝国元帅·玄金铁骑',fx:'thunder',desc:'统御万军 · 玄黑金甲 将旗所指 铁骑随行',pal:{hair:'#17171f',suit:'#1a1e2c',leg:'#10131e',vest:'#2c3348',vest2:'#0d101a',trim:'#ffd166',glove:'#232634',boot:'#14131a',head:'#14141c',eye:'#ffe066',aura:'#ffcc33',fx:'#ffcc33',fx2:'#e0e8ff',scarf:'#b3121f',metal:'#ffe9b0',arm:'#e6b68e',belt:'#7a1020'}}
  );
 }
})();

/* ================= 新角色：姝（珍品） ================= */
const SHU_CHAR={
 name:'姝',en:'SHU · MIDNIGHT ROSE',style:'珍品·夜蔷薇·黑丝踢技',kanji:'姝',
 hp:1220,walk:4.3,jump:-17.4,grav:.83,weight:.82,dash:13.4,scale:1.03,agile:true,female:true,tier:'treasure',galLook:'shu',
 stats:[4.9,4.9,4.5,4.2],
 weapon:'shu',aura:'rose',heavyPose:'roundhouse',
 pal:{hair:'#eadbc7',suit:'#161117',leg:'#171117',vest:'#981232',vest2:'#25121d',trim:'#ffd166',glove:'#a71335',boot:'#120b11',head:'#1d1117',eye:'#ff557f',aura:'#ff2d6a',fx:'#ff3b6b',fx2:'#ffd6a0',scarf:'#c8102e',metal:'#ffd166',arm:'#f2ceb7',stock:'#0e0c12',lip:'#a5102e',outfit:'midnight'},
 u:{shape:'ribbon',name:'丝影·裂帛',spd:10.8,dmg:68,r:20,wavy:true,pierce:true},
 ex:{hits:3,dmg:38,pattern:'fan',shape:'rose',homing:true,name:'EX·蔷薇荆棘'},
 o:{kind:'rush',name:'夜蔷薇·绞杀踢',dmg:142,armor:true,push:12},
 sup:{arch:'bloom',name:'珍品奥义·蔷薇夜宴',hits:8,dmg:34,gap:5,cinemaDur:104},
 passive:{name:'黑丝御姐',desc:'夜蔷薇契约：每次命中刻下 1 枚蔷薇印记（必杀 2 枚），每枚使姝对目标伤害 +4.5%；满 3 枚绽放「夜蔷薇之拥」：追加 42% 伤害、缠绕禁足 56 帧、回复 7% 体力并回复 8 点斗气。目标体力低于 35% 时引爆追加 26% 的「夜蔷薇处刑」。姝的移速、斗气回复更高，受伤 -9%。',dmgMul:1.1,defMul:.91,dregen:.44,meterMul:1.22,rose:true},
 sig:{cmd:'蔷薇·刺心肘',aa:'夜蔷薇·升华',lowu:'地走·丝影',exlow:'EX·双生蔷薇',quake:'夜幕·花海',airu:'空中·丝刃',dive:'黑玫瑰·坠',lp2:'姝·连环掌',step:'猫步进',parry:'绫罗架',dashlp:'疾姝掌',route:'连携·蔷薇夜宴'},
 mv:{
  lp:{pose:'jab',startup:3,dmg:43},lp2:{pose:'jab2',dmg:39},clp:{pose:'cjab',dmg:39},
  mk:{pose:'frontkick',dmg:74,startup:6},step:{pose:'step',dmg:69},hk:{pose:'roundhouse',dmg:120,startup:11,box:[24,90,-108,-58]},
  cmk:{pose:'ckick',dmg:67},chk:{pose:'sweep',dmg:100,knockdown:true},
  cmd:{pose:'overhead',dmg:118,startup:10,armor:[4,20],lunge:[4,16,12],box:[16,96,-108,-42]},
  aa:{pose:'rise',dmg:112,invuln:14},ex:{hits:3,dmg:38,pattern:'fan',pose:'jab2'},o:{kind:'rush',pose:'frontkick',dmg:142,armor:[2,22]},
  quake:{pose:'quake',dmg:126,box:[-98,104,-46,0]},dive:{pose:'airkick',dmg:106}
 },
 mech:{id:'rose',name:'夜蔷薇契约',max:3,desc:'命中刻下蔷薇印记（必杀/EX 每次 2 枚），每枚使姝对目标伤害 +4.5%。满 3 枚绽放「夜蔷薇之拥」：追加 42% 伤害、禁足 56 帧、回复 7% 最大体力与 8 点斗气；目标体力低于 35% 时追加「夜蔷薇处刑」。U 丝影裂帛可贯穿；EX 蔷薇荆棘追踪；O 夜蔷薇·绞杀踢霸体突进。'},
 bio:'珍品级。午夜的霓虹照不透她的黑丝与红唇，只照得见那朵尚未绽开的蔷薇。她抬起高跟鞋尖，像在衡量一件艺术品的价格——然后你才发现，自己就是那件艺术品。'
};
const SHU_SKINS=[
 {name:'白蔷薇·月下银丝',fx:'star',desc:'月下银丝 · 银白礼服与星辉护佑',pal:{hair:'#f4eee6',suit:'#202235',leg:'#e8e6f0',vest:'#b7c8ff',vest2:'#3c487a',trim:'#ffe9a8',glove:'#eef1ff',boot:'#e8eaf4',head:'#1c1d32',eye:'#adc8ff',aura:'#d8e4ff',fx:'#c8d8ff',fx2:'#ffffff',scarf:'#a8bcf4',metal:'#fff2c8',arm:'#f6d6c0',stock:'#d8dbe8',lip:'#b82c4a',outfit:'moon'}},
 {name:'赤蔷薇·绯焰女王',fx:'flame',desc:'绯焰女王 · 炽红黑金与烈焰余烬',pal:{hair:'#36151d',suit:'#251016',leg:'#1a0b0f',vest:'#d01b48',vest2:'#4a0d21',trim:'#ffd166',glove:'#e02a53',boot:'#2a0b14',head:'#230e16',eye:'#ffb04a',aura:'#ff3b4f',fx:'#ff4a3b',fx2:'#ffd166',scarf:'#ff3b4f',metal:'#ffd166',arm:'#f0cab3',stock:'#100a0c',lip:'#bf1533',outfit:'flame'}}
];
const SHU_INDEX=CHARS.length;
CHARS.push(SHU_CHAR);
TIER_OF.push('treasure');
SKINS.push(SHU_SKINS);
ROSTER_ORDER.splice(ROSTER_ORDER.indexOf(10),0,SHU_INDEX);
NEWCHARS.push(SHU_INDEX);
ACHS.push({id:'shuwin',ic:'🌹',name:'夜蔷薇',desc:'使用 姝 赢得一场对战'},{id:'shurose',ic:'💋',name:'蔷薇之拥',desc:'用姝触发一次夜蔷薇之拥'});

/* ================= 皮肤自定义特色（可选） ================= */
/* 原皮/旧皮肤走 SKIN_FEAT_POOL；以下为特殊标示（不影响效果，只换名与描述） */
const GAL_SKIN_FEATS={
 '42:3':{id:'gold',name:'白衣荣光',desc:'皇马7号：每回合开局 +22 奥义'},
 '42:4':{id:'flame',name:'红魔之心',desc:'曼联7号：命中附加红魔灼烧'},
 '43:3':{id:'gold',name:'九五之尊',desc:'皇帝：每回合开局 +22 奥义'},
 '43:4':{id:'thunder',name:'大都督',desc:'帝国元帅：命中额外 +3 奥义'},
 '4:3':{id:'gold',name:'神乐金铃',desc:'白樱神乐：每回合开局 +22 奥义'},
 '15:3':{id:'blood',name:'荆棘噬血',desc:'荆棘女王：命中吸血 4%'},
 '20:3':{id:'gold',name:'沧海明珠',desc:'汐月人鱼：每回合开局 +22 奥义'},
 '24:3':{id:'blood',name:'黑月噬魂',desc:'月蚀黑弓：命中吸血 4%'},
 '31:3':{id:'gold',name:'白夜圣辉',desc:'霜华白夜：每回合开局 +22 奥义'}
};

/* ================= 工具：全局文件通过 SFFX 调用引擎内部特效 ================= */
function galApi(){return window.SFFX||{};}
function galG(){return (window.SFFX&&window.SFFX.G)||null;}
function galGround(){return (window.SFFX&&window.SFFX.GROUND)||480;}
function galRnd(a,b){return (window.SFFX&&window.SFFX.rnd)?window.SFFX.rnd(a,b):a+Math.random()*(b-a);}
function galText(x,y,text,col,size){const A=galApi();if(A.addText)A.addText(x,y,text,col,size||16);}
function galGlyph(x,y,text,col,size,life){const A=galApi();if(A.addGlyph)A.addGlyph(x,y,text,col,size,life);}
function galP(o){const A=galApi();if(A.addP)A.addP(o);}
function galRing(x,y,col,size){const A=galApi();if(A.addRing)A.addRing(x,y,col,size);}
function galShock(x,y,size,col,life){const A=galApi();if(A.addShock)A.addShock(x,y,size,col,life);}
function galArc(x,y,r,a1,a2,col,w,life){const A=galApi();if(A.addArc)A.addArc(x,y,r,a1,a2,col,w,life);}

/* ================= 六人 + 姝：强化后的专属 KIT ================= */
const GAL_KIT_SAKURA={
 trait:'【千樱印】樱吹雪飞行后分裂为四枚追踪花瓣；EX 再分裂三枚花瓣并回复生命；花蝶乱舞释放六只追踪花蝶。每次命中刻下花印，满 3 枚绽放「千本樱」：追加 30% 伤害、束缚对手并回复体力。',
 projDeco(p,f,m,spec,ex){
  if(!ex&&!m.airProj&&!m.lowProj)p.split={at:22,n:4,ratio:.52,homing:true,shape:'petal',spdMul:.82};
  else if(ex)p.onHitSplit={n:3,ratio:1.45};
 },
 onStart(f,k,m){
  const A=galApi(),G=galG();
  if(k==='proj'||k==='ex'||k==='lowu'||k==='exlow'||k==='airu'){
   for(let i=0;i<5;i++)galP({type:'petal',x:f.x+f.facing*40,y:galGround()-70,vx:f.facing*galRnd(1,3.4),vy:galRnd(-1.5,.6),life:24,max:24,size:galRnd(2.5,4.6),col:i%2?f.pal.fx:f.pal.fx2});
   galRing(f.x+f.facing*24,galGround()-66,f.pal.fx2,34);
  }
 },
 onHit(att,def,m,px,py,isProj){
  if(m.noElem)return;const A=galApi(),G=galG(),g=galGround();
  if(isProj&&m.onHitSplit&&m.proj&&!m.proj.didHitSplit){m.proj.didHitSplit=true;
   for(let i=0;i<m.onHitSplit.n;i++)A.emitProj(att,{x:px,y:py-8,vx:0,vy:0,r:10,dmg:Math.max(4,Math.round((m.dmg||20)*.55)),shape:'petal',homing:true,hspd:6.4,spd:6.4,kit:'fan',t:-i*3,child:true,life:56,noSplit:true});
  }
  if(!isProj&&m.kin==='teleport'&&!m.didButterfly){m.didButterfly=true;
   for(let i=0;i<6;i++)A.emitProj(att,{x:def.x-att.facing*36,y:g-64-i*15,vx:0,vy:0,r:13,dmg:Math.max(4,Math.round(att.CH.o.dmg*.13)),shape:'petal',homing:true,hspd:5.8+i*.32,spd:5.8+i*.32,kit:'fan',t:-7-i*3,child:true,life:78,noSplit:true});
   galGlyph(def.x,g-150,'樱',att.pal.fx2,30,26);
   galRing(att.x,g-68,att.pal.fx,68);galShock(att.x,g-8,86,att.pal.fx2,16);
  }
  att.sakuraN=Math.min(3,(att.sakuraN||0)+1);
  const bloom=att.sakuraN>=3;
  if(bloom){
   att.sakuraN=0;att.sakuraStamp=(att.sakuraStamp||0)+1;
   if(!G.demo)galText(def.x,g-180,'千樱绽放!',att.pal.fx2,20);
   galRing(def.x,g-66,att.pal.fx,112);galRing(def.x,g-66,att.pal.fx2,70);galShock(def.x,g-8,112,att.pal.fx,18);
   for(let i=0;i<10;i++)galP({type:'petal',x:def.x+galRnd(-30,30),y:g-65+galRnd(-40,40),vx:galRnd(-4,4),vy:galRnd(-4.5,1.2),life:galRnd(22,32),max:32,size:galRnd(3,6),col:i%2?att.pal.fx:att.pal.fx2});
   A.resolveHit(att,def,{dmg:Math.max(8,Math.round((m.dmg||40)*.30)),hs:22,bs:14,push:5,level:'mid',special:true,chip:10,hitstop:4,shake:5,sfx:'hitM',noElem:true},px,py,isProj);
   def.stun=Math.max(def.stun||0,12);
   att.hp=Math.min(att.maxHp,att.hp+5);
  }else if(!G.demo&&!isProj&&(G.frame%2===0))galText(att.x,g-166,'花印 '+att.sakuraN+'/3',att.pal.fx2,13);
 },
 ambient(f){if(galG().frame%4===0)galP({type:'petal',x:f.x+galRnd(-48,48),y:galGround()+f.y-galRnd(8,108),vx:galRnd(-.9,.1),vy:galRnd(.4,1.1),life:42,max:42,size:galRnd(2.2,4.2),col:galG().frame%8?f.pal.fx:f.pal.fx2});}
};

const GAL_KIT_ASTROLABE={
 trait:'【星轨十二宫】每次命中积 1 点星轨（最多 3 点）；满盈时下一记技能自身强化：伤害 +28%、范围 +35%，并召唤五颗追踪星屑。双星坠/EX 命中的星屑分裂更多，星屑爆发追加星雨。',
 onStart(f,k,m){
  if(!['proj','ex','lowu','exlow','airu','impact'].includes(k))return;
  if((f.starN||0)>=3){f.starN=0;m.galStarBig=true;m.dmgMul=(m.dmgMul||1)*1.28;
   galRing(f.x,galGround()-70,f.pal.fx2,102);galRing(f.x,galGround()-70,f.pal.fx,64);galGlyph(f.x,galGround()-190,'十二宫',f.pal.fx2,24,28);
   if(!galG().demo)galText(f.x,galGround()-166,'星轨·满盈!',f.pal.fx2,17);
  }
 },
 projDeco(p,f,m,spec,ex){p.starBurst=true;if(m.galStarBig){p.galStarBig=true;p.r=Math.round(p.r*1.35);}},
 onHit(att,def,m,px,py,isProj){
  if(m.noElem)return;const A=galApi(),G=galG(),g=galGround();
  if(isProj&&m.starBurst&&m.proj&&!m.proj.didStar){m.proj.didStar=true;
   const big=!!m.proj.galStarBig,n=big?5:(m.proj.ex?2:3);
   for(let i=0;i<n;i++)A.emitProj(att,{x:px,y:py-10,vx:0,vy:0,r:10,hits:1,dmg:Math.max(4,Math.round((m.dmg||20)*.34)),shape:'star',homing:true,hspd:6.6,spd:6.6,kit:'orbstaff',t:-8-i*4,ex:false,child:true,life:58,phase:galRnd(0,6)});
   if(!G.demo&&big)galText(def.x,g-188,'十二宫·星雨',att.pal.fx2,19);
  }
  if(!isProj&&m.kin==='rise'&&!m.starFollow){m.starFollow=true;
   const n=m.galStarBig?7:5;
   for(let i=0;i<n;i++)A.emitProj(att,{x:def.x+galRnd(-36,36),y:g-132,vx:0,vy:0,r:11,hits:1,dmg:Math.max(4,Math.round(att.CH.o.dmg*.22)),shape:'star',homing:true,hspd:6.9,spd:6.9,kit:'orbstaff',t:-12-i*4,ex:false,child:true,life:72,phase:i*1.7});
   galRing(def.x,g-84,att.pal.fx2,106);galShock(def.x,g-8,120,att.pal.fx,18);
  }
  const gsb=!!(m.galStarBig||(isProj&&m.proj&&m.proj.galStarBig));
  if(gsb&&!m.galStarDone){m.galStarDone=true;if(isProj&&m.proj)m.proj.galStarBig=false;
   galGlyph(def.x,g-176,'星轨全开',att.pal.fx2,24,26);galRing(def.x,g-70,att.pal.fx2,112);galArc(def.x,g-68,72,0,6.283,att.pal.fx,5,18);
   for(let i=0;i<4;i++)A.emitProj(att,{x:def.x+galRnd(-40,40),y:g-110-galRnd(0,30),vx:0,vy:0,r:12,hits:1,dmg:Math.max(4,Math.round((m.dmg||30)*.22)),shape:'star',homing:true,hspd:6.8,spd:6.8,kit:'orbstaff',t:-5-i*4,ex:false,child:true,life:64,phase:i*2});
  }
  att.starN=Math.min(3,(att.starN||0)+1);
  if(att.starN>=3&&!G.demo)galText(att.x,g-190,'星轨·满盈',att.pal.fx2,15);
 },
 ambient(f){const G=galG();if(G.frame%4===0)galP({type:'pstar',x:f.x+galRnd(-42,42),y:galGround()+f.y-galRnd(14,112),vx:galRnd(-.2,.2),vy:galRnd(-.9,-.15),life:32,max:32,size:galRnd(2.5,5.2),col:G.frame%8?f.pal.fx2:f.pal.fx});}
};

const GAL_KIT_VINE={
 trait:'【万藤·花牢】藤系命中叠加缠绕；满 3 层禁足 90 帧并种下花牢，每 24 帧以荆棘反噬并回复。被禁足的敌人承受青藤伤害 +12%；升腾追加 2 层缠绕；种子落地生根。',
 projDeco(p,f,m,spec,ex){p.plantOnEnd=true;if(m.lowProj||p.low)p.explode={ratio:.28,r:78,low:true};},
 onStart(f,k,m){if(k==='impact'&&m.kin==='rise'){galRing(f.x,galGround()-10,f.pal.fx,84);for(let i=0;i<5;i++)galP({type:'leaf',x:f.x+galRnd(-20,20),y:galGround()-8,vx:galRnd(-2.4,2.4),vy:galRnd(-3,-1),rot:galRnd(0,6),vr:galRnd(-.2,.2),life:26,max:26,size:galRnd(3,4.5),col:f.pal.fx});}}
 ,onHit(att,def,m,px,py,isProj){
  if(m.noElem)return;const A=galApi(),G=galG(),g=galGround();
  if(isProj)galP({type:'leaf',x:px,y:py,vx:galRnd(-1.5,1.5),vy:galRnd(-2,-.2),rot:galRnd(0,6),vr:galRnd(-.2,.2),grav:.02,life:28,max:28,size:galRnd(3,5),col:att.pal.fx});
  if(!isProj&&m.kin==='rise'){
   def.rootN=Math.min(3,(def.rootN||0)+2);galPillarSafe(def.x,att.pal.fx,34);galRing(def.x,g-56,att.pal.fx,84);
   if(def.rootN>=3){def.rootN=0;def.rootT=Math.max(def.rootT||0,90);if(!G.demo)galText(def.x,g-166,'缠绕·禁足!',att.pal.fx2,18);A.sparks&&A.sparks(def.x,g-30,att.pal.fx,12,6);}
  }
  if(def.rootT>0){
   att.vineField={x:def.x,t:Math.max(att.vineField?att.vineField.t:0,150),owner:att.id};
   if(!m.galVineThorn){m.galVineThorn=true;att.hp=Math.min(att.maxHp,att.hp+4);galRing(def.x,g-8,att.pal.fx,76);for(let i=0;i<5;i++)galP({type:'leaf',x:def.x+galRnd(-18,18),y:g-galRnd(10,54),vx:galRnd(-2.4,2.4),vy:galRnd(-3.5,-1),rot:galRnd(0,6),vr:galRnd(-.24,.24),grav:.02,life:24,max:24,size:galRnd(3,5.2),col:att.pal.fx});}
  }
 },
 ambient(f){const G=galG();if(G.frame%6===0)galP({type:'leaf',x:f.x+galRnd(-36,36),y:galGround()+f.y-galRnd(10,108),vx:galRnd(-.5,.5),vy:galRnd(.2,.8),rot:galRnd(0,6),vr:.08,grav:.01,life:40,max:40,size:galRnd(3,5.6),col:G.frame%12?f.pal.fx:f.pal.fx2});}
};

const GAL_KIT_TIDE={
 trait:'【朔望潮汐】每 6 秒切换涨潮/退潮。涨潮：全部伤害 +20%、弹道 +30%，命中追加 22% 潮击；退潮：移速 +25%，受伤 -6%，命中回复 8 体力。命中积 1 点潮涌，满 3 点时下一记技能化为「沧溟·朔望」：伤害 +25%、范围扩大并追加海啸爆发。',
 onStart(f,k,m){const A=galApi(),g=galGround();
  if(['proj','ex','lowu','exlow','airu','impact'].includes(k)&&(f.tideN||0)>=3){f.tideN=0;m.galTideSurge=true;m.dmgMul=(m.dmgMul||1)*1.25;
   galRing(f.x,g-60,f.pal.fx,106);galRing(f.x,g-60,f.pal.fx2,64);galGlyph(f.x,g-200,'朔望',f.pal.fx2,28,30);
   for(let i=0;i<6;i++)galP({type:'wisp',x:f.x+galRnd(-34,34),y:g-galRnd(16,90),vx:galRnd(-.4,.4),vy:galRnd(-2.4,-.8),life:24,max:24,size:galRnd(5,9),col:i%2?f.pal.fx:f.pal.fx2});
   if(!galG().demo)galText(f.x,g-176,'沧溟·朔望!',f.pal.fx2,18);
  }
  if(k==='impact'){galRing(f.x,g-24,f.pal.fx,86);galRing(f.x,g-24,f.pal.fx2,48);for(let i=0;i<5;i++)galP({type:'streak',x:f.x+galRnd(-20,20),y:g-galRnd(8,50),vx:galRnd(-6,6),vy:galRnd(-9,-3),len:24,col:f.pal.fx,life:12,max:12});}
 },
 projDeco(p,f,m,spec,ex){if(m.galTideSurge){p.galTideSurge=true;p.r=Math.round(p.r*1.28);p.pierceProj=true;}},
 onHit(att,def,m,px,py,isProj){
  if(m.noElem)return;const A=galApi(),G=galG(),g=galGround();
  if(att.tide==='flood'){galRing(px,py,att.pal.fx,48);for(let i=0;i<2;i++)galP({type:'wisp',x:px+galRnd(-12,12),y:py+galRnd(-8,8),vx:galRnd(-.5,.5),vy:galRnd(-2,-.6),life:20,max:20,size:7,col:att.pal.fx2});
   A.resolveHit(att,def,{dmg:Math.max(3,Math.round((m.dmg||40)*.22)),hs:14,bs:10,push:3,level:m.level||'mid',special:true,chip:8,hitstop:3,shake:4,sfx:'hitL',noElem:true},px,py,isProj);
  }else{att.hp=Math.min(att.maxHp,att.hp+8);galP({type:'wisp',x:att.x+galRnd(-20,20),y:g-att.y-galRnd(30,90),vx:0,vy:-1.5,life:22,max:22,size:8,col:att.pal.fx2});galRing(att.x,g-8,att.pal.fx2,52);}
  if(!isProj&&m.kin==='rise'&&!m.tideFin){m.tideFin=true;galPillarSafe(def.x,att.pal.fx,42);galRing(def.x,g-60,att.pal.fx2,86);}
  const surge=!!(m.galTideSurge||(isProj&&m.proj&&m.proj.galTideSurge));
  if(surge&&!m.galTideDone){m.galTideDone=true;if(isProj&&m.proj)m.proj.galTideSurge=false;
   galShock(def.x,g-8,150,att.pal.fx2,20);galPillarSafe(def.x,att.pal.fx,54);galRing(def.x,g-64,att.pal.fx,122);galRing(def.x,g-64,att.pal.fx2,76);
   for(let i=0;i<5;i++)galP({type:'wisp',x:def.x+galRnd(-48,48),y:g-galRnd(16,120),vx:galRnd(-1,1),vy:galRnd(-3.4,-1.2),life:26,max:26,size:galRnd(5,10),col:i%2?att.pal.fx:att.pal.fx2});
   A.resolveHit(att,def,{dmg:Math.max(6,Math.round(att.CH.o.dmg*.32)),hs:26,bs:16,push:8,level:'mid',special:true,chip:12,hitstop:5,shake:7,sfx:'hitH',noElem:true},px,py,isProj);
   if(!G.demo)galText(def.x,g-182,'沧溟·朔望',att.pal.fx2,20);
  }
  att.tideN=Math.min(3,(att.tideN||0)+1);
 },
 ambient(f){const G=galG(),g=galGround();if(G.frame%4===0){galP({type:'streak',x:f.x+galRnd(-36,36),y:g+f.y-galRnd(8,66),vx:galRnd(-1.4,1.4),vy:galRnd(1.4,3.2),len:16,col:G.frame%8?f.pal.fx:f.pal.fx2,life:14,max:14});if(G.frame%8===0)galP({type:'ring',x:f.x,y:g-4,life:24,max:24,size:54,col:f.pal.fx});}}
};

const GAL_KIT_BOW={
 trait:'【月相·满月箭】每第三支箭化为满月箭：体积 +50%、伤害 +32%、三段贯穿并爆裂出三支追踪月牙。被命中的敌人留 4 秒「月蚀印记」，弦月对其伤害 +10%。',
 onStart(f,k,m){const G=galG(),g=galGround();
  if(k==='proj'||k==='ex'||k==='lowu'||k==='exlow'||k==='airu'){
   f.arrowN=(f.arrowN||0)+1;f.fullMoon=f.arrowN>=3;
   if(f.fullMoon){f.arrowN=0;if(!G.demo)galText(f.x,g-180,'满月箭',f.pal.fx2,19);galRing(f.x,g-70,'#ffe07a',78);galArc(f.x,g-76,60,-2.4,-.2,'#fff3c8',4,14);}
   galP({type:'pstar',x:f.x+f.facing*42,y:g-72,vx:f.facing*2.4,vy:-.6,life:16,max:16,size:f.fullMoon?6:4,col:f.pal.fx2});
  }
 },
 projDeco(p,f,m,spec,ex){if(f.fullMoon){p.fullMoon=true;p.r=Math.round(p.r*1.5);p.hits=3;p.dmg=Math.round(p.dmg*1.32);p.pierceProj=true;}},
 onHit(att,def,m,px,py,isProj){
  if(m.noElem)return;const A=galApi(),G=galG(),g=galGround();
  if(isProj&&m.proj&&m.proj.fullMoon&&!m.proj.fmoonBoom){m.proj.fmoonBoom=true;
   galRing(px,py,att.pal.fx,88);galRing(px,py,att.pal.fx2,52);galShock(def.x,g-8,92,att.pal.fx2,16);
   for(let i=0;i<4;i++)galP({type:'pstar',x:px+galRnd(-16,16),y:py+galRnd(-16,16),vx:galRnd(-4,4),vy:galRnd(-4,2),life:24,max:24,size:galRnd(3,6),col:i%2?att.pal.fx:att.pal.fx2});
   for(let i=0;i<3;i++)A.emitProj(att,{x:px,y:py-8,vx:0,vy:0,r:10,hits:1,dmg:Math.max(4,Math.round((m.dmg||30)*.28)),shape:'arrow',homing:true,hspd:6.9,spd:6.9,kit:'bow',t:-3-i*3,ex:false,child:true,life:60,phase:i*2});
   if(!G.demo)galText(def.x,g-178,'月蚀爆裂',att.pal.fx2,18);
   A.resolveHit(att,def,{dmg:Math.max(4,Math.round((m.dmg||30)*.38)),hs:16,bs:11,push:6,level:'mid',special:true,chip:10,hitstop:3,shake:4,sfx:'hitM',noElem:true},px,py,isProj);
  }
  def.moonT=Math.max(def.moonT||0,240);def.moonMax=Math.max(def.moonMax||0,240);
  if(!isProj&&m.kin==='teleport'&&!m.moonStep){m.moonStep=true;
   for(let i=0;i<2;i++)galP({type:'pstar',x:att.x+galRnd(-30,30),y:g-40-i*20,vx:galRnd(-2,2),vy:galRnd(-3,-1),life:24,max:24,size:galRnd(3,5),col:att.pal.fx2});
   galRing(def.x,g-64,att.pal.fx2,74);
  }
 },
 ambient(f){const G=galG();if(G.frame%5===0)galP({type:'pstar',x:f.x+galRnd(-34,34),y:galGround()+f.y-galRnd(18,116),vx:galRnd(-.25,.25),vy:galRnd(-.8,-.2),life:26,max:26,size:galRnd(2.4,4.6),col:G.frame%10?f.pal.fx2:f.pal.fx});}
};

const GAL_KIT_FROST={
 trait:'【霜华·冰晶绽放】命中叠加寒霜并减速；叠满 5 层瞬间冻结 56 帧并绽放：回复 8 体力、获得 18 奥义，召唤两枚追踪冰晶并追加冰爆。对冰冻或 3 层以上寒霜的敌人伤害 +14%。',
 onHit(att,def,m,px,py,isProj){
  if(m.noElem)return;const A=galApi(),G=galG(),g=galGround();
  def.chillT=Math.max(def.chillT||0,150);
  for(let i=0;i<4;i++)galP({type:'shard',x:px+galRnd(-9,9),y:py+galRnd(-9,9),vx:galRnd(-3,3),vy:galRnd(-4,.5),rot:galRnd(0,6),vr:galRnd(-.25,.25),grav:.18,life:24,max:24,size:galRnd(3,6),col:i%2?att.pal.fx2:att.pal.fx});
  const n=def.chillN=(def.chillN||0)+1;
  if(n>=5){def.chillN=0;att.gainMeter(18);att.hp=Math.min(att.maxHp,att.hp+8);
   galPillarSafe(def.x,att.pal.fx,40);galShock(def.x,g-8,140,att.pal.fx2,18);galRing(def.x,g-62,att.pal.fx2,104);galGlyph(def.x,g-176,'霜华绽放',att.pal.fx2,25,28);
   for(let i=0;i<12;i++)galP({type:'shard',x:def.x+galRnd(-28,28),y:g-galRnd(24,104),vx:galRnd(-4.8,4.8),vy:galRnd(-5.2,1.6),rot:galRnd(0,6),vr:galRnd(-.3,.3),grav:.18,life:galRnd(24,36),max:36,size:galRnd(3,6.5),col:i%2?att.pal.fx2:'#ffffff'});
   for(let i=0;i<2;i++)A.emitProj(att,{x:def.x+galRnd(-22,22),y:g-96-i*18,vx:0,vy:0,r:11,hits:1,dmg:Math.max(4,Math.round((m.dmg||30)*.26)),shape:'shard',homing:true,hspd:7.1,spd:7.1,kit:'frostblade',t:-6-i*4,ex:false,child:true,life:58,phase:i*2});
   A.resolveHit(att,def,{dmg:Math.max(6,Math.round((m.dmg||30)*.30)),hs:18,bs:12,push:4,level:'mid',special:true,chip:8,hitstop:4,shake:5,sfx:'hitM',noElem:true,freezeFx:22},px,py,isProj);
   def.frozen=Math.max(def.frozen||0,56);def.stun=Math.max(def.stun||0,32);def.stunType='hit';if(!G.demo)galText(def.x,g-198,'冰晶绽放!',att.pal.fx2,17);
  }
 },
 ambient(f){const G=galG();if(G.frame%6===0)galP({type:'pstar',x:f.x+galRnd(-30,30),y:galGround()+f.y-galRnd(20,112),vx:galRnd(-.3,.3),vy:galRnd(-.9,-.2),life:22,max:22,size:galRnd(2,4),col:G.frame%12?f.pal.fx2:f.pal.fx});}
};

function galPillarSafe(x,col,w){const A=galApi();if(A.addPillar)A.addPillar(x,col,w);}

const GAL_KIT_SHU={
 trait:'【夜蔷薇】命中刻下蔷薇印记（必杀 2 枚），每枚使姝对目标伤害 +4.5%；满 3 枚绽放「夜蔷薇之拥」：追加 42% 伤害、缠绕禁足 56 帧、回复 7% 最大体力与 8 点斗气。目标体力低于 35% 时追加「夜蔷薇处刑」（26% 伤害）。U 丝影裂帛贯穿；EX 蔷薇荆棘追踪；O 夜蔷薇·绞杀踢霸体突进。',
 onStart(f,k,m){const g=galGround();
  if(k==='proj'||k==='ex'||k==='lowu'||k==='exlow'){for(let i=0;i<4;i++)galP({type:'petal',x:f.x+f.facing*32,y:g-66,vx:f.facing*galRnd(1,4),vy:galRnd(-2,.4),life:22,max:22,size:galRnd(2.6,4.8),col:i%2?f.pal.fx:f.pal.fx2});galRing(f.x+f.facing*20,g-64,f.pal.fx2,32);}
  if(k==='impact'){galRing(f.x,g-12,f.pal.fx,78);galArc(f.x,g-64,52,-1.4,.4,f.pal.fx2,5,12);}
  if(f.roseN>=3&&['proj','ex','lowu','exlow','impact','airu'].includes(k)){f.roseN=0;m.roseEmpowered=true;m.dmgMul=(m.dmgMul||1)*1.28;galGlyph(f.x,g-190,'蔷薇盛放',f.pal.fx2,22,24);}
 },
 projDeco(p,f,m,spec,ex){p.galRose=true;if(p.shape==='ribbon'){p.pierceProj=true;}if(m.roseEmpowered){p.roseEmpowered=true;p.dmg=Math.round(p.dmg*1.24);p.r=Math.round(p.r*1.3);}},
 onHit(att,def,m,px,py,isProj){
  if(m.noElem)return;const A=galApi(),G=galG(),g=galGround();
  galRing(px,py,att.pal.fx2,36);
  for(let i=0;i<2;i++)galP({type:'petal',x:px+galRnd(-10,10),y:py+galRnd(-10,10),vx:galRnd(-2.4,2.4),vy:galRnd(-2.6,.4),life:22,max:22,size:galRnd(2.4,4.4),col:i?att.pal.fx:att.pal.fx2});
  const heavyHit=(!isProj&&(m.kin==='rush'||m.kin==='pass'||m.kin==='drush'))||m.roseEmpowered||(isProj&&m.proj&&m.proj.roseEmpowered);
  let add=heavyHit?2:1;
  def.shuN=(def.shuN||0)+add;def.shuT=300;
  if(def.shuN>=3){def.shuN=0;def.shuT=0;
   galGlyph(def.x,g-184,'夜蔷薇之拥',att.pal.fx2,27,30);
   galRing(def.x,g-62,att.pal.fx,126);galRing(def.x,g-62,att.pal.fx2,76);galShock(def.x,g-8,136,att.pal.fx,20);
   for(let i=0;i<10;i++)galP({type:'petal',x:def.x+galRnd(-34,34),y:g-galRnd(18,100),vx:galRnd(-4,4),vy:galRnd(-4,1.4),life:galRnd(24,34),max:34,size:galRnd(3.4,6),col:i%2?att.pal.fx:att.pal.fx2});
   A.resolveHit(att,def,{dmg:Math.max(8,Math.round((m.dmg||45)*.42)),hs:24,bs:16,push:7,level:'mid',special:true,chip:12,hitstop:5,shake:6,sfx:'hitH',noElem:true},px,py,isProj);
   def.rootT=Math.max(def.rootT||0,56);
   att.hp=Math.min(att.maxHp,att.hp+Math.round(att.maxHp*.07));att.roseN=0;if(att.gainMeter)att.gainMeter(8);
   if(!G.demo){galText(att.x,g-178,'蔷薇回响 +HP',att.pal.fx2,16);if(A.STATS&&!G.demo&&att.id===0){}}
   if(def.hp>0&&def.hp<=def.maxHp*.35){
    galGlyph(def.x,g-214,'夜蔷薇处刑',att.pal.fx,24,28);galRing(def.x,g-62,att.pal.fx,148);galShock(def.x,g-8,124,att.pal.fx2,15);
    A.resolveHit(att,def,{dmg:Math.max(10,Math.round((m.dmg||45)*.26)),hs:26,bs:16,push:8,level:'low',special:true,chip:14,hitstop:6,shake:7,sfx:'hitH',noElem:true},px,py,isProj);
   }
  }else{att.roseN=def.shuN;if(!G.demo&&!isProj)galText(def.x,g-164,'蔷薇印记 '+def.shuN+'/3',att.pal.fx2,13);}
 },
 ambient(f){const G=galG();if(G.frame%3===0)galP({type:'petal',x:f.x+galRnd(-42,42),y:galGround()+f.y-galRnd(8,112),vx:galRnd(-.8,.1),vy:galRnd(.25,.8),life:44,max:44,size:galRnd(2.4,4.4),col:G.frame%6?f.pal.fx:f.pal.fx2});if(G.frame%16===0)galP({type:'pstar',x:f.x+galRnd(-28,28),y:galGround()+f.y-galRnd(30,100),vx:0,vy:galRnd(-.8,-.2),life:24,max:24,size:galRnd(2,3.6),col:f.pal.fx2});}
};

const GAL_KIT_BY_LOOK={hiou:GAL_KIT_SAKURA,seiri:GAL_KIT_ASTROLABE,qingteng:GAL_KIT_VINE,chao:GAL_KIT_TIDE,xianyue:GAL_KIT_BOW,frostmoon:GAL_KIT_FROST,shu:GAL_KIT_SHU};
function galKitOf(f){return f&&f.CH&&f.CH.galLook?GAL_KIT_BY_LOOK[f.CH.galLook]||null:null;}

/* ================= 引擎运行时钩子 ================= */
function galResetFighter(f){
 if(!f)return;
 f.sakuraN=0;f.starN=0;f.vineField=null;f.tideN=0;f.fullMoon=false;
 f.shuN=0;f.shuT=0;f.roseN=0;f.moonT=0;f.moonMax=0;
}
function galUpdateFighter(f){
 if(!f||!f.CH)return;const G=galG(),A=galApi();if(!G)return;
 if(f.shuT>0){f.shuT--;if(f.shuT<=0)f.shuN=0;}
 if(f.moonT>0){f.moonT--;if(f.moonT<=0)f.moonMax=0;}
 const lk=f.CH.galLook;if(!lk)return;
 const opp=G.f&&G.f.length===2?G.f[1-f.id]:null;
 if(G.phase==='fight'&&!f.burnout&&opp){
  if(lk==='qingteng')f.dmgBonus=opp.rootT>0?1.12:1;
  else if(lk==='xianyue')f.dmgBonus=opp.moonT>0?1.10:1;
  else if(lk==='frostmoon')f.dmgBonus=(opp.frozen>0||(opp.chillN||0)>=3)?1.14:1;
  else if(lk==='shu'){const rn=opp.shuN||0;f.roseN=rn;f.dmgBonus=1+Math.min(3,rn)*.045+(opp.rootT>0?.08:0);}
  if(lk==='qingteng'&&f.vineField&&f.vineField.t>0){
   const vf=f.vineField,gr=galGround();vf.t--;
   if(vf.t%24===0&&opp.state!=='ko'&&Math.abs(opp.x-vf.x)<160&&opp.hp>0){
    A.damage(f,opp,10,{combo:false,noMeterAtt:true});
    f.hp=Math.min(f.maxHp,f.hp+2);
    galRing(opp.x,gr-12,f.pal.fx,64);
    for(let i=0;i<4;i++)galP({type:'leaf',x:opp.x+galRnd(-18,18),y:gr-galRnd(10,72),vx:galRnd(-2.2,2.2),vy:galRnd(-3.4,-.7),rot:galRnd(0,6),vr:galRnd(-.2,.2),grav:.03,life:24,max:24,size:galRnd(3,5),col:f.pal.fx});
   }
   if(vf.t<=0)f.vineField=null;
  }
 }else if(opp&&lk==='shu')f.roseN=opp.shuN||0;
}

function galProj(c,p,t){
 const k=p&&p.kit;
 if(!k||!['fan','orbstaff','vine','trident','bow','frostblade','shu'].includes(k))return false;
 return gvDrawProjectile(c,p,t,k);
}

function galMechSummary(f){
 if(!f||!f.CH||!f.CH.galLook)return null;
 const lk=f.CH.galLook,mech=f.CH.mech||{name:'专属特性'},G=galG(),opp=G&&G.f?G.f[1-f.id]:null;
 if(lk==='hiou'){const n=f.sakuraN||0;return {name:mech.name,text:'千樱印 '+n+'/3'+(n>=3?' · 待绽放':' · 命中刻印'),color:n>=3?'#ffe3f1':'#ff8fc2',kind:'dots',val:n,max:3,colorOn:'#ff69ac'};}
 if(lk==='seiri'){const n=f.starN||0;return {name:mech.name,text:'星轨 '+n+'/3'+(n>=3?' · 十二宫满盈':' · 命中积星'),color:n>=3?'#ffe9a8':'#bcaaff',kind:'dots',val:n,max:3,colorOn:'#ffe9a8'};}
 if(lk==='qingteng'){const rn=opp?(opp.rootN||0):0;const rt=opp?(opp.rootT||0):0;return {name:mech.name,text:rt>0?('花牢禁足 '+Math.ceil(rt/60)+'s'):('缠绕 '+(f.vineField?'花牢生效 ':'')+rn+'/3'),color:rt>0?'#6dffb8':(rn>=2?'#d8ffe8':'#8ee8bb'),kind:'dots',val:rn,max:3,colorOn:'#57f1a7'};}
 if(lk==='chao'){const fl=f.tide==='flood',n=f.tideN||0;return {name:mech.name,text:'潮汐·'+(fl?'涨潮':'退潮')+' '+Math.ceil((f.tideT||0)/60)+'s · 潮涌 '+n+'/3'+(n>=3?' · 朔望就绪':''),color:fl?'#4fd6ff':'#a8f4ff',kind:'dots',val:n,max:3,colorOn:'#6fe8ff'};}
 if(lk==='xianyue'){const n=f.arrowN||0;return {name:mech.name,text:'满月箭 '+(n>=3?'满月':n+'/3')+(opp&&opp.moonT>0?' · 月蚀 '+Math.ceil(opp.moonT/60)+'s':''),color:n>=3?'#ffe07a':'#dfe6ff',kind:'dots',val:n>=3?3:n,max:3,colorOn:'#ffe07a'};}
 if(lk==='frostmoon'){const n=opp?(opp.chillN||0):0;return {name:mech.name,text:'寒霜 '+(opp&&opp.frozen>0?'已冻结':n+'/5')+(f.dmgBonus>1?' · 冰晶增伤':''),color:(opp&&opp.frozen>0)?'#d8f8ff':'#9fe7ff',kind:'dots',val:n,max:5,colorOn:'#9fe7ff'};}
 if(lk==='shu'){const n=opp?(opp.shuN||0):0;return {name:mech.name,text:'夜蔷薇 '+(opp&&opp.shuT>0?n+'/3 · '+Math.ceil(opp.shuT/60)+'s':n+'/3')+(n>=2?' · 将绽放':''),color:'#ff8fb0',kind:'dots',val:n,max:3,colorOn:'#ff6fa0'};}
 return null;
}
function galMechGauge(c,f,left,bx,y){
 const s=galMechSummary(f);if(!s)return false;
 c.font='900 10px "Microsoft YaHei","PingFang SC",sans-serif';c.fillStyle=s.color;
 c.fillText(s.text,left?bx:bx,y);return true;
}
function galMechTags(f){
 const tags=[];
 if(f.moonT>0)tags.push(['月蚀印记 '+Math.ceil(f.moonT/60)+'s','#dfe6ff']);
 if(f.shuN>0)tags.push(['蔷薇印记 '+f.shuN+'/3','#ff8fb0']);
 if(f.chillN>=3&&f.frozen<=0)tags.push(['寒霜 '+f.chillN+'/5','#9fe7ff']);
 return tags;
}

/* ================= 七人专属漫画骨架：待机 / 步态 / 奔跑 / 胜利 ================= */
function galLivingPose(f){
 if(!f.CH||!f.CH.galLook||f.move)return null;
 const lk=f.CH.galLook,t=f.animT,sway=Math.sin(t*.052),br=Math.sin(t*.06+.4),sw2=Math.sin(t*.034+1.1);
 const base=[-48,0,.06,-10,-58,18,-60,-12,0,14,0,0,1];
 if(f.state==='intro'){base[0]+=sway*.8;base[2]+=sway*.012;base[4]+=br*1.1;base[6]+=br*1.1;return base;}
 if(f.state==='win'){const p=[-50,0,-.06,-28,-68,34,-78,-16,0,17,0,1,-2];p[0]-=Math.abs(Math.sin(t*.12))*3.4;p[3]+=Math.sin(t*.14)*3.5;p[5]+=Math.sin(t*.14+1)*3.5;p[11]+=Math.sin(t*.07)*.5;return p;}
 if(f.state==='land'){const k=f.stateT/5;return galMixPose([-34,0,.2,-12,-44,20,-46,-15,0,17,0,0,1],base,clamp01(1-k));}
 if(f.state==='guard'||f.state==='block'){return f.blockLow?[-36,0,.12,-2,-47,16,-50,-14,0,17,0,0,1]:[-46,0,.03,-1,-76,18,-78,-14,0,15,0,0,1];}
 if(f.state==='run'){
  const c=t*.42,s=Math.sin(c),co=Math.cos(c);
  const p=[-43.2+Math.abs(s)*2.8,.8+Math.sin(c)*1.2,.24+s*.02,-10-s*18, -68-Math.max(0,co)*5,22+s*18,-72-Math.max(0,-co)*5,-13+s*21,-Math.max(0,co)*14,-11-s*21,-Math.max(0,-co)*14,1.1,1.2];
  return p;
 }
 if(f.state==='dash')return [-43,0,.40,-26,-62,28,-66,-18,-6,22,-9,1.5,1];
 if(f.state==='backdash')return [-46,0,-.16,-14,-72,22,-68,-10,-8,16,0,-1,1];
 if(f.state==='jump'||f.y<0){return f.vy<0?[-48,0,.08,-18,-78,18,-80,-12,-18,15,-22,0,0]:[-47,-1,-.02,-22,-68,16,-64,-15,-8,13,-14,0,0];}
 if(f.state==='crouch'){base[0]=-34;base[2]=.23;base[3]=-10;base[4]=-46;base[5]=18;base[6]=-48;base[11]=0;base[12]=1;base[0]+=br*.8;return base;}
 if(f.state==='walk'){
  const c=t*.23,s=Math.sin(c),co=Math.cos(c);
  return [-46.5+Math.abs(s)*2.0+Math.sin(c*2)*.5,1.2*Math.sin(c),.085+s*.022,-10-s*13,-57+co*1.8,18+s*13,-60-co*1.8,-12+s*15,-Math.max(0,co)*8,14-s*15,-Math.max(0,-co)*8,.6+s*.55,1+Math.abs(co)*.5];
 }
 if(f.state==='idle'){
  const p=base.slice(),bias=(lk==='shu'||lk==='chao'||lk==='xianyue')?1.2:0;
  p[1]+=bias+sway*.6;p[0]+=br*1.05;p[2]+=br*.014;p[3]+=-sw2*1.6;p[4]+=br*.9;p[5]+=sw2*1.8;p[6]+=br*.8;p[11]+=Math.sin(t*.028)*.7;p[12]+=Math.cos(t*.04)*.35;
  if(lk==='shu'){p[3]-=1.2;p[4]-=1.5;p[5]+=.4;}
  return p;
 }
 return null;
}
function galMixPose(a,b,k){const o=new Array(13);for(let i=0;i<13;i++)o[i]=a[i]+(b[i]-a[i])*k;return o;}
function clamp01(v){return v<0?0:v>1?1:v;}

/* ================= 2.5D 渲染小工具（复用 cr7.js 的 IK / 描线数学） ================= */
const GAL_CFG={
 hiou:{shW:20.6,hipW:18.4,waistK:.30,legW:9.5,armW:4.8,shOff:6.6},
 seiri:{shW:20.2,hipW:18.5,waistK:.29,legW:9.3,armW:4.7,shOff:6.6},
 qingteng:{shW:20.6,hipW:18.7,waistK:.30,legW:9.6,armW:4.8,shOff:6.7},
 chao:{shW:21.0,hipW:19.2,waistK:.30,legW:9.9,armW:4.9,shOff:6.8},
 xianyue:{shW:20.3,hipW:18.5,waistK:.29,legW:9.4,armW:4.7,shOff:6.6},
 frostmoon:{shW:20.8,hipW:18.9,waistK:.30,legW:9.7,armW:4.8,shOff:6.7},
 shu:{shW:21.2,hipW:19.6,waistK:.285,legW:10.1,armW:4.85,shOff:6.5}
};
function gvStockCol(look,pal){
 if(look==='shu')return pal.stock||'#0f0c13';
 if(look==='hiou')return pal.trim||'#ffe0ee';
 if(look==='seiri')return cr7MixHex(pal.vest2||'#2a1668','#1c1238',.35);
 if(look==='qingteng')return cr7MixHex(pal.vest2||'#125238','#061d14',.28);
 if(look==='chao')return cr7MixHex(pal.vest2||'#0b3f72','#061b2c',.25);
 if(look==='xianyue')return cr7MixHex(pal.vest2||'#232b66','#10152e',.2);
 return cr7MixHex(pal.vest||'#4fa6d9','#ffffff',.62);
}
function gvEdge(pal){return 'rgba(22,10,24,.88)';}
function gvBodyPath(c,T){
 const us=[0,.22,.46,.7,.9,1];const pts=[];
 for(const u of us)pts.push(T.at(u,-1));
 pts.push(T.at(1,-.5));pts.push(T.at(1,0));pts.push(T.at(1,.5));
 for(let i=us.length-1;i>=0;i--)pts.push(T.at(us[i],1));
 pts.push(T.at(0,.5));pts.push(T.at(0,0));pts.push(T.at(0,-.5));
 c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)c.lineTo(pts[i][0],pts[i][1]);c.closePath();
}
function gvGradient(c,x0,y0,x1,y1,col,lo,hi){
 const g=c.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,cr7Light(col,lo===undefined?.22:lo));g.addColorStop(.48,col);g.addColorStop(1,cr7Shade(col,hi===undefined?.62:hi));return g;
}
function gvStar(c,x,y,R,r,n,rot,col){c.save();c.translate(x,y);c.rotate(rot||0);c.fillStyle=col;c.beginPath();for(let i=0;i<n*2;i++){const a=i*Math.PI/n,rr=i%2?r:R;if(i===0)c.moveTo(Math.cos(a)*rr,Math.sin(a)*rr);else c.lineTo(Math.cos(a)*rr,Math.sin(a)*rr);}c.closePath();c.fill();c.restore();}
function gvFlower(c,x,y,r,col,center,rot){c.save();c.translate(x,y);c.rotate(rot||0);c.fillStyle=col;for(let i=0;i<5;i++){c.rotate(Math.PI*.4);c.beginPath();c.ellipse(r*.58,0,r*.6,r*.34,0,0,Math.PI*2);c.fill();}c.fillStyle=center||'#ffe9a8';c.beginPath();c.arc(0,0,r*.27,0,Math.PI*2);c.fill();c.restore();}
function gvCrescent(c,x,y,r,col,rot){
 c.save();c.translate(x,y);c.rotate(rot||0);c.fillStyle=col;c.beginPath();c.arc(0,0,r,-Math.PI*.5,Math.PI*.5);c.arc(r*.34,0,r*.84,Math.PI*.5,-Math.PI*.5,true);c.closePath();c.fill();c.restore();
}
function gvSnow(c,x,y,r,col,rot){c.save();c.translate(x,y);c.rotate(rot||0);c.strokeStyle=col;c.lineWidth=Math.max(.9,r*.13);c.lineCap='round';for(let i=0;i<6;i++){c.rotate(Math.PI/3);c.beginPath();c.moveTo(0,0);c.lineTo(r,0);c.moveTo(r*.55,0);c.lineTo(r*.78,-r*.3);c.moveTo(r*.55,0);c.lineTo(r*.78,r*.3);c.stroke();}c.restore();}
function gvLeaf(c,x,y,len,wid,rot,col,stroke){
 c.save();c.translate(x,y);c.rotate(rot);c.fillStyle=col;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(len*.5,-wid,len,0);c.quadraticCurveTo(len*.5,wid,0,0);c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=.8;c.beginPath();c.moveTo(0,0);c.lineTo(len*.9,0);c.stroke();}c.restore();
}
function gvDiamond(c,x,y,rx,ry,col){c.fillStyle=col;c.beginPath();c.moveTo(x,y-ry);c.lineTo(x+rx,y);c.lineTo(x,y+ry);c.lineTo(x-rx,y);c.closePath();c.fill();}
function gvWheat(c,x,y,rot,col){c.save();c.translate(x,y);c.rotate(rot);c.strokeStyle=col;c.lineWidth=1.1;for(let i=0;i<4;i++){c.beginPath();c.moveTo(0,i*2);c.quadraticCurveTo(7,-1+i*2,12,2+i*2);c.stroke();}c.restore();}
function gvBeads(c,x1,y1,x2,y2,n,r,col){for(let i=0;i<n;i++){const k=i/(n-1||1);c.fillStyle=col;c.beginPath();c.arc(x1+(x2-x1)*k,y1+(y2-y1)*k,r,0,Math.PI*2);c.fill();}}

/* ================= 七人专属弹道绘制（2.5D 漫画风） ================= */
function gvDrawProjectile(c,p,t,k){
 const r=p.r||15,col=p.col||'#ff9ecf',col2=p.col2||'#ffffff',ex=!!p.ex||!!p.superArch;
 c.save();c.globalCompositeOperation='lighter';
 c.globalAlpha=.55;c.strokeStyle=col2;c.lineWidth=1.4;c.beginPath();c.arc(0,0,r*(1.13+Math.sin(t*.35)*.05),0,Math.PI*2);c.stroke();
 switch(k){
  case 'fan':{
   c.rotate(t*.07);for(let i=0;i<5;i++){c.save();c.rotate(i*Math.PI*.4);const g=c.createLinearGradient(0,0,r*1.3,0);g.addColorStop(0,col2);g.addColorStop(.55,col);g.addColorStop(1,cr7Shade(col,.7));c.fillStyle=g;c.beginPath();c.moveTo(0,0);c.bezierCurveTo(r*.4,-r*.72,r*1.15,-r*.55,r*1.48,0);c.bezierCurveTo(r*1.15,r*.55,r*.4,r*.72,0,0);c.fill();c.restore();}
   c.fillStyle='#fff4d0';c.beginPath();c.arc(0,0,r*.22,0,Math.PI*2);c.fill();break;}
  case 'orbstaff':{
   c.rotate(t*.035);const R=r*(ex?1.35:1.08);
   for(let i=0;i<4;i++){c.save();c.rotate(i*Math.PI/4);c.fillStyle=i%2?col:col2;c.globalAlpha=.7;c.beginPath();c.moveTo(R*1.9,0);c.lineTo(R*.3,-R*.13);c.lineTo(-R*.22,0);c.lineTo(R*.3,R*.13);c.closePath();c.fill();c.restore();}
   gvStar(c,0,0,R*.95,R*.27,4,t*.02,col2);gvStar(c,0,0,R*.52,R*.16,4,-t*.02,'#fff');break;}
  case 'vine':{
   c.rotate(Math.sin(t*.25)*.24);
   c.strokeStyle=cr7Shade(col,.72);c.lineWidth=r*.22;c.lineCap='round';c.beginPath();c.moveTo(-r*1.8,Math.sin(t*.3)*r*.2);c.quadraticCurveTo(-r*.6,-r*.7,0,0);c.stroke();
   const g=c.createLinearGradient(0,-r,0,r);g.addColorStop(0,cr7Light(col,.4));g.addColorStop(.5,col);g.addColorStop(1,cr7Shade(col,.6));c.fillStyle=g;c.beginPath();c.ellipse(0,0,r*.88,r*.62,0,0,Math.PI*2);c.fill();
   c.strokeStyle=col2;c.lineWidth=1.3;c.beginPath();c.moveTo(-r*.5,0);c.quadraticCurveTo(0,-r*.24,r*.6,.15*r);c.stroke();
   gvLeaf(c,-r*.55,-r*.05,r*.9,r*.32,-2.2,cr7Light(col,.16),cr7Shade(col,.6));gvLeaf(c,-r*.38,r*.1,r*.78,r*.28,2.3,col2,cr7Shade(col,.68));break;}
  case 'trident':{
   c.rotate(Math.sin(t*.3)*.16);
   for(let i=0;i<3;i++){const g=c.createLinearGradient(-r*1.8,0,r*1.6,0);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.55,col);g.addColorStop(1,col2);c.fillStyle=g;c.globalAlpha=(ex?.95:.78)-i*.16;c.beginPath();c.moveTo(-r*1.8,Math.sin(t*.3+i)*r*.22);c.quadraticCurveTo(-r*.6,-r*(.68+i*.2),r*1.6,Math.sin(t*.2+i*.5)*r*(.12+i*.12));c.quadraticCurveTo(-r*.3,r*(.4+i*.17),-r*1.8,Math.sin(t*.3+i)*r*.22);c.fill();}
   c.globalAlpha=.85;for(let i=0;i<3;i++){c.fillStyle='#e8ffff';c.beginPath();c.arc(r*(.65+i*.42),-r*(.3-i*.12),r*.14,0,Math.PI*2);c.fill();}break;}
  case 'bow':{
   c.lineCap='round';
   if(p.fullMoon){c.globalAlpha=.55;c.strokeStyle=col2;c.lineWidth=2.2;c.beginPath();c.arc(-r*.5,0,r*2.04,-1.15,1.15);c.stroke();c.globalAlpha=.35;c.beginPath();c.arc(-r*.8,0,r*2.42,-1.05,1.05);c.stroke();}
   c.strokeStyle=col;c.lineWidth=Math.max(1.8,r*.16);c.beginPath();c.moveTo(-r*1.55,0);c.lineTo(r*1.7,0);c.stroke();
   c.fillStyle=col2;c.beginPath();c.moveTo(r*2.28,0);c.lineTo(r*1.3,-r*.42);c.lineTo(r*1.52,0);c.lineTo(r*1.3,r*.42);c.closePath();c.fill();
   c.strokeStyle=cr7Shade(col,.62);c.lineWidth=1.8;for(let i=0;i<2;i++){c.beginPath();c.moveTo(-r*1.35-i*4,-r*.26);c.lineTo(-r*1.9-i*4,-r*.46);c.stroke();}
   c.fillStyle=col2;c.beginPath();c.arc(r*.88,0,r*.18,0,Math.PI*2);c.fill();break;}
  case 'frostblade':{
   c.rotate(t*.04);const R=r*(ex?1.35:1.1);
   c.strokeStyle=cr7RGBA(col2,.38);c.lineWidth=1;for(let i=0;i<3;i++){c.beginPath();c.moveTo(-R*(1.1+i*.25),Math.sin(t*.4+i)*R*.45);c.lineTo(R*(1.2+i*.2),Math.sin(t*.4+i)*R*.45);c.stroke();}
   const g=c.createLinearGradient(-R,0,R*1.4,0);g.addColorStop(0,'rgba(255,255,255,.1)');g.addColorStop(.45,col);g.addColorStop(.8,col2);g.addColorStop(1,'#ffffff');c.fillStyle=g;
   c.beginPath();c.moveTo(R*1.75,0);c.lineTo(R*.32,-R*.52);c.lineTo(-R*1.15,0);c.lineTo(R*.32,R*.52);c.closePath();c.fill();
   c.strokeStyle='#fff';c.lineWidth=1.3;c.beginPath();c.moveTo(R*1.55,0);c.lineTo(-R*.85,0);c.stroke();gvSnow(c,-R*.05,0,R*.62,col2,t*.02);break;}
  case 'shu':{
   if(p.shape==='ribbon'){
    const g=c.createLinearGradient(-r*1.7,0,r*2.5,0);g.addColorStop(0,cr7RGBA(col2,0));g.addColorStop(.3,col2);g.addColorStop(.58,col);g.addColorStop(1,cr7Shade(col,.6));
    c.strokeStyle=g;c.lineWidth=Math.max(3,r*.58);c.lineCap='round';c.beginPath();c.moveTo(-r*1.7,0);c.bezierCurveTo(-r*.5,-r*1.15,r*.45,r*.95,r*1.55,0);c.bezierCurveTo(r*2.15,-r*.45,r*2.6,r*.1,r*2.95,r*.34);c.stroke();
    c.strokeStyle='rgba(255,255,255,.42)';c.lineWidth=1.3;c.beginPath();c.moveTo(-r*1.35,-r*.12);c.bezierCurveTo(-r*.4,-r*.95,r*.46,r*.76,r*1.5,-r*.12);c.stroke();
    c.save();c.translate(r*2.1,-r*.08);c.rotate(t*.06);for(let i=0;i<4;i++){c.fillStyle=i%2?col:col2;c.beginPath();c.ellipse(r*.3,0,r*.42,r*.27,0,0,Math.PI*2);c.fill();c.rotate(Math.PI*.5);}c.fillStyle='#280a18';c.beginPath();c.arc(0,0,r*.15,0,Math.PI*2);c.fill();c.restore();break;
   }
   c.rotate(t*.08);
   for(let i=3;i>=0;i--){c.fillStyle=i%2?col:cr7Light(col,.25);c.beginPath();c.ellipse(i*r*.16,0,r*(.58+i*.1),r*(.34+i*.08),i*.4,0,Math.PI*2);c.fill();}
   c.fillStyle='#2b0815';c.beginPath();c.arc(0,0,r*.28,0,Math.PI*2);c.fill();c.fillStyle=col2;c.beginPath();c.arc(r*.1,-r*.14,r*.12,0,Math.PI*2);c.fill();
   c.strokeStyle=cr7RGBA(col,.5);c.lineWidth=1.6;c.beginPath();c.arc(-r*.3,0,r*1.5,t*.3,t*.3+2.6);c.stroke();break;}
 }
 c.restore();return true;
}

/* ================= 龙之传人：皇帝 / 帝国元帅 冠冕与仪仗 ================= */
function galDrawWLRegaliaBack(c,f,pal,p,simple,sk){
 if(!f||f.char!==43||sk<3)return;
 const [hy,hx,lean,bhx,bhy,fhx,fhy,bfx,bfy,ffx,ffy,hdx,hdy]=p;
 const nx=hx+Math.sin(lean)*40,ny=hy-Math.cos(lean)*40;
 if(sk===3){
  if(!simple){c.save();c.globalCompositeOperation='lighter';
   const g=c.createRadialGradient(nx,ny-10,6,nx,ny-10,76);g.addColorStop(0,'rgba(255,222,122,.28)');g.addColorStop(.5,'rgba(170,86,255,.13)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.beginPath();c.arc(nx,ny-10,78,0,Math.PI*2);c.fill();
   for(let i=0;i<8;i++){const a=i*Math.PI/4+f.animT*.015;c.globalAlpha=.2+.1*Math.sin(f.animT*.11+i);c.strokeStyle=i%2?'#ffd166':'#b56cff';c.lineWidth=2;c.beginPath();c.moveTo(nx+Math.cos(a)*34,ny-10+Math.sin(a)*34);c.lineTo(nx+Math.cos(a)*66,ny-10+Math.sin(a)*66);c.stroke();}
   c.restore();}
  // 龙袍紫金披风
  c.save();c.translate(hx,hy);c.rotate(lean*.3);
  const sw=Math.sin(f.animT*.05)*4;
  const g2=c.createLinearGradient(-22,-28,18,58);g2.addColorStop(0,'#5a1b88');g2.addColorStop(.45,'#3a145a');g2.addColorStop(1,'#1b0c2e');
  c.fillStyle=g2;c.beginPath();c.moveTo(-15,-32);c.quadraticCurveTo(-34-sw,-2,-25-sw,49);c.lineTo(-6,41);c.lineTo(0,20);c.lineTo(9,43);c.lineTo(25+sw,49);c.quadraticCurveTo(26+sw,-5,14,-32);c.closePath();c.fill();
  c.strokeStyle='rgba(255,215,110,.72)';c.lineWidth=1.5;c.stroke();
  for(let i=0;i<5;i++){gvCrescent(c,-16+i*7,34+Math.abs(i-2)*2,3.2,'rgba(255,209,102,.7)',.3);}
  c.restore();
 }else if(sk===4){
  // 将旗 / 赤红披风
  c.save();c.translate(hx,hy);
  const sw=Math.sin(f.animT*.06)*4;
  const g=c.createLinearGradient(-30,-34,20,54);g.addColorStop(0,'#8e1730');g.addColorStop(.5,'#5e0e21');g.addColorStop(1,'#260913');
  c.fillStyle=g;c.beginPath();c.moveTo(-16,-32);c.quadraticCurveTo(-37-sw,-4,-28-sw,46);c.lineTo(-8,37);c.lineTo(0,15);c.lineTo(9,39);c.lineTo(27+sw,46);c.quadraticCurveTo(25+sw,-6,14,-32);c.closePath();c.fill();
  c.strokeStyle='rgba(255,209,102,.55)';c.lineWidth=1.4;c.stroke();
  c.restore();
  // 将旗：在角色背后升起玄金旌旗
  if(!simple){c.save();c.globalAlpha=.85;const bx=-26+Math.sin(f.animT*.04)*2,by=-120;
   c.strokeStyle='#cfa53b';c.lineWidth=2.5;c.beginPath();c.moveTo(bx,3);c.lineTo(bx,by);c.stroke();
   const fl=Math.sin(f.animT*.1)*5;const fg=c.createLinearGradient(bx,by,bx+34,by+42);fg.addColorStop(0,'#b3121f');fg.addColorStop(1,'#5b0a14');
   c.fillStyle=fg;c.beginPath();c.moveTo(bx,by);c.quadraticCurveTo(bx+18,by-4+fl,bx+36,by+4);c.quadraticCurveTo(bx+25,by+21-fl,bx+35,by+42);c.quadraticCurveTo(bx+15,by+36+fl,bx,by+41);c.closePath();c.fill();
   c.strokeStyle='#ffe09a';c.lineWidth=1.3;c.stroke();c.fillStyle='#ffe09a';c.font='900 15px "Microsoft YaHei",sans-serif';c.textAlign='center';c.fillText('帥',bx+18,by+26);c.restore();}
 }
}
function galDrawWLRegaliaFront(c,f,pal,p,simple,sk){
 if(!f||f.char!==43||sk<3)return;
 const [hy,hx,lean,bhx,bhy,fhx,fhy,bfx,bfy,ffx,ffy,hdx,hdy]=p;
 const nx=hx+Math.sin(lean)*40,ny=hy-Math.cos(lean)*40;
 const hcx=nx+Math.sin(lean)*13+hdx,hcy=ny-Math.cos(lean)*13+hdy,t=f.animT;
 c.save();c.translate(hcx,hcy);c.rotate(cr7Clamp(lean*.42,-.4,.5));c.scale(.94,.94);
 if(sk===3){
  // 冕冠：黑金冕板、前后垂旒
  c.fillStyle='#1b1028';cr7RR(c,-16,-22,32,7,2.5);c.fill();c.strokeStyle='#ffd166';c.lineWidth=1.4;c.stroke();
  c.fillStyle='#ffd166';gvDiamond(c,0,-19.5,4,3,'#ffe9a8');gvDiamond(c,-9,-19.5,2,2.2,'#d8a83a');gvDiamond(c,9,-19.5,2,2.2,'#d8a83a');
  c.save();c.translate(0,-23);c.rotate(-.05);const bg=c.createLinearGradient(-24,0,24,0);bg.addColorStop(0,'#191122');bg.addColorStop(.5,'#3b214c');bg.addColorStop(1,'#191122');c.fillStyle=bg;cr7RR(c,-25,-4,50,6,2.4);c.fill();c.strokeStyle='#ffd166';c.lineWidth=1.3;c.stroke();
  for(let i=0;i<6;i++){const bx=-21+i*8.4,sw=Math.sin(t*.06+i)*.9;c.strokeStyle='rgba(255,224,145,.8)';c.lineWidth=.8;c.beginPath();c.moveTo(bx,2);c.quadraticCurveTo(bx+sw,7,bx+sw*.5,13);c.stroke();
   for(let k=0;k<3;k++){c.fillStyle=k%2?'#ffe9a8':'#9fdcff';c.beginPath();c.arc(bx+sw*(.2+k*.16),5+k*3.2,1.15,0,Math.PI*2);c.fill();}}
  c.restore();
  if(!simple){for(let i=0;i<3;i++)cr7Glow(c,-8+i*8,2,4,'#ffd166',.12);}
 }else{
  // 帝国元帅：玄黑大檐帽 + 金翼徽 + 金穗肩章
  c.fillStyle='#131620';c.beginPath();c.moveTo(-14,-13);c.quadraticCurveTo(-16,-24,-3,-26);c.lineTo(7,-25);c.quadraticCurveTo(15,-23,14,-12);c.closePath();c.fill();
  c.fillStyle='#8e1730';cr7RR(c,-15,-14,29,4.5,1.8);c.fill();
  c.fillStyle='#1a1d2a';c.beginPath();c.moveTo(2,-13);c.quadraticCurveTo(15,-12,20,-8);c.quadraticCurveTo(10,-8,-4,-10);c.closePath();c.fill();c.strokeStyle='#ffd166';c.lineWidth=1;c.stroke();
  c.fillStyle='#ffd166';c.beginPath();c.moveTo(-2,-21);c.lineTo(10,-23);c.lineTo(20,-20);c.lineTo(10,-18);c.lineTo(-3,-18);c.closePath();c.fill();
  c.fillStyle='#9a1024';c.beginPath();c.arc(9,-20.5,2.3,0,Math.PI*2);c.fill();c.fillStyle='#ffe9a8';c.beginPath();c.arc(9,-20.5,.8,0,Math.PI*2);c.fill();
  for(let i=0;i<5;i++){c.strokeStyle='#ffd166';c.lineWidth=.9;c.beginPath();c.moveTo(8+i*2,-18);c.lineTo(10+i*2.4,-16-i*.3);c.stroke();}
 }
 c.restore();
 if(sk===4){
  // 肩章 / 流苏 / 胸前勋章
  const shY=ny+3.5;
  for(const sd of [-1,1]){
   const sx=nx+sd*8.5,sy=shY-2;
   c.save();c.translate(sx,sy);c.rotate(sd*.25);
   c.fillStyle='#1e2232';cr7RR(c,-9,-3.2,18,6.4,2.6);c.fill();c.strokeStyle='#ffd166';c.lineWidth=1.3;c.stroke();
   c.fillStyle='#ffd166';for(let i=0;i<6;i++){c.beginPath();c.ellipse(-7+i*2.8,4+Math.sin(t*.12+i)*.5,.9,4.2,.1*sd,0,Math.PI*2);c.fill();}
   c.restore();
  }
  // 斜挎红绶 + 两枚勋章
  const a=[nx+8,ny+9],b=[hx-6,hy+2];
  c.strokeStyle='rgba(180,24,43,.9)';c.lineWidth=4.4;c.lineCap='round';c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();
  c.strokeStyle='rgba(255,224,145,.8)';c.lineWidth=1.01;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();
  for(let k=0;k<2;k++){const u=.35+k*.24;const mx=nx+(hx-nx)*u+5+k*3,my=ny+(hy-ny)*u+6-k*2;
   gvStar(c,mx,my,4.2,1.8,5,0,'#ffd166');c.fillStyle=k?'#ffe9a8':'#95122b';c.beginPath();c.arc(mx,my,1.6,0,Math.PI*2);c.fill();}
 }
}

/* ================= 七人漫画建模：后发 / 披挂 / 腿 / 手臂 / 躯干 / 头 / 武器 ================= */
function gvShoe(c,pal,look,ax,ay,rot,back,simple){
 const boot=pal.boot||'#211522',trim=pal.trim||'#ffd166',metal=pal.metal||trim,edge='rgba(18,8,18,.9)';
 c.save();c.translate(ax,ay-2.1);c.rotate(cr7Clamp(rot,-.9,.9));
 const dark=back?cr7Shade(boot,.72):boot;
 // 鞋跟
 c.fillStyle=cr7Shade(boot,.5);c.beginPath();c.moveTo(-5.4,.3);c.lineTo(-6.5,5.6);c.lineTo(-4.4,5.6);c.lineTo(-2.6,1.1);c.closePath();c.fill();c.strokeStyle=edge;c.lineWidth=.7;c.stroke();
 // 鞋面
 c.fillStyle=edge;c.beginPath();c.moveTo(-4.8,-6.4);c.quadraticCurveTo(-6.3,-3.2,-5.3,.8);c.lineTo(-4.3,2.8);c.lineTo(5.2,2.8);c.quadraticCurveTo(10.2,2.3,14.1,.7);c.quadraticCurveTo(10.8,-2.4,6.4,-3.6);c.quadraticCurveTo(4.9,-5.2,4.4,-7.4);c.closePath();c.fill();
 const g=c.createLinearGradient(0,-7,0,3);g.addColorStop(0,cr7Light(dark,.40));g.addColorStop(.45,dark);g.addColorStop(1,cr7Shade(dark,.55));
 c.fillStyle=g;c.beginPath();c.moveTo(-3.8,-5.6);c.quadraticCurveTo(-5.1,-2.9,-4.3,.8);c.lineTo(-3.4,2);c.lineTo(4.8,2);c.quadraticCurveTo(9.7,1.6,13,.5);c.quadraticCurveTo(10,-2,6,-3);c.quadraticCurveTo(4.5,-4.6,3.8,-6.5);c.closePath();c.fill();
 c.strokeStyle=edge;c.lineWidth=1;c.stroke();
 // 鞋头高光与鞋底金边
 c.strokeStyle=cr7RGBA(pal.fx2||'#fff',.55);c.lineWidth=1.0;c.beginPath();c.moveTo(5.3,-1.6);c.quadraticCurveTo(9,-1,11.4,.1);c.stroke();
 c.strokeStyle=cr7RGBA(trim,.9);c.lineWidth=1.2;c.beginPath();c.moveTo(-3.8,2);c.lineTo(12.8,.5);c.stroke();
 // 踝带 / 扣
 c.strokeStyle=trim;c.lineWidth=1.5;c.beginPath();c.moveTo(-3.5,-4.2);c.lineTo(3.4,-3.4);c.stroke();c.fillStyle=metal;c.beginPath();c.arc(1.4,-3.8,1.05,0,Math.PI*2);c.fill();
 if(look==='shu'){c.strokeStyle=cr7RGBA(trim,.8);c.lineWidth=.8;c.beginPath();c.moveTo(5,-2.8);c.lineTo(7.6,.6);c.moveTo(8,-2.3);c.lineTo(10.2,.3);c.stroke();}
 else if(look==='hiou'||look==='seiri'||look==='qingteng'){c.fillStyle=trim;c.beginPath();c.arc(2.2,-4.2,1.25,0,Math.PI*2);c.fill();c.beginPath();c.ellipse(0,-4.5,2.2,1.2,-.45,0,Math.PI*2);c.fill();}
 c.restore();
}
function gvLeg(c,f,pal,hx,hy,fx,fy,side,back,cfg,t,simple,look){
 const skin=pal.arm||'#f2cdb8',skinD=cr7Shade(skin,.75),skinL=cr7Light(skin,.2),edge=gvEdge(pal),legW=cfg.legW;
 const hipX=hx+side,hipY=hy+1.1,j=cr7IK(hipX,hipY,fx,fy,28.2,28.0,-1);
 const kx=j.jx,ky=j.jy,ax=j.tx,ay=j.ty;
 // 大腿裸肌
 cr7Seg(c,hipX,hipY,kx,ky,legW+2.3,edge);
 cr7Seg(c,hipX,hipY,kx,ky,legW,back?cr7Shade(skin,.88):skin);
 if(!simple){
  cr7Seg(c,cr7MixNum(hipX,kx,.14),cr7MixNum(hipY,ky,.14)-1,cr7MixNum(hipX,kx,.78),cr7MixNum(hipY,ky,.78)-1,legW*.27,back?cr7RGBA(skinL,.18):cr7RGBA(skinL,.48));
  cr7Seg(c,cr7MixNum(hipX,kx,.22),cr7MixNum(hipY,ky,.22)+1.6,cr7MixNum(hipX,kx,.86),cr7MixNum(hipY,ky,.86)+1.6,legW*.2,cr7RGBA(skinD,.25));
 }
 // 膝盖
 c.fillStyle=back?cr7Shade(skin,.9):skin;c.beginPath();c.arc(kx,ky,legW*.43,0,Math.PI*2);c.fill();
 c.strokeStyle=cr7Shade(skin,.6);c.lineWidth=.85;c.beginPath();c.arc(kx+.6,ky+.9,legW*.24,.25,2.2);c.stroke();
 // 大腿袜口 → 小腿袜
 const dx=kx-hipX,dy=ky-hipY,mx=ax-kx,my=ay-ky;
 const sock=back?cr7Shade(gvStockCol(look,pal),.84):gvStockCol(look,pal);
 const thighStart=(look==='shu')?.255:.42;
 const sx=hipX+dx*thighStart,sy=hipY+dy*thighStart;
 // 小腿裸肌与袜
 cr7Seg(c,kx,ky,ax,ay,legW*.82+2.2,edge);
 cr7Seg(c,kx,ky,ax,ay,legW*.78,back?cr7Shade(skin,.90):skin);
 if(look==='shu'){
  c.save();c.globalAlpha=back?.84:.76;c.strokeStyle=sock;c.lineCap='round';
  c.lineWidth=legW+1.2;c.beginPath();c.moveTo(sx,sy);c.lineTo(kx,ky);c.stroke();
  c.lineWidth=legW*.82;c.beginPath();c.moveTo(kx,ky);c.lineTo(ax,ay);c.stroke();c.restore();
  if(!simple){
   cr7Seg(c,cr7MixNum(sx,kx,.1)-1.2,cr7MixNum(sy,ky,.1),cr7MixNum(sx,kx,.85)-1.2,cr7MixNum(sy,ky,.85),1.5,cr7RGBA('#ffffff',back?.13:.26));
   cr7Seg(c,cr7MixNum(kx,ax,.08)-1.1,cr7MixNum(ky,ay,.08),cr7MixNum(kx,ax,.9)-1.1,cr7MixNum(ky,ay,.9),1.2,cr7RGBA('#ffffff',back?.1:.22));
  }
 }else{
  cr7Seg(c,sx,sy,kx,ky,legW*.98,sock);
  cr7Seg(c,kx,ky,ax,ay,legW*.82,sock);
  if(!simple){
   cr7Seg(c,cr7MixNum(sx,kx,.16)-1.1,cr7MixNum(sy,ky,.16),cr7MixNum(sx,kx,.9)-1.1,cr7MixNum(sy,ky,.9),1.35,'rgba(255,255,255,.25)');
   cr7Seg(c,cr7MixNum(kx,ax,.15)-1,cr7MixNum(ky,ay,.15),cr7MixNum(kx,ax,.86)-1,cr7MixNum(ky,ay,.86),1.1,'rgba(255,255,255,.2)');
  }
 }
 // 袜口蕾丝边
 cr7Seg(c,hipX+dx*(thighStart-.035),hipY+dy*(thighStart-.035),sx,sy,legW+1.2,cr7Shade(sock,.62));
 cr7Seg(c,hipX+dx*(thighStart+.012),hipY+dy*(thighStart+.012),sx,sy,legW+1.0,look==='shu'?'#08070b':cr7Light(sock,.22));
 if(!simple){
  const n=5;for(let i=0;i<n;i++){const k=i/(n-1);const px=hipX+dx*(thighStart+.06),py=hipY+dy*(thighStart+.06);c.fillStyle=cr7Light(sock,.35);c.beginPath();c.arc(px+mx*(k-.5)*.3+ (k-.5)*legW*.8,py+ (k-.5)*legW*.18,1.05,0,Math.PI*2);c.fill();}
  if(look==='hiou'||look==='seiri'||look==='qingteng'){gvFlower(c,sx+legW*.3,sy+1.5,2.9,pal.trim||'#fff',pal.fx2||'#ffe9a8',t*.01);}
 }
 if(look==='shu'){
  // 吊带袜双向绑带
  c.strokeStyle=cr7Shade(sock,.3);c.lineWidth=1.45;c.lineCap='round';c.beginPath();c.moveTo(hipX+side*.3,hipY-3);c.lineTo(sx-2.6,sy-1);c.stroke();c.beginPath();c.moveTo(hipX+side*.3+3.8,hipY-2.8);c.lineTo(sx+2.6,sy-1);c.stroke();
  c.fillStyle=pal.metal||'#ffd166';c.beginPath();c.arc(sx-2.6,sy-1,1.1,0,Math.PI*2);c.fill();c.beginPath();c.arc(sx+2.6,sy-1,1.1,0,Math.PI*2);c.fill();
 }
 // 鞋
 const rot=cr7Clamp((Math.atan2(ay-ky,ax-kx)-Math.PI/2)*.58,-.92,.92);
 gvShoe(c,pal,look,ax,ay,rot,back,simple);
 return [ax,ay];
}
function gvArm(c,f,pal,sx,sy,tx,ty,isFront,cfg,simple,t,look){
 const skin=pal.arm||'#f2cdb8',skinD=cr7Shade(skin,.74),skinL=cr7Light(skin,.2),edge=gvEdge(pal),armW=cfg.armW;
 const j=cr7IK(sx,sy,tx,ty,18.4,19.2,1),ex=j.jx,ey=j.jy,wx=j.tx,wy=j.ty;
 // 裸臂
 cr7Seg(c,sx,sy,ex,ey,armW+2.4,edge);cr7Seg(c,ex,ey,wx,wy,armW+1.9,edge);
 cr7Seg(c,sx,sy,ex,ey,armW,isFront?skin:cr7Shade(skin,.88));
 cr7Seg(c,ex,ey,wx,wy,armW*.82,isFront?skin:cr7Shade(skin,.88));
 if(!simple){
  cr7Seg(c,cr7MixNum(sx,ex,.22),cr7MixNum(sy,ey,.22)-1,cr7MixNum(sx,ex,.86),cr7MixNum(sy,ey,.86)-1,armW*.24,cr7RGBA(skinL,.55));
  cr7Seg(c,cr7MixNum(ex,wx,.14),cr7MixNum(ey,wy,.14)-.9,cr7MixNum(ex,wx,.7),cr7MixNum(ey,wy,.7)-.9,armW*.2,cr7RGBA(skinL,.45));
 }
 c.fillStyle=isFront?skin:cr7Shade(skin,.88);c.beginPath();c.arc(ex,ey,armW*.46,0,Math.PI*2);c.fill();
 // 衣袖 / 臂饰
 const sleeve=(pal.vest||'#6495ed'),trim=pal.trim||'#ffd166',metal=pal.metal||trim;
 if(look==='hiou'){
  const mx=cr7MixNum(sx,ex,.44),my=cr7MixNum(sy,ey,.44),cx=cr7MixNum(sx,ex,.9)+1,cy=cr7MixNum(sy,ey,.9)+4;
  const sg=c.createLinearGradient(sx,sy,ex,ey);sg.addColorStop(0,cr7Light(sleeve,.3));sg.addColorStop(.55,sleeve);sg.addColorStop(1,cr7Shade(sleeve,.68));
  c.fillStyle=sg;c.strokeStyle=edge;c.lineWidth=1.2;c.beginPath();c.moveTo(sx-armW*.9,sy-2.6);c.quadraticCurveTo(sx-4,ey-1,cx-3,cy);c.quadraticCurveTo(mx+6,cy+3,mx+7,my+1);c.quadraticCurveTo(ex+3,sy-1,sx+armW*.9,sy-2.8);c.closePath();c.fill();c.stroke();
  c.strokeStyle=trim;c.lineWidth=1.8;c.beginPath();c.moveTo(mx+4,cy+3-2);c.quadraticCurveTo(mx+6,my+4,cx-2,cy-1);c.stroke();
  if(!simple){gvFlower(c,mx+1,my+4,3.1,pal.fx||pal.vest2||'#ff8fc2',trim,t*.007);}
 }else if(look==='seiri'){
  // 星辉臂环 + 薄纱飘带
  const gx=cr7MixNum(sx,ex,.68),gy=cr7MixNum(sy,ey,.68);cr7Seg(c,gx-1,gy-2,gx+1,gy+2,armW+1,trim);
  cr7Seg(c,cr7MixNum(ex,wx,.55),cr7MixNum(ey,wy,.55),cr7MixNum(ex,wx,.8),cr7MixNum(ey,wy,.8),armW*.94,cr7RGBA(pal.fx,.55));
  gvStar(c,gx+1.4,gy-.5,3.2,1.3,4,t*.025,'#fff3c4');
 }else if(look==='qingteng'){
  const gx=cr7MixNum(ex,wx,.52),gy=cr7MixNum(ey,wy,.52);cr7Seg(c,gx-1,gy-1,cr7MixNum(ex,wx,.92),cr7MixNum(ey,wy,.92),armW*.96,cr7Shade(sleeve,.78));
  gvLeaf(c,gx-1,gy-2,armW*1.7,armW*.72,-.55,cr7Light(sleeve,.16),trim);gvLeaf(c,gx+.5,gy+2,armW*1.4,armW*.6,.45,pal.fx2||trim,trim);
 }else if(look==='chao'){
  const gx=cr7MixNum(ex,wx,.48),gy=cr7MixNum(ey,wy,.48);cr7Seg(c,gx-1,gy-1,gx+1,gy+1,armW*.95,metal);cr7Seg(c,cr7MixNum(ex,wx,.78),cr7MixNum(ey,wy,.78),cr7MixNum(ex,wx,.88),cr7MixNum(ey,wy,.88),armW*1.05,trim);
  gvLeaf(c,gx-.5,gy+2,armW*1.8,armW*.55,1.05,cr7RGBA(pal.fx,.6),null);
 }else if(look==='xianyue'){
  const gx=cr7MixNum(ex,wx,.25);cr7Seg(c,gx,cr7MixNum(ey,wy,.25),wx,wy,armW*.89,cr7Shade(sleeve,.6));
  cr7Seg(c,cr7MixNum(ex,wx,.26),cr7MixNum(ey,wy,.26),cr7MixNum(ex,wx,.35),cr7MixNum(ey,wy,.35),armW*1.02,trim);
  if(!simple)cr7Seg(c,cr7MixNum(ex,wx,.4)-1,cr7MixNum(ey,wy,.4),cr7MixNum(ex,wx,.9)-1,cr7MixNum(ey,wy,.9),1,'rgba(255,255,255,.27)');
 }else if(look==='frostmoon'){
  const gx=cr7MixNum(ex,wx,.2);cr7Seg(c,gx,cr7MixNum(ey,wy,.2),wx,wy,armW*.88,cr7MixHex(pal.trim||'#e8f8ff','#ffffff',.3));cr7Seg(c,cr7MixNum(ex,wx,.22),cr7MixNum(ey,wy,.22),cr7MixNum(ex,wx,.32),cr7MixNum(ey,wy,.32),armW*1.02,trim);
  gvSnow(c,cr7MixNum(ex,wx,.55),cr7MixNum(ey,wy,.55),3,cr7RGBA(trim,.85),t*.015);
 }else if(look==='shu'){
  const me=cr7MixNum(sx,ex,.72),ne=cr7MixNum(sy,ey,.72),mw=cr7MixNum(ex,wx,.83),nw=cr7MixNum(ey,wy,.83);
  const sg=c.createLinearGradient(sx,sy,mw,nw);sg.addColorStop(0,cr7Light(sleeve,.22));sg.addColorStop(.42,sleeve);sg.addColorStop(.8,cr7Shade(sleeve,.7));sg.addColorStop(1,cr7Shade(sleeve,.5));
  cr7Seg(c,sx,sy,ex,ey,armW+2.6,edge);cr7Seg(c,ex,ey,mw,nw,armW+2.1,edge);
  cr7Seg(c,sx,sy,ex,ey,armW+1.2,sg);cr7Seg(c,ex,ey,mw,nw,armW*.96,cr7Shade(sleeve,.86));
  cr7Seg(c,cr7MixNum(sx,ex,.8),cr7MixNum(sy,ey,.8),ex,ey,armW+1.8,cr7Shade(sleeve,.72));
  cr7Seg(c,cr7MixNum(ex,mw,.76),cr7MixNum(ey,nw,.76),mw,nw,armW*1.3,pal.glovesleeve||trim);
  cr7Seg(c,cr7MixNum(ex,mw,.86),cr7MixNum(ey,nw,.86),cr7MixNum(ex,mw,.91),cr7MixNum(ey,nw,.91),armW*1.3,edge);
  if(isFront&&!simple){c.fillStyle=trim;for(let i=0;i<2;i++){c.beginPath();c.arc(cr7MixNum(sx,ex,.24+i*.17)+1,cr7MixNum(sy,ey,.24+i*.17)-.3,1.05,0,Math.PI*2);c.fill();}}
  cr7Seg(c,cr7MixNum(ex,wx,.76),cr7MixNum(ey,wy,.76),wx,wy,armW*.88,pal.glove||pal.vest); // 红手套
 }
 // 手套 / 护腕 / 手
 const wristA=look==='xianyue'||look==='frostmoon'?cr7MixNum(ex,wx,.7):cr7MixNum(ex,wx,.84);
 if(look!=='shu'){
  const wgx=look==='xianyue'||look==='frostmoon'?ex:cr7MixNum(ex,wx,.83);
  const wgy=look==='xianyue'||look==='frostmoon'?ey:cr7MixNum(ey,wy,.83);
  if(look==='xianyue'||look==='frostmoon'){
   cr7Seg(c,wx- (wx-ex)*.2,wy-(wy-ey)*.2,wx,wy,armW*.88,cr7Shade(pal.suit||'#1a2148',.8));
   cr7Seg(c,cr7MixNum(ex,wx,.84),cr7MixNum(ey,wy,.84),cr7MixNum(ex,wx,.94),cr7MixNum(ey,wy,.94),armW*.86,cr7RGBA(trim,.8));
  }else{
   cr7Seg(c,wgx,wgy,cr7MixNum(ex,wx,.96),cr7MixNum(ey,wy,.96),armW*.92,trim);cr7Seg(c,wgx,wgy+1.4,cr7MixNum(ex,wx,.96),cr7MixNum(ey,wy,.96)+1.4,1.2,metal);
  }
 }
 const ang=Math.atan2(wy-ey,wx-ex);
 c.save();c.translate(wx,wy);c.rotate(ang);
 const handCol=look==='shu'?(pal.glove||pal.vest):(look==='xianyue'||look==='frostmoon'?cr7MixHex(pal.suit||'#1a2148','#ffffff',.3):(isFront?skin:cr7Shade(skin,.88)));
 c.fillStyle=handCol;c.strokeStyle=edge;c.lineWidth=1;c.beginPath();c.ellipse(2,0,4.5,3.5,0,0,Math.PI*2);c.fill();c.stroke();
 c.beginPath();c.ellipse(.6,-2.8,1.9,1.25,-.45,0,Math.PI*2);c.fill();c.stroke();
 if(!simple){c.fillStyle='rgba(255,255,255,.26)';c.beginPath();c.ellipse(1.5,-1.4,1.8,.75,-.25,0,Math.PI*2);c.fill();}
 c.restore();
 return [wx,wy];
}

function gvPoly(c,pts,fill,stroke,lw){c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)c.lineTo(pts[i][0],pts[i][1]);c.closePath();if(fill){c.fillStyle=fill;c.fill();}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw||1;c.lineJoin='round';c.stroke();}}
function gvTorso(c,f,pal,hx,hy,nx,ny,lean,cfg,simple,t,look){
 const skin=pal.arm||'#f2cdb8',skinD=cr7Shade(skin,.75),skinL=cr7Light(skin,.22),edge=gvEdge(pal);
 const T=cr7TorsoFrame(hx,hy,nx,ny,cfg.shW,cfg.hipW,cfg.waistK),at=T.at;
 const skinGrad=c.createLinearGradient(nx-4,ny,hx+5,hy+12);skinGrad.addColorStop(0,skinL);skinGrad.addColorStop(.5,skin);skinGrad.addColorStop(1,skinD);
 const trim=pal.trim||'#ffd166',metal=pal.metal||trim,fx2=pal.fx2||'#fff';
 c.fillStyle=skinGrad;gvBodyPath(c,T);c.fill();
 const baseCol=pal.vest||'#7c4fff',darkCol=pal.vest2||cr7Shade(baseCol,.55);
 const drawFabric=(col)=>{c.fillStyle=gvGradient(c,nx,ny-4,hx+5,hy+12,col,.2,.63);gvBodyPath(c,T);c.fill();};
 const line=(a,b,w,col,alpha)=>{if(alpha!==undefined)c.globalAlpha=alpha;c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();if(alpha!==undefined)c.globalAlpha=1;};
 const bust=()=>{if(simple)return;c.save();gvBodyPath(c,T);c.clip();c.globalAlpha=.25;c.strokeStyle='#351426';c.lineWidth=1.15;let a=at(.18,.25),b=at(.31,.46),d=at(.43,.22);c.beginPath();c.moveTo(a[0],a[1]);c.quadraticCurveTo(b[0],b[1],d[0],d[1]);c.stroke();a=at(.18,-.25);b=at(.31,-.46);d=at(.43,-.22);c.beginPath();c.moveTo(a[0],a[1]);c.quadraticCurveTo(b[0],b[1],d[0],d[1]);c.stroke();c.globalAlpha=.2;c.fillStyle='#fff5e6';c.beginPath();c.ellipse(at(.25,.28)[0],at(.25,.28)[1],5,2.1,.2,0,Math.PI*2);c.fill();c.beginPath();c.ellipse(at(.25,-.28)[0],at(.25,-.28)[1],5,2.1,-.2,0,Math.PI*2);c.fill();c.restore();};
 const waistBand=(u0,u1,col,edgeCol)=>{gvPoly(c,[at(u0,-1),at(u1,-1),at(u1,1),at(u0,1)],col,edge,1.3);line(at(u0+.015,-1),at(u0+.015,1),1.2,edgeCol);line(at(u1-.015,-1),at(u1-.015,1),1.2,edgeCol);};
 if(look==='hiou'){
  drawFabric(baseCol);
  gvPoly(c,[at(0,-.46),at(0,.46),at(.27,.06)],gvGradient(c,nx,ny,hx,hy+8,skin,.22,.73),null);
  line(at(.015,-.45),at(.27,.06),4.0,darkCol);line(at(.015,.45),at(.27,.06),4.0,darkCol);
  line(at(.02,-.445),at(.265,.06),1.6,trim);line(at(.02,.445),at(.265,.06),1.6,trim);
  bust();
  waistBand(.66,.9,darkCol,trim);
  line(at(.79,-.98),at(.775,.98),2.0,trim);
  const bow=at(.8,.62);gvFlower(c,bow[0],bow[1],5.2,trim,pal.fx||'#ff8fc2',.4);
  if(!simple){gvFlower(c,at(.39,.7)[0],at(.39,.7)[1],4.2,cr7RGBA(trim,.8),trim,.2);gvFlower(c,at(.5,-.28)[0],at(.5,-.28)[1],3.6,cr7RGBA(fx2,.75),trim,.8);gvFlower(c,at(.35,-.42)[0],at(.35,-.42)[1],3.3,cr7RGBA(pal.fx||'#ff8fc2',.8),trim,.3);}
 }else if(look==='seiri'){
  drawFabric(baseCol);
  gvPoly(c,[at(0,-.95),at(.2,-.9),at(.24,-.7),at(.28,-.42),at(.235,-.09),at(.31,.11),at(.255,.42),at(.22,.74),at(.2,.9),at(0,.95)],skinGrad,null);
  line(at(.21,-.8),at(.28,-.42),2.2,trim);line(at(.28,-.42),at(.235,-.09),2.2,trim);line(at(.235,-.09),at(.31,.11),2.2,trim);line(at(.31,.11),at(.255,.42),2.2,trim);line(at(.255,.42),at(.22,.76),2.2,trim);
  if(!simple){gvBeads(c,at(.235,-.09)[0],at(.235,-.09)[1],at(.31,.11)[0],at(.31,.11)[1],5,1.15,'#fff3c4');gvStar(c,at(.4,.53)[0],at(.4,.53)[1],4.4,1.9,4,.3,trim);gvStar(c,at(.44,-.32)[0],at(.44,-.32)[1],3.6,1.6,4,.1,cr7RGBA(fx2,.8));}
  bust();
  waistBand(.81,.95,darkCol,trim);
  gvStar(c,at(.88,.18)[0],at(.88,.18)[1],4.5,2.1,4,.2,trim);c.fillStyle='#fff';c.beginPath();c.arc(at(.88,.18)[0],at(.88,.18)[1],1.05,0,Math.PI*2);c.fill();
 }else if(look==='qingteng'){
  drawFabric(baseCol);
  gvPoly(c,[at(0,-.4),at(0,.4),at(.255,.035)],gvGradient(c,nx,ny,hx,hy+8,skin,.22,.72),null);
  line(at(.012,-.39),at(.25,.035),3.6,darkCol);line(at(.012,.39),at(.25,.035),3.6,darkCol);
  line(at(.02,-.385),at(.245,.035),1.5,trim);line(at(.02,.385),at(.245,.035),1.5,trim);
  // 斜向藤带 + 叶脉
  gvPoly(c,[at(.16,-.97),at(.22,-.95),at(.76,.9),at(.69,.93)],darkCol,cr7RGBA(trim,.5),1.3);
  line(at(.2,-.955),at(.72,.9),1.1,trim,.8);
  if(!simple){gvLeaf(c,at(.35,.52)[0],at(.35,.52)[1],11,4.8,-.45,cr7Light(baseCol,.18),trim);gvLeaf(c,at(.35,.52)[0]-4,at(.35,.52)[1]+1,8,3.4,2.35,cr7Shade(baseCol,.74),trim);gvFlower(c,at(.39,.54)[0]+2,at(.39,.54)[1]-2,3.5,pal.fx2||'#fff',trim,.4);gvLeaf(c,at(.44,-.32)[0],at(.44,-.32)[1],8,3.2,-.2,cr7RGBA(fx2,.72),null);}
  bust();
  waistBand(.77,.94,darkCol,trim);
  line(at(.855,-.98),at(.835,.98),2.0,trim);
  gvLeaf(c,at(.87,.6)[0],at(.87,.6)[1],8,3.3,-.65,trim,cr7Shade(baseCol,.5));
 }else if(look==='chao'){
  drawFabric(baseCol);
  gvPoly(c,[at(0,-.48),at(0,.48),at(.29,.02)],gvGradient(c,nx,ny,hx,hy+8,skin,.22,.73),null);
  line(at(.012,-.465),at(.285,.02),2.0,trim);line(at(.012,.465),at(.285,.02),2.0,trim);
  if(!simple){c.save();gvBodyPath(c,T);c.clip();c.globalAlpha=.32;c.strokeStyle=fx2;c.lineWidth=.9;for(let u=.3;u<=.7;u+=.14)for(let v=-.7;v<=.72;v+=.34){const p=at(u,v);c.beginPath();c.arc(p[0],p[1],3.1,.15,Math.PI-.15);c.stroke();}c.restore();}
  bust();
  waistBand(.78,.93,darkCol,trim);
  const sh=at(.86,.22);c.fillStyle=trim;c.beginPath();c.moveTo(sh[0]-8,sh[1]+2);c.quadraticCurveTo(sh[0],sh[1]-9,sh[0]+8,sh[1]+2);c.quadraticCurveTo(sh[0]+4,sh[1]+7,sh[0],sh[1]+8);c.quadraticCurveTo(sh[0]-4,sh[1]+7,sh[0]-8,sh[1]+2);c.closePath();c.fill();c.strokeStyle=darkCol;c.lineWidth=.9;for(let i=-1;i<=1;i++){c.beginPath();c.moveTo(sh[0],sh[1]+6);c.lineTo(sh[0]+i*5,sh[1]);c.stroke();}c.fillStyle='#fff';c.beginPath();c.arc(sh[0],sh[1]+5,2.3,0,Math.PI*2);c.fill();
 }else if(look==='xianyue'){
  drawFabric(pal.suit||'#141a2e');
  gvPoly(c,[at(0,-.95),at(.19,-.9),at(.24,-.69),at(.285,-.4),at(.2,-.09),at(.315,.055),at(.235,.42),at(.195,.76),at(.185,.92),at(0,.95)],gvGradient(c,nx,ny,hx,hy+8,skin,.22,.72),null);
  line(at(.205,-.8),at(.285,-.4),1.8,trim);line(at(.285,-.4),at(.2,-.09),1.8,trim);line(at(.2,-.09),at(.315,.055),1.8,trim);line(at(.315,.055),at(.235,.42),1.8,trim);line(at(.235,.42),at(.195,.76),1.8,trim);
  if(!simple){gvCrescent(c,at(.39,.55)[0],at(.39,.55)[1],4.6,trim,-.3);gvStar(c,at(.45,-.28)[0],at(.45,-.28)[1],3.4,1.35,4,.2,cr7RGBA(trim,.85));}
  c.save();c.globalAlpha=.28;gvPoly(c,[at(.25,-.98),at(.32,-.97),at(.86,.86),at(.78,.9)],trim,null);c.restore();
  bust();
  waistBand(.8,.94,darkCol,trim);
  gvCrescent(c,at(.87,.22)[0],at(.87,.22)[1],4.8,trim,.1);
 }else if(look==='frostmoon'){
  drawFabric(baseCol);
  gvPoly(c,[at(0,-.43),at(0,.43),at(.245,.03)],gvGradient(c,nx,ny,hx,hy+8,skin,.24,.7),null);
  // 高领立领
  gvPoly(c,[at(0,-1.04),at(.165,-1.03),at(.18,-.78),at(.035,-.72)],cr7Shade(pal.vest2||'#1c4a70',1.0),trim,1.2);
  line(at(.012,-.43),at(.235,.03),2.7,darkCol);line(at(.012,.43),at(.235,.03),2.7,darkCol);line(at(.02,-.425),at(.225,.03),1.15,trim);line(at(.02,.425),at(.225,.03),1.15,trim);
  if(!simple){gvSnow(c,at(.4,.52)[0],at(.4,.52)[1],4.6,trim,.2);gvSnow(c,at(.46,-.28)[0],at(.46,-.28)[1],3.2,cr7RGBA(fx2,.8),.5);line(at(.48,-.82),at(.67,.65),1.1,fx2,.45);line(at(.57,-.8),at(.82,.55),1.1,fx2,.33);}
  bust();
  waistBand(.81,.94,darkCol,trim);
  gvSnow(c,at(.87,.25)[0],at(.87,.25)[1],4.3,trim,.1);
 }else if(look==='shu'){
  // 黑色蕾丝束身衣（内搭），保留肩颈与锁骨肌肤
  const corsetCol=pal.suit||'#171117';
  gvPoly(c,[at(.15,-1),at(.19,-.78),at(.23,-.62),at(.205,-.5),at(.27,-.28),at(.27,-.05),at(.3,.06),at(.25,.36),at(.2,.58),at(.16,.8),at(.15,1),at(1,1),at(1,-1)],gvGradient(c,nx,ny,hx,hy+12,corsetCol,.55,.35),edge,1.3);
  // 红黑机车夹克：左右垂坠翻领
  const jcol=pal.vest||'#981232';
  gvPoly(c,[at(.02,-.98),at(.15,-.7),at(.45,-.53),at(.78,-.45),at(.74,-.7),at(.22,-.99)],gvGradient(c,nx,ny-4,hx,hy+4,jcol,.35,.65),edge,1.3);
  gvPoly(c,[at(.02,.98),at(.14,.7),at(.44,.54),at(.78,.45),at(.74,.7),at(.22,.99)],gvGradient(c,nx,ny-4,hx,hy+4,jcol,.25,.73),edge,1.3);
  line(at(.19,-.68),at(.74,-.48),1.6,trim);line(at(.18,.69),at(.74,.48),1.6,trim);
  // 白色蕾丝胸口边 + 金色纽扣
  if(!simple){line(at(.27,-.42),at(.29,-.08),1.4,cr7RGBA(fx2,.8));line(at(.29,-.08),at(.3,.06),1.4,cr7RGBA(fx2,.8));line(at(.3,.07),at(.245,.38),1.4,cr7RGBA(fx2,.8));
   for(let i=0;i<4;i++){const p=at(.38+i*.07,.28-i*.17);gvFlower(c,p[0],p[1],1.8,cr7RGBA(trim,.8),trim,i*.5);}
   for(let i=0;i<3;i++){const p=at(.26+i*.1,.33+i*.09);c.fillStyle=trim;c.beginPath();c.arc(p[0],p[1],1.25,0,Math.PI*2);c.fill();}
   cr7Seg(c,at(.3,-.85)[0],at(.3,-.85)[1],at(.68,-.48)[0],at(.68,-.48)[1],1.15,'rgba(255,255,255,.27)');
  }
  bust();
  waistBand(.86,.99,cr7Shade(corsetCol,.56),trim);
  line(at(.93,-1),at(.925,1),2.0,trim);
  gvFlower(c,at(.96,.1)[0],at(.96,.1)[1],4.4,trim,pal.fx||'#ff3b6b',.4);
 }
 // 主轮廓与蕾丝高光
 c.strokeStyle=edge;c.lineWidth=1.55;c.lineJoin='round';gvBodyPath(c,T);c.stroke();
 if(!simple){c.save();gvBodyPath(c,T);c.clip();c.globalAlpha=.16;c.strokeStyle='#fff';c.lineWidth=1.1;let h=at(.1,.78),hh=at(.6,.64);c.beginPath();c.moveTo(h[0],h[1]);c.quadraticCurveTo(at(.32,.87)[0],at(.32,.87)[1],hh[0],hh[1]);c.stroke();c.restore();}
}

function gvOutfitBack(c,f,pal,hx,hy,lean,t,simple,look){
 const g=(...a)=>gvGradient(c,...a),tr=pal.trim||'#ffd166',fx=pal.fx||'#ff8fc2',fx2=pal.fx2||'#fff',dark=pal.vest2||'#3a2148';
 const sw=Math.sin(t*.07+f.facing)*4,sw2=Math.cos(t*.055)*3,flow=cr7Clamp(-(f.vx||0)*(f.facing||1)*.7,-8,8);
 c.save();c.translate(hx,hy);c.rotate(lean*.3);
 if(look==='hiou'){
  // 大蝴蝶结 + 双飘带
  c.fillStyle=g(-18,-8,16,44,dark,.2,.62);c.strokeStyle=cr7RGBA(tr,.8);c.lineWidth=1.2;
  c.beginPath();c.moveTo(-8,-5);c.bezierCurveTo(-25-sw,-2,-27+sw,19,-15,19);c.lineTo(-9,4);c.closePath();c.fill();c.stroke();
  c.beginPath();c.moveTo(-8,-5);c.bezierCurveTo(-20,-18,-33-sw,-5,-27+sw,5);c.lineTo(-10,-2);c.closePath();c.fill();c.stroke();
  c.fillStyle=g(-8,2,-20,50,pal.vest||fx,.18,.65);c.beginPath();c.moveTo(-8,3);c.bezierCurveTo(-17-sw,20,-14+sw+flow*.4,50,-23+flow,62);c.lineTo(-13+flow,57);c.lineTo(-7,11);c.closePath();c.fill();
  c.strokeStyle=cr7RGBA(tr,.7);c.lineWidth=1.2;c.beginPath();c.moveTo(-8,4);c.bezierCurveTo(-16-sw,22,-13+sw+flow*.4,48,-22+flow,60);c.stroke();
  gvFlower(c,-11,1,4.2,tr,pal.fx||'#ff8fc2',.4);
 }else if(look==='seiri'){
  // 星纱长裙拖尾
  const sg=c.createLinearGradient(0,-6,0,66);sg.addColorStop(0,cr7RGBA(fx2,.44));sg.addColorStop(.35,cr7RGBA(fx,.34));sg.addColorStop(1,cr7RGBA(pal.fx,.05));
  c.fillStyle=sg;c.beginPath();c.moveTo(-11,-4);c.quadraticCurveTo(-31-sw,19,-26+flow,60);c.quadraticCurveTo(-10+sw,50,-2,17);c.lineTo(8,16);c.quadraticCurveTo(20-sw,49,30+flow,56);c.quadraticCurveTo(23+sw,19,10,-4);c.closePath();c.fill();
  c.strokeStyle=cr7RGBA(tr,.48);c.lineWidth=1.2;c.beginPath();c.moveTo(-11,-3);c.quadraticCurveTo(-29-sw,20,-25+flow,58);c.stroke();c.beginPath();c.moveTo(10,-3);c.quadraticCurveTo(22+sw,20,29+flow,54);c.stroke();
  if(!simple)for(let i=0;i<9;i++){const px=-23+((i*37)%46)+Math.sin(t*.08+i)*2,py=10+((i*29)%43);gvStar(c,px,py,1.8+i%3*.4,.8,4,t*.03+i,cr7RGBA(i%2?fx2:tr,.75));}
 }else if(look==='qingteng'){
  for(let i=0;i<4;i++){const a=-2.15+i*.52,ox=-6+i*2;c.save();c.translate(ox,-4);c.rotate(a*.28+Math.sin(t*.05+i)*.03);gvLeaf(c,0,0,44+i*5,11+i,1.49,cr7Shade(dark,.8+i*.08),cr7RGBA(tr,.55));c.restore();}
  c.strokeStyle=cr7Shade(dark,.64);c.lineWidth=2.4;c.lineCap='round';c.beginPath();c.moveTo(-13,-1);c.quadraticCurveTo(-24-sw,22,-18+flow,45);c.stroke();
  for(let i=0;i<4;i++){gvLeaf(c,-19+i*2+flow*.6*(i/3),15+i*8,8,3.4,i*.35-.2,cr7RGBA(pal.fx,.68),null);}
 }else if(look==='chao'){
  // 鱼尾纱鳍
  for(let sd=-1;sd<=1;sd+=2){const sg=c.createLinearGradient(sd*10,0,sd*28,54);sg.addColorStop(0,cr7RGBA(pal.fx,.42));sg.addColorStop(.5,cr7RGBA(dark,.33));sg.addColorStop(1,cr7RGBA(pal.fx2,.07));c.fillStyle=sg;c.beginPath();c.moveTo(sd*3,-4);c.quadraticCurveTo(sd*(27+sw),15,sd*(29+flow),57);c.quadraticCurveTo(sd*(18+sw),43,sd*8,19);c.closePath();c.fill();c.strokeStyle=cr7RGBA(tr,.55);c.lineWidth=1.2;c.beginPath();c.moveTo(sd*10,2);c.quadraticCurveTo(sd*(24+sw),24,sd*(28+flow),55);c.stroke();}
  for(let i=0;i<6;i++){c.fillStyle=cr7RGBA(fx2,.55+.2*Math.sin(t*.12+i));c.beginPath();c.arc(-20+i*8+Math.sin(t*.07+i)*3,20+i*5,1.6,0,Math.PI*2);c.fill();}
 }else if(look==='xianyue'){
  for(let sd=-1;sd<=1;sd+=2){c.fillStyle=g(sd*4,0,sd*22,58,dark,.12,.62);c.beginPath();c.moveTo(sd*3,-4);c.quadraticCurveTo(sd*(18+sw),22,sd*(18+flow),61);c.lineTo(sd*5,50);c.lineTo(sd*1,9);c.closePath();c.fill();c.strokeStyle=cr7RGBA(tr,.65);c.lineWidth=1.2;c.stroke();gvCrescent(c,sd*10+sw*.3,46,3.2,cr7RGBA(tr,.72),sd*.4);}
  c.fillStyle=cr7RGBA(tr,.55);c.beginPath();c.arc(-9,18,1.6,0,Math.PI*2);c.fill();c.beginPath();c.arc(10,21,1.6,0,Math.PI*2);c.fill();
 }else if(look==='frostmoon'){
  for(let sd=-1;sd<=1;sd+=2){const sg=c.createLinearGradient(sd*4,0,sd*23,57);sg.addColorStop(0,cr7RGBA(pal.trim||'#e6f6ff',.55));sg.addColorStop(.45,cr7RGBA(dark,.48));sg.addColorStop(1,cr7RGBA(pal.fx,.12));c.fillStyle=sg;c.beginPath();c.moveTo(sd*3,-4);c.quadraticCurveTo(sd*21,17,sd*(25+flow),58);c.lineTo(sd*15+flow*.4,49);c.lineTo(sd*(14+sw),56);c.lineTo(sd*8,30);c.lineTo(sd*1,8);c.closePath();c.fill();c.strokeStyle=cr7RGBA(tr,.6);c.lineWidth=1.1;c.stroke();gvSnow(c,sd*14,42,3.2,cr7RGBA(tr,.75),t*.01+sd);}
 }else if(look==='shu'){
  // 黑色轻纱燕尾与腰侧缎带
  const bg=c.createLinearGradient(0,-3,0,47);bg.addColorStop(0,cr7RGBA(pal.vest||'#981232',.55));bg.addColorStop(.5,'rgba(35,12,22,.46)');bg.addColorStop(1,'rgba(20,8,15,.05)');
  c.fillStyle=bg;c.beginPath();c.moveTo(-9,-3);c.quadraticCurveTo(-23-sw,16,-21+flow,46);c.lineTo(-8+flow*.4,35);c.lineTo(4,42+flow*.3);c.quadraticCurveTo(15-sw,16,10,-3);c.closePath();c.fill();
  c.strokeStyle=cr7RGBA(tr,.55);c.lineWidth=1.1;c.beginPath();c.moveTo(-9,-2);c.quadraticCurveTo(-21-sw,18,-20+flow,44);c.stroke();c.beginPath();c.moveTo(10,-2);c.quadraticCurveTo(13-sw,17,5,40);c.stroke();
  c.strokeStyle=cr7RGBA(pal.fx||'#ff3b6b',.5);c.lineWidth=2.2;c.beginPath();c.moveTo(-10,3);c.quadraticCurveTo(-25-sw,17,-26+flow,38);c.stroke();
 }
 c.restore();
}

function gvHipFront(c,f,pal,hx,hy,lean,t,simple,look,cfg){
 const skin=pal.arm||'#f2cdb8',edge=gvEdge(pal),tr=pal.trim||'#ffd166',dark=pal.vest2||'#3a2148',base=pal.vest||'#7c4fff',metal=pal.metal||tr;
 const sw=Math.sin(t*.07+f.facing)*1.8+cr7Clamp(-(f.vx||0)*(f.facing||1)*.6,-4,4);
 c.save();c.translate(hx,hy+1);c.rotate(lean*.22);
 if(look==='hiou'){
  c.fillStyle=gvGradient(c,-12,-1,12,17,dark,.2,.6);c.strokeStyle=edge;c.lineWidth=1.25;
  c.beginPath();c.moveTo(-10.2,-3.2);c.quadraticCurveTo(-14,5,-12+sw,15);c.lineTo(-1.8+sw*.4,11);c.lineTo(.4,2.6);c.lineTo(4.6+sw*.3,11.4);c.lineTo(12+sw,14.6);c.quadraticCurveTo(13.5,4,9.6,-3.2);c.closePath();c.fill();c.stroke();
  c.strokeStyle=tr;c.lineWidth=1.7;c.beginPath();c.moveTo(-11.7+sw,13.6);c.lineTo(-1.7+sw*.4,10.1);c.stroke();c.beginPath();c.moveTo(4.7+sw*.3,10.5);c.lineTo(11.1+sw,13.2);c.stroke();
  if(!simple){gvFlower(c,-8.6+sw*.6,11.2,3,pal.trim||'#fff',pal.fx||'#ff8fc2',.3);gvFlower(c,8.4+sw*.7,11.5,2.7,pal.fx2||'#fff',tr,.8);}
 }else if(look==='seiri'){
  c.fillStyle=gvGradient(c,-10,0,11,12,dark,.3,.6);c.strokeStyle=edge;c.lineWidth=1.25;c.beginPath();c.moveTo(-10,-3);c.quadraticCurveTo(-7,6,-4,9);c.lineTo(.4,1);c.lineTo(5,9);c.quadraticCurveTo(8,5,10,-3);c.closePath();c.fill();c.stroke();
  c.strokeStyle=tr;c.lineWidth=1.6;c.beginPath();c.moveTo(-8.5,-1);c.quadraticCurveTo(-4,10,0,3);c.quadraticCurveTo(4,10,8.5,-1);c.stroke();
  if(!simple){gvStar(c,0,5,3.6,1.5,4,.2,'#fff3c4');gvBeads(c,-8,-.6,-4.5,4.5,3,1.2,tr);gvBeads(c,8,-.6,4.5,4.5,3,1.2,tr);}
 }else if(look==='qingteng'){
  for(let i=0;i<5;i++){const x=-10+i*5.3;c.save();c.translate(x,-2);c.rotate((i-2)*.27+sw*.025);gvLeaf(c,0,0,15.5-i%2*2,4.2,1.42,cr7Shade(base,.75+i*.05),cr7RGBA(tr,.7));c.restore();}
  c.fillStyle=gvGradient(c,-10,0,10,8,dark,.2,.55);c.beginPath();c.moveTo(-10.5,-3);c.quadraticCurveTo(0,1,10.5,-3);c.lineTo(8,4);c.quadraticCurveTo(0,7,-8,4);c.closePath();c.fill();c.strokeStyle=tr;c.lineWidth=1.3;c.stroke();
 }else if(look==='chao'){
  c.fillStyle=gvGradient(c,-10,0,11,11,dark,.35,.55);c.strokeStyle=edge;c.lineWidth=1.25;c.beginPath();c.moveTo(-10,-3);c.quadraticCurveTo(-7,6,-4.2,8.5);c.lineTo(.3,.5);c.lineTo(4.8,8.5);c.quadraticCurveTo(8,5,10,-3);c.closePath();c.fill();c.stroke();
  c.strokeStyle=tr;c.lineWidth=1.5;c.beginPath();c.moveTo(-9.4,-1.4);c.quadraticCurveTo(-3,6.5,1.4,1.6);c.quadraticCurveTo(6,6.5,9.4,-1.4);c.stroke();
  if(!simple){c.fillStyle='#e8ffff';for(let i=0;i<5;i++){c.beginPath();c.arc(-7+i*3.5,i%2?3.5:2.2,1.05,0,Math.PI*2);c.fill();}gvCrescent(c,0,5.2,3.2,'#a8f4ff',.2);}
 }else if(look==='xianyue'){
  const g=gvGradient(c,-8,-2,9,22,dark,.3,.65);c.fillStyle=g;c.strokeStyle=edge;c.lineWidth=1.25;c.beginPath();c.moveTo(-9.4,-3);c.quadraticCurveTo(-11,8,-8.1+sw,22);c.quadraticCurveTo(-1,18,2.1+sw*.4,23);c.quadraticCurveTo(8.5,15,9.4,-3);c.closePath();c.fill();c.stroke();
  c.strokeStyle=tr;c.lineWidth=1.5;c.beginPath();c.moveTo(-8.2+sw,20.4);c.quadraticCurveTo(-1,16.3,1.9+sw*.4,21.2);c.quadraticCurveTo(6,15.6,8.4,8);c.stroke();
  gvCrescent(c,2.1+sw*.4,12,3.6,tr,.2);
 }else if(look==='frostmoon'){
  c.fillStyle=gvGradient(c,-8,-2,10,22,base,.25,.62);c.strokeStyle=edge;c.lineWidth=1.25;c.beginPath();c.moveTo(-9.5,-3);c.quadraticCurveTo(-10,8,-6+sw,23);c.lineTo(1.5+sw*.3,15);c.lineTo(5.6+sw,22);c.quadraticCurveTo(9.8,10,9.4,-3);c.closePath();c.fill();c.stroke();
  c.strokeStyle=tr;c.lineWidth=1.4;c.beginPath();c.moveTo(-6.5+sw,21);c.lineTo(1.4+sw*.3,13.4);c.lineTo(5.2+sw,20);c.stroke();
  gvSnow(c,1.2+sw*.3,6.2,3.4,tr,.1);
 }else if(look==='shu'){
  // 高腰短裤 + 金属玫瑰腰链
  c.fillStyle=gvGradient(c,-11,0,11,10,pal.suit||'#171117',.5,.25);c.strokeStyle=edge;c.lineWidth=1.3;c.beginPath();c.moveTo(-11,-3);c.quadraticCurveTo(-11,5,-6,8.5);c.lineTo(.4,2.1);c.lineTo(6.6,8.5);c.quadraticCurveTo(10.8,5,10.8,-3);c.closePath();c.fill();c.stroke();
  c.strokeStyle=tr;c.lineWidth=1.7;c.beginPath();c.moveTo(-10.4,-2);c.quadraticCurveTo(0,2.8,10.4,-2);c.stroke();
  if(!simple){for(let i=0;i<5;i++){const px=-8+i*4,py=1.2+Math.sin(i/4*Math.PI)*1.8;gvStar(c,px,py,2.0,.9,4,t*.01,tr);}gvFlower(c,.3,1.2,3.8,tr,pal.fx||'#ff3b6b',.4);}
 }
 c.restore();
}

/* ---------- 后发（带惯性、发束层次） ---------- */
function gvHairBack(c,f,pal,hcx,hcy,nx,ny,t,simple,look){
 const hair=pal.hair||'#39242f',hl=cr7Light(hair,.32),hd=cr7Shade(hair,.6),edge=cr7Shade(hair,.48);
 const sw=Math.sin(t*.06)*3.4,co=Math.cos(t*.05+.4)*2.6,flow=cr7Clamp(-(f.vx||0)*(f.facing||1)*.55,-6,6),lift=cr7Clamp((f.vy||0)*.45,-5,5);
 const grad=(y1,y2)=>{const g=c.createLinearGradient(hcx-8,y1,hcx+12,y2);g.addColorStop(0,hl);g.addColorStop(.36,hair);g.addColorStop(1,hd);return g;};
 const tail=(pts,w)=>{c.strokeStyle=grad(pts[0][1],pts[pts.length-1][1]);c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(pts[0][0],pts[0][1]);c.bezierCurveTo(pts[1][0],pts[1][1],pts[2][0],pts[2][1],pts[3][0],pts[3][1]);c.stroke();};
 if(look==='hiou'){
  c.fillStyle=hd;c.beginPath();c.moveTo(hcx-8,hcy-6);c.quadraticCurveTo(hcx-17-swaySafe(sw),hcy+8,hcx-14+sw,hcy+28+flow);c.quadraticCurveTo(hcx-7,hcy+16,hcx-4,hcy+2);c.closePath();c.fill();
  c.beginPath();c.moveTo(hcx+7,hcy-5);c.quadraticCurveTo(hcx+17+sw,hcy+9,hcx+13+sw,hcy+27+flow);c.quadraticCurveTo(hcx+6,hcy+16,hcx+3,hcy+2);c.closePath();c.fill();
  if(!simple){c.strokeStyle=cr7RGBA(hl,.55);c.lineWidth=1.1;c.beginPath();c.moveTo(hcx-9,hcy+2);c.quadraticCurveTo(hcx-14-swaySafe(sw),hcy+12,hcx-12+sw,hcy+24+flow);c.stroke();}
 }else if(look==='seiri'){
  for(let sd=-1;sd<=1;sd+=2){
   const bx=hcx+sd*8,by=hcy-6,ex=hcx+sd*(27+co)+flow*.6,ey=hcy+66+sw+lift;
   tail([[bx,by],[hcx+sd*21,by+15+co],[hcx+sd*(30+sw),by+37],[ex,ey]],11.5);
   tail([[bx+sd*1.2,by+1],[hcx+sd*18,by+18],[hcx+sd*(26+sw),by+40],[ex,ey-1]],5.2);
   if(!simple){c.strokeStyle=cr7RGBA(hl,.5);c.lineWidth=1.3;c.beginPath();c.moveTo(bx+sd*2,by+6);c.bezierCurveTo(hcx+sd*20,by+23,hcx+sd*(25+sw),by+42,ex-sd*2,ey-4);c.stroke();c.fillStyle=pal.trim||'#ffd166';c.beginPath();c.arc(bx+sd*1,by+4,2.3,0,Math.PI*2);c.fill();gvStar(c,ex,ey,4.2,1.8,4,t*.03,'#fff3c4');}
  }
 }else if(look==='qingteng'){
  c.fillStyle=grad(hcy-10,hcy+70);c.beginPath();c.moveTo(hcx-10,hcy-8);c.bezierCurveTo(hcx-26+sw,hcy+8,hcx-15+sw,hcy+26,hcx-22+sw+flow,hcy+46);c.bezierCurveTo(hcx-12+sw,hcy+51+lift,hcx-5,hcy+34,hcx-2,hcy+15);c.lineTo(hcx+8,hcy+15);c.bezierCurveTo(hcx+15-sw,hcy+34,hcx+10,hcy+52+lift,hcx+23-sw+flow,hcy+47);c.bezierCurveTo(hcx+15+sw,hcy+24,hcx+24+co,hcy+6,hcx+11,hcy-8);c.closePath();c.fill();
  c.strokeStyle=hd;c.lineWidth=1;c.stroke();
  if(!simple){c.strokeStyle=cr7RGBA(hl,.5);c.lineWidth=1.2;c.beginPath();c.moveTo(hcx-12,hcy+10);c.bezierCurveTo(hcx-20,hcy+24,hcx-13,hcy+36,hcx-19+flow,hcy+47);c.stroke();c.beginPath();c.moveTo(hcx+12,hcy+10);c.bezierCurveTo(hcx+20,hcy+24,hcx+12,hcy+37,hcx+20+flow,hcy+48);c.stroke();
   for(let i=0;i<3;i++)gvLeaf(c,hcx-11+ i*11+sw*.5,hcy+41+i*3,7,2.8,1.15+i*.2,cr7RGBA(pal.fx,.65),null);}
 }else if(look==='chao'){
  c.fillStyle=grad(hcy-10,hcy+75);c.beginPath();c.moveTo(hcx-11,hcy-8);c.bezierCurveTo(hcx-28+sw,hcy+4,hcx-17+co,hcy+27,hcx-26+sw+flow,hcy+55);c.bezierCurveTo(hcx-14+co,hcy+65+lift,hcx-5,hcy+44,hcx-1,hcy+17);c.lineTo(hcx+8,hcy+16);c.bezierCurveTo(hcx+15-sw,hcy+42,hcx+10+co,hcy+69+lift,hcx+27-sw+flow,hcy+56);c.bezierCurveTo(hcx+18+sw,hcy+27,hcx+28+co,hcy+2,hcx+11,hcy-8);c.closePath();c.fill();
  if(!simple){c.strokeStyle=cr7RGBA(hl,.55);c.lineWidth=1.3;for(let k=0;k<3;k++){c.beginPath();c.moveTo(hcx-10+k*2,hcy+8);c.bezierCurveTo(hcx-20+k*2,hcy+24,hcx-14+k*2,hcy+40,hcx-21+k*3+flow*.7,hcy+55+k*2);c.stroke();c.beginPath();c.moveTo(hcx+11-k*2,hcy+8);c.bezierCurveTo(hcx+21-k*2,hcy+25,hcx+13,k+hcy+43,hcx+23-k+flow*.7,hcy+57+k*2);c.stroke();}c.fillStyle='rgba(255,255,255,.45)';for(let i=0;i<4;i++){c.beginPath();c.arc(hcx-17+i*11+sw*.4+flow*.3,hcy+32+i%2*9,1.05,0,Math.PI*2);c.fill();}}
 }else if(look==='xianyue'){
  // 高马尾：从脑后高处垂落，银色月牙发饰
  const root=[hcx-3,hcy-15],mid=[hcx-28+sw,hcy+3],end=[hcx-33+flow+co,hcy+62+sw];
  c.fillStyle=grad(hcy-15,hcy+65);c.beginPath();c.moveTo(root[0]+4,root[1]-3);c.bezierCurveTo(mid[0]-9,mid[1]-4,mid[0]-10,hcy+29,end[0]-6,end[1]+4);c.quadraticCurveTo(end[0]+1,end[1]+9,end[0]+5,end[1]-2);c.bezierCurveTo(mid[0]+8,hcy+27,mid[0]+12,mid[1]+7,root[0]+9,root[1]+5);c.closePath();c.fill();
  c.strokeStyle=hd;c.lineWidth=.9;c.stroke();
  if(!simple){c.strokeStyle=cr7RGBA(hl,.6);c.lineWidth=1.3;c.beginPath();c.moveTo(root[0],root[1]+3);c.bezierCurveTo(mid[0]-2,mid[1]+2,mid[0]-4,hcy+28,end[0]-1,end[1]);c.stroke();gvCrescent(c,root[0]+4,root[1]+3,4.5,pal.trim||'#ffe9a8',.5);}
  // 披肩后发
  c.fillStyle=hd;c.beginPath();c.moveTo(hcx-9,hcy-7);c.quadraticCurveTo(hcx-13,hcy+7,hcx-10,hcy+22);c.lineTo(hcx-3,hcy+15);c.lineTo(hcx+6,hcy+18);c.quadraticCurveTo(hcx+12,hcy+5,hcx+9,hcy-7);c.closePath();c.fill();
 }else if(look==='frostmoon'){
  c.fillStyle=grad(hcy-8,hcy+80);c.beginPath();c.moveTo(hcx-11,hcy-7);c.bezierCurveTo(hcx-20+sw*.4,hcy+10,hcx-15+co*.4,hcy+39,hcx-16+sw+flow,hcy+74+lift);c.lineTo(hcx-7+sw*.6,hcy+68+lift);c.lineTo(hcx-2+sw*.3,hcy+82+lift);c.lineTo(hcx+4+sw*.4,hcy+67+lift);c.lineTo(hcx+13+sw,hcy+75+lift);c.bezierCurveTo(hcx+15-co*.5,hcy+40,hcx+21+sw*.5,hcy+8,hcx+11,hcy-7);c.closePath();c.fill();
  c.strokeStyle=hd;c.lineWidth=1;c.stroke();
  if(!simple){c.strokeStyle=cr7RGBA(hl,.65);c.lineWidth=1.35;for(let i=-1;i<=1;i++){c.beginPath();c.moveTo(hcx+i*5,hcy+6);c.bezierCurveTo(hcx+i*7-2,hcy+27,hcx+i*5+sw,hcy+50,hcx+i*6+flow*.8,hcy+71+lift);c.stroke();}}
 }else if(look==='shu'){
  // 利落短波波头后发，发尾收在颈后
  c.fillStyle=grad(hcy-8,hcy+18);c.beginPath();c.moveTo(hcx-9,hcy-8);c.quadraticCurveTo(hcx-17-sw*.4,hcy-1,hcx-15+sw*.4,hcy+10);c.quadraticCurveTo(hcx-13+sw*.7,hcy+17+flow*.25,hcx-7+sw*.6,hcy+14+flow*.25);c.lineTo(hcx+7+sw*.6,hcy+16+flow*.25);c.quadraticCurveTo(hcx+15+sw*.5,hcy+12,hcx+15-sw*.3,hcy+2);c.quadraticCurveTo(hcx+15,hcy-5,hcx+9,hcy-8);c.closePath();c.fill();c.strokeStyle=hd;c.lineWidth=.9;c.stroke();
  if(!simple){c.strokeStyle=cr7RGBA(hl,.55);c.lineWidth=1.15;c.beginPath();c.moveTo(hcx-8,hcy+1);c.quadraticCurveTo(hcx-13+sw*.4,hcy+8,hcx-9+sw*.5,hcy+14+flow*.25);c.stroke();}
 }
}
function swaySafe(v){return v<0?v:-v;}

/* ---------- 发型前层 / 发饰 ---------- */
function gvHairFront(c,pal,t,simple,look,f){
 const hair=pal.hair||'#39242f',hl=cr7Light(hair,.35),hd=cr7Shade(hair,.6),tr=pal.trim||'#ffd166',fx=pal.fx||'#ff8fc2',fx2=pal.fx2||'#fff';
 const hg=(y0,y1)=>{const g=c.createLinearGradient(-10,y0,12,y1);g.addColorStop(0,hl);g.addColorStop(.4,hair);g.addColorStop(1,hd);return g;};
 const cap=()=>{c.fillStyle=hg(-18,-3);c.beginPath();c.moveTo(-10.2,-2.5);c.bezierCurveTo(-12.2,-9,-9,-15.4,-1.8,-17.2);c.bezierCurveTo(4.8,-19.1,10.8,-13.8,11.1,-7.2);c.lineTo(9.2,-5.4);c.bezierCurveTo(4,-11,-3,-12,-7.2,-7.2);c.closePath();c.fill();};
 const sw=Math.sin(t*.065)*.7;
 if(look==='hiou'){
  cap();
  // 中分空气刘海 + 双丸子
  c.fillStyle=hg(-16,-4);c.beginPath();c.moveTo(1,-16.5);c.quadraticCurveTo(-3,-12,-6.2,-5.5);c.quadraticCurveTo(-2.5,-8.5,-.2,-10.2);c.lineTo(1,-16.5);c.fill();
  c.beginPath();c.moveTo(1,-16.5);c.quadraticCurveTo(7,-13,10.6,-7.2);c.quadraticCurveTo(7,-9.8,4.2,-10.4);c.lineTo(1,-16.5);c.fill();
  for(const sd of [-1,1]){const bx=sd*7.7,by=-15.6+(sd>0?-1:0);c.fillStyle=hg(by-7,by+7);c.beginPath();c.arc(bx,by,6.2,0,Math.PI*2);c.fill();c.strokeStyle=cr7RGBA(hd,.7);c.lineWidth=.9;c.stroke();if(!simple){c.strokeStyle=cr7RGBA(hl,.65);c.lineWidth=1.2;c.beginPath();c.arc(bx-.6,by-.7,3.6,3.6,5.2);c.stroke();}gvFlower(c,sd*5.3,by+4.4,3.2,sd>0?tr:fx2,tr,.2);}
  // 鬓发
  c.strokeStyle=hair;c.lineWidth=2.0;c.lineCap='round';c.beginPath();c.moveTo(-8.6,-4.2);c.quadraticCurveTo(-12.5+sw,1,-10.8+sw,8.4);c.stroke();c.lineWidth=1.3;c.beginPath();c.moveTo(9.2,-5.6);c.quadraticCurveTo(11.6,0,10.8+sw*.4,6.5);c.stroke();
  if(!simple){c.strokeStyle=cr7RGBA(hl,.6);c.lineWidth=1;c.beginPath();c.moveTo(-3.5,-13.8);c.quadraticCurveTo(1,-16,5.7,-13.7);c.stroke();}
 }else if(look==='seiri'){
  cap();
  // 中分长刘海
  c.fillStyle=hg(-17,-5);c.beginPath();c.moveTo(1.5,-17);c.quadraticCurveTo(-4,-13.2,-8.2,-6.5);c.quadraticCurveTo(-3.6,-10,.2,-11.6);c.closePath();c.fill();
  c.beginPath();c.moveTo(1.5,-17);c.quadraticCurveTo(8.2,-13.2,10.8,-6.8);c.quadraticCurveTo(7,-9.8,4.2,-11.2);c.closePath();c.fill();
  c.strokeStyle=hair;c.lineWidth=1.7;c.lineCap='round';c.beginPath();c.moveTo(-9.2,-4);c.quadraticCurveTo(-13.4+sw,2,-11.4+sw,11.2);c.stroke();c.lineWidth=1.25;c.beginPath();c.moveTo(9.4,-4);c.quadraticCurveTo(12.6,2,12+sw*.4,9.8);c.stroke();
  gvStar(c,7.6,-12.6,4.6,1.9,4,.2,tr);c.fillStyle='#fff6d8';c.beginPath();c.arc(7.6,-12.6,1.25,0,Math.PI*2);c.fill();
  if(!simple){gvStar(c,-5.2,-12.3,2.1,.9,4,.4,cr7RGBA(fx2,.8));gvStar(c,4.2,4.8,1.7,.75,4,.1,cr7RGBA(fx2,.7));}
 }else if(look==='qingteng'){
  cap();
  c.fillStyle=hg(-17,-5);c.beginPath();c.moveTo(.2,-16.8);c.quadraticCurveTo(-5,-12,-8.8,-5.2);c.quadraticCurveTo(-3.8,-8.8,-.2,-10.6);c.closePath();c.fill();
  c.beginPath();c.moveTo(.7,-16.8);c.quadraticCurveTo(7.2,-13.4,10.8,-6.4);c.quadraticCurveTo(7.5,-9.4,3.8,-10.6);c.closePath();c.fill();
  c.strokeStyle=hair;c.lineWidth=1.8;c.lineCap='round';c.beginPath();c.moveTo(-9.3,-3);c.quadraticCurveTo(-12+sw,2,-11.2+sw,10);c.stroke();c.lineWidth=1.2;c.beginPath();c.moveTo(9.5,-4.2);c.quadraticCurveTo(12.4,0,11.4+sw*.4,7);c.stroke();
  // 叶冠
  for(let i=0;i<5;i++){const a=-2.55+i*.42;gvLeaf(c,Math.cos(a)*10.3,Math.sin(a)*10.3-4.3,6.2-i%2*1.2,2.4,a+1.48,i%2?cr7Light(pal.fx||'#37d486',.25):pal.fx||'#37d486',cr7RGBA(tr,.75));}
  gvFlower(c,8.2,-11.2,3.6,tr,fx,.2);
 }else if(look==='chao'){
  cap();
  // 侧分波浪刘海
  c.fillStyle=hg(-17,-4);c.beginPath();c.moveTo(-.6,-17.2);c.quadraticCurveTo(5.2,-15,10.6,-6.4);c.quadraticCurveTo(5,-11.4,-.4,-12.8);c.quadraticCurveTo(-4.8,-9.6,-9,-4.9);c.quadraticCurveTo(-6.2,-12.5,-.6,-17.2);c.fill();
  c.strokeStyle=hair;c.lineWidth=1.9;c.lineCap='round';c.beginPath();c.moveTo(9.4,-4.8);c.bezierCurveTo(13,0,10.4+sw*.5,5,12+sw*.5,9.8);c.stroke();c.lineWidth=1.3;c.beginPath();c.moveTo(-9.2,-4);c.quadraticCurveTo(-12.4+sw,1,-11+sw,7.6);c.stroke();
  // 珍珠发饰
  for(let i=0;i<5;i++){c.fillStyle=i%2?'#ffffff':tr;c.beginPath();c.arc(3.2+i*1.75,-13.6+i*.9,1.15,0,Math.PI*2);c.fill();}
  gvCrescent(c,-4.6,-12.4,2.8,tr,-.3);
 }else if(look==='xianyue'){
  cap();
  c.fillStyle=hg(-17,-4);c.beginPath();c.moveTo(.8,-17.2);c.quadraticCurveTo(6.4,-14,10.8,-7);c.quadraticCurveTo(6.3,-10,1.6,-11.4);c.quadraticCurveTo(-3.2,-8.6,-8.4,-5.6);c.quadraticCurveTo(-5.8,-13,.8,-17.2);c.fill();
  c.strokeStyle=hair;c.lineWidth=1.7;c.lineCap='round';c.beginPath();c.moveTo(-9.2,-3.6);c.quadraticCurveTo(-12.4+sw,3,-11.4+sw,10.4);c.stroke();c.lineWidth=1.2;c.beginPath();c.moveTo(9.5,-4);c.quadraticCurveTo(12.2,1,11.6+sw*.4,7.4);c.stroke();
  gvCrescent(c,7.4,-12.6,4.8,tr,.45);gvStar(c,7.4,-12.6,1.9,.85,4,.2,'#fff6d8');
 }else if(look==='frostmoon'){
  cap();
  // 整齐姬发式刘海：三段弧
  c.fillStyle=hg(-16,-4);c.beginPath();c.moveTo(-8.8,-8);c.quadraticCurveTo(-2,-14.6,1,-16.6);c.quadraticCurveTo(6,-15.5,10.2,-7.2);c.quadraticCurveTo(6,-10.2,3.2,-10.4);c.quadraticCurveTo(2.4,-7.2,1.6,-4.4);c.quadraticCurveTo(.8,-7.2,-.2,-10.2);c.quadraticCurveTo(-4.8,-9.8,-8.8,-4.2);c.closePath();c.fill();
  c.strokeStyle=hair;c.lineWidth=1.8;c.lineCap='round';c.beginPath();c.moveTo(-9.2,-3.8);c.lineTo(-11.2+sw*.7,9.6);c.stroke();c.beginPath();c.moveTo(9.4,-4);c.lineTo(11.4+sw*.6,9.2);c.stroke();
  gvSnow(c,6.8,-13,4.5,tr,.1);gvSnow(c,-4.4,-13.8,2.4,cr7RGBA(fx2,.85),.4);
 }else if(look==='shu'){
  // 成熟御姐：侧分微卷短发，蓬松发顶 + 大偏分
  c.fillStyle=hg(-18,-3);c.beginPath();c.moveTo(-10.4,-2.6);c.bezierCurveTo(-13,-11,-7.4,-17.2,.6,-18.2);c.bezierCurveTo(7.2,-19.2,11.6,-14.4,12,-7.4);c.quadraticCurveTo(8.2,-12.4,2.4,-13.2);c.quadraticCurveTo(-1,-12.2,-3,-9.2);c.quadraticCurveTo(-5.2,-10.2,-7.2,-7.8);c.quadraticCurveTo(-7.6,-4.8,-8.4,-2.6);c.closePath();c.fill();
  // 大偏分斜刘海
  c.fillStyle=hg(-16,-3);c.beginPath();c.moveTo(1.6,-16.6);c.quadraticCurveTo(7.6,-14.4,11.2,-8);c.quadraticCurveTo(11.4,-5.6,9.8,-3.6);c.quadraticCurveTo(8,-8.4,4.2,-10.6);c.closePath();c.fill();
  // 左侧鬓发
  c.strokeStyle=hair;c.lineWidth=2.0;c.lineCap='round';c.beginPath();c.moveTo(-8.8,-3.8);c.quadraticCurveTo(-11.6+sw*.7,1,-10+sw*.8,8.2);c.stroke();
  if(!simple){
   c.strokeStyle=cr7RGBA(hl,.65);c.lineWidth=1.2;c.beginPath();c.moveTo(-6.4,-14.4);c.quadraticCurveTo(1.2,-18,7.3,-13.9);c.stroke();c.lineWidth=1.05;c.beginPath();c.moveTo(-1.6,-13.4);c.quadraticCurveTo(4,-12.8,8.6,-7.8);c.stroke();
   c.strokeStyle=cr7RGBA(hd,.55);c.lineWidth=.95;c.beginPath();c.moveTo(-6,-7.4);c.quadraticCurveTo(-1,-11.2,4.2,-11.7);c.stroke();
   c.strokeStyle=tr;c.lineWidth=1.55;c.beginPath();c.moveTo(7.6,-14.2);c.lineTo(10.8,-16.6);c.stroke();c.fillStyle=tr;c.beginPath();c.arc(7.6,-14.2,.95,0,Math.PI*2);c.fill();
  }
 }
 // V20 共同发丝精修：柔和轮廓高光 + 两缕随动的空气碎发，减少头盔感
 if(!simple){
  c.save();c.lineCap='round';
  c.globalAlpha=.42;c.strokeStyle=hl;c.lineWidth=1.05;c.beginPath();c.moveTo(-7.4,-12.2);c.quadraticCurveTo(-1.0,-17.5,7.0,-12.6);c.stroke();
  c.globalAlpha=.25;c.lineWidth=.8;c.beginPath();c.moveTo(-5.6,-13.4);c.quadraticCurveTo(.2,-16.3,5.9,-13.4);c.stroke();
  c.globalAlpha=.78;c.strokeStyle=hair;c.lineWidth=1.05;c.beginPath();c.moveTo(-9.15,-2.2);c.quadraticCurveTo(-11.0+sw,2.2,-9.8+sw,5.8);c.stroke();
  c.globalAlpha=.6;c.lineWidth=.8;c.beginPath();c.moveTo(9.8,-2.8);c.quadraticCurveTo(11.6+sw*.4,1.3,10.7+sw*.4,4.2);c.stroke();
  c.restore();
 }
}

/* ---------- 写实骨相 × 漫画大眼：七人专属面容 ---------- */
function gvHeadPath(c){
 // V20：收窄下颌、抬高颏点，脸型从偏长方的“面具感”改为柔和鹅蛋脸。
 c.beginPath();c.moveTo(-8.35,-9.15);
 c.bezierCurveTo(-4.55,-14.65,5.25,-15.4,9.55,-10.95);
 c.quadraticCurveTo(11.95,-8.1,10.55,-3.2);
 c.lineTo(11.05,1.25);c.lineTo(12.15,3.55);c.lineTo(10.7,4.7);
 c.quadraticCurveTo(10.65,7.9,8.05,10.5);
 c.quadraticCurveTo(4.75,13.0,.7,12.3);
 c.quadraticCurveTo(-5.65,11.4,-8.85,6.05);
 c.quadraticCurveTo(-11.0,1.45,-10.0,-3.35);
 c.closePath();
}
function gvHeadLegacy(c,f,pal,hcx,hcy,nx,ny,t,simple,look){
 const skin=pal.arm||'#f2cdb8',skinD=cr7Shade(skin,.73),skinL=cr7Light(skin,.24),hair=pal.hair||'#39242f',tr=pal.trim||'#ffd166',fx=pal.fx||'#ff8fc2',fx2=pal.fx2||'#fff';
 const iris=(pal.eye&&pal.eye!=='#ffffff')?pal.eye:(look==='shu'?'#ff557f':'#ffd166'),lip=pal.lip||(look==='shu'?'#a5102e':cr7MixHex(fx,'#a2244e',.55));
 const mv=f.move,shout=!!(mv&&(mv.special||mv.super)&&f.moveT>=Math.max(2,(mv.startup||0)-2)&&f.moveT<=(mv.startup||0)+(mv.active||0)+8);
 const tilt=cr7Clamp(leanSafe(f,openPose(f)),-.3,.3);
 // 颈部
 c.strokeStyle=gvEdge(pal);c.lineWidth=7.5;c.lineCap='round';c.beginPath();c.moveTo(nx-1.2,ny+1.6);c.lineTo(hcx-2,hcy+8.4);c.stroke();
 c.strokeStyle=cr7Shade(skin,.82);c.lineWidth=5.6;c.beginPath();c.moveTo(nx-1.1,ny+2);c.lineTo(hcx-1.8,hcy+8);c.stroke();
 if(!simple){c.strokeStyle=cr7RGBA(skinL,.42);c.lineWidth=1.2;c.beginPath();c.moveTo(nx-2,ny+4);c.lineTo(hcx-2.6,hcy+9);c.stroke();}
 c.save();c.translate(hcx,hcy);c.rotate(cr7Clamp(f._gvLean*.48+cr7Clamp(-(f.vy||0)*.01,-.1,.1),-.48,.48));c.scale(.905,.92);
 // 耳
 c.fillStyle=cr7Shade(skin,.84);c.strokeStyle='rgba(40,18,20,.72)';c.lineWidth=.85;c.beginPath();c.ellipse(-8.85,2.15,2.15,3.35,-.12,0,Math.PI*2);c.fill();c.stroke();
 c.strokeStyle=cr7Shade(skin,.58);c.lineWidth=.75;c.beginPath();c.arc(-8.62,1.8,1.35,-1.2,1.25);c.stroke();
 // 面部主体
 const fg=c.createLinearGradient(-7,-11,9,13);fg.addColorStop(0,skinL);fg.addColorStop(.48,skin);fg.addColorStop(1,skinD);
 c.fillStyle=fg;gvHeadPath(c);c.fill();c.strokeStyle='rgba(38,18,22,.86)';c.lineWidth=1.05;c.stroke();
 c.save();gvHeadPath(c);c.clip();
 // 下颌 / 颧骨 / 额头光影
 c.fillStyle='rgba(46,20,24,.13)';c.beginPath();c.moveTo(-11,3);c.quadraticCurveTo(-7,10,-1,13.4);c.lineTo(4.5,14);c.lineTo(8.2,11.4);c.lineTo(1.5,10.8);c.quadraticCurveTo(-4.8,8.8,-8.3,1);c.closePath();c.fill();
 c.fillStyle=cr7RGBA(skinL,.34);c.beginPath();c.ellipse(2.7,-5.2,5.5,2.2,-.14,0,Math.PI*2);c.fill();
 c.fillStyle='rgba(255,255,255,.22)';c.beginPath();c.ellipse(9.2,5.2,.7,1.4,-.25,0,Math.PI*2);c.fill();
 // 腮红
 const bl=c.createRadialGradient(2.2,4.8,0,2.2,4.8,5.4);bl.addColorStop(0,cr7RGBA(look==='shu'?'#ff6b85':'#ff8a9a',look==='shu'?.24:.38));bl.addColorStop(1,cr7RGBA('#ff8a9a',0));c.fillStyle=bl;c.beginPath();c.ellipse(2.2,4.7,5.4,3.2,0,0,Math.PI*2);c.fill();
 c.restore();
 // 眼睛（漫画大眼 + 纤长睫毛）
 const open=shout?1.0:(look==='shu'?.62:.84),ey=-2.25,ex=5.9;
 if(!simple){const eg=c.createRadialGradient(ex,ey-.2,0,ex,ey,.4,8);eg.addColorStop(0,cr7RGBA(fx,.3));eg.addColorStop(1,cr7RGBA(fx,0));c.fillStyle=eg;c.fillRect(ex-8,ey-6,16,12);}
 c.fillStyle='#fff8f4';c.beginPath();c.moveTo(ex-3.1,ey+.27);c.quadraticCurveTo(ex-.4,ey-2.42*open,ex+3.15,ey-.62*open);c.quadraticCurveTo(ex+.9,ey+1.55*open,ex-3.1,ey+.27);c.closePath();c.fill();
 const ig=c.createLinearGradient(0,ey-1.4*open,0,ey+1.35*open);ig.addColorStop(0,cr7Shade(iris,.48));ig.addColorStop(.55,iris);ig.addColorStop(1,cr7Light(iris,.5));c.fillStyle=ig;c.beginPath();c.ellipse(ex+.2,ey-.12,1.25*open,1.45*open,0,0,Math.PI*2);c.fill();
 c.fillStyle='rgba(30,15,28,.72)';c.beginPath();c.ellipse(ex+.22,ey-.06,.8*open,1.02*open,0,0,Math.PI*2);c.fill();
 c.fillStyle='#1c1018';c.beginPath();c.ellipse(ex+.24,ey-.11,.58*open,.76*open,0,0,Math.PI*2);c.fill();
 c.fillStyle='rgba(255,255,255,.95)';c.beginPath();c.arc(ex-.18,ey-.58*open,.43,0,Math.PI*2);c.fill();c.beginPath();c.arc(ex+.78,ey+.25*open,.19,0,Math.PI*2);c.fill();
 // 上睫毛 / 眼线 / 眼尾
 c.strokeStyle='#271319';c.lineWidth=1.38;c.lineCap='round';c.beginPath();c.moveTo(ex-3.25,ey+.24);c.quadraticCurveTo(ex-.42,ey-2.48*open,ex+3.24,ey-.63*open);c.stroke();
 c.lineWidth=1.1;c.beginPath();c.moveTo(ex+3.1,ey-.58*open);c.quadraticCurveTo(ex+4.42,ey-1.32*open,ex+5.22,ey-1.6*open);c.stroke();
 c.lineWidth=.65;c.globalAlpha=.52;c.beginPath();c.moveTo(ex-2.82,ey+.42);c.quadraticCurveTo(ex+.05,ey+1.4*open,ex+2.35,ey+.5*open);c.stroke();c.globalAlpha=1;
 // 眉毛
 c.strokeStyle=cr7MixHex(hair,'#3a1b20',.4);c.lineWidth=look==='shu'?1.4:1.18;c.lineCap='round';c.beginPath();c.moveTo(2.85,-5.7);c.quadraticCurveTo(5.2,-6.92,9.05,-5.95);c.stroke();
 // 鼻子
 c.strokeStyle=cr7RGBA(skinD,.76);c.lineWidth=.86;c.lineCap='round';c.beginPath();c.moveTo(9.35,-.25);c.quadraticCurveTo(10.15,1.95,11.25,3.7);c.quadraticCurveTo(10.1,4.4,8.85,4.08);c.stroke();
 c.fillStyle=cr7RGBA('#341820',.58);c.beginPath();c.ellipse(9.32,4.0,.82,.4,.1,0,Math.PI*2);c.fill();
 // 嘴唇
 if(shout){c.fillStyle='#3a161c';c.beginPath();c.ellipse(5.6,8.3,3.1,2.2,.06,0,Math.PI*2);c.fill();c.fillStyle='#fff7ee';c.beginPath();c.moveTo(3.0,7.3);c.quadraticCurveTo(5.7,6.8,8.1,7.3);c.lineTo(8.0,8.05);c.quadraticCurveTo(5.6,7.55,3.15,8.1);c.closePath();c.fill();}
 else{
  c.fillStyle=lip;c.beginPath();c.moveTo(3.35,7.72);c.quadraticCurveTo(4.75,6.92,6.15,7.25);c.quadraticCurveTo(7.35,6.92,8.86,6.48);c.quadraticCurveTo(7.15,8.1,5.2,8.38);c.closePath();c.fill();
  c.fillStyle=cr7Light(lip,.22);c.beginPath();c.ellipse(5.75,8.47,2.0,.76,.1,0,Math.PI*2);c.fill();
  c.fillStyle='rgba(255,255,255,.42)';c.beginPath();c.ellipse(5.72,8.22,.8,.24,.1,0,Math.PI*2);c.fill();
  c.strokeStyle=cr7RGBA(cr7Shade(lip,.62),.76);c.lineWidth=.72;c.beginPath();c.moveTo(3.35,7.72);c.quadraticCurveTo(5.7,8.58,8.86,6.48);c.stroke();
  c.strokeStyle=cr7RGBA(lip,.55);c.lineWidth=.95;c.beginPath();c.moveTo(8.86,6.48);c.quadraticCurveTo(9.7,6.22,10.2,6.5);c.stroke();
 }
 if(look==='shu'){c.fillStyle='rgba(50,22,28,.72)';c.beginPath();c.arc(2.4,3.8,.75,0,Math.PI*2);c.fill();}
 gvHairFront(c,pal,t,simple,look,f);
 // 耳饰
 if(look==='hiou')gvFlower(c,-8.9,6.3,2.4,tr,fx,.3);
 else if(look==='seiri')gvStar(c,-8.8,6.3,2.8,1.1,4,.2,tr);
 else if(look==='qingteng')gvLeaf(c,-8.8,5.2,4.8,1.7,1.15,cr7Light(pal.fx||'#37d486',.2),tr);
 else if(look==='chao'){c.fillStyle='#e8ffff';c.beginPath();c.arc(-8.9,6.2,1.65,0,Math.PI*2);c.fill();}
 else if(look==='xianyue')gvCrescent(c,-8.9,6.4,2.5,tr,.3);
 else if(look==='frostmoon')gvSnow(c,-8.9,6.2,2.2,tr,t*.01);
 else if(look==='shu'){c.strokeStyle=tr;c.lineWidth=1.1;c.beginPath();c.moveTo(-8.7,5.1);c.lineTo(-8.7,9);c.stroke();gvDiamond(c,-8.7,9.4,1.4,2.2,tr);}
 c.restore();
 if(!simple&&f.meter>=100){const g=c.createRadialGradient(hcx+3,hcy-4,0,hcx+3,hcy-4,22);g.addColorStop(0,cr7RGBA(fx2,.16));g.addColorStop(1,cr7RGBA(fx2,0));c.save();c.globalCompositeOperation='lighter';c.fillStyle=g;c.fillRect(hcx-20,hcy-26,46,48);c.restore();}
}
/* ============================================================
   V20 · 六女主与姝：正面偏三分之二的新面容
   对称双眼、柔和鹅蛋脸、更小的虹膜与清晰但不过量的眼线；
   旧 gvHead 改名为 gvHeadLegacy 保留作回退参照。
   ============================================================ */
function gvHeadPathV20(c){
 c.beginPath();c.moveTo(0,-14.75);
 c.bezierCurveTo(5.4,-14.85,10.0,-11.35,10.65,-5.55);
 c.bezierCurveTo(11.4,-2.95,11.05,.5,10.25,3.45);
 c.bezierCurveTo(9.7,7.0,7.55,10.45,4.15,12.4);
 c.bezierCurveTo(2.15,13.45,.05,13.55,-1.55,13.1);
 c.bezierCurveTo(-4.85,12.1,-8.65,8.55,-10.0,3.9);
 c.bezierCurveTo(-11.2,-.55,-10.7,-6.5,-7.35,-10.3);
 c.bezierCurveTo(-5.2,-13.15,-2.65,-14.65,0,-14.75);c.closePath();
}
function gvHead(c,f,pal,hcx,hcy,nx,ny,t,simple,look){
 const skin=pal.arm||'#f2cdb8',skinD=cr7Shade(skin,.76),skinL=cr7Light(skin,.28),hair=pal.hair||'#39242f',tr=pal.trim||'#ffd166',fx=pal.fx||'#ff8fc2',fx2=pal.fx2||'#fff';
 const iris=(pal.eye&&pal.eye!=='#ffffff')?pal.eye:(look==='shu'?'#ff627f':'#ffd166');
 const lip=pal.lip||(look==='shu'?'#a5102e':'#b84d67');
 const mv=f.move,shout=!!(mv&&(mv.special||mv.super)&&f.moveT>=Math.max(2,(mv.startup||0)-2)&&f.moveT<=(mv.startup||0)+(mv.active||0)+8);
 const lean=leanSafe(f,openPose(f));
 // 颈部：柔和的咽部过渡
 c.strokeStyle=gvEdge(pal);c.lineWidth=7.2;c.lineCap='round';c.beginPath();c.moveTo(nx-1.2,ny+1.6);c.lineTo(hcx-1.4,hcy+8.5);c.stroke();
 c.strokeStyle=cr7Shade(skin,.82);c.lineWidth=5.25;c.beginPath();c.moveTo(nx-1.1,ny+2);c.lineTo(hcx-1.3,hcy+8);c.stroke();
 if(!simple){c.strokeStyle=cr7RGBA(skinL,.4);c.lineWidth=1.0;c.beginPath();c.moveTo(nx-2,ny+4);c.lineTo(hcx-2.0,hcy+9);c.stroke();}
 c.save();c.translate(hcx,hcy);c.rotate(cr7Clamp(lean*.42+cr7Clamp(-(f.vy||0)*.008,-.08,.08),-.4,.4));c.scale(.9,.915);
 // 双耳 + 耳廓
 for(const sd of [-1,1]){
  c.fillStyle=cr7Shade(skin,.84);c.strokeStyle='rgba(40,18,22,.62)';c.lineWidth=.8;c.beginPath();c.ellipse(sd*9.55,2.1,1.75,2.9,sd*.1,0,Math.PI*2);c.fill();c.stroke();
  if(!simple){c.strokeStyle=cr7RGBA(skinD,.62);c.lineWidth=.7;c.beginPath();c.arc(sd*9.55,1.8,1.0,sd>0?-1.2:2.0,sd>0?1.2:4.2);c.stroke();}
 }
 // 脸：柔和渐变 + 浅描边
 const fg=c.createLinearGradient(-7,-11,7,13);fg.addColorStop(0,skinL);fg.addColorStop(.52,skin);fg.addColorStop(1,skinD);
 c.fillStyle=fg;gvHeadPathV20(c);c.fill();c.strokeStyle='rgba(46,23,30,.8)';c.lineWidth=.98;c.stroke();
 c.save();gvHeadPathV20(c);c.clip();
 // 下颌与两颊的柔和体块；避免先前大块腮影造成“面具感”
 c.fillStyle='rgba(70,32,40,.07)';c.beginPath();c.ellipse(-7.0,3.8,2.9,5.4,-.16,0,Math.PI*2);c.fill();c.beginPath();c.ellipse(7.4,3.6,2.7,5.1,.14,0,Math.PI*2);c.fill();
 c.fillStyle='rgba(255,242,228,.27)';c.beginPath();c.ellipse(-1.4,-6.85,5.2,2.1,-.08,0,Math.PI*2);c.fill();
 c.fillStyle='rgba(255,242,228,.18)';c.beginPath();c.ellipse(0,6.1,3.3,1.5,0,0,Math.PI*2);c.fill();
 // 两颊腮红
 for(const sd of [-1,1]){
  const bx=sd*5.55,by=4.5;const bl=c.createRadialGradient(bx,by,0,bx,by,4.4);
  bl.addColorStop(0,cr7RGBA(look==='shu'?'#ff6b85':'#ff8a9a',look==='shu'?.27:.31));bl.addColorStop(1,cr7RGBA('#ff8a9a',0));c.fillStyle=bl;c.beginPath();c.ellipse(bx,by,4.4,2.5,0,0,Math.PI*2);c.fill();
 }
 c.restore();
 // 双眼：略呈杏形；眼白、虹膜、瞳孔与双高光分层；左右将眼头略拉开，保留三分之二侧感。
 const open=shout?1.02:(look==='shu'?.88:1.06),ey=-2.05;
 for(const sd of [-1,1]){
  const ex=sd*4.15+.18,wide=sd>0?1.0:.94;
  if(!simple){const eg=c.createRadialGradient(ex,ey,0,ex,ey,7);eg.addColorStop(0,cr7RGBA(fx,.15));eg.addColorStop(1,cr7RGBA(fx,0));c.fillStyle=eg;c.fillRect(ex-7,ey-6,14,12);}
  c.save();c.translate(ex,ey);c.scale(sd*wide,1);
  // 眼白 — 眼头低、眼尾微挑
  c.fillStyle='#fff9f4';c.beginPath();c.moveTo(-2.78,.24);c.quadraticCurveTo(-.5,-2.28*open,2.82,-.5*open);c.quadraticCurveTo(.95,1.7*open,-2.78,.24);c.closePath();c.fill();
  // 虹膜
  const ig=c.createLinearGradient(0,-1.5*open,0,1.5*open);ig.addColorStop(0,cr7Shade(iris,.55));ig.addColorStop(.6,iris);ig.addColorStop(1,cr7Light(iris,.55));c.fillStyle=ig;c.beginPath();c.ellipse(.16,-.05,1.3*open,1.56*open,0,0,Math.PI*2);c.fill();
  // 上眼睑压住虹膜顶部，避免“瞪眼”
  c.fillStyle='rgba(36,18,28,.72)';c.beginPath();c.ellipse(.2,-.08,.76*open,.96*open,0,0,Math.PI*2);c.fill();
  c.fillStyle='#150d15';c.beginPath();c.ellipse(.22,-.1,.55*open,.72*open,0,0,Math.PI*2);c.fill();
  c.fillStyle='rgba(255,255,255,.95)';c.beginPath();c.arc(-.22,-.48*open,.42,0,Math.PI*2);c.fill();c.beginPath();c.arc(.68,.24*open,.18,0,Math.PI*2);c.fill();
  // 上眼线 / 眼尾 / 下眼睑
  c.strokeStyle='#2a171e';c.lineWidth=look==='shu'?1.2:1.02;c.lineCap='round';c.beginPath();c.moveTo(-2.88,.2);c.quadraticCurveTo(-.42,-2.38*open,2.84,-.5*open);c.stroke();
  c.lineWidth=look==='shu'?1.02:.82;c.beginPath();c.moveTo(2.68,-.43*open);c.quadraticCurveTo(3.5,-.78*open,3.95,-.98*open);c.stroke();
  c.lineWidth=.5;c.globalAlpha=.33;c.beginPath();c.moveTo(-2.4,.46);c.quadraticCurveTo(.1,1.38*open,2.2,.38*open);c.stroke();c.globalAlpha=1;
  if(!simple){c.strokeStyle=cr7RGBA(iris,.36);c.lineWidth=.52;c.beginPath();c.arc(0,-.2,1.28*open,3.65,5.7);c.stroke();}
  c.restore();
  // 眉毛：眉峰克制，女角色的细长弧
  c.save();c.translate(ex,-5.35);c.scale(sd,1);c.strokeStyle=cr7MixHex(hair,'#3a1b20',.32);c.lineWidth=look==='shu'?.92:.78;c.lineCap='round';c.beginPath();c.moveTo(-1.65,.3);c.quadraticCurveTo(.2,-.4,2.35,.04);c.stroke();c.restore();
 }
 // 鼻子：中央偏右的小鼻头与浅线，而不是侧脸的大鼻梁
 c.strokeStyle=cr7RGBA(skinD,.72);c.lineWidth=.82;c.lineCap='round';c.beginPath();c.moveTo(1.1,1.25);c.quadraticCurveTo(1.5,2.7,1.95,3.8);c.quadraticCurveTo(1.15,4.3,.15,3.95);c.stroke();
 c.fillStyle=cr7RGBA('#4a2228',.34);c.beginPath();c.ellipse(.38,4.16,.62,.27,.05,0,Math.PI*2);c.fill();
 // 嘴唇：缩小横向宽度，强调唇峰；Shu 为更鲜明的红唇
 if(shout){
  c.fillStyle='#3a161c';c.beginPath();c.ellipse(.55,8.35,2.45,1.85,.02,0,Math.PI*2);c.fill();
  c.fillStyle='#fff7ee';c.beginPath();c.moveTo(-1.45,7.58);c.quadraticCurveTo(.62,7.08,2.54,7.55);c.lineTo(2.48,8.16);c.quadraticCurveTo(.5,7.72,-1.38,8.24);c.closePath();c.fill();
 }else{
  c.fillStyle=lip;c.beginPath();c.moveTo(-2.22,7.72);c.quadraticCurveTo(-1.0,7.04,.15,7.31);c.quadraticCurveTo(1.32,7.05,2.96,6.55);c.quadraticCurveTo(1.2,8.22,-.75,8.55);c.closePath();c.fill();
  c.fillStyle=cr7Light(lip,.28);c.beginPath();c.ellipse(.2,8.6,1.55,.62,.03,0,Math.PI*2);c.fill();
  c.fillStyle='rgba(255,255,255,.42)';c.beginPath();c.ellipse(.05,8.33,.62,.22,.03,0,Math.PI*2);c.fill();
  c.strokeStyle=cr7RGBA(lip,.64);c.lineWidth=.72;c.beginPath();c.moveTo(2.96,6.55);c.quadraticCurveTo(3.62,6.28,4.08,6.46);c.stroke();
 }
 if(look==='shu'){c.fillStyle='rgba(58,25,30,.55)';c.beginPath();c.arc(4.55,4.5,.62,0,Math.PI*2);c.fill();}
 // 发型绘制在脸之后（原有每种角色的专属刘海/发饰），然后加一层柔和的头发高光
 gvHairFront(c,pal,t,simple,look,f);
 // 耳饰
 if(look==='hiou')gvFlower(c,-9.0,6.3,2.35,tr,fx,.3);
 else if(look==='seiri')gvStar(c,-9.0,6.3,2.65,1.05,4,.2,tr);
 else if(look==='qingteng')gvLeaf(c,-9.0,5.2,4.6,1.65,1.15,cr7Light(pal.fx||'#37d486',.2),tr);
 else if(look==='chao'){c.fillStyle='#e8ffff';c.beginPath();c.arc(-9.0,6.1,1.55,0,Math.PI*2);c.fill();}
 else if(look==='xianyue')gvCrescent(c,-9.0,6.4,2.35,tr,.3);
 else if(look==='frostmoon')gvSnow(c,-9.0,6.2,2.05,tr,t*.01);
 else if(look==='shu'){c.strokeStyle=tr;c.lineWidth=1.05;c.beginPath();c.moveTo(-8.8,5.1);c.lineTo(-8.8,8.7);c.stroke();gvDiamond(c,-8.8,9.1,1.3,2.0,tr);}
 c.restore();
 if(!simple&&f.meter>=100){const g=c.createRadialGradient(hcx+3,hcy-4,0,hcx+3,hcy-4,22);g.addColorStop(0,cr7RGBA(fx2,.13));g.addColorStop(1,cr7RGBA(fx2,0));c.save();c.globalCompositeOperation='lighter';c.fillStyle=g;c.fillRect(hcx-20,hcy-26,46,48);c.restore();}
}
function leanSafe(f,p){return f._gvLean||0;}
function openPose(f){return 0;}

/* ---------- 角色领域光环（漫画式线稿 + 渐隐） ---------- */
function gvAura(c,f,pal,look,cfg,t,simple){
 if(simple||f.state==='ko'||f.burnout)return;
 const fx=pal.fx||'#ff8fc2',fx2=pal.fx2||'#fff',G=galG(),hot=!!(f.meter>=100||f.move||f.state==='win');
 c.save();c.globalCompositeOperation='lighter';
 c.globalAlpha=.28+(hot?.24:0)+.05*Math.sin(t*.09);
 c.strokeStyle=fx;c.lineWidth=1.7;c.beginPath();c.ellipse(0,-2,40+Math.sin(t*.07)*3,9.5,0,0,Math.PI*2);c.stroke();
 c.globalAlpha=.2+(hot?.12:0);c.strokeStyle=fx2;c.lineWidth=1.1;c.beginPath();c.ellipse(0,-2,49+Math.cos(t*.06)*3,13,0,0,Math.PI*2);c.stroke();
 const n=(G&&G.frame%2===0)?2:3;
 if(look==='hiou'){for(let i=0;i<5;i++){const a=t*.025+i*Math.PI*.4;gvFlower(c,Math.cos(a)*43,-58+Math.sin(a*1.2)*26,2.9+(hot?1:0),i%2?fx:fx2,fx2,a);}}
 else if(look==='seiri'){for(let i=0;i<4;i++){const a=t*.04+i*Math.PI/2;gvStar(c,Math.cos(a)*44,-60+Math.sin(a)*26,3.4+(hot?1.2:0),1.4,4,a,fx2);}if(hot){c.globalAlpha=.38;c.strokeStyle=fx2;c.lineWidth=1.6;c.beginPath();c.arc(0,-63,49,t*.04,t*.04+2.8);c.stroke();}}
 else if(look==='qingteng'){for(let i=0;i<4;i++){const a=t*.028+i*1.57;gvLeaf(c,Math.cos(a)*42,-62+Math.sin(a)*25,7,2.6,a+1.2,i%2?fx:fx2,null);}}
 else if(look==='chao'){for(let i=0;i<2;i++){c.globalAlpha=.22+ i*.07;c.strokeStyle=i?fx2:fx;c.lineWidth=2.2-i*.7;c.beginPath();c.ellipse(0,-52-i*10,44+Math.sin(t*.06+i)*3,17+i*3,.08,0,Math.PI*2);c.stroke();}}
 else if(look==='xianyue'){gvCrescent(c,-36,-77+Math.sin(t*.05)*2,8.5,cr7RGBA(fx2,.52),-.25);for(let i=0;i<4;i++){const a=t*.022+i*1.57;gvStar(c,Math.cos(a)*43,-60+Math.sin(a)*25,2.4,1.0,4,a,fx);}}
 else if(look==='frostmoon'){gvSnow(c,38,-76+Math.sin(t*.05)*2,7.2,cr7RGBA(fx2,.48),t*.025);for(let i=0;i<4;i++){const a=t*.03+i*1.57;gvDiamond(c,Math.cos(a)*42,-58+Math.sin(a)*25,2.1,3.8,cr7RGBA(i%2?fx:fx2,.6));}}
 else if(look==='shu'){for(let i=0;i<5;i++){const a=t*.022+i*1.26;gvDiamond(c,Math.cos(a)*42,-60+Math.sin(a)*26,2.2,4.4,cr7RGBA(i%2?fx:fx2,.55));}}
 if(hot){const g=c.createRadialGradient(0,-58,2,0,-58,74);g.addColorStop(0,cr7RGBA(fx,.1));g.addColorStop(.55,cr7RGBA(fx,.045));g.addColorStop(1,cr7RGBA(fx,0));c.globalAlpha=1;c.fillStyle=g;c.fillRect(-78,-134,156,156);}
 c.restore();
}
function gvWeapon(c,f,pal,fh,t,glow,simple,look){
 const col=pal.vest||'#ff8fc2',col2=pal.fx||col,trim=pal.trim||'#ffd166',fx2=pal.fx2||'#fff',metal=pal.metal||trim,edge='rgba(24,10,24,.9)';
 c.save();c.translate(fh[0],fh[1]);
 if(look==='fan'){
  c.rotate(f.move?-0.25+Math.sin(t*.1)*.08:-.28);const R=24;
  const g=c.createLinearGradient(0,0,R*.7,R*.9);g.addColorStop(0,cr7Light(col,.42));g.addColorStop(.45,col);g.addColorStop(1,cr7Shade(col,.66));
  c.fillStyle=g;c.strokeStyle=edge;c.lineWidth=1.2;c.beginPath();c.moveTo(0,0);c.arc(0,0,R,-1.08,.34);c.closePath();c.fill();c.stroke();
  c.strokeStyle=trim;c.lineWidth=1.2;c.beginPath();c.arc(0,0,R-1,-1.07,.33);c.stroke();
  for(let i=0;i<6;i++){const a=-1.02+i*.25;c.strokeStyle=cr7RGBA(trim,.75);c.lineWidth=.75;c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(a)*R*.93,Math.sin(a)*R*.93);c.stroke();}
  c.fillStyle=cr7Shade(col,.6);c.beginPath();c.arc(0,0,3.3,0,Math.PI*2);c.fill();
  gvFlower(c,R*.6,-R*.62,3.6,trim,fx2,t*.01);
  if(glow)cr7Glow(c,R*.7,-R*.5,18,col2,.18);
 }else if(look==='orbstaff'){
  c.rotate(-.12+(f.move?.16:0));
  c.strokeStyle=edge;c.lineWidth=4.5;c.lineCap='round';c.beginPath();c.moveTo(-8,18);c.lineTo(22,-31);c.stroke();
  c.strokeStyle=metal;c.lineWidth=2.3;c.beginPath();c.moveTo(-7,17);c.lineTo(22,-31);c.stroke();
  c.strokeStyle=trim;c.lineWidth=1.1;c.beginPath();c.moveTo(-6,16);c.lineTo(21,-29);c.stroke();
  cr7Glow(c,25,-36,20,fx2,.46);gvStar(c,25,-36,11.5,4.2,4,t*.025,fx2);gvStar(c,25,-36,6.2,2.3,4,-t*.04,'#ffffff');
  c.strokeStyle=col2;c.lineWidth=1.6;c.beginPath();c.arc(25,-36,15,t*.06,t*.06+4.5);c.stroke();c.fillStyle=trim;c.beginPath();c.arc(25,-36,2.2,0,Math.PI*2);c.fill();
  c.strokeStyle=trim;c.lineWidth=1.2;c.beginPath();c.arc(21,-30,5,-1.5,1.4);c.stroke();c.beginPath();c.moveTo(16,-27);c.quadraticCurveTo(8,-20+Math.sin(t*.08)*3,5,-31);c.stroke();
 }else if(look==='vine'){
  c.rotate(-.22+Math.sin(t*.07)*.04);
  c.strokeStyle=edge;c.lineWidth=4.6;c.lineCap='round';c.beginPath();c.moveTo(-3,5);c.bezierCurveTo(7,-12,26,-7,21,-26);c.bezierCurveTo(18,-37,32,-43,36,-32);c.stroke();
  c.strokeStyle=col;c.lineWidth=3.0;c.beginPath();c.moveTo(-3,5);c.bezierCurveTo(7,-12,26,-7,21,-26);c.bezierCurveTo(18,-37,32,-43,36,-32);c.stroke();
  c.strokeStyle=cr7Light(col,.3);c.lineWidth=1.05;c.beginPath();c.moveTo(-1,3);c.bezierCurveTo(9,-12,26,-8,22,-26);c.stroke();
  gvLeaf(c,10,-10,10,3.6,-.55,cr7Light(col,.16),trim);gvLeaf(c,23,-24,8,3.1,.7,col,trim);gvFlower(c,36,-32,4.8,trim,fx2,t*.01);
  if(glow)cr7Glow(c,30,-30,18,col2,.22);
 }else if(look==='trident'){
  c.rotate(-.08+(f.move?.2:.02));
  c.strokeStyle=edge;c.lineWidth=4.2;c.lineCap='round';c.beginPath();c.moveTo(-4,17);c.lineTo(5,-43);c.stroke();
  c.strokeStyle=cr7Shade(col,.6);c.lineWidth=2.5;c.beginPath();c.moveTo(-4,17);c.lineTo(5,-43);c.stroke();c.strokeStyle=trim;c.lineWidth=1.1;c.beginPath();c.moveTo(-3,16);c.lineTo(4,-39);c.stroke();
  c.fillStyle=metal;c.strokeStyle=edge;c.lineWidth=1.15;
  for(const sd of [-1,0,1]){const bx=5+sd*8,ty=-64-Math.abs(sd)*-4;c.beginPath();c.moveTo(bx-3.5,-43);c.quadraticCurveTo(bx-5,-55,bx+sd*3.5,ty);c.quadraticCurveTo(bx+4,-54,bx+3.5,-43);c.closePath();c.fill();c.stroke();}
  c.fillStyle=col;c.beginPath();c.moveTo(-4,-40);c.quadraticCurveTo(5,-47,14,-40);c.lineTo(11,-34);c.lineTo(-1,-34);c.closePath();c.fill();
  gvDiamond(c,5,-38,4.2,5.3,'#e8ffff');c.fillStyle=trim;c.beginPath();c.arc(5,-23,2.3,0,Math.PI*2);c.fill();
  if(glow)cr7Glow(c,5,-38,22,col2,.28);
  for(let i=0;i<3;i++){const yy=-27-i*6;c.strokeStyle=cr7RGBA(trim,.7);c.lineWidth=1;c.beginPath();c.moveTo(-2,yy+2);c.lineTo(9,yy);c.stroke();}
 }else if(look==='bow'){
  c.rotate(-.12+(f.move?.1:0));
  c.strokeStyle=edge;c.lineWidth=4.5;c.lineCap='round';c.beginPath();c.moveTo(-9,-25);c.quadraticCurveTo(16,0,-9,25);c.stroke();
  c.strokeStyle=cr7Shade(col,.65);c.lineWidth=2.6;c.beginPath();c.moveTo(-9,-25);c.quadraticCurveTo(16,0,-9,25);c.stroke();
  c.strokeStyle=trim;c.lineWidth=1.05;c.beginPath();c.moveTo(-8,-23);c.quadraticCurveTo(14,0,-8,23);c.stroke();
  c.strokeStyle=cr7RGBA(trim,.8);c.lineWidth=1.15;c.beginPath();c.moveTo(-9,-25);c.lineTo(-6.5,0);c.lineTo(-9,25);c.stroke();
  c.fillStyle=cr7Shade(col,.55);cr7RR(c,-10,-5,6,10,2);c.fill();c.strokeStyle=trim;c.lineWidth=1;c.stroke();
  gvCrescent(c,4,0,5.6,trim,-.2);
  if(f.move&&f.move.kin!=='teleport'){c.strokeStyle=fx2;c.lineWidth=1.4;c.beginPath();c.moveTo(-8,-25);c.lineTo(19,0);c.lineTo(-8,25);c.stroke();c.strokeStyle=trim;c.lineWidth=1.9;c.beginPath();c.moveTo(-11,0);c.lineTo(25,0);c.stroke();c.fillStyle=trim;c.beginPath();c.moveTo(31,0);c.lineTo(23,-3.4);c.lineTo(25.5,0);c.lineTo(23,3.4);c.closePath();c.fill();}
  if(glow)cr7Glow(c,5,0,18,col2,.2);
 }else if(look==='frostblade'){
  c.rotate(f.move?-.15:-.45);
  c.strokeStyle=edge;c.lineWidth=4.2;c.lineCap='round';c.beginPath();c.moveTo(-13,4);c.lineTo(6,-1);c.stroke();
  c.strokeStyle=trim;c.lineWidth=1.8;c.beginPath();c.moveTo(-13,4);c.lineTo(6,-1);c.stroke();
  const bg=c.createLinearGradient(6,-3,72,-10);bg.addColorStop(0,cr7Shade(col,.7));bg.addColorStop(.35,col);bg.addColorStop(.72,cr7Light(col,.45));bg.addColorStop(1,'#ffffff');
  c.fillStyle=bg;c.beginPath();c.moveTo(5,-3.8);c.lineTo(25,-5.6);c.lineTo(71,-11);c.quadraticCurveTo(66,-3.6,68,-1.4);c.lineTo(22,2.2);c.lineTo(5,2.6);c.closePath();c.fill();c.strokeStyle=edge;c.lineWidth=1.05;c.stroke();
  c.strokeStyle=cr7RGBA('#ffffff',.76);c.lineWidth=1.2;c.beginPath();c.moveTo(14,-3);c.quadraticCurveTo(41,-5,67,-9.7);c.stroke();
  c.strokeStyle=trim;c.lineWidth=1.7;c.beginPath();c.moveTo(3,-7);c.lineTo(9,6);c.moveTo(7,-7.5);c.lineTo(13,5.4);c.stroke();c.fillStyle=metal;c.beginPath();c.arc(7,-.6,2.5,0,Math.PI*2);c.fill();
  gvSnow(c,33,-3.5,3.1,cr7RGBA(fx2,.85),t*.02);
  for(let i=0;i<3;i++){gvDiamond(c,17+i*16,-4.6-i*.12,2.2,3.5,cr7RGBA(fx2,.5));}
  if(glow)cr7Glow(c,48,-5,26,col2,.26);
 }
 c.restore();
}
function gvStrikeFx(c,f,pal,t,look,active,prog){
 if(!active||!f.move||!f.move.box)return;
 const m=f.move,bx=(m.box[0]+m.box[1])/2,by=(m.box[2]+m.box[3])/2,col=pal.fx||'#ff8fc2',col2=pal.fx2||'#fff';
 c.save();c.globalCompositeOperation='lighter';c.lineCap='round';const fade=1-prog*.35;
 if(look==='fan'){c.globalAlpha=.55*fade;c.strokeStyle=col;c.lineWidth=9;c.beginPath();c.ellipse(bx-10,by+5,52,26,-.35,-1.3+prog*.5,.5+prog*.5);c.stroke();c.globalAlpha=.4;c.strokeStyle=col2;c.lineWidth=3.2;c.beginPath();c.ellipse(bx-10,by+5,45,21,-.35,-1.15+prog*.5,.4+prog*.5);c.stroke();}
 else if(look==='seiri'){c.globalAlpha=.55*fade;c.strokeStyle=col2;c.lineWidth=5;c.beginPath();c.arc(bx-8,by,48,-2.2+prog*.5,.55+prog*.5);c.stroke();gvStar(c,bx+34,by-24,11*fade,4.4*fade,4,t*.02,col2);c.globalAlpha=.35;c.strokeStyle=col;c.lineWidth=2;c.beginPath();c.arc(bx-8,by,58,-2.35+prog*.5,.35+prog*.5);c.stroke();}
 else if(look==='qingteng'){c.globalAlpha=.55*fade;c.strokeStyle=col;c.lineWidth=6;c.beginPath();c.moveTo(bx-54,by+20);c.bezierCurveTo(bx-16,by-36,bx+24,by+34,bx+62,by-14);c.stroke();c.globalAlpha=.4;c.strokeStyle=col2;c.lineWidth=2.2;c.beginPath();c.moveTo(bx-45,by+22);c.bezierCurveTo(bx-10,by-20,bx+24,by+28,bx+56,by-8);c.stroke();for(let i=0;i<3;i++)gvLeaf(c,bx-20+i*24,by+5+Math.sin(i*2)*14,8,3.1,i*.8-.3,col2,null);}
 else if(look==='chao'){for(let i=0;i<3;i++){c.globalAlpha=(.5-i*.11)*fade;c.strokeStyle=i%2?col:col2;c.lineWidth=5-i;c.beginPath();c.arc(bx-14,by+9+i*8,42+i*9,-1.1+prog*.4,.65+prog*.4);c.stroke();}}
 else if(look==='xianyue'){c.globalAlpha=.5*fade;c.strokeStyle=col2;c.lineWidth=4;c.beginPath();c.moveTo(-32,by);c.lineTo(bx+58,by-2);c.stroke();c.globalAlpha=.32;c.strokeStyle=col;c.lineWidth=2;c.beginPath();c.arc(bx+45,by-2,24,-1.4,.7);c.stroke();}
 else if(look==='frostmoon'){c.globalAlpha=.55*fade;c.strokeStyle=col2;c.lineWidth=7;c.beginPath();c.arc(bx-12,by,52,-1.4+prog*.7,.55+prog*.7);c.stroke();c.globalAlpha=.38;c.strokeStyle=col;c.lineWidth=3;c.beginPath();c.arc(bx-12,by,63,-1.65+prog*.7,.3+prog*.7);c.stroke();gvSnow(c,bx+37,by-17,7*fade,col2,t*.02);}
 else if(look==='shu'){c.globalAlpha=.6*fade;c.strokeStyle=col;c.lineWidth=8;c.beginPath();c.arc(bx-12,by,48,-1.45+prog*.6,.35+prog*.6);c.stroke();c.globalAlpha=.42;c.strokeStyle=col2;c.lineWidth=3;c.beginPath();c.arc(bx-12,by,39,-1.3+prog*.6,.25+prog*.6);c.stroke();for(let i=0;i<3;i++)gvDiamond(c,bx+22-i*11,by-26+i*15,2.6*fade,6*fade,cr7RGBA(col2,.75));}
 c.restore();
}

/* ================= 主渲染入口 ================= */
function galDrawFighter(c,f,pal,p,simple){
 const look=f.CH.galLook,cfg=GAL_CFG[look];if(!cfg)return;
 const [hy,hx,lean,bhx,bhy,fhx,fhy,bfx,bfy,ffx,ffy,hdx,hdy]=p;
 const nx=hx+Math.sin(lean)*40,ny=hy-Math.cos(lean)*40,hcx=nx+Math.sin(lean)*13+hdx,hcy=ny-Math.cos(lean)*13+hdy;
 const t=f.animT;f._gvLean=lean;
 gvAura(c,f,pal,look,cfg,t,simple);
 gvHairBack(c,f,pal,hcx,hcy,nx,ny,t,simple,look);
 gvOutfitBack(c,f,pal,hx,hy,lean,t,simple,look);
 gvArm(c,f,pal,nx-cfg.shOff,ny+4.2,bhx,bhy,false,cfg,simple,t,look);
 gvLeg(c,f,pal,hx,hy,bfx,bfy,-2.8,true,cfg,t,simple,look);
 gvTorso(c,f,pal,hx,hy,nx,ny,lean,cfg,simple,t,look);
 gvHead(c,f,pal,hcx,hcy,nx,ny,t,simple,look);
 gvLeg(c,f,pal,hx,hy,ffx,ffy,2.8,false,cfg,t,simple,look);
 gvHipFront(c,f,pal,hx,hy,lean,t,simple,look,cfg);
 const fh=gvArm(c,f,pal,nx+cfg.shOff,ny+4.2,fhx,fhy,true,cfg,simple,t,look);
 const active=!!(f.move&&f.move.box&&f.moveT>f.move.startup&&f.moveT<=f.move.startup+(f.move.active||0));
 gvWeapon(c,f,pal,fh,t,active||!!f.move,simple,look);
 gvStrikeFx(c,f,pal,t,look,active,f.move?cr7Clamp((f.moveT-f.move.startup)/Math.max(1,f.move.active||1),0,1):0);
 // 状态反馈：霸体 / 招架 / 格挡 / 根须
 if(f.move&&f.move.armor&&f.moveT>=f.move.armor[0]&&f.moveT<=f.move.armor[1]){c.save();c.globalAlpha=.48;c.strokeStyle=pal.trim||'#ffd166';c.lineWidth=2.6;c.beginPath();c.arc(0,-56,50+Math.sin(t*.5)*3,0,Math.PI*2);c.stroke();c.restore();}
 if(f.guarding&&!f.move&&f.stun<=0&&f.state!=='ko'){c.save();c.globalAlpha=.24+(f.guardFlash>0?.42:0);c.strokeStyle=f.guardFlash>0?'#ffd166':(pal.trim||'#ffd166');c.lineWidth=2.4;c.beginPath();c.arc(15,-57,35,-1.1,1.1);c.stroke();c.restore();}
 if(f.rootT>0){c.save();c.strokeStyle='#3bff9e';c.globalAlpha=.6;c.lineWidth=2.6;for(let i=0;i<3;i++){c.beginPath();c.moveTo(-13+i*13,2);c.quadraticCurveTo(-9+i*13,-18,-15+i*13,-28);c.stroke();}c.restore();}
 if(f.magT>0){c.save();c.globalAlpha=.5;c.strokeStyle='#ff2d78';c.lineWidth=2;c.beginPath();c.arc(0,-58,44,0,Math.PI*2);c.stroke();c.restore();}
 if(f.timeStopT>0&&!simple){c.save();c.globalAlpha=.6;c.strokeStyle='#8ffff0';c.lineWidth=2.2;c.beginPath();c.arc(0,-58,49+Math.sin(t*.3)*3,0,Math.PI*2);c.stroke();c.restore();}
 if(f.frozen>0){c.save();c.globalAlpha=.42;c.fillStyle='#bfe8ff';c.beginPath();c.ellipse(0,-55,26,58,0,0,Math.PI*2);c.fill();c.strokeStyle='#fff';c.lineWidth=1.6;c.globalAlpha=.6;c.stroke();c.restore();}
 if(f.flashT>0&&!simple)cr7Glow(c,0,-58,60,'#ffffff',Math.min(.75,f.flashT/12));
}
