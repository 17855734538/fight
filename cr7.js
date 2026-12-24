/* ============================================================
   cr7.js —— VER 14.0 · 球王完全体：C.Ronaldo（CR7）
   ─ 独立角色包：专属姿势 / 程序化步态 / 7 号球衣建模 / 专属特效钩子
   ─ 建模重点：倒三角身形、分离式大腿/球袜/金靴、队长袖标、胸前 7 号、
      发丝层次的侧分背头、眉骨/鼻梁/下颌与标志性自信浅笑
   ─ 动作重点：着地约束的反向动力学、蓄力—发力—随动—回弹四段式节奏、
      行走/奔跑的摆臂与重心起伏、待机呼吸、进球庆祝与招牌 Siuuu
   ============================================================ */

/* 13 元姿势：[hy,hx,lean,bhx,bhy,fhx,fhy,bfx,bfy,ffx,ffy,hdx,hdy]
   hy/hx=髋部；lean=躯干前倾；b/f 前缀=后/前手脚目标；hd=头部微调。
   所有着地姿势的髋高都按 2×26.5 的腿长约束重新校对，脚不再悬空。 */
const CR7_POSES={
 /* —— 生活姿态 —— */
 cr7Idle:      [-47,   0, .11, -16,-62, 22,-64,-15,  0, 16,  0,  1,  1],
 cr7Crouch:    [-34,   0, .26, -12,-48, 22,-50,-16,  0, 18,  0,  0,  2],
 cr7Jump:      [-48,   0, .08, -20,-84, 20,-82,-16,-22, 17,-28,  0,  0],
 cr7Fall:      [-47,  -2,-.02, -24,-74, 18,-64,-18, -8, 14,-18,  0,  0],
 cr7Guard:     [-46,   0, .04,  -4,-78, 20,-78,-15,  0, 15,  0,  0,  1],
 cr7GuardLow:  [-33,   0, .16,  -2,-54, 16,-52,-16,  0, 18,  0,  0,  1],
 cr7Intro:     [-49,   0, .10, -10,-70, 18,-72,-14,  0, 15,  0,  0,  0],
 cr7Charge:    [-41,   0, .21, -22,-57, 21,-59,-16,  0, 18,  0,  1,  1],
 /* —— 招牌 Siuuu / 胜利 —— */
 siu:          [-51,   0,-.10, -32,-58, 35,-64,-18,  0, 19,  0,  1, -2],
 /* —— C 字弧线球 · 脚背抽射 —— */
 kickW:        [-47,  -3, .10, -18,-64, 14,-74, -8,  0, 12,-10,  0,  0],
 kick:         [-46,   0, .22, -26,-68, 22,-72,-14,  0, 44,-34,  1,  0],
 kickF:        [-44,   2, .28, -26,-70, 26,-62,-14,  0, 32,-52,  1,  0],
 /* —— 暴力头球：弓身蓄力 → 鞭打前顶 → 压低重心 —— */
 headerW:      [-48,  -2,-.12, -26,-86, 30,-84,-14,  0, 16,  0, -2, -2],
 header:       [-48,   4, .55, -16,-66, 30,-58,-14,  0, 26,  0,  3,  2],
 headerF:      [-45,   3, .42, -26,-64, 28,-54,-14,  0, 24,  0,  2,  2],
 /* —— 倒挂金钩：腾空舒展，不触地 —— */
 bicycleW:     [-46,  -3, .12, -18,-70, 22,-74,-10,  0, 16,-10,  0,  0],
 bicycle:      [-52, -10,-1.08, -58,-88,-20,-96,-12,-88, 38,-68, -2,  0],
 bicycleF:     [-45,   1, .14, -24,-64, 26,-60,-14,  0, 24, -4,  0,  1],
 /* —— 天外飞仙 · 飞踹 —— */
 flyingkickW:  [-42,  -5, .16, -22,-66, 14,-62,-12,  0, 14,-16,  0,  0],
 flyingkick:   [-48,   0, .30, -24,-60, 34,-66,-18,-20, 52,-50,  1, -1],
 flyingkickF:  [-42,   1, .22, -24,-58, 24,-56,-16,  0, 20, -4,  0,  0],
 /* —— 基础足球动作（轻踢 / 推射 / 扫射 / 停球） —— */
 cr7JabW:      [-46,   0, .09, -12,-66,  8,-72,-15,  0, 16,  0,  0,  0],
 cr7Jab:       [-46,   0, .22, -10,-66, 44,-78,-15,  0, 16,  0,  1,  0],
 cr7JabF:      [-46,   1, .19, -10,-66, 24,-72,-15,  0, 16,  0,  0,  0],
 cr7CrouchJabW:[-33,   0, .16, -10,-47,  4,-50,-15,  0, 17,  0,  0,  1],
 cr7CrouchJab: [-33,   0, .28, -10,-47, 36,-52,-15,  0, 17,  0,  1,  1],
 cr7CrouchJabF:[-33,   0, .22, -10,-47, 22,-50,-15,  0, 17,  0,  0,  1],
 cr7KickW:     [-47,  -3, .09, -18,-64, 14,-74, -8,  0, 12,-10,  0,  0],
 cr7Kick:      [-46,   0, .22, -26,-68, 22,-72,-14,  0, 44,-34,  1,  0],
 cr7KickF:     [-44,   2, .28, -26,-70, 26,-62,-14,  0, 32,-52,  1,  0],
 cr7StepW:     [-46,  -2, .10, -18,-64, 15,-72, -8,  0, 10,-10,  0,  0],
 cr7Step:      [-45,  -1, .25, -22,-66, 22,-66,-12,  0, 42,-24,  1,  0],
 cr7StepF:     [-44,   1, .25, -24,-66, 24,-62,-14,  0, 28,-42,  1,  0],
 cr7SweepW:    [-33,  -2, .11, -10,-42, 16,-50,-14,  0, 10,-12,  0,  1],
 cr7Sweep:     [-31,  -1, .15,  -8,-38, 30,-38,-14,  0, 44, -6,  0,  1],
 cr7SweepF:    [-32,   0, .20, -14,-42, 26,-46,-14,  0, 38,-14,  0,  1],
 cr7LowKickW:  [-41,   0, .08, -10,-46, 10,-52,-14,  0, 16,-10,  0,  0],
 cr7LowKick:   [-41,   0, .13, -10,-46, 18,-50,-14,  0, 38, -5,  0,  0],
 cr7LowKickF:  [-39,   1, .16, -12,-48, 20,-48,-14,  0, 34,-16,  0,  0],
 cr7AirKickW:  [-47,   0, .08, -20,-78, 16,-80,-20,-24, 12,-30,  0,  0],
 cr7AirKick:   [-46,   0, .17, -24,-70, 22,-78,-18,-16, 40,-36,  0,  0],
 cr7AirKickF:  [-47,   0, .13, -22,-72, 20,-74,-20,-14, 34,-20,  0,  0],
 cr7StompW:    [-46,   0, .08, -18,-66, 20,-70,-15,  0, 18,-28,  0,  0],
 cr7Stomp:     [-34,   0, .34, -18,-42, 26,-42,-18,  0, 24,  0,  0,  1],
 cr7StompF:    [-39,   0, .24, -20,-52, 22,-56,-16,  0, 21, -6,  0,  1],
 cr7UppercutW: [-41,   0, .20, -20,-46, 16,-56,-15,  0, 17,  0,  0,  1],
 cr7Uppercut:  [-52,  -2,-.20, -22,-74, 16,-118,-14, 0, 17, -8,  0, -1],
 cr7UppercutF: [-50,   0,-.05, -22,-78, 24,-94,-14,  0, 16, -4,  0,  0]
};
const CR7_SKINS=[
 {name:'银河·纯白金靴',fx:'gold',desc:'银河战舰 · 纯白战袍金靴 金辉环绕',pal:{hair:'#f2e8d0',suit:'#f4f4f8',leg:'#e4e4ee',vest:'#ffffff',vest2:'#d8c070',trim:'#ffd166',glove:'#ffffff',boot:'#ffd166',head:'#1c1410',eye:'#ffd166',aura:'#ffe9a8',fx:'#ffd166',fx2:'#ffffff',scarf:'#ffd166',metal:'#fff8d8',arm:'#f0c8a0'}},
 {name:'红潮·赤绿战袍',fx:'flame',desc:'国家队荣耀 · 深绿战袍赤红火焰',pal:{hair:'#1a1410',suit:'#0c5a32',leg:'#06341c',vest:'#c8102e',vest2:'#7a0a18',trim:'#ffd166',glove:'#ffd166',boot:'#c8102e',head:'#14100c',eye:'#ff3b3b',aura:'#ff3b3b',fx:'#ff3b3b',fx2:'#ffd166',scarf:'#0e7a3c',metal:'#ffd166',arm:'#f0c8a0'}}
];
const CR7_CHAR={
 name:'C.Ronaldo',en:'CR7 · THE GOAT',style:'无双·足球之王',kanji:'CR7',
 hp:1280,walk:4.35,jump:-15.6,grav:.92,weight:.78,dash:14.2,scale:1.12,agile:true,
 stats:[5,5,4.5,5],weapon:'football',tier:'mythic',legendary:true,
 pal:{hair:'#2a1a12',suit:'#b3122e',leg:'#0e1a3a',vest:'#0e7a3c',vest2:'#7a0a18',trim:'#ffd166',glove:'#ffffff',boot:'#ffd166',head:'#f0c8a0',eye:'#ffffff',aura:'#e11d48',fx:'#22c55e',fx2:'#ffd166',scarf:'#7a0a1e',metal:'#ffd166',arm:'#f0c8a0'},
 passive:{name:'大场面先生',desc:'关键先生：连段伤害 +7%，受伤 -4%，斗气获取 +16%；斗气满时可发动隐藏奥义「世界进球先生」（下+O）。',dmgMul:1.07,defMul:.96,meterMul:1.16},
 sig:{route:'天外飞仙',quote:'Siuuuu!'},
 mv:{
  lp:{pose:'cr7Jab'},lp2:{pose:'cr7Jab'},clp:{pose:'cr7CrouchJab'},
  mk:{pose:'cr7Kick'},step:{pose:'cr7Step'},hk:{pose:'bicycle'},
  cmk:{pose:'cr7LowKick'},chk:{pose:'bicycle'},
  aj:{pose:'cr7AirKick'},ak:{pose:'cr7AirKick'},al:{pose:'cr7AirKick'},
  aa:{pose:'cr7Uppercut'},quake:{pose:'cr7Stomp'},
  cmd:{pose:'flyingkick'},slide:{pose:'cr7Sweep'},
  dashlp:{pose:'cr7Jab'},dashatk:{pose:'flyingkick'},
  proj:{pose:'kick',name:'C字弧线球',shape:'soccer',spd:10.5,dmg:56,r:16,arc:true},
  ex:{name:'暴力头球',spawn:0,startup:14,active:6,recovery:28,total:48,dmg:236,hs:36,bs:20,push:12,level:'high',box:[10,92,-132,-24],pose:'header',hitstop:16,shake:14,sfx:'hitH',knockdown:true,armor:[4,24],lunge:[6,22,10],cost:200,chip:40,guardcrush:true},
  impact:{name:'Siuuu! 信仰之跃',dmg:88,hs:26,bs:14,push:9,box:[16,68,-92,-44],armor:[3,24],lunge:[4,14,8],hitstop:8,shake:7,sfx:'hitM',pose:'cr7Charge'},
  cr7ult:{name:'隐藏奥义·世界进球先生',pose:'siu',startup:26,active:0,recovery:24,total:50,box:null,chain:0,special:true,noMeterAtt:true}
 },
 u:{shape:'soccer',name:'C字弧线球',spd:10.5,dmg:56,r:16,arc:true},
 ex:{hits:1,dmg:236,shape:'soccer'},
 o:{kind:'impact',name:'Siuuu! 信仰之跃',dmg:88,hs:26,bs:14,push:9,box:[16,68,-92,-44],armor:[3,24]},
 sup:{arch:'cr7',name:'无双奥义·天外飞仙',hits:14,dmg:36,gap:4,cinemaDur:96,freezeDur:58},
 mech:{id:'cr7',name:'GOAT·球王气场',max:100,desc:'u C字弧线球 / i 暴力头球 / o Siuuu 信仰之跃 / p 天外飞仙；斗气满 100 时按下+O 发动隐藏奥义「世界进球先生」：造成对手 70% 最大生命伤害（被防御 60%），对手生命低于 40% 直接斩杀（消耗全部斗气与斗气槽）。'},
 bio:'无双级。从马德拉岛到世界之巅，他把「Siuuu」喊成了足球的通用语。这一次，他不只进球——他要进你的命。'
};

/* ============================================================
   动画层：四段式发力 + 落地约束 + 生活步态
   ============================================================ */
function cr7Clamp(v,a,b){return v<a?a:v>b?b:v;}
function cr7MixNum(a,b,k){return a+(b-a)*k;}
function cr7PoseCopy(p){return p.slice();}
function cr7PoseLerp(a,b,k){const o=new Array(13);for(let i=0;i<13;i++)o[i]=a[i]+(b[i]-a[i])*k;return o;}
function cr7EaseIn(t){t=cr7Clamp(t,0,1);return t*t*t;}
function cr7EaseOut(t){t=cr7Clamp(t,0,1);return 1-Math.pow(1-t,4);}
function cr7EaseInOut(t){t=cr7Clamp(t,0,1);return t*t*(3-2*t);}
function cr7EaseOutBack(t){t=cr7Clamp(t,0,1);const c=1.16;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2);}

function cr7IdlePose(f){
 const p=CR7_POSES.cr7Idle.slice(),t=f.animT;
 const br=Math.sin(t*.055),sw=Math.sin(t*.036+.7),tick=Math.sin(t*.028+1.4);
 p[0]+=br*1.15;
 p[2]+=br*.018+sw*.008;
 p[3]+=-sw*2.0;p[4]+=tick*1.8;
 p[5]+=sw*2.4;p[6]+=tick*1.2;
 p[11]=1+Math.sin(t*.031)*1.1;p[12]=1+Math.cos(t*.042)*.55;
 return p;
}
function cr7WalkPose(f){
 const t=f.animT,c=t*.22,s=Math.sin(c),co=Math.cos(c),p=CR7_POSES.cr7Idle.slice();
 p[0]=-46+Math.abs(s)*2.5+Math.sin(c*2)*.55;
 p[2]=.17+s*.025;
 p[3]=-12-s*15;p[4]=-64+co*2.1;
 p[5]=24+s*14;p[6]=-68-co*2.2;
 p[7]=-15+s*17;p[8]=-Math.max(0,co)*9.5;
 p[9]=16-s*17;p[10]=-Math.max(0,-co)*9.5;
 p[11]=1+s*.75;p[12]=1+Math.abs(co)*.65;
 return p;
}
function cr7RunPose(f){
 const t=f.animT,c=t*.42,s=Math.sin(c),co=Math.cos(c),p=CR7_POSES.cr7Idle.slice();
 p[0]=-43.5+Math.abs(s)*3.1;
 p[2]=.31+s*.035;
 p[3]=-10-s*23;p[4]=-70-Math.max(0,co)*6;
 p[5]=24+s*21;p[6]=-73-Math.max(0,-co)*6;
 p[7]=-16+s*25;p[8]=-Math.max(0,co)*17-Math.max(0,s)*4;
 p[9]=16-s*25;p[10]=-Math.max(0,-co)*17-Math.max(0,-s)*4;
 p[11]=1.5+Math.sin(c*2)*.6;p[12]=1.3+Math.abs(co)*.6;
 return p;
}
function cr7SiuPose(f){
 const p=CR7_POSES.siu.slice(),t=f.animT,b=Math.sin(t*.15),b2=Math.sin(t*.15+Math.PI);
 const air=f.y<0?1:0;
 p[0]+=b*1.3-air*2.2;p[2]+=b*.018;
 p[3]-=b*3.0;p[5]+=b2*3.0;p[4]+=b2*1.5;p[6]+=b*1.5;
 p[11]+=Math.sin(t*.13)*.8;p[12]+=Math.sin(t*.17)*.55;
 return p;
}
function cr7ChargePose(f){
 const p=CR7_POSES.cr7Charge.slice(),t=f.animT,k=1-cr7Clamp(f.crSiu/66,0,1),pulse=Math.sin(t*.46),pulse2=Math.sin(t*.31+1);
 p[0]+=k*3+pulse*.7;p[2]+=pulse2*.02;p[3]+=pulse*2.1;p[5]-=pulse*2.4;
 p[6]+=pulse2*1.3;p[4]+=Math.sin(t*.37)*1.2;p[11]+=pulse*.6;
 return p;
}

/* 供给 engine.getPose 的生活姿态；返回 null 则交回通用受击/倒地处理 */
function cr7LivingPose(f){
 if(f.CH.weapon!=='football')return null;
 if(f.crSiu>0&&!f.siu&&f.y===0)return cr7ChargePose(f);
 if(f.move)return null;
 const t=f.animT;
 if(f.state==='intro'){
  const p=CR7_POSES.cr7Intro.slice(),s=Math.sin(t*.055);
  p[0]+=s*.8;p[2]+=s*.015;p[4]+=Math.cos(t*.047)*1.2;p[6]+=Math.cos(t*.047)*1.2;
  p[11]+=Math.sin(t*.03)*1.2;return p;
 }
 if(f.state==='win')return cr7SiuPose(f);
 if(f.state==='land')return cr7PoseLerp(CR7_POSES.cr7Crouch,CR7_POSES.cr7Idle,cr7EaseOut(1-clampNum(f.stateT/5,0,1)));
 if(f.state==='guard'||f.state==='block'){
  const p=cr7PoseCopy(f.blockLow?CR7_POSES.cr7GuardLow:CR7_POSES.cr7Guard);p[0]+=Math.sin(t*.07)*1.1;return p;
 }
 if(f.state==='run')return cr7RunPose(f);
 if(f.state==='dash'){
  const p=CR7_POSES.cr7Intro.slice();p[0]=-43;p[2]=.45;p[3]=-28;p[4]=-62;p[5]=30;p[6]=-66;p[7]=-20;p[8]=-6;p[9]=24;p[10]=-9;p[11]=2;p[12]=1;return p;
 }
 if(f.state==='backdash'){
  const p=CR7_POSES.cr7Intro.slice();p[0]=-46;p[2]=-.19;p[3]=-16;p[4]=-76;p[5]=24;p[6]=-70;p[7]=-12;p[8]=-8;p[9]=18;p[10]=0;p[11]=-1;p[12]=1;return p;
 }
 if(f.state==='jump'||f.y<0){
  const base=f.vy<0?CR7_POSES.cr7Jump:CR7_POSES.cr7Fall;
  const p=base.slice(),k=cr7Clamp((f.vy||0)/24,-.5,.5);
  p[3]+=Math.sin(t*.16)*2.5;p[5]-=Math.sin(t*.16)*2.0;p[0]+=k*1.2;return p;
 }
 if(f.state==='crouch'){const p=CR7_POSES.cr7Crouch.slice();p[0]+=Math.sin(t*.06)*1.0;p[2]+=Math.sin(t*.045)*.015;return p;}
 if(f.state==='walk')return cr7WalkPose(f);
 if(f.state==='idle')return cr7IdlePose(f);
 return null;
}
function clampNum(v,a,b){return v<a?a:v>b?b:v;}

/* 供给 engine.attackPose：预兆(急起)→蓄势(缓入)→命中(舒展)→随动(惯性)→回稳(阻尼) */
function cr7AttackPose(f){
 const m=f.move,t=f.moveT,pose=m.pose||'cr7Kick',W=CR7_POSES;
 if(f.siu||pose==='siu')return cr7SiuPose(f);
 const base=(m.crouch?W.cr7Crouch:m.air||f.y<0?W.cr7Jump:W.cr7Idle);
 const act=W[pose]||W.cr7Kick;
 const wind=W[pose+'W']||null,follow=W[pose+'F']||null;
 const su=Math.max(1,m.startup||1),ac=Math.max(0,m.active||0),rec=Math.max(1,m.recovery||1);
 const total=su+ac+rec;
 if(!wind&&!follow){
  const gSu=su,ac0=ac,tot=Math.max(1,total);
  if(t<gSu){return cr7PoseLerp(base,act,cr7EaseInOut(t/gSu));}
  if(t<gSu+ac0)return act.slice();
  return cr7PoseLerp(act,base,cr7EaseInOut((t-gSu-ac0)/Math.max(1,tot-gSu-ac0)));
 }
 const wWind=Math.max(1,Math.round(su*.52));
 if(t<=wWind)return cr7PoseLerp(base,wind||act,cr7EaseOut(t/wWind));
 if(t<su)return cr7PoseLerp(wind||act,act,cr7EaseIn(t>wWind?(t-wWind)/Math.max(1,su-wWind):1));
 if(t<=su+ac){
  const k=ac?cr7EaseOut((t-su)/ac):1;
  if(!follow)return act.slice();
  // 命中时为“甩出”，只走到随动姿态的三分之一，保留继续延伸的张力
  return cr7PoseLerp(act,follow,k*.34);
 }
 const rt=t-su-ac;
 if(!follow){
  const u=cr7Clamp(rt/rec,0,1);
  const p=cr7PoseLerp(act,base,cr7EaseInOut(u));
  p[0]+=Math.sin(u*Math.PI*2)*.9*(1-u);return p;
 }
 const kick=rec*.36;
 if(rt<=kick)return cr7PoseLerp(act,follow,cr7EaseOut(rt/kick));
 const u=cr7Clamp((rt-kick)/Math.max(1,rec-kick),0,1);
 const p=cr7PoseLerp(follow,base,cr7EaseInOut(u));
 // 一回弹：髋部轻轻下沉，避免机械地“弹回原位”
 p[0]+=Math.sin(u*Math.PI)*1.6*(1-u);p[2]+=Math.sin(u*Math.PI)*.018*(1-u);
 return p;
}

/* ============================================================
   建模层：CR7 专属矢量骨骼绘制（全部在角色本地坐标内）
   ============================================================ */
function cr7RGB(hex){
 if(Array.isArray(hex))return hex;
 let s=String(hex||'#ffffff').replace('#','');
 if(s.length===3)s=s[0]+s[0]+s[1]+s[1]+s[2]+s[2];
 return [parseInt(s.slice(0,2),16)||0,parseInt(s.slice(2,4),16)||0,parseInt(s.slice(4,6),16)||0];
}
function cr7Shade(col,k){const a=cr7RGB(col);return 'rgb('+a.map(v=>cr7Clamp(Math.round(v*k),0,255)).join(',')+')';}
function cr7Light(col,k){const a=cr7RGB(col);return 'rgb('+a.map(v=>cr7Clamp(Math.round(v+(255-v)*k),0,255)).join(',')+')';}
function cr7RGBA(col,a){const v=cr7RGB(col);return 'rgba('+v[0]+','+v[1]+','+v[2]+','+a+')';}
function cr7MixHex(a,b,k){const A=cr7RGB(a),B=cr7RGB(b);return 'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*k)).join(',')+')';}
function cr7RR(c,x,y,w,h,r){r=Math.min(r,w/2,h/2);c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
function cr7Seg(c,x1,y1,x2,y2,w,col,alpha){if(alpha!==undefined)c.globalAlpha=alpha;c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();if(alpha!==undefined)c.globalAlpha=1;}
function cr7IK(rx,ry,tx,ty,l1,l2,bend){
 let dx=tx-rx,dy=ty-ry;const dist=Math.hypot(dx,dy)||.001,max=l1+l2-.35;
 if(dist>max){tx=rx+dx/dist*max;ty=ry+dy/dist*max;dx=tx-rx;dy=ty-ry;}
 const d2=Math.hypot(dx,dy)||.001,a=Math.atan2(dy,dx),co=cr7Clamp((l1*l1+d2*d2-l2*l2)/(2*l1*d2),-1,1),ang=a+bend*Math.acos(co);
 return {jx:rx+Math.cos(ang)*l1,jy:ry+Math.sin(ang)*l1,tx,ty};
}
function cr7Glow(c,x,y,r,col,a){
 const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,cr7RGBA(col,a));g.addColorStop(.45,cr7RGBA(col,a*.5));g.addColorStop(1,cr7RGBA(col,0));
 c.save();c.globalCompositeOperation='lighter';c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);c.restore();
}

function cr7DrawBall(c,x,y,r,rot){
 c.save();c.translate(x,y);c.rotate(rot||0);
 const bg=c.createRadialGradient(-r*.3,-r*.35,r*.1,0,0,r);bg.addColorStop(0,'#ffffff');bg.addColorStop(.72,'#f5f1e6');bg.addColorStop(1,'#c8c3bc');
 c.fillStyle=bg;c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.fill();
 c.fillStyle='#171922';c.beginPath();
 for(let k=0;k<5;k++){const a=k*Math.PI*.4-Math.PI/2,px=Math.cos(a)*r*.4,py=Math.sin(a)*r*.4;if(k===0)c.moveTo(px,py);else c.lineTo(px,py);}c.closePath();c.fill();
 for(let k=0;k<5;k++){const a=k*Math.PI*.4-Math.PI/2+Math.PI/5;c.beginPath();c.arc(Math.cos(a)*r*.86,Math.sin(a)*r*.86,r*.165,0,Math.PI*2);c.fill();}
 c.strokeStyle='rgba(20,22,30,.55)';c.lineWidth=Math.max(.8,r*.075);c.beginPath();c.arc(0,0,r*.985,0,Math.PI*2);c.stroke();
 c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=Math.max(1,r*.1);c.beginPath();c.arc(0,0,r*.61,Math.PI*1.06,Math.PI*1.38);c.stroke();
 c.restore();
}

function cr7DrawLeg(c,f,pal,hx,hy,fx,fy,side,back,simple,t){
 const skin=pal.arm||'#f0c8a0',skinD=cr7Shade(skin,.73),skinL=cr7Light(skin,.22);
 const jersey=pal.suit||'#b3122e',accent=pal.vest||'#0e7a3c',gold=pal.trim||'#ffd166',shorts=pal.leg||'#0e1a3a',boot=pal.boot||'#ffd166';
 const edge='rgba(16,10,22,.9)',legW=9.4;
 const hipX=hx+side,hipY=hy+1.2;
 const j=cr7IK(hipX,hipY,fx,fy,26.5,26.5,-1);
 const kx=j.jx,ky=j.jy,ax=j.tx,ay=j.ty;
 // 大腿：裸肌 + 轮廓阴影 + 股四头肌高光
 cr7Seg(c,hipX,hipY,kx,ky,legW+2.7,edge);
 cr7Seg(c,hipX,hipY,kx,ky,legW,back?cr7Shade(skin,.86):skin);
 if(!simple){
  const hg=c.createLinearGradient(hipX-4,hipY,kx+4,ky);hg.addColorStop(0,cr7RGBA(skinL,back?.15:.5));hg.addColorStop(1,cr7RGBA(skinD,.1));
  cr7Seg(c,cr7MixNum(hipX,kx,.18),cr7MixNum(hipY,ky,.18)-1.2,cr7MixNum(hipX,kx,.72),cr7MixNum(hipY,ky,.72)-1.2,legW*.28,hg,.8);
 }
 // 膝盖
 c.fillStyle=back?cr7Shade(skin,.9):skin;c.beginPath();c.arc(kx,ky,legW*.45,0,Math.PI*2);c.fill();
 c.strokeStyle=cr7Shade(skin,.62);c.lineWidth=.9;c.beginPath();c.arc(kx+0.4,ky+1.2,legW*.32,.25,2.4);c.stroke();
 // 小腿：短袜口露肤 → 球袜 → 袜口双道金边
 const dx=ax-kx,dy=ay-ky,len=Math.hypot(dx,dy)||1;
 const at=s=>[kx+dx*s,ky+dy*s];
 const sSock=len>15?.21:.1;
 const sockA=at(sSock);
 cr7Seg(c,kx,ky,ax,ay,legW*.86+2.3,edge);
 cr7Seg(c,kx,ky,sockA[0],sockA[1],legW*.82,back?cr7Shade(skin,.9):skin);
 const sockCol=back?cr7Shade(jersey,.82):jersey;
 cr7Seg(c,sockA[0],sockA[1],ax,ay,legW*.82,sockCol);
 const band1=at(sSock+.015),band2=at(sSock+.085),ban3=at(sSock+.11);
 cr7Seg(c,band1[0],band1[1],band2[0],band2[1],legW*.87,back?cr7Shade(accent,.84):accent);
 cr7Seg(c,band2[0],band2[1],ban3[0],ban3[1],Math.max(1.2,legW*.19),gold);
 if(!simple){
  const st1=at(.32),st2=at(.9);
  cr7Seg(c,st1[0]-1.1,st1[1],st2[0]-1.1,st2[1],1.6,'rgba(255,255,255,.3)');
  if(f.CH.weapon==='football'&&!back){cr7Seg(c,at(.52)[0],at(.52)[1],at(.57)[0],at(.57)[1],legW*.57,cr7RGBA(gold,.8));}
 }
 // 鞋：后跟低、脚背弧线、鞋钉与金色饰片；随小腿方向自然摆动
 let br=Math.atan2(ay-ky,ax-kx)-Math.PI/2;br=Math.atan2(Math.sin(br),Math.cos(br));
 br=cr7Clamp(br*.72,-1.02,1.02);
 c.save();c.translate(ax,ay);c.rotate(br);
 const bW=18,bH=8.8,bx=-6.2,by=-4.8;
 c.fillStyle=edge;cr7RR(c,bx-1,by-1,bW+2,bH+2.5,4.3);c.fill();
 const bg=c.createLinearGradient(0,by,0,by+bH);bg.addColorStop(0,cr7Light(boot,.42));bg.addColorStop(.45,boot);bg.addColorStop(1,cr7Shade(boot,.56));
 c.fillStyle=bg;c.beginPath();c.moveTo(-5.8,-.2);c.quadraticCurveTo(-5.9,-4.2,-1.7,-4.6);c.quadraticCurveTo(2,-4.9,4.3,-2.8);c.quadraticCurveTo(8.4,-1.6,11.6,-1.6);c.quadraticCurveTo(13.2,-.4,11.8,1.8);c.lineTo(9.6,3.2);c.lineTo(-3.6,3.2);c.quadraticCurveTo(-6.1,2.5,-5.8,-.2);c.closePath();c.fill();
 c.strokeStyle=edge;c.lineWidth=1.15;c.stroke();
 const toeCol=(String(pal.glove||'').toLowerCase()===String(boot).toLowerCase())?'#ffffff':(pal.glove||'#ffffff');
 c.fillStyle=cr7RGBA(toeCol,.92);c.beginPath();c.moveTo(7.6,-1.55);c.quadraticCurveTo(10.4,-1.55,12.2,-1);c.quadraticCurveTo(12.5,.5,10.4,1.2);c.quadraticCurveTo(8.7,.4,7.6,0);c.closePath();c.fill();
 c.strokeStyle=cr7RGBA(gold,.95);c.lineWidth=1.2;c.lineCap='round';c.beginPath();c.moveTo(-.8,-2.4);c.quadraticCurveTo(3.2,-1.4,6.2,-2.4);c.stroke();
 c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=.9;c.beginPath();c.moveTo(-3.8,-3.1);c.quadraticCurveTo(-.4,-4,2.1,-3.2);c.stroke();
 c.fillStyle=cr7Shade(boot,.45);for(let i=-1;i<=1;i++){c.beginPath();c.arc(i*4.4,3.9,1.05,0,Math.PI*2);c.fill();}
 c.strokeStyle=cr7RGBA(toeCol,.6);c.lineWidth=1.1;c.beginPath();c.moveTo(-4.6,2);c.lineTo(8.8,2);c.stroke();
 c.restore();
 return [ax,ay];
}

function cr7DrawArm(c,f,pal,sx,sy,tx,ty,isFront,simple,t){
 const skin=pal.arm||'#f0c8a0',skinD=cr7Shade(skin,.74),skinL=cr7Light(skin,.22);
 const jersey=pal.suit||'#b3122e',accent=pal.vest||'#0e7a3c',gold=pal.trim||'#ffd166';
 const edge='rgba(16,10,22,.9)',armW=7.15;
 const j=cr7IK(sx,sy,tx,ty,19.6,20.4,1);
 const ex=j.jx,ey=j.jy,wx=j.tx,wy=j.ty;
 // 轮廓 → 上臂裸肌 → 前臂
 cr7Seg(c,sx,sy,ex,ey,armW+3.1,edge);cr7Seg(c,ex,ey,wx,wy,armW+2.25,edge);
 cr7Seg(c,sx,sy,ex,ey,armW,isFront?skin:cr7Shade(skin,.86));
 cr7Seg(c,ex,ey,wx,wy,armW*.82,isFront?skin:cr7Shade(skin,.86));
 if(!simple){
  cr7Seg(c,cr7MixNum(sx,ex,.2),cr7MixNum(sy,ey,.2)-1.2,cr7MixNum(sx,ex,.82),cr7MixNum(sy,ey,.82)-1.2,armW*.24,skinL,.65);
  cr7Seg(c,cr7MixNum(ex,wx,.15),cr7MixNum(ey,wy,.15)-1.0,cr7MixNum(ex,wx,.68),cr7MixNum(ey,wy,.68)-1.0,armW*.2,skinL,.55);
 }
 c.fillStyle=isFront?skin:cr7Shade(skin,.86);c.beginPath();c.arc(ex,ey,armW*.46,0,Math.PI*2);c.fill();
 c.strokeStyle=cr7Shade(skin,.62);c.lineWidth=.8;c.beginPath();c.arc(ex+.4,ey+.8,armW*.28,.3,2.3);c.stroke();
 // 短袖覆盖上臂近端
 const mx=cr7MixNum(sx,ex,.62),my=cr7MixNum(sy,ey,.62);
 cr7Seg(c,sx,sy,mx,my,armW+3.2,edge);
 const sg=c.createLinearGradient(sx,sy,mx,my);sg.addColorStop(0,cr7Shade(jersey,.9));sg.addColorStop(.45,jersey);sg.addColorStop(1,cr7Light(jersey,.12));
 cr7Seg(c,sx,sy,mx,my,armW+1.55,sg);
 // 肩部绿色拼片与袖口金边
 cr7Seg(c,cr7MixNum(sx,mx,.17),cr7MixNum(sy,my,.17)-.8,cr7MixNum(sx,mx,.42),cr7MixNum(sy,my,.42)-.8,armW+2.1,accent,.95);
 cr7Seg(c,cr7MixNum(sx,mx,.82),cr7MixNum(sy,my,.82),mx,my,armW+1.65,cr7Light(jersey,.15));
 cr7Seg(c,cr7MixNum(sx,mx,.92),cr7MixNum(sy,my,.92),mx,my,armW+1.65,gold);
 // 队长袖标：金底 + 亮边（前臂侧）
 if(isFront){
  const a1=cr7MixNum(sx,ex,.68),b1=cr7MixNum(sy,ey,.68),a2=cr7MixNum(sx,ex,.84),b2=cr7MixNum(sy,ey,.84);
  cr7Seg(c,a1,b1,a2,b2,armW+1.2,cr7Shade(gold,.68));
  cr7Seg(c,a1,b1,a2,b2,armW+1.2,gold);
  cr7Seg(c,cr7MixNum(a1,a2,.2),cr7MixNum(b1,b2,.2)-1,a2,cr7MixNum(b1,b2,.84)-1,1.0,'rgba(255,255,255,.55)');
  c.fillStyle=cr7RGBA('#1a0b12',.75);c.font='900 4.6px "Arial Black",sans-serif';c.textAlign='center';c.textBaseline='middle';
  c.save();c.translate(cr7MixNum(a1,a2,.5),cr7MixNum(b1,b2,.5));c.rotate(Math.atan2(b2-b1,a2-a1)+Math.PI/2);c.fillText('C',0,.2);c.restore();
 }
 // 护腕 / 腕带
 const wa1=cr7MixNum(ex,wx,.8),wb1=cr7MixNum(ey,wy,.8),wa2=cr7MixNum(ex,wx,.97),wb2=cr7MixNum(ey,wy,.97);
 cr7Seg(c,wa1,wb1,wa2,wb2,armW*.95,edge);cr7Seg(c,wa1,wb1,wa2,wb2,armW*.72,pal.glove||'#ffffff');
 cr7Seg(c,cr7MixNum(wa1,wa2,.55),cr7MixNum(wb1,wb2,.55),wa2,wb2,1.2,gold);
 // 手：沿前臂方向的掌心 + 拇指 + 指节线
 const ang=Math.atan2(wy-ey,wx-ex);
 c.save();c.translate(wx,wy);c.rotate(ang);
 c.fillStyle=isFront?skin:cr7Shade(skin,.86);c.strokeStyle=edge;c.lineWidth=1.05;
 c.beginPath();c.ellipse(2.0,0,5.3,4.3,0,0,Math.PI*2);c.fill();c.stroke();
 c.beginPath();c.ellipse(.6,-3.5,2.4,1.55,-.42,0,Math.PI*2);c.fill();c.stroke();
 cr7Seg(c,2.6,-1.6,3.0,1.6,.75,cr7Shade(skin,.55),.6);cr7Seg(c,4.1,-1.4,4.3,1.2,.65,cr7Shade(skin,.55),.5);
 if(!simple){c.fillStyle='rgba(255,255,255,.28)';c.beginPath();c.ellipse(1.4,-1.9,2.3,1.0,-.2,0,Math.PI*2);c.fill();}
 c.restore();
 return [wx,wy];
}

function cr7TorsoFrame(hx,hy,nx,ny,shW,hipW,waistK){
 const dx=nx-hx,dy=ny-hy,len=Math.hypot(dx,dy)||1,ux=dx/len,uy=dy/len,px=-uy,py=ux;
 const Sx=nx,Sy=ny+1.5,Hx=hx,Hy=hy+4.5;
 const hw=u=>{u=cr7Clamp(u,0,1);if(u<.38)return cr7MixNum(shW*.5,shW*.43,u/.38);if(u<.72)return cr7MixNum(shW*.43,shW*waistK,(u-.38)/.34);return cr7MixNum(shW*waistK,hipW*.5,(u-.72)/.28);};
 const at=(u,v)=>[Sx+(Hx-Sx)*u+px*hw(u)*v,Sy+(Hy-Sy)*u+py*hw(u)*v];
 return {ux,uy,px,py,len,at};
}
function cr7TorsoPath(c,T){
 const pts=[T.at(0,-1),T.at(.3,-1),T.at(.6,-1),T.at(.82,-1),T.at(1,-1),T.at(1,-.45),T.at(1,0),T.at(1,.45),T.at(1,1),T.at(.82,1),T.at(.6,1),T.at(.3,1),T.at(0,1),T.at(0,.45),T.at(0,0),T.at(0,-.45)];
 c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)c.lineTo(pts[i][0],pts[i][1]);c.closePath();
}
function cr7DrawTorso(c,f,pal,hx,hy,nx,ny,lean,simple,t){
 const jersey=pal.suit||'#b3122e',accent=pal.vest||'#0e7a3c',gold=pal.trim||'#ffd166';
 const T=cr7TorsoFrame(hx,hy,nx,ny,28.5,16.4,.39),at=T.at;
 const fill=c.createLinearGradient(nx,ny,hx,hy+12);fill.addColorStop(0,cr7Light(jersey,.16));fill.addColorStop(.42,jersey);fill.addColorStop(1,cr7Shade(jersey,.7));
 c.fillStyle=fill;cr7TorsoPath(c,T);c.fill();
 c.strokeStyle='rgba(16,10,22,.88)';c.lineWidth=1.7;c.lineJoin='round';c.stroke();
 // 两侧绿色竞速条
 c.fillStyle=accent;c.beginPath();
 let p=at(.025,-.97);c.moveTo(p[0],p[1]);p=at(.28,-.93);c.lineTo(p[0],p[1]);p=at(.62,-.57);c.lineTo(p[0],p[1]);p=at(.78,-.62);c.lineTo(p[0],p[1]);p=at(.78,-.96);c.lineTo(p[0],p[1]);p=at(.34,-.96);c.lineTo(p[0],p[1]);p=at(.02,-.68);c.lineTo(p[0],p[1]);c.closePath();c.fill();
 c.globalAlpha=.72;c.fillStyle=cr7Shade(accent,.72);c.beginPath();p=at(.025,.97);c.moveTo(p[0],p[1]);p=at(.24,.94);c.lineTo(p[0],p[1]);p=at(.68,.58);c.lineTo(p[0],p[1]);p=at(.78,.62);c.lineTo(p[0],p[1]);p=at(.78,.96);c.lineTo(p[0],p[1]);p=at(.02,.68);c.lineTo(p[0],p[1]);c.closePath();c.fill();c.globalAlpha=1;
 // 胸口渐变高光 / 布料折线
 if(!simple){
  const pa=at(.06,-.33),pb=at(.2,.03);c.strokeStyle='rgba(255,255,255,.13)';c.lineWidth=2.0;c.beginPath();c.moveTo(pa[0],pa[1]);c.quadraticCurveTo((pa[0]+pb[0])/2+2,(pa[1]+pb[1])/2,pb[0],pb[1]);c.stroke();
  const fa=at(.68,-.52),fb=at(.88,.14);c.strokeStyle='rgba(15,8,20,.22)';c.lineWidth=1.15;c.beginPath();c.moveTo(fa[0],fa[1]);c.quadraticCurveTo(fa[0]-3,fa[1]+5,fb[0],fb[1]);c.stroke();
  const ga=at(.72,.55),gb=at(.94,.18);c.beginPath();c.moveTo(ga[0],ga[1]);c.quadraticCurveTo(ga[0]-1,ga[1]-6,gb[0],gb[1]);c.stroke();
 }
 // 领口（绿底金边 V 领）
 c.strokeStyle=accent;c.lineWidth=4.0;c.lineCap='round';c.beginPath();let ca=at(.055,-.35);c.moveTo(ca[0],ca[1]);let cb=at(.17,.025);c.lineTo(cb[0],cb[1]);let cc=at(.055,.35);c.lineTo(cc[0],cc[1]);c.stroke();
 c.strokeStyle=gold;c.lineWidth=1.45;c.beginPath();c.moveTo(ca[0],ca[1]);c.lineTo(cb[0],cb[1]);c.lineTo(cc[0],cc[1]);c.stroke();
 // 队徽：小盾牌 + 星
 const ep=at(.24,-.34);const ang=Math.atan2(ny-hy,nx-hx)+Math.PI/2;
 c.save();c.translate(ep[0],ep[1]);c.rotate(ang);
 c.fillStyle=gold;c.beginPath();c.moveTo(-4.3,-4.6);c.lineTo(4.3,-4.6);c.lineTo(4.1,1.1);c.quadraticCurveTo(0,4.8,-4.1,1.1);c.closePath();c.fill();
 c.fillStyle=accent;c.beginPath();c.moveTo(-3.0,-3.4);c.lineTo(3.0,-3.4);c.lineTo(2.8,.9);c.quadraticCurveTo(0,3.1,-2.8,.9);c.closePath();c.fill();
 c.fillStyle=jersey;c.beginPath();c.moveTo(-2.5,-2.2);c.lineTo(2.5,-2.2);c.lineTo(2.2,.6);c.lineTo(-2.2,.6);c.closePath();c.fill();
 c.fillStyle='#fff';c.beginPath();c.arc(0,-1,.8,0,Math.PI*2);c.fill();
 c.restore();
 // 胸前 7 号
 const np=at(.38,.12);
 c.save();c.translate(np[0],np[1]);c.rotate(ang);c.textAlign='center';c.textBaseline='middle';
 c.font='900 17px "Arial Black","Microsoft YaHei",sans-serif';
 const _jv=cr7RGB(jersey),_jl=(_jv[0]*.3+_jv[1]*.59+_jv[2]*.11)/255;
 const _numCol=pal.outfit==='madrid'?'#1a2a5e':(_jl>.68?cr7Shade(accent,.55):cr7MixHex(jersey,'#ffffff',.86));
 c.lineWidth=2.5;c.strokeStyle=_jl>.68?'rgba(255,255,255,.5)':'rgba(32,8,16,.55)';c.strokeText('7',0,0);
 c.fillStyle=_numCol;c.fillText('7',0,0);
 c.restore();
 // 下摆：金边
 c.strokeStyle=cr7RGBA(gold,.7);c.lineWidth=1.2;c.beginPath();let h1=at(.99,-.66),h2=at(.99,.66);c.moveTo(h1[0],h1[1]);c.lineTo(h2[0],h2[1]);c.stroke();
}
function cr7DrawShorts(c,f,pal,hx,hy,lean,simple,t){
 const jersey=pal.suit||'#b3122e',accent=pal.vest||'#0e7a3c',gold=pal.trim||'#ffd166',shorts=pal.leg||'#0e1a3a';
 const edge='rgba(16,10,22,.9)',ang=cr7Clamp(lean,-.45,.45);
 c.save();c.translate(hx,hy+2.5);c.rotate(ang*.62);
 c.fillStyle=edge;cr7RR(c,-12.1,-6.4,24.2,20.4,5.5);c.fill();
 const g=c.createLinearGradient(0,-7,0,15);g.addColorStop(0,cr7Light(shorts,.24));g.addColorStop(.42,shorts);g.addColorStop(1,cr7Shade(shorts,.58));
 c.fillStyle=g;cr7RR(c,-11.1,-5.5,22.2,18.5,4.9);c.fill();
 // 侧条：从腰间贯穿到裤脚
 c.fillStyle=accent;c.beginPath();c.moveTo(-10,-4.8);c.lineTo(-7.4,-4.8);c.lineTo(-5.2,12.2);c.lineTo(-8.8,12.2);c.closePath();c.fill();
 c.strokeStyle=gold;c.lineWidth=.9;c.beginPath();c.moveTo(-7.4,-4.6);c.lineTo(-5.1,12);c.stroke();
 c.strokeStyle=cr7RGBA(gold,.65);c.lineWidth=2.5;c.beginPath();c.moveTo(-10.6,-3.4);c.lineTo(10.6,-3.4);c.stroke();
 c.strokeStyle='rgba(18,7,18,.6)';c.lineWidth=1.15;c.beginPath();c.moveTo(.2,1.5);c.quadraticCurveTo(1.2,7,.4,12.4);c.stroke();
 c.fillStyle=gold;c.beginPath();c.arc(3.9,-3.3,1.35,0,Math.PI*2);c.fill();
 if(!simple){
  c.fillStyle='rgba(255,255,255,.1)';c.beginPath();c.moveTo(4,-.8);c.quadraticCurveTo(9.5,-.5,10.2,4);c.lineTo(7.6,5.2);c.quadraticCurveTo(7.4,1,3.6,.8);c.closePath();c.fill();
  c.save();c.translate(4.7,6.0);c.rotate(-ang*.1);c.fillStyle=cr7RGBA(gold,.95);c.font='900 9px "Arial Black",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('7',0,0);c.restore();
 }
 c.restore();
}
function cr7DrawCuff(c,f,pal,hx,hy,fx,fy,side,back,simple,t){
 const shorts=pal.leg||'#0e1a3a',accent=pal.vest||'#0e7a3c',edge='rgba(16,10,22,.9)';
 const hipX=hx+side,hipY=hy+1.2,j=cr7IK(hipX,hipY,fx,fy,26.5,26.5,-1);
 const ex=cr7MixNum(hipX,j.jx,.24),ey=cr7MixNum(hipY,j.jy,.24);
 cr7Seg(c,hipX,hipY,ex,ey,13.3,edge);cr7Seg(c,hipX,hipY,ex,ey,11.25,back?cr7Shade(shorts,.84):shorts);
 const nx=-(j.jy-hipY),ny=(j.jx-hipX),nl=Math.hypot(nx,ny)||1;
 cr7Seg(c,hipX+nx/nl*4.3,hipY+ny/nl*4.3,ex+nx/nl*4.3,ey+ny/nl*4.3,2.1,back?cr7Shade(accent,.84):accent);
}

/* 头部：保留参考照片最抓眼的识别点——上挑背头、浓眉、清晰鼻梁、下颌线与浅笑 */
function cr7HeadPath(c){
 c.beginPath();c.moveTo(-8.2,-9.2);
 c.quadraticCurveTo(-1.5,-15.1,7.0,-12.2);
 c.quadraticCurveTo(11.5,-9.5,11.0,-3.0);
 c.quadraticCurveTo(10.8,.3,11.0,2.0);
 c.lineTo(12.7,4.0);c.lineTo(10.0,5.0);
 c.quadraticCurveTo(10.1,8.7,8.2,11.1);
 c.quadraticCurveTo(6.3,14.4,1.7,14.2);
 c.quadraticCurveTo(-3.6,13.8,-7.8,8.7);
 c.quadraticCurveTo(-11.2,4.0,-10.5,-2.7);c.closePath();
}
function cr7DrawHead(c,f,pal,hcx,hcy,lean,t,simple,mood){
 const skin=pal.arm||'#f0c8a0',skinD=cr7Shade(skin,.72),skinL=cr7Light(skin,.22),hair=pal.hair||'#2a1a12',gold=pal.trim||'#ffd166';
 const shout=!!(f.siu||(f.move&&f.move.special&&f.moveT>=Math.max(2,f.move.startup-3))||(f.crSiu>12&&f.crSiu<62));
 const sway=Math.sin(t*.07)*.55+cr7Clamp(-(f.vx||0)*(f.facing||1)*.07,-1.7,1.7);
 const vyTilt=cr7Clamp(-(f.vy||0)*.012,-.12,.12);
 c.save();c.translate(hcx,hcy);c.rotate(cr7Clamp(lean*.52+vyTilt,-.5,.6));c.scale(.93,.93);
 // 耳廓：在后侧，先画被颅骨盖住的根部
 c.fillStyle=cr7Shade(skin,.84);c.strokeStyle='rgba(35,18,16,.7)';c.lineWidth=.9;c.beginPath();c.ellipse(-8.8,1.8,2.5,3.8,-.12,0,Math.PI*2);c.fill();c.stroke();
 c.strokeStyle=cr7Shade(skin,.58);c.lineWidth=.85;c.beginPath();c.arc(-8.6,1.4,1.5,-1.1,1.2);c.stroke();
 // 头部主体
 const fg=c.createLinearGradient(-7,-11,9,13);fg.addColorStop(0,skinL);fg.addColorStop(.48,skin);fg.addColorStop(1,skinD);
 c.fillStyle=fg;cr7HeadPath(c);c.fill();
 c.strokeStyle='rgba(38,20,18,.86)';c.lineWidth=1.1;c.stroke();
 // 局部阴影与下颌线（裁剪在轮廓内）
 c.save();cr7HeadPath(c);c.clip();
 c.fillStyle='rgba(46,22,20,.08)';c.beginPath();c.moveTo(-11.5,2.5);c.quadraticCurveTo(-7,10,-2,13.5);c.lineTo(4,14.3);c.lineTo(8.2,11.2);c.lineTo(1.5,10.6);c.quadraticCurveTo(-4.8,8.8,-8.2,1);c.closePath();c.fill();
 c.fillStyle='rgba(38,19,17,.09)';c.beginPath();c.moveTo(1,8.5);c.quadraticCurveTo(5.7,10.5,8.4,11.6);c.quadraticCurveTo(7,14.7,1.8,14.4);c.quadraticCurveTo(-1.4,13.4,-1.9,10.5);c.closePath();c.fill();
 c.fillStyle='rgba(255,242,220,.36)';c.beginPath();c.ellipse(2.2,-4.1,5.3,2.4,-.15,0,Math.PI*2);c.fill();
 c.fillStyle='rgba(50,22,18,.07)';c.beginPath();c.ellipse(-4.2,4.7,3.3,1.8,-.45,0,Math.PI*2);c.fill();
 c.restore();
 // 年轻感侧分纹理短发：轻盈发顶、层次发束与自然额前碎发
 const hg=cr7Light(hair,.3);
 c.fillStyle=hair;c.beginPath();c.moveTo(-10.6,-.2);
 c.bezierCurveTo(-12.1,-6.8,-9.7,-12.1,-4.2,-16.2);
 c.bezierCurveTo(-1.4,-20.1,4.4,-22.5+sway*.3,9.2,-20.6+sway*.5);
 c.bezierCurveTo(12.1,-19.1,12.2,-15.1,10.6,-11.4);
 c.quadraticCurveTo(8.6,-8.2,7.5,-6.2);
 c.quadraticCurveTo(5.7,-10.2,2.8,-10.6);
 c.quadraticCurveTo(.8,-9.1,-.9,-7.1);
 c.quadraticCurveTo(-3.4,-10.8,-6.2,-10.8);
 c.quadraticCurveTo(-8.6,-7.7,-9.8,1.2);c.closePath();c.fill();
 c.strokeStyle='rgba(16,9,8,.5)';c.lineWidth=.85;c.stroke();
 // 斜向刘海：侧分线扫向眉骨上方
 c.fillStyle=hair;c.beginPath();c.moveTo(2.4,-17.9);c.quadraticCurveTo(7.4,-18.5+sway*.3,11.8,-13.2);c.quadraticCurveTo(10.1,-14.8,8.8,-13.8);c.quadraticCurveTo(6.9,-15.7,4.8,-14.1);c.quadraticCurveTo(3.1,-12.6,2.4,-10.6);c.closePath();c.fill();
 c.beginPath();c.moveTo(-7.6,-13.2);c.quadraticCurveTo(-4.2,-16.9,.4,-17.9);c.quadraticCurveTo(-2.8,-14.9,-4.7,-12.4);c.quadraticCurveTo(-6.2,-10.9,-7.2,-7.8);c.closePath();c.fill();
 // 鬓角薄发
 c.fillStyle=cr7RGBA(hair,.78);c.beginPath();c.moveTo(-8.6,-5.8);c.lineTo(-5,-8.4);c.lineTo(-3.8,-2.8);c.lineTo(-5.9,.8);c.lineTo(-7.7,-1.2);c.closePath();c.fill();
 // 发束高光：层次丰富而不厚重
 if(!simple){
  c.strokeStyle=hg;c.lineCap='round';
  c.globalAlpha=.68;c.lineWidth=1.25;c.beginPath();c.moveTo(6.2,-19.4+sway*.35);c.quadraticCurveTo(1.4,-18.8+sway*.25,-1.8,-14.1);c.stroke();
  c.globalAlpha=.48;c.lineWidth=1.05;c.beginPath();c.moveTo(8.7,-17.1+sway*.2);c.quadraticCurveTo(4.3,-16.6,.9,-12.4);c.stroke();
  c.globalAlpha=.4;c.beginPath();c.moveTo(5.6,-14.4+sway*.2);c.quadraticCurveTo(8.8,-12.4,9.6,-8.7);c.stroke();
  c.globalAlpha=.34;c.lineWidth=1.0;c.beginPath();c.moveTo(-9.1,-8.8);c.quadraticCurveTo(-6.7,-13.7,-2.4,-15.8);c.stroke();
  c.globalAlpha=.26;c.beginPath();c.moveTo(-6.2,-8.9);c.quadraticCurveTo(-4.5,-11.4,-2.8,-12.1);c.stroke();
  c.globalAlpha=1;
 }
 // 额前落发（随呼吸轻摆）
 c.strokeStyle=hair;c.lineWidth=1.65;c.lineCap='round';c.beginPath();c.moveTo(5.9,-12.2);c.quadraticCurveTo(7.5,-9.4+sway*.8,6.2,-6.9+sway*.6);c.stroke();
 c.lineWidth=1.05;c.globalAlpha=.84;c.beginPath();c.moveTo(3.4,-11.0);c.quadraticCurveTo(4.6,-8.1+sway*.5,3.1,-6.0+sway*.4);c.stroke();c.globalAlpha=1;
 // 清朗眉形：保留专注感，减淡压迫
 c.strokeStyle='#2b180f';c.lineWidth=1.5;c.lineCap='round';c.beginPath();c.moveTo(2.0,-6.05);c.quadraticCurveTo(5.4,-7.35,9.4,-6.1);c.stroke();
 c.strokeStyle=cr7RGBA(hair,.58);c.lineWidth=.9;c.beginPath();c.moveTo(2.8,-6.5);c.quadraticCurveTo(5.6,-7.45,8.9,-6.4);c.stroke();
 // 眼睛：杏仁形眼白 → 深棕虹膜 → 瞳孔 → 高光
 c.save();c.translate(5.9,-2.7);
 const eh=shout?.64:1.08;
 c.fillStyle='#f8eee2';c.beginPath();c.moveTo(-2.7,.05);c.quadraticCurveTo(-.1,-1.8*eh,2.7,-.15);c.quadraticCurveTo(.3,1.55*eh,-2.7,.05);c.closePath();c.fill();
 c.fillStyle='#633018';c.beginPath();c.arc(.3,-.15,1.62*eh,0,Math.PI*2);c.fill();
 c.fillStyle='#3f1f10';c.beginPath();c.arc(.3,.08,1.2*eh,0,Math.PI*2);c.fill();
 c.fillStyle='#171016';c.beginPath();c.arc(.5,-.15,.75*eh,0,Math.PI*2);c.fill();
 c.fillStyle='rgba(255,255,255,.92)';c.beginPath();c.arc(0,-.56,.38,0,Math.PI*2);c.fill();
 c.strokeStyle='#2b1711';c.lineWidth=1.05;c.beginPath();c.moveTo(-2.8,0);c.quadraticCurveTo(-.15,-1.8*eh,2.75,-.15);c.stroke();
 c.restore();
 // 鼻梁 / 鼻翼 / 鼻孔
 c.strokeStyle=cr7Shade(skin,.61);c.lineWidth=1.3;c.lineCap='round';c.beginPath();c.moveTo(8.1,-2.2);c.quadraticCurveTo(10.1,1.3,11.75,3.75);c.quadraticCurveTo(10.1,5.05,8.15,4.45);c.stroke();
 c.fillStyle=cr7RGBA('#2b1612',.7);c.beginPath();c.ellipse(9.05,4.32,1.15,.55,.15,0,Math.PI*2);c.fill();
 if(!simple){c.strokeStyle='rgba(255,245,222,.4)';c.lineWidth=.75;c.beginPath();c.moveTo(8.2,-1.5);c.lineTo(10.4,2.2);c.stroke();}
 // 颧骨弧线
 c.strokeStyle=cr7RGBA(skinD,.7);c.lineWidth=1.0;c.beginPath();c.moveTo(1.9,2.2);c.quadraticCurveTo(4.0,4.4,2.1,6.5);c.stroke();
 // 嘴：招牌自信浅笑；释放招式时切换为怒吼
 if(shout){
  c.fillStyle='#3b1718';c.beginPath();c.ellipse(5.45,8.3,3.65,2.45,.08,0,Math.PI*2);c.fill();
  c.fillStyle='#fff8ee';c.beginPath();c.moveTo(2.6,7.25);c.quadraticCurveTo(5.4,6.72,8.0,7.25);c.lineTo(7.85,8.00);c.quadraticCurveTo(5.35,7.54,2.75,8.03);c.closePath();c.fill();
  c.strokeStyle='#4a1b1c';c.lineWidth=1.15;c.beginPath();c.moveTo(2.1,8.1);c.quadraticCurveTo(5.6,11.2,8.95,8.35);c.stroke();
 }else{
  c.strokeStyle='#4a2017';c.lineWidth=1.55;c.beginPath();c.moveTo(2.65,7.7);c.quadraticCurveTo(6.1,8.65,9.55,6.35);c.stroke();
  c.strokeStyle=cr7Shade(skin,.6);c.lineWidth=.95;c.beginPath();c.moveTo(3.3,8.6);c.quadraticCurveTo(6.1,9.55,8.95,7.55);c.stroke();
  c.fillStyle='rgba(255,238,216,.5)';c.beginPath();c.ellipse(6.1,9.05,1.7,.55,.1,0,Math.PI*2);c.fill();
  c.fillStyle=cr7RGBA('#4a2017',.55);c.beginPath();c.arc(2.2,7.1,1.05,.3,2.8);c.fill();
 }
 // 小钻石耳钉
 c.fillStyle=gold;c.beginPath();c.moveTo(-9.0,5.1);c.lineTo(-8.0,4.0);c.lineTo(-7.0,5.1);c.lineTo(-8.0,6.2);c.closePath();c.fill();
 c.fillStyle='rgba(255,255,255,.8)';c.beginPath();c.arc(-8.2,4.7,.48,0,Math.PI*2);c.fill();
 c.restore();
 // 眉眼神光（非 simple 时）
 if(!simple)cr7Glow(c,hcx+4,hcy-3,11,pal.fx2,.14);
}

/* 动作拖尾：每个招式一种轨迹，不再用通用的“刀光月牙” */
function cr7StrikeFx(c,f,pal,m,prog,simple){
 if(simple)return;
 const bcx=(m.box[0]+m.box[1])/2,bcy=(m.box[2]+m.box[3])/2;
 const pose=m.pose||'',col=pal.fx||'#22c55e',gold=pal.fx2||'#ffd166';
 c.save();c.globalCompositeOperation='lighter';c.lineCap='round';c.lineJoin='round';
 const fade=1-prog*.35;
 if(pose==='bicycle'){
  c.globalAlpha=.62*fade;c.strokeStyle=gold;c.lineWidth=11;c.beginPath();c.arc(-12,-54,66,-2.2+prog*.7,.55+prog*.7);c.stroke();
  c.globalAlpha=.36*fade;c.strokeStyle='#fff';c.lineWidth=4;c.beginPath();c.arc(-12,-54,56,-2.05+prog*.7,.38+prog*.7);c.stroke();
  c.globalAlpha=.35*fade;c.strokeStyle=col;c.lineWidth=6;c.beginPath();c.arc(-12,-54,78,-2.35+prog*.7,.2+prog*.7);c.stroke();
 }else if(pose==='flyingkick'||pose==='dashatk'){
  c.globalAlpha=.55*fade;c.strokeStyle=gold;c.lineWidth=8;c.beginPath();c.moveTo(-34,-66);c.quadraticCurveTo(20,-76+prog*8,62,-52);c.stroke();
  c.globalAlpha=.33*fade;c.strokeStyle='#fff';c.lineWidth=3.5;c.beginPath();c.moveTo(-24,-58);c.quadraticCurveTo(14,-68+prog*8,48,-50);c.stroke();
  for(let i=0;i<3;i++){c.globalAlpha=.22*fade;c.strokeStyle=col;c.lineWidth=2.4;c.beginPath();c.moveTo(-38-i*5,-46-i*10);c.lineTo(18-i*8,-56-i*10);c.stroke();}
 }else if(pose==='header'){
  c.globalAlpha=.56*fade;c.strokeStyle=gold;c.lineWidth=10;c.beginPath();c.arc(bcx-8,bcy,42,-1.15+prog*.35,.55+prog*.4);c.stroke();
  c.globalAlpha=.35*fade;c.strokeStyle='#fff';c.lineWidth=3.5;c.beginPath();c.arc(bcx-8,bcy,34,-1.0+prog*.35,.42+prog*.4);c.stroke();
 }else if(pose==='cr7Sweep'||pose==='cr7LowKick'){
  const y=m.crouch||pose==='cr7Sweep'?Math.max(-28,bcy):bcy;
  c.globalAlpha=.58*fade;c.strokeStyle=gold;c.lineWidth=8;c.beginPath();c.arc(bcx-14,y,48,-.65+prog*.4,.6+prog*.4);c.stroke();
  c.globalAlpha=.28*fade;c.strokeStyle=col;c.lineWidth=5;c.beginPath();c.arc(bcx-14,y+7,40,-.5+prog*.4,.45+prog*.4);c.stroke();
 }else if(pose==='cr7Uppercut'){
  c.globalAlpha=.56*fade;c.strokeStyle=gold;c.lineWidth=9;c.beginPath();c.arc(bcx+3,bcy-4,46,-.5,-2.8+prog*.4);c.stroke();
  c.globalAlpha=.32*fade;c.strokeStyle='#fff';c.lineWidth=3;c.beginPath();c.arc(bcx+3,bcy-4,37,-.45,-2.6+prog*.4);c.stroke();
 }else if(pose==='cr7Stomp'){
  c.globalAlpha=.5*fade;c.strokeStyle=gold;c.lineWidth=6;c.beginPath();c.arc(0,-6,54,0,Math.PI*2);c.stroke();
 }else{
  const rad=(pose==='kick'||pose==='cr7Kick'||pose==='cr7Step')?50:36;
  c.globalAlpha=.56*fade;c.strokeStyle=gold;c.lineWidth=8;c.beginPath();c.arc(bcx-12,bcy,rad,-1.25+prog*.7,.35+prog*.7);c.stroke();
  c.globalAlpha=.35*fade;c.strokeStyle='#fff';c.lineWidth=3.2;c.beginPath();c.arc(bcx-12,bcy,rad-7,-1.15+prog*.7,.25+prog*.7);c.stroke();
  c.globalAlpha=.28*fade;c.strokeStyle=col;c.lineWidth=4;c.beginPath();c.arc(bcx-12,bcy,rad+7,-1.35+prog*.7,.1+prog*.7);c.stroke();
 }
 // 金色星屑拖尾
 c.fillStyle=gold;
 for(let i=0;i<4;i++){const a=-1.15+prog*1.1+i*.3,rr=(pose==='bicycle'?68:46)*(.75+i*.06),px=-8+Math.cos(a)*rr,py=-55+Math.sin(a)*rr*.65;c.globalAlpha=(1-prog)*.75;c.beginPath();c.arc(px,py,1.6+i%2*.7,0,Math.PI*2);c.fill();}
 c.restore();
}

function drawCr7Fighter(c,f,pal,p,simple){
 const [hy,hx,lean,bhx,bhy,fhx,fhy,bfx,bfy,ffx,ffy,hdx,hdy]=p;
 const nx=hx+Math.sin(lean)*40,ny=hy-Math.cos(lean)*40;
 const hcx=nx+Math.sin(lean)*13+hdx,hcy=ny-Math.cos(lean)*13+hdy;
 const t=f.animT,skin=pal.arm||'#f0c8a0',gold=pal.trim||'#ffd166',fx=pal.fx||'#22c55e',fx2=pal.fx2||'#ffd166';
 const special=(f.move&&(f.move.special||f.move.super))||f.siu||f.cr7Ult||f.crSiu>0;
 const fast=f.state==='run'||f.state==='dash'||f.vx&&Math.abs(f.vx)>9||f.move&&(f.move.pose==='flyingkick'||f.move.pose==='bicycle');
 // 球王气场 / 斗气满时的光环
 if(!simple&&(f.meter>=100||special)){
  c.save();c.globalCompositeOperation='lighter';
  const pulse=.5+.2*Math.sin(t*.16),rx=44+Math.sin(t*.09)*4;
  c.globalAlpha=special?.62:.32+.1*Math.sin(t*.14);
  c.strokeStyle=fx2;c.lineWidth=special?3.0:1.8;c.beginPath();c.ellipse(0,-4,rx,10,0,0,Math.PI*2);c.stroke();
  c.globalAlpha=special?.35:.19;c.strokeStyle=fx;c.lineWidth=2.0;c.beginPath();c.ellipse(0,-4,rx+11,14,0,0,Math.PI*2);c.stroke();
  // 背后飘带式光弧：金色 + 绿色，随呼吸起伏
  c.lineCap='round';
  for(let k=0;k<2;k++){
   const side=k?1:-1,ph=t*.065+k*1.3;
   c.globalAlpha=(special?.4:.17)+.07*Math.sin(t*.11+k*2);
   c.strokeStyle=k?fx:fx2;c.lineWidth=special?3.2:2.2;
   c.beginPath();c.moveTo(side*7,-69);
   c.bezierCurveTo(side*(27+Math.sin(ph)*5),-95,side*(49+Math.cos(ph)*4),-72,side*(39+Math.sin(ph)*4),-36+Math.sin(ph)*5);
   c.stroke();
  }
  c.restore();
 }
 // 冲刺速度线
 if(!simple&&fast){
  c.save();c.globalCompositeOperation='lighter';c.lineCap='round';c.strokeStyle=fx2;
  for(let i=0;i<3;i++){c.globalAlpha=.16+.06*i;c.lineWidth=2.0-i*.35;c.beginPath();c.moveTo(-27-i*5,-22-i*18);c.quadraticCurveTo(-49-i*6,-39-i*16,-69-i*7,-40-i*17);c.stroke();}
  c.restore();
 }
 // 防守 / 霸体 / 控制状态环
 if(f.guarding&&!f.move&&f.stun<=0&&f.state!=='ko'){
  c.save();c.globalAlpha=.25+(f.guardFlash>0?.45:0);c.strokeStyle=f.guardFlash>0?'#ffd166':gold;c.lineWidth=2.6;c.beginPath();c.arc(16,-57,35,-1.1,1.1);c.stroke();c.restore();
 }
 if(f.move&&f.move.armor&&f.moveT>=f.move.armor[0]&&f.moveT<=f.move.armor[1]){
  c.save();c.globalAlpha=.5;c.strokeStyle=gold;c.lineWidth=3;c.beginPath();c.arc(0,-56,52+Math.sin(t*.5)*3,0,Math.PI*2);c.stroke();c.restore();
 }
 if(f.rootT>0){c.save();c.strokeStyle='#3bff9e';c.globalAlpha=.6;c.lineWidth=3;for(let i=0;i<3;i++){c.beginPath();c.moveTo(-14+i*14,2);c.quadraticCurveTo(-10+i*14,-18,-16+i*14,-30);c.stroke();}c.restore();}
 if(f.magT>0){c.save();c.globalAlpha=.5;c.strokeStyle='#ff2d78';c.lineWidth=2;c.beginPath();c.arc(0,-58,44,0,Math.PI*2);c.stroke();c.restore();}
 // 后侧手臂、后腿
 const shOff=6.55;
 cr7DrawArm(c,f,pal,nx-shOff,ny+4.8,bhx,bhy,false,simple,t);
 cr7DrawLeg(c,f,pal,hx,hy,bfx,bfy,-2.9,true,simple,t);
 cr7DrawCuff(c,f,pal,hx,hy,bfx,bfy,-2.9,true,simple,t);
 // 躯干、短裤
 cr7DrawTorso(c,f,pal,hx,hy,nx,ny,lean,simple,t);
 cr7DrawShorts(c,f,pal,hx,hy,lean,simple,t);
 // 颈 / 头
 const neckX=cr7MixNum(nx,hcx,.32),neckY=cr7MixNum(ny,hcy,.32);
 cr7Seg(c,neckX-2.0,ny+1,neckX,hcy+8,8.8,'rgba(16,10,22,.86)');
 cr7Seg(c,neckX-1.6,ny+1.5,neckX+.3,hcy+8.5,6.6,cr7Shade(skin,.8));
 cr7DrawHead(c,f,pal,hcx,hcy,lean,t,simple);
 // 前腿、前臂
 cr7DrawLeg(c,f,pal,hx,hy,ffx,ffy,2.9,false,simple,t);
 cr7DrawCuff(c,f,pal,hx,hy,ffx,ffy,2.9,false,simple,t);
 const fh=cr7DrawArm(c,f,pal,nx+shOff,ny+4.8,fhx,fhy,true,simple,t);
 // Siuuu 时在脚边滚动一颗发光足球
 if(f.siu&&!simple){
  const ba=t*.11,bx=Math.cos(ba)*26,by=-3+Math.sin(ba)*2.5;
  cr7Glow(c,bx,by,26,fx2,.35);
  cr7DrawBall(c,bx,by,8.2,t*.22);
 }
 // 招式拖尾
 const active=f.move&&f.move.box&&f.moveT>f.move.startup&&f.moveT<=f.move.startup+(f.move.active||0);
 if(active&&!simple){const m=f.move,prog=cr7Clamp((f.moveT-m.startup)/Math.max(1,m.active),0,1);cr7StrikeFx(c,f,pal,m,prog,simple);}
 // 冰冻 / 闪白受击反馈（保持原系统可读性）
 if(f.frozen>0){c.save();c.globalAlpha=.42;c.fillStyle='#bfe8ff';c.beginPath();c.ellipse(0,-55,27,59,0,0,Math.PI*2);c.fill();c.strokeStyle='#fff';c.lineWidth=1.6;c.globalAlpha=.6;c.stroke();c.restore();}
 if(f.flashT>0&&!simple)cr7Glow(c,0,-58,60,'#ffffff',Math.min(.75,f.flashT/12));
 if(f.siu&&!simple){
  c.save();c.globalCompositeOperation='lighter';c.lineCap='round';
  for(let i=0;i<2;i++){c.globalAlpha=.25+.1*Math.sin(t*.18+i);c.strokeStyle=i?fx:fx2;c.lineWidth=2.4;c.beginPath();c.ellipse(0,-48-i*10,50+i*8,19+i*5,Math.sin(t*.05+i)*.1,0,Math.PI*2);c.stroke();}
  c.restore();
 }
}
