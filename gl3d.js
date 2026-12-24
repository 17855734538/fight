/* ============================================================
   gl3d.js —— VER 18.0 · THREE.JS 真三维角色包
   ─ 新增 3D 无双角色：瑶光·星穹裁决者（YAOGUANG · ASTRAL VALKYRIE）
   ─ 用 Three.js 重建 神化·许文磊：六翼神龙、神剑、神环、披风、神威阶段
   ─ 战斗实时同步：胶囊/柱体/曲面装甲、IK 式关节骨架动作、
      赛璐璐多边形神翼、能量浮游星、动态披风、独立 3D 选人预览
   ─ 引入失败或 WebGL 不可用时自动回退到原有 2D 卡片建模
   ============================================================ */
(function(){
'use strict';

/* ================= 新角色：瑶光·星穹裁决者 ================= */
const YG_SKINS=[
 {name:'星穹·晨辉',fx:'star',desc:'星穹晨辉 · 白金圣衣与黄金星环',pal:{hair:'#b6eaff',suit:'#0b1836',arm:'#f5ded3',leg:'#0b1730',vest:'#c8e7ff',vest2:'#2a4dc8',trim:'#ffd166',glove:'#eaf6ff',boot:'#d6ecff',head:'#d7f0ff',eye:'#7ff0ff',aura:'#6ee5ff',fx:'#6ee9ff',fx2:'#ffe7a3',scarf:'#2a54cf',metal:'#e8f4ff',wing:'#8fe8ff'}},
 {name:'极夜·星蚀',fx:'void',desc:'极夜星蚀 · 紫晶星翼与暗影汲取',pal:{hair:'#b7a8ff',suit:'#130c2e',arm:'#f0d6d0',leg:'#0c0820',vest:'#6e52d8',vest2:'#2a1a70',trim:'#ff8ac8',glove:'#e7d6ff',boot:'#1a123c',head:'#e0d4ff',eye:'#ff8ac8',aura:'#b37cff',fx:'#c084ff',fx2:'#ff8ac8',scarf:'#462b9e',metal:'#f1e8ff',wing:'#b59aff'}},
 {name:'霜月·天河',fx:'ice',desc:'霜月天河 · 霜蓝冰翼与霜寒气息',pal:{hair:'#d8fbff',suit:'#0c2440',arm:'#f2e0d8',leg:'#081a30',vest:'#e2fbff',vest2:'#2b8fb8',trim:'#ffffff',glove:'#eaffff',boot:'#eefcff',head:'#d8f6ff',eye:'#b8f8ff',aura:'#7ee9ef',fx:'#93f3ff',fx2:'#ffffff',scarf:'#2b7fa8',metal:'#f4ffff',wing:'#a8f4ff'}}
];
const YG_CHAR={
 name:'瑶光',en:'YAOGUANG · ASTRAL VALKYRIE',style:'无双·星穹裁决·天羽神枪',kanji:'光',
 hp:1320,walk:4.2,jump:-17.1,grav:.82,weight:.72,dash:13.2,scale:1.1,agile:true,legendary:true,
 stats:[4.8,4.8,4.5,4.5],weapon:'divine',tier:'mythic',is3D:'yaoguang',threeD:true,
 pal:{hair:'#9ee6ff',suit:'#0b1836',arm:'#f5ded3',leg:'#0b1730',vest:'#c8e7ff',vest2:'#2a4dc8',trim:'#ffd166',glove:'#e7f6ff',boot:'#d6ecff',head:'#c8efff',eye:'#7ff0ff',aura:'#6ee5ff',fx:'#6ee9ff',fx2:'#ffe7a3',scarf:'#2a54cf',metal:'#e8f4ff',wing:'#8fe8ff'},
 u:{shape:'divine',name:'星穹·流光刃',spd:10.5,dmg:60,r:24,name2:'流光刃'},
 ex:{hits:2,dmg:54,pattern:'twin',shape:'divine',name:'EX·双星审判'},
 o:{kind:'pass',name:'天羽·瞬光',dmg:126,invuln:12},
 sup:{arch:'divine',name:'无双奥义·星穹天裁',hits:8,dmg:48,gap:5},
 passive:{name:'星穹裁决',desc:'星穹印记：技能命中刻下星印（最多 3 枚），满 3 枚瞬间引爆「星穹裁决」：追加 36% 伤害、冻结对手 18 帧并回复 10 点斗气。瑶光拥有更高移速、空中二段冲刺与星辉斗气回复。',dmgMul:1.07,defMul:.94,meterMul:1.16,dregen:.37,astral:true},
 sig:{cmd:'星落·贯日',aa:'星羽·升空',lowu:'流光·扫星',exlow:'双星·裂界',quake:'星穹震',airu:'空羽·流星',dive:'天羽·坠星',lp2:'星芒·连闪',step:'星步进',parry:'星镜架',dashlp:'疾光掌',route:'连携·星穹天裁'},
 mv:{
  lp:{pose:'jab',dmg:42,startup:3,active:3,recovery:8},lp2:{pose:'jab2',dmg:36,startup:4,active:3,recovery:10},clp:{dmg:36,pose:'cjab'},
  mk:{pose:'slash',dmg:70,startup:6,active:4,recovery:12},step:{dmg:64},hk:{pose:'overhead',dmg:108,startup:10,active:4,recovery:18},
  cmd:{pose:'pass',dmg:108,startup:10,active:5,recovery:20,box:[12,96,-112,-36],lunge:[4,16,14],armor:[3,18],hitstop:10,shake:7},
  aa:{pose:'rise',dmg:100,startup:6,active:8,recovery:26,dmg:100,box:[-8,60,-140,-26],rise:-12,invuln:12,knockdown:true,hitstop:10,shake:7},
  ex:{pose:'slash',hits:2,dmg:54,pattern:'twin',ex:true},
  o:{pose:'pass',kind:'pass',dmg:126}
 },
 mech:{id:'yaoguang',name:'星穹印记',max:3,desc:'技能命中刻下星印，最多 3 枚；满 3 枚引爆「星穹裁决」：追加 36% 伤害、冻结 18 帧并回复 10 点斗气。U 星穹流光刃；EX 双星审判；O 天羽瞬光。'},
 bio:'无双级·3D 女武神。她从星海的裂隙中降下，银蓝长发如彗尾，手中的天羽神枪只为终结神明的棋局。'
};
const YG_INDEX=CHARS.length;
CHARS.push(YG_CHAR);TIER_OF.push('mythic');SKINS.push(YG_SKINS);
ROSTER_ORDER.splice(ROSTER_ORDER.indexOf(10),0,YG_INDEX);NEWCHARS.push(YG_INDEX);
ACHS.push({id:'yaoguangwin',ic:'✨',name:'星穹 Valkyrie',desc:'使用 瑶光 赢得一场对战'},{id:'yaoguangmark',ic:'🌠',name:'星穹裁决',desc:'用瑶光引爆一次星穹印记'});
window.GL3D_YG_INDEX=YG_INDEX;
/* 神化·许文磊接入 Three.js 重制 */
if(CHARS[29]){CHARS[29].is3D='divine';CHARS[29].threeD=true;CHARS[29].style='无双·神化龙神·3D真身';}
/* 3D 模式下不再需要 mythic.js 的 2D 神环/龙纹重复绘制，但保留为 WebGL 回退 */

/* ================= 瑶光专属 KIT：星穹印记 ================= */
const YG_KIT={
 trait:'【星穹印记】技能命中刻下星印（最多 3 枚）；满 3 枚引爆「星穹裁决」：追加 36% 伤害、冻结 18 帧并回复 10 点斗气。U 星穹流光刃为贯穿星刃；EX 双星审判双重爆发；O 天羽瞬光。',
 projDeco(p,f,m,spec,ex){p.ygStar=true;if(ex)p.pierceProj=true;},
 onStart(f,k,m){
  const A=window.SFFX;if(!A)return;const g=A.GROUND;
  if(k==='proj'||k==='ex'||k==='lowu'||k==='exlow'||k==='airu'){
   A.addRing(f.x+f.facing*26,g-66,f.pal.fx2,40);
   for(let i=0;i<5;i++)A.addP({type:'pstar',x:f.x+f.facing*(22+A.rnd(0,30)),y:g-64+A.rnd(-32,30),vx:f.facing*A.rnd(.8,3),vy:A.rnd(-2,1),life:24,max:24,size:A.rnd(3,5.5),col:i%2?f.pal.fx:f.pal.fx2});
  }
  if(k==='impact'){A.addRing(f.x,g-60,f.pal.fx2,64);A.addArc(f.x,g-64,44,-1.2,.6,f.pal.fx,5,12);}
 },
 onHit(att,def,m,px,py,isProj){
  if(m.noElem)return;const A=window.SFFX;if(!A)return;const G=A.G;
  A.addRing(px,py,att.pal.fx,46);A.addRing(px,py,att.pal.fx2,26);A.sparks(px,py,att.pal.fx2,6,5);
  def.ygN=Math.min(3,(def.ygN||0)+1);def.ygT=280;
  if(def.ygN>=3){
   def.ygN=0;def.ygT=0;
   A.addGlyph(def.x,G.GROUND-182,'星穹裁决',att.pal.fx2,26,30);
   A.addRing(def.x,G.GROUND-70,att.pal.fx,128);A.addRing(def.x,G.GROUND-70,att.pal.fx2,76);A.addShock(def.x,G.GROUND-8,140,att.pal.fx,20);
   for(let i=0;i<10;i++)A.addP({type:'pstar',x:def.x+A.rnd(-34,34),y:G.GROUND-A.rnd(16,112),vx:A.rnd(-3,3),vy:A.rnd(-4,1),life:A.rnd(22,34),max:34,size:A.rnd(3,6),col:i%2?att.pal.fx:att.pal.fx2});
   A.resolveHit(att,def,{dmg:Math.max(8,Math.round((m.dmg||40)*.36)),hs:24,bs:15,push:7,level:'mid',special:true,chip:12,hitstop:5,shake:6,sfx:'hitH',noElem:true},px,py,isProj);
   def.frozen=Math.max(def.frozen||0,18);att.gainMeter(10);
   if(!G.demo)A.addText(att.x,G.GROUND-170,'星穹·斗气+10',att.pal.fx2,15);
  }
 },
 ambient(f){const A=window.SFFX;if(A&&A.G.frame%8===0)A.addP({type:'pstar',x:f.x+A.rnd(-36,36),y:A.GROUND+f.y-A.rnd(20,118),vx:A.rnd(-.35,.35),vy:A.rnd(-1.1,-.25),life:26,max:26,size:A.rnd(2.5,4.5),col:A.G.frame%16?f.pal.fx2:f.pal.fx});}
};

/* ================= 包裹原有角色包钩子 ================= */
if(typeof window.galKitOf==='function'){
 const prev=window.galKitOf;
 window.galKitOf=function(f){if(f&&f.CH&&f.CH.is3D==='yaoguang')return YG_KIT;return prev(f);};
}
if(typeof window.galResetFighter==='function'){
 const prev=window.galResetFighter;
 window.galResetFighter=function(f){prev(f);if(f){f.ygN=0;f.ygT=0;}};
}
if(typeof window.galUpdateFighter==='function'){
 const prev=window.galUpdateFighter;
 window.galUpdateFighter=function(f){
  prev(f);if(!f)return;
  if(f.ygT>0){f.ygT--;if(f.ygT<=0)f.ygN=0;}
 };
}
if(typeof window.galMechSummary==='function'){
 const prev=window.galMechSummary;
 window.galMechSummary=function(f){
  if(f&&f.CH&&f.CH.is3D==='yaoguang'){
   const G=window.SFFX&&window.SFFX.G,opp=G&&G.f?G.f[1-f.id]:null,n=opp?(opp.ygN||0):0;
   return {name:f.CH.mech.name,text:'星穹印记 '+n+'/3'+(n>=2?' · 将引爆':'')+(f.meter>=100?' · 奥义就绪':''),color:n>=2?'#ffe7a3':'#8fe8ff',kind:'dots',val:n,max:3,colorOn:'#ffe7a3'};
  }
  return prev(f);
 };
}
if(typeof window.galMechGauge==='function'){
 const prev=window.galMechGauge;
 window.galMechGauge=function(c,f,left,bx,y){
  if(f&&f.CH&&f.CH.is3D==='yaoguang'){
   const s=window.galMechSummary(f);c.font='900 10px "Microsoft YaHei",sans-serif';c.fillStyle=s.color;c.fillText(s.text,left?bx:bx,y);return true;
  }
  return prev(c,f,left,bx,y);
 };
}
if(typeof window.galMechTags==='function'){
 const prev=window.galMechTags;
 window.galMechTags=function(f){
  const t=prev(f)||[];if(f&&f.ygN>0)t.push(['星穹印记 '+f.ygN+'/3','#8fe8ff']);return t;
 };
}

/* ================= Three.js 3D 渲染层 ================= */
const GW=1280,GH=720,GUNIT=60;
const GLX={ready:false,renderer:null,scene:null,camera:null,canvas:null,entries:new WeakMap(),active:[],pv:null,bad:false};
let T=null;
try{T=window.THREE||null;}catch(e){T=null;}
const V3=()=>new THREE.Vector3();

function glCol(c,fb){
 try{if(c===undefined||c===null||c==='')c=fb||'#ffffff';if(c&&c.isColor)return c.clone();return new THREE.Color(c);}catch(e){return new THREE.Color(fb||'#ffffff');}
}
function glStd(c,o){
 o=o||{};const col=glCol(c,'#cccccc');
  return new THREE.MeshStandardMaterial({color:col,metalness:o.metal===undefined?.32:o.metal,roughness:o.rough===undefined?.5:o.rough,envMapIntensity:o.env===undefined?.58:o.env,
  emissive:o.emissive?glCol(o.emissive):new THREE.Color(0),emissiveIntensity:o.ei===undefined?0:o.ei,
  transparent:!!o.transparent,opacity:o.opacity===undefined?1:o.opacity,side:o.side===undefined?THREE.FrontSide:o.side,
  depthWrite:o.depthWrite!==false,flatShading:!!o.flat});
}
function glGlow(c,opacity,add){
 const m=new THREE.MeshBasicMaterial({color:glCol(c,'#ffffff'),transparent:true,opacity:opacity===undefined?.6:opacity,depthWrite:false,side:THREE.DoubleSide,toneMapped:false});
 if(add!==false)m.blending=THREE.AdditiveBlending;
 return m;
}
function glAdd(parent,geo,mat,x,y,z,rx,ry,rz){
 const m=new THREE.Mesh(geo,mat);m.position.set(x||0,y||0,z||0);m.rotation.set(rx||0,ry||0,rz||0);parent.add(m);return m;
}
function glSph(parent,r,mat,x,y,z,sx,sy,sz,ws,hs){
 const m=glAdd(parent,new THREE.SphereGeometry(r,ws||16,hs||12),mat,x,y,z,0,0,0);
 m.scale.set(sx===undefined?1:sx,sy===undefined?1:sy,sz===undefined?1:sz);return m;
}
function glCyl(parent,rt,rb,h,mat,x,y,z,rx,ry,rz,seg){
 return glAdd(parent,new THREE.CylinderGeometry(rt,rb,h,seg||14),mat,x,y,z,rx,ry,rz);
}
function glCone(parent,r,h,mat,x,y,z,rx,ry,rz,seg){
 return glAdd(parent,new THREE.ConeGeometry(r,h,seg||12),mat,x,y,z,rx,ry,rz);
}
function glBox(parent,w,h,d,mat,x,y,z,rx,ry,rz){
 return glAdd(parent,new THREE.BoxGeometry(w,h,d),mat,x,y,z,rx,ry,rz);
}
function glTor(parent,R,tube,mat,x,y,z,rx,ry,rz,arc){
 const g=new THREE.TorusGeometry(R,tube,8,36,arc||Math.PI*2);
 return glAdd(parent,g,mat,x,y,z,rx,ry,rz);
}
function glTubeBetween(parent,a,b,r,mat,seg){
 const A=V3().fromArray(a),B=V3().fromArray(b),d=B.clone().sub(A),len=d.length();
 const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,len,seg||8),mat);
 m.position.copy(A).add(B).multiplyScalar(.5);
 m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());parent.add(m);return m;
}
function glFeatherGeo(len,wid){
 const s=new THREE.Shape();s.moveTo(0,0);
 s.bezierCurveTo(len*.22,wid*.72,len*.58,wid*.96,len*.8,wid*.6);
 s.bezierCurveTo(len*.96,wid*.34,len*1.02,0,len*.98,-wid*.18);
 s.bezierCurveTo(len*.76,-wid*.3,len*.42,-wid*.32,len*.16,-wid*.12);
 s.quadraticCurveTo(len*.04,-wid*.08,0,0);
 return new THREE.ShapeGeometry(s,10);
}
function glBladeShapeGeo(len,wid,depth){
 const s=new THREE.Shape();s.moveTo(0,0);
 s.lineTo(wid*.8,wid*.2);s.lineTo(wid,len*.28);s.lineTo(wid*.28,len*.62);s.lineTo(0,len);
 s.lineTo(-wid*.28,len*.62);s.lineTo(-wid,len*.28);s.lineTo(-wid*.8,wid*.2);s.closePath();
 const g=new THREE.ExtrudeGeometry(s,{depth:depth||.02,bevelEnabled:false});g.translate(0,0,-(depth||.02)/2);return g;
}
function glArm(parent,side,x,y,o){
 const sh=new THREE.Group();sh.position.set(x,y,0);parent.add(sh);
 glSph(sh,o.shoulderR||.1,o.pauldron||o.joint,0,0,0,1.15,.78,1.02);
 glAdd(sh,new THREE.CylinderGeometry(o.r*.94,o.r*.8,o.upperLen,10),o.upperMat,0,-o.upperLen/2,0);
 const el=new THREE.Group();el.position.y=-o.upperLen;sh.add(el);
 glSph(el,o.r*.9,o.joint,0,0,0);
 glAdd(el,new THREE.CylinderGeometry(o.r*.8,o.r*.66,o.foreLen,10),o.foreMat,0,-o.foreLen/2,0);
 if(o.cuffMat)glTor(el,o.r*.66,.018,o.cuffMat,0,-o.foreLen*.72,0,Math.PI/2,0,0);
 const hand=new THREE.Group();hand.position.y=-o.foreLen;el.add(hand);
 glSph(hand,o.handR||.06,o.handMat,0,0,0,1,1.2,1);
 return {shoulder:sh,elbow:el,hand:hand};
}
function glLeg(root,side,x,y,o){
 const hip=new THREE.Group();hip.position.set(x,y,0);root.add(hip);
 glSph(hip,o.r*1.38,o.hipMat||o.joint,0,0,0,1.08,.82,1.02);
 glAdd(hip,new THREE.CylinderGeometry(o.r*1.02,o.r*.78,o.thighLen,12),o.thighMat,0,-o.thighLen/2,0);
 const knee=new THREE.Group();knee.position.y=-o.thighLen;hip.add(knee);
 glSph(knee,o.r*.9,o.kneeMat||o.trimMat,0,0,0,1,.9,1);
 glAdd(knee,new THREE.CylinderGeometry(o.r*.78,o.r*.53,o.shinLen,12),o.shinMat,0,-o.shinLen/2,0);
 const ankle=new THREE.Group();ankle.position.y=-o.shinLen;knee.add(ankle);
 glAdd(ankle,new THREE.BoxGeometry(o.footW,o.footH,o.footL),o.bootMat,0,-o.footH*.5,o.footL*.28);
 glAdd(ankle,new THREE.BoxGeometry(o.footW*1.05,.022,o.footL*1.05),o.trimMat,0,-o.footH+.016,o.footL*.28);
 glSph(ankle,o.footW*.36,o.bootMat,0,-o.footH*.25,o.footL*.78,1,.55,.8,10,8);
 return {hip:hip,knee:knee,ankle:ankle};
}
function glFace(head,pal,opt){
 opt=opt||{};const s=glStd(pal.arm||'#f4d8c8',{metal:.04,rough:.55});
 const skinD=glStd(glCol(pal.arm||'#f4d8c8').multiplyScalar(.86),{metal:.03,rough:.6});
 const white=glStd('#fff9f2',{metal:0,rough:.28,emissive:'#ffffff',ei:.18});
 const eye=glGlow(pal.eye||'#8fe8ff',.96,false);
 const lash=glStd(opt.lash||'#1a1220',{metal:.05,rough:.5});
 glSph(head,.148,s,0,-.004,0,1,.98,.94,20,16);
 glSph(head,.112,s,0,-.062,.035,1,.72,.9,16,10);
 glSph(head,.032,skinD,-.146,0,.005,.65,1.05,.9,10,8);
 glSph(head,.032,skinD,.146,0,.005,.65,1.05,.9,10,8);
 for(const sd of [-1,1]){
  glSph(head,.0295,white,sd*.054,.012,.13,1,1.22,.46,12,8);
  glSph(head,.0165,eye,sd*.054,.012,.149,1,1.18,.38,10,8);
  glSph(head,.0078,lash,sd*.054,.012,.158,1,1.1,.3,8,6);
  glSph(head,.0065,glGlow('#ffffff',.95,false),sd*.045,.024,.156,.8,.8,.3,8,6);
  glBox(head,.065,.013,.014,lash,sd*.06,.073,.134,0,0,sd*-.13);
  glBox(head,.06,.006,.012,lash,sd*.054,.038,.134,0,0,sd*-.09);
  glSph(head,.009,eye,sd*.056,.011,.158,.38,1.0,.2,6,4);
 }
 glSph(head,.022,skinD,0,-.02,.148,.72,1.25,.7,10,8);
 glSph(head,.024,glStd(opt.lip||'#9e4b55',{metal:.02,rough:.48}),0,-.069,.128,1.65,.38,.5,12,6);
 glBox(head,.032,.0035,.004,glStd('#ffe9df',{metal:0,rough:.3}),0,-.068,.134,0,0,0);
 return s;
}
function glWingSet(rig,parent,cfg){
 const root=new THREE.Group();root.position.set(0,cfg.y,cfg.z);parent.add(root);
 rig.wings=[];rig.wingRoot=root;
 for(const side of [-1,1]){
  for(let i=0;i<cfg.angles.length;i++){
   const pivot=new THREE.Group();pivot.position.set(side*cfg.x,-i*cfg.drop,0);root.add(pivot);
   const len=cfg.lens[i%cfg.lens.length],geo=glFeatherGeo(len,cfg.wid);
   const mA=glGlow(cfg.colors[i%cfg.colors.length],cfg.opacity);mA.blending=THREE.NormalBlending;mA.depthWrite=true;
   const mB=glGlow(cfg.accent,cfg.opacity*1.18);mB.blending=THREE.NormalBlending;
   const mC=glGlow(cfg.edge||cfg.accent,cfg.opacity*.7);
   const fa=glAdd(pivot,geo,mA,0,0,0);const fb=glAdd(pivot,geo,mB,0,0,.008);fb.scale.set(.72,1.03,1);fb.rotation.z=-.05;
   const fc=glAdd(pivot,geo,mC,0,-.005,.015);fc.scale.set(1,1.015,1);
   const spine=glCyl(pivot,cfg.wid*.055,cfg.wid*.012,len*.76,glGlow(cfg.accent,cfg.opacity*1.15),0,0,.017,0,0,0,6);
   spine.position.set(len*.44,0,.017);spine.rotation.z=-Math.PI/2;
   rig.wings.push({pivot:pivot,side:side,i:i,rotZ:cfg.angles[i]+Math.sin(i*1.7+side)*.035,mats:[mA,mB,mC],matsBase:[cfg.opacity*1.24,cfg.opacity*1.05,cfg.opacity*.7],baseOpacity:cfg.opacity,phase:side*.6+i*.6});
  }
 }
}
function glCape(parent,mat,cfg){
 const geo=new THREE.PlaneGeometry(cfg.w,cfg.h,6,12);geo.translate(0,-cfg.h/2,0);
 const _pp=geo.attributes.position;
 for(let _i=0;_i<_pp.count;_i++){const _k=Math.max(0,Math.min(1,-_pp.getY(_i)/cfg.h));_pp.setX(_i,_pp.getX(_i)*(.62+.45*_k));}
 geo.computeVertexNormals();
 const base=new Float32Array(geo.attributes.position.array);
 const m=glAdd(parent,geo,mat,cfg.x||0,cfg.y,cfg.z||-.22,cfg.rx||0,cfg.ry||0,cfg.rz||0);
 return {mesh:m,geo:geo,base:base,w:cfg.w,h:cfg.h,phase:Math.random()*6};
}
function glOrbs(rig,parent,pal,count,yBase,spread,size){
 rig.orbs=[];
 for(let i=0;i<count;i++){
  const mat=glGlow(i%2?pal.fx2:pal.fx,.7);
  const geo=(i%3===0)?new THREE.OctahedronGeometry(size):new THREE.IcosahedronGeometry(size,0);
  const m=glAdd(parent,geo,mat,(i-count/2)*spread,yBase+(i%2)*.08,0);
  rig.orbs.push({mesh:m,mat:mat,r:.42+(i%3)*.19,y:yBase+(i%2)*.11,sp:1.05+(i%3)*.28,ph:i*1.37});
 }
}

function glDivineSword(rig,hand,pal,m){
 const w=new THREE.Group();hand.add(w);rig.weapon=w;
 const bladeMat=glStd(pal.metal||'#fff8e0',{metal:.93,rough:.16,emissive:pal.fx2||'#8ff2ff',ei:.28});
 const edgeMat=glGlow(pal.fx2||'#ffffff',.36);
 const gold=m.gold,gold2=m.gold2,cyan=m.cyan,goldGlow=m.goldGlow;
 const s=new THREE.Shape();s.moveTo(-.062,0);s.lineTo(.062,0);s.lineTo(.098,-.13);s.lineTo(.054,-.74);s.lineTo(0,-.9);s.lineTo(-.054,-.74);s.lineTo(-.098,-.13);s.closePath();
 const geo=new THREE.ExtrudeGeometry(s,{depth:.036,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:2,steps:1});geo.translate(0,0,-.018);
 glAdd(w,geo,bladeMat,0,-.085,0);
 const eg=new THREE.ShapeGeometry(s,12);glAdd(w,eg,edgeMat,0,-.085,.022).scale.set(1.085,1.012,1);
 glCyl(w,.023,.023,.245,gold,0,.005,0,0,0,0,12);
 glSph(w,.043,cyan,0,.14,0,1,1,.85,12,8);
 glTor(w,.03,.01,gold2,0,.07,0,Math.PI/2,0,0);
 glTor(w,.03,.01,gold2,0,-.025,0,Math.PI/2,0,0);
 glCone(w,.052,.24,gold,-.115,-.075,0,0,0,1.15,8);
 glCone(w,.052,.24,gold,.115,-.075,0,0,0,-1.15,8);
 glCone(w,.036,.16,gold2,-.06,-.08,.012,0,0,.7,8);
 glCone(w,.036,.16,gold2,.06,-.08,.012,0,0,-.7,8);
 const gem=glAdd(w,new THREE.OctahedronGeometry(.062),cyan,0,-.085,.042);gem.scale.set(1,1.25,.55);
 for(const yy of [-.27,-.43,-.59,-.75]){
  const r=glAdd(w,new THREE.OctahedronGeometry(.023),cyan,0,yy,.05);r.scale.set(1,1.25,.45);r.rotation.z=yy*4;
 }
 // 神龙盘剑：两条细金线贴着剑身
 glTubeBetween(w,[-.065,-.16,.035],[-.028,-.78,.035],.007,goldGlow);
 glTubeBetween(w,[.065,-.16,.035],[.028,-.78,.035],.007,goldGlow);
 rig.weaponBladeMat=bladeMat;rig.weaponEdgeMat=edgeMat;rig.weaponGem=gem;
 return w;
}

function glBuildDivine(pal){
 const rig={kind:'divine',pal:pal};
 const root=new THREE.Group();const visual=new THREE.Group();root.add(visual);
 rig.root=root;rig.visual=visual;
 const mSkin=glStd(pal.arm||'#f4ead8',{metal:.02,rough:.55});
 const mHair=glStd(pal.hair||'#fff8e0',{metal:.14,rough:.4,emissive:pal.hair||'#fff8e0',ei:.08});
 const mDark=glStd(pal.suit||'#0a0a18',{metal:.28,rough:.48});
 const mTrim=glStd(pal.trim||'#8ff2ff',{metal:.65,rough:.25,emissive:pal.trim||'#8ff2ff',ei:.12});
 const mGold=glStd(pal.vest||'#ffd166',{metal:.72,rough:.24,emissive:pal.vest||'#ffd166',ei:.08});
 const mGold2=glStd(pal.vest2||'#b8862a',{metal:.76,rough:.3});
 const mMetal=glStd(pal.metal||'#fff8e0',{metal:.86,rough:.2,emissive:pal.fx2||'#8ff2ff',ei:.045});
 const mGlove=glStd(pal.glove||'#fff2c0',{metal:.36,rough:.4});
 const mBoot=glStd(pal.boot||'#14142a',{metal:.45,rough:.42});
 const mCape=glStd(glCol(pal.scarf||pal.vest2||'#b8862a').multiplyScalar(.72),{metal:.18,rough:.62,side:THREE.DoubleSide,emissive:pal.vest2||'#5a3a0a',ei:.12});
 const mCyan=glGlow(pal.fx2||'#8ff2ff',.68);
 const mGoldGlow=glGlow(pal.fx||'#ffd166',.62);
 const mats={gold:mGold,gold2:mGold2,metal:mMetal,cyan:mCyan,goldGlow:mGoldGlow};
 const torsoY=.945;const torso=new THREE.Group();torso.position.y=torsoY;visual.add(torso);rig.torso=torso;rig.torsoY=torsoY;
 const prof=[[.20,0],[.215,.05],[.18,.16],[.225,.29],[.30,.41],[.355,.51],[.36,.59],[.27,.65],[.15,.71]].map(p=>new THREE.Vector2(p[0],p[1]));
 const body=glAdd(torso,new THREE.LatheGeometry(prof,22),mDark,0,0,0);body.scale.z=.7;
 glSph(torso,.228,mGold,0,.487,.072,1.26,.88,.52,20,14);
 glSph(torso,.16,mGold2,0,.36,.075,1.28,.26,.45,16,10);
 glSph(torso,.145,mGold2,0,.28,.075,1.28,.24,.44,16,10);
 glSph(torso,.135,mGold2,0,.205,.075,1.28,.22,.44,16,10);
 glSph(torso,.2,mDark,0,.055,.015,1.15,.72,.7,16,12);
 glTubeBetween(torso,[-.255,.63,.115],[-.018,.445,.25],.026,mGold2,10);
 glTubeBetween(torso,[.255,.63,.115],[.018,.445,.25],.026,mGold2,10);
 glTubeBetween(torso,[-.12,.57,.21],[-.01,.445,.27],.013,mGoldGlow,8);
 glTubeBetween(torso,[.12,.57,.21],[.01,.445,.27],.013,mGoldGlow,8);
 const chestGem=glAdd(torso,new THREE.OctahedronGeometry(.064),mCyan,0,.49,.285,0,0,0);chestGem.scale.set(1,1.3,.56);
 glTor(torso,.235,.028,mGold,0,.092,0,Math.PI/2,0,0);
 glTor(torso,.24,.011,mGoldGlow,0,.057,0,Math.PI/2,0,0);
 glBox(torso,.19,.44,.025,mGold2,0,-.16,.12,0,0,0);
 glBox(torso,.085,.31,.033,mCyan,0,-.2,.139,0,0,0).material=glStd(pal.fx2||'#8ff2ff',{metal:.32,rough:.28,emissive:pal.fx2||'#8ff2ff',ei:.25});
 for(const sd of [-1,1]){
  glBox(torso,.14,.32,.028,mGold2,sd*.205,-.1,.075,0,sd*.34,sd*-.08);
  glBox(torso,.04,.25,.032,mGold,sd*.205,-.085,.085,0,sd*.34,sd*-.08);
  glSph(torso,.145,mGold,sd*.425,.48,0,1.15,.72,1.08,16,12);
  glCone(torso,.08,.3,mGold2,sd*.54,.605,-.015,0,0,sd*-.88,10);
  glCone(torso,.045,.19,mGoldGlow,sd*.507,.54,.04,0,0,sd*-1.02,8);
  glSph(torso,.04,mTrim,sd*.4,.545,.075,1.1,1.1,.6,10,8);
  // 背部的龙脊骨刺
  glCone(torso,.045,.2,mGold2,sd*.28,.68,-.16,0.4,0,sd*-.38,8);
 }
 glTor(torso,.15,.026,mGold,0,.705,0,Math.PI/2,0,0);
 glSph(torso,.09,glStd(pal.arm||'#f4ead8',{metal:.02,rough:.55}),0,.735,0,1,.9,1,14,10);
 rig.cape=glCape(torso,mCape,{w:1.12,h:1.36,y:.59,z:-.235});
 rig.cape2=glCape(torso,glGlow(pal.fx||'#ffd166',.2),{w:1.19,h:1.42,y:.59,z:-.248});
 glSph(torso,.055,mGold,0,.59,.225,1.1,.75,.6,10,8);
 // 双臂
 const ao={r:.071,upperLen:.34,foreLen:.31,shoulderR:.103,handR:.062,upperMat:mDark,foreMat:mMetal,joint:mGold2,pauldron:mGold,handMat:mGlove,cuffMat:mGold};
 rig.armR=glArm(torso,1,.405,.43,ao);rig.armL=glArm(torso,-1,-.405,.43,ao);
 // 双腿
 const lo={r:.086,thighLen:.45,shinLen:.41,footW:.146,footH:.085,footL:.285,thighMat:mDark,shinMat:mMetal,bootMat:mBoot,trimMat:mGold,joint:mGold2,kneeMat:mGold};
 rig.legR=glLeg(visual,1,.172,.945,lo);rig.legL=glLeg(visual,-1,-.172,.945,lo);
 for(const leg of [rig.legR,rig.legL]){
  glSph(leg.hip,.102,mMetal,0,-.14,.052,1,.95,.72,12,10);
  glBox(leg.hip,.021,.32,.022,mGold,0,-.25,.083);
  glCone(leg.knee,.052,.13,mGold,0,-.045,.065,Math.PI/2,0,0,10);
 }
 // 头部与神颜
 const head=new THREE.Group();head.position.set(0,.785,0);torso.add(head);rig.head=head;
 glFace(head,pal,{lash:'#3b2717',lip:'#b76b60'});
 glSph(head,.163,mHair,0,.045,-.025,1.04,1.02,.99,22,16);
 glCone(head,.04,.17,mHair,-.096,.047,.133,Math.PI,0,.22,8);
 glCone(head,.034,.135,mHair,-.012,.06,.145,Math.PI,0,.08,8);
 glCone(head,.033,.155,mHair,.086,.05,.132,Math.PI,0,-.25,8);
 glCone(head,.066,.24,mHair,-.055,.172,-.03,0.28,0,.34,9);
 glCone(head,.062,.25,mHair,.02,.18,-.04,0.2,0,-.14,9);
 glCone(head,.052,.22,mHair,.08,.16,-.035,0.25,0,-.42,9);
 glCone(head,.072,.52,mHair,-.065,-.2,-.115,Math.PI,0,.1,10);
 glCone(head,.062,.44,mHair,.072,-.17,-.12,Math.PI,0,-.14,10);
 glCone(head,.05,.34,mHair,0,-.2,-.15,Math.PI,0,0,10);
 glTor(head,.151,.017,mGold,0,.102,0,Math.PI/2,0,0);
 glSph(head,.026,mCyan,0,.104,.152,1.1,1.4,.55,10,8);
 for(const sd of [-1,1]){
  glCone(head,.03,.13,mGold,sd*.105,.148,-.01,0.15,sd*.15,sd*.25,8);
  glTubeBetween(head,[sd*.112,.094,-.02],[sd*.175,.202,-.07],.014,mGold2,8);
  glCone(head,.024,.11,mGold,sd*.185,.235,-.075,0,0,sd*-.32,8);
  glSph(head,.021,mCyan,sd*.168,.088,.032,1,1,.7,8,6);
 }
 // 神环
 const halo=new THREE.Group();halo.position.set(0,.805,-.33);torso.add(halo);rig.halo=halo;
 glTor(halo,.37,.024,mGoldGlow,0,0,0);
 glTor(halo,.45,.009,mCyan,0,0,.008);
 for(let i=0;i<10;i++){
  const a=i*Math.PI/5;
  glCone(halo,i%2?.028:.04,i%2?.09:.16,mGoldGlow,Math.cos(a)*.46,Math.sin(a)*.46,.006,0,0,a-Math.PI/2,6);
 }
 for(let i=0;i<5;i++){const a=i*Math.PI*2/5;const g=glAdd(halo,new THREE.OctahedronGeometry(.036),mCyan,Math.cos(a)*.3,Math.sin(a)*.3,-.01);g.scale.set(1,1.3,.45);}
 // 六翼
 glWingSet(rig,torso,{x:.13,y:.51,z:-.27,drop:.095,lens:[1.19,.98,.76],wid:.145,angles:[.75,.25,-.24],colors:[pal.fx2||'#8ff2ff',pal.fx||'#ffd166',pal.trim||'#ffffff'],accent:pal.fx2||'#8ff2ff',edge:pal.fx||'#ffd166',opacity:.4});
 // 浮游星与神域地环
 glOrbs(rig,visual,pal,5,1.22,.22,.043);
 rig.aura=new THREE.Group();visual.add(rig.aura);
 const a1=glGlow(pal.fx||'#ffd166',.28),a2=glGlow(pal.fx2||'#8ff2ff',.24);
 const r1=glAdd(rig.aura,new THREE.RingGeometry(.55,.585,56),a1,0,.02,-.28);r1.scale.y=.28;
 const r2=glAdd(rig.aura,new THREE.RingGeometry(.73,.742,64),a2,0,.02,-.3);r2.scale.y=.27;
 rig.auraMats=[a1,a2];
 // 神剑
 glDivineSword(rig,rig.armR.hand,pal,mats);
 rig.base={sRx:-.52,sRz:.22,eRx:-.42,sLx:.08,sLz:-.18,eLx:-.24,wRx:.87};
 rig.energyMats=[mCyan,mGoldGlow];
 rig.height=1.98;rig.phase=Math.random()*6;
 return rig;
}

function glStarSpear(rig,hand,pal,m){
 const w=new THREE.Group();hand.add(w);rig.weapon=w;
 const shaftMat=glStd(pal.metal||'#f7fcff',{metal:.86,rough:.2});
 const starMat=glStd(pal.metal||'#f7fcff',{metal:.56,rough:.18,emissive:pal.fx||'#6ee9ff',ei:.5});
 const deepMat=glStd(pal.suit||'#0b1836',{metal:.3,rough:.45});
 glCyl(w,.017,.023,1.55,shaftMat,0,-.17,0,0,0,0,12);
 glCyl(w,.026,.026,.2,deepMat,0,.02,0,0,0,0,12);
 for(const yy of [-.72,-.53,-.29,.26,.45]){
  glTor(w,.026,.007,m.gold,yy,0,0,Math.PI/2,0,0);
 }
 glSph(w,.035,m.goldGlow,0,-.97,0,1,1.3,.8,10,8);
 glAdd(w,new THREE.OctahedronGeometry(.088),m.cyan,0,.64,0).scale.set(1.25,1.45,.5);
 glTor(w,.15,.017,m.gold,0,.64,0);
 glCone(w,.062,.42,starMat,0,.88,0,0,0,0,10);
 glCone(w,.052,.35,starMat,-.125,.67,0,0,0,.92,10);
 glCone(w,.052,.35,starMat,.125,.67,0,0,0,-.92,10);
 glCone(w,.039,.24,starMat,0,.49,0,Math.PI,0,0,10);
 glTor(w,.205,.019,m.gold,0,.64,0,0,0,.65,Math.PI*1.1);
 glTor(w,.205,.019,m.gold,0,.64,0,0,0,.65+Math.PI,Math.PI*1.1);
 glCone(w,.038,.26,m.goldGlow,-.09,.56,0,0,0,.32,8);
 glCone(w,.038,.26,m.goldGlow,.09,.56,0,0,0,-.32,8);
 for(let i=0;i<3;i++){const g=glAdd(w,new THREE.OctahedronGeometry(.025),m.cyan,0,.54+i*.065,.055);g.scale.set(1,1.3,.45);}
 rig.weaponGlowMat=starMat;rig.weaponGem=m.cyan;
 return w;
}

function glBuildYaoguang(pal){
 const rig={kind:'yaoguang',pal:pal};
 const root=new THREE.Group();const visual=new THREE.Group();root.add(visual);
 rig.root=root;rig.visual=visual;
 const mSkin=glStd(pal.arm||'#f5ded3',{metal:.02,rough:.55});
 const mHair=glStd(pal.hair||'#a8ecff',{metal:.16,rough:.38,emissive:pal.hair||'#a8ecff',ei:.1});
 const mCloth=glStd(pal.vest||'#eaf6ff',{metal:.32,rough:.4,emissive:pal.vest||'#eaf6ff',ei:.045});
 const mDeep=glStd(pal.vest2||'#2a4dc8',{metal:.45,rough:.33});
 const mDark=glStd(pal.suit||'#0b1836',{metal:.25,rough:.48});
 const mLeg=glStd(pal.leg||'#0b1730',{metal:.25,rough:.45});
 const mGold=glStd(pal.trim||'#ffd166',{metal:.72,rough:.24,emissive:pal.trim||'#ffd166',ei:.1});
 const mMetal=glStd(pal.metal||'#f7fcff',{metal:.82,rough:.2,emissive:pal.fx2||'#ffe7a3',ei:.035});
 const mBoot=glStd(pal.boot||'#eaf5ff',{metal:.5,rough:.32});
 const mCape=glStd(glCol(pal.scarf||pal.vest2||'#2a54cf').multiplyScalar(.72),{metal:.18,rough:.62,side:THREE.DoubleSide,emissive:pal.vest2||'#2a54cf',ei:.12});
 const mCyan=glGlow(pal.fx||'#6ee9ff',.7);
 const mGoldGlow=glGlow(pal.fx2||'#ffe7a3',.64);
 const mHairGlow=glGlow(pal.hair||'#a8ecff',.56);
 const mats={gold:mGold,goldGlow:mGoldGlow,cyan:mCyan,metal:mMetal,deep:mDeep};
 const torsoY=.995;const torso=new THREE.Group();torso.position.y=torsoY;visual.add(torso);rig.torso=torso;rig.torsoY=torsoY;
 const prof=[[.215,0],[.23,.045],[.195,.12],[.165,.21],[.185,.30],[.255,.41],[.30,.515],[.285,.585],[.18,.64],[.10,.685]].map(p=>new THREE.Vector2(p[0],p[1]));
 const body=glAdd(torso,new THREE.LatheGeometry(prof,22),mDark,0,0,0);body.scale.z=.67;
 glSph(torso,.195,mCloth,0,.465,.07,1.22,.78,.59,20,14);
 glSph(torso,.142,mDeep,0,.315,.06,1.12,.62,.52,16,12);
 glSph(torso,.16,mDeep,0,.19,.04,1.08,.55,.6,16,12);
 glTubeBetween(torso,[-.215,.59,.105],[-.012,.425,.225],.022,mGold,8);
 glTubeBetween(torso,[.215,.59,.105],[.012,.425,.225],.022,mGold,8);
 const gem=glAdd(torso,new THREE.OctahedronGeometry(.056),mCyan,0,.475,.235);gem.scale.set(1,1.4,.55);
 glSph(torso,.036,mGoldGlow,0,.475,.272,1.25,1.25,.45,12,8);
 // 腰封与星链
 for(const yy of [.20,.255,.31]){
  const rr=.193+Math.abs(yy-.255)*.34;glTor(torso,rr,.012,mGold,0,yy,0,Math.PI/2,0,0);
 }
 glTor(torso,.228,.026,mGold,0,.075,0,Math.PI/2,0,0);
 for(let i=0;i<7;i++){
  const a=-1.1+i*.37;
  glSph(torso,.027,i%2?mGold:mCyan,Math.sin(a)*.22,.04,Math.cos(a)*.1,1.1,1.2,.55,10,8);
 }
 glSph(torso,.044,mCyan,0,.03,.17,1.2,1.45,.55,10,8);
 // 肩甲、肩饰
 for(const sd of [-1,1]){
  glSph(torso,.125,mCloth,sd*.335,.46,0,1.2,.62,1.02,16,12);
  glSph(torso,.07,mGold,sd*.405,.51,.0,1,1.05,.8,12,8);
  glCone(torso,.06,.27,mGold,sd*.45,.57,-.02,0,0,sd*-.7,10);
  glCone(torso,.03,.19,mCyan,sd*.51,.69,-.03,0,0,sd*-.52,8);
  glSph(torso,.033,mCyan,sd*.33,.535,.075,1,1.1,.62,10,8);
  // 侧裙甲：两片硬质短裙甲 + 星布裙摆
  glBox(torso,.105,.29,.026,mCloth,sd*.225,-.03,.075,0,sd*.45,sd*.18);
  glBox(torso,.036,.23,.03,mGold,sd*.233,-.045,.085,0,sd*.45,sd*.18);
  const sk=glCape(torso,mCloth,{w:.30,h:.58,x:sd*.17,y:.055,z:.035,rz:sd*.15,ry:sd*.25});
  rig.capes=rig.capes||[];rig.capes.push(sk);
 }
 // 高马尾双尾（星流双辫）
 rig.tails=[];
 for(const sd of [-1,1]){
  const pts=[[sd*.115,.085,-.115],[sd*.22,-.08,-.16],[sd*.33,-.34,-.15],[sd*.34,-.64,-.085],[sd*.27,-.91,-.012],[sd*.18,-1.1,.005]];
  const curve=new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(p[0],p[1],p[2])));
  const tg=new THREE.Group();torso.add(tg);tg.position.set(0,.79,0);
  glAdd(tg,new THREE.TubeGeometry(curve,24,.047,8,false),mHair,0,0,0);
  glAdd(tg,new THREE.TubeGeometry(curve,24,.021,6,false),glGlow(pal.hair||'#a8ecff',.65),0,0,.028);
  glCone(tg,.07,.24,mHair,sd*.18,-1.16,.005,Math.PI,0,sd*.16,8);
  glSph(tg,.064,mGold,sd*.115,.1,-.115,1,1,.82,12,10);
  glSph(tg,.037,mCyan,sd*.115,.125,-.07,1.2,1.2,.55,10,8);
  rig.tails.push({g:tg,side:sd,ph:sd*.7});
 }
 // 披风
 rig.cape=glCape(torso,mCape,{w:.78,h:1.03,y:.58,z:-.235});
 // 头部
 const head=new THREE.Group();head.position.set(0,.69,0);torso.add(head);rig.head=head;
 glFace(head,pal,{lash:'#28354e',lip:'#b34c6c'});
 glSph(head,.158,mHair,0,.047,-.025,1.04,1.02,.99,22,16);
 glCone(head,.037,.17,mHair,-.097,.046,.13,Math.PI,0,.2,8);
 glCone(head,.032,.12,mHair,-.012,.06,.144,Math.PI,0,.07,8);
 glCone(head,.032,.16,mHair,.086,.05,.131,Math.PI,0,-.26,8);
 glCone(head,.062,.23,mHair,-.05,.165,-.03,0.25,0,.32,9);
 glCone(head,.06,.235,mHair,.025,.172,-.04,0.2,0,-.12,9);
 glCone(head,.052,.22,mHair,.082,.15,-.03,0.24,0,-.43,9);
 glTor(head,.146,.016,mGold,0,.105,0,Math.PI/2,0,0);
 const tiara=glAdd(head,new THREE.OctahedronGeometry(.037),mCyan,0,.105,.15);tiara.scale.set(1.15,1.5,.5);
 for(const sd of [-1,1]){
  glCone(head,.035,.22,mGold,sd*.12,.14,.01,0,0,sd*.38,8);
  glCone(head,.036,.26,glGlow(pal.wing||pal.hair||'#8fe8ff',.68),sd*.155,.15,-.02,0,0,sd*.55,8);
  glSph(head,.028,mCyan,sd*.145,.045,.055,1.15,1.3,.5,10,8);
  glCone(head,.015,.12,mGold,sd*.135,.015,.075,0,0,sd*.12,6);
 }
 // 双腿
 const lo={r:.075,thighLen:.48,shinLen:.44,footW:.125,footH:.078,footL:.26,thighMat:mLeg,shinMat:mCloth,bootMat:mBoot,trimMat:mGold,joint:mGold,kneeMat:mGold};
 rig.legR=glLeg(visual,1,.15,.995,lo);rig.legL=glLeg(visual,-1,-.15,.995,lo);
 for(const [leg,sd] of [[rig.legR,1],[rig.legL,-1]]){
  glTor(leg.hip,.082,.012,mGold,0,-.065,0,Math.PI/2,0,0);
  glTor(leg.hip,.07,.009,mGoldGlow,0,-.12,0,Math.PI/2,0,0);
  glSph(leg.hip,.086,mDeep,0,-.22,.025,1,.9,.74,12,10);
  glBox(leg.hip,.017,.31,.017,mGold,0,-.25,.071);
  glCone(leg.knee,.046,.13,mGold,0,-.045,.063,Math.PI/2,0,0,10);
  glSph(leg.knee,.057,mGoldGlow,0,0,.04,1,.8,.62,10,8);
  glCone(leg.ankle,.045,.11,mGold,0,-.066,-.055,Math.PI,0,0,8);
 }
 // 双臂
 const ao={r:.055,upperLen:.32,foreLen:.30,shoulderR:.09,handR:.05,upperMat:mDark,foreMat:mCloth,joint:mGold,pauldron:mCloth,handMat:mSkin,cuffMat:mGold};
 rig.armR=glArm(torso,1,.335,.42,ao);rig.armL=glArm(torso,-1,-.335,.42,ao);
 for(const arm of [rig.armR,rig.armL]){
  glSph(arm.elbow,.052,mGoldGlow,0,0,.03,.75,.7,.5,10,8);
  glTor(arm.elbow,.051,.012,mGold,0,-.2,0,Math.PI/2,0,0);
 }
 // 星环（大小双环 + 罗盘星芒）
 const halo=new THREE.Group();halo.position.set(0,.79,-.335);torso.add(halo);rig.halo=halo;
 glTor(halo,.34,.018,mGoldGlow,0,0,0);
 glTor(halo,.48,.008,mCyan,0,0,.008);
 for(let i=0;i<12;i++){
  const a=i*Math.PI/6;const hi=i%3===0;
  glCone(halo,hi?.028:.015,hi?.15:.07,hi?mGoldGlow:mCyan,Math.cos(a)*.485,Math.sin(a)*.485,.006,0,0,a-Math.PI/2,6);
 }
 for(let i=0;i<4;i++){const a=i*Math.PI/2+Math.PI/4;const g=glAdd(halo,new THREE.OctahedronGeometry(.035),mCyan,Math.cos(a)*.36,Math.sin(a)*.36,-.012);g.scale.set(1,1.4,.42);}
 // 星翼
 glWingSet(rig,torso,{x:.12,y:.5,z:-.27,drop:.095,lens:[1.16,.9,.68],wid:.105,angles:[.65,.12,-.38],colors:[pal.fx||'#6ee9ff',pal.wing||pal.hair||'#8fe8ff',pal.fx2||'#ffe7a3'],accent:pal.fx2||'#ffe7a3',edge:pal.fx||'#6ee9ff',opacity:.4});
 glOrbs(rig,visual,pal,6,1.28,.23,.037);
 rig.aura=new THREE.Group();visual.add(rig.aura);
 const a1=glGlow(pal.fx||'#6ee9ff',.28),a2=glGlow(pal.fx2||'#ffe7a3',.24);
 glAdd(rig.aura,new THREE.RingGeometry(.55,.585,56),a1,0,.02,-.28).scale.y=.28;
 glAdd(rig.aura,new THREE.RingGeometry(.73,.742,64),a2,0,.02,-.3).scale.y=.27;
 rig.auraMats=[a1,a2];
 glStarSpear(rig,rig.armR.hand,pal,mats);
 rig.base={sRx:-.32,sRz:.2,eRx:-.52,sLx:.02,sLz:-.16,eLx:-.2,wRx:.84};
 rig.energyMats=[mCyan,mGoldGlow];
 rig.height=1.92;rig.phase=Math.random()*6;
 return rig;
}

/* ================= 3D 关节骨架动作 ================= */
const glClamp01=v=>v<0?0:v>1?1:v;
function glEase(t){t=glClamp01(t);return 1-(1-t)*(1-t);}
function glAnimateRig(rig,f,now){
 const t=f.animT||0,sec=now*.001,base=rig.base,st=f.state||'idle',mv=f.move;
 const v=rig.visual,torso=rig.torso,head=rig.head,aR=rig.armR,aL=rig.armL,lR=rig.legR,lL=rig.legL;
 const facing=(f.facing||1)>=0?1:-1;
 v.position.set(0,0,0);v.rotation.set(0,0,0);v.scale.set(1,1,1);
 torso.position.y=rig.torsoY;torso.rotation.set(0,0,0);head.rotation.set(0,0,0);
 aR.shoulder.rotation.set(base.sRx,0,base.sRz);aR.elbow.rotation.set(base.eRx,0,0);
 aL.shoulder.rotation.set(base.sLx,0,base.sLz);aL.elbow.rotation.set(base.eLx,0,0);
 lR.hip.rotation.set(0,0,.025);lR.knee.rotation.set(0,0,0);lL.hip.rotation.set(0,0,-.025);lL.knee.rotation.set(0,0,0);
 rig.weapon.rotation.set(base.wRx,0,0, 'XYZ');
 const breath=Math.sin(t*.05+rig.phase);
 torso.position.y+=breath*.006;
 torso.rotation.z=Math.sin(t*.03+rig.phase)*.012;
 head.rotation.y=Math.sin(t*.028+rig.phase*1.4)*.04;
 aR.shoulder.rotation.z+=breath*.012;aL.shoulder.rotation.z-=breath*.012;
 let wingOpen=.27;
 let glow=0.5;
 torso.position.x=0;
 // V20：待机/入场增加重心与上身微摆、持枪手的呼吸延迟，避免“站桩感”
 if(st==='idle'||st==='intro'||st==='win'){
  torso.rotation.y+=Math.sin(sec*.56+rig.phase)*.038;torso.position.x=Math.sin(sec*.62+rig.phase)*.014;
  aR.shoulder.rotation.x+=Math.sin(sec*.82+rig.phase)*.03;aL.shoulder.rotation.x-=Math.sin(sec*.72+rig.phase*.8)*.034;
  lR.hip.rotation.z+=Math.sin(sec*.62+rig.phase)*.012;lL.hip.rotation.z-=Math.sin(sec*.62+rig.phase)*.012;
 }
 const air=(f.y<-.8)||st==='jump'||st==='rise'||st==='fall';
 /* —— 状态基础姿势 —— */
 if(st==='intro'){
  const sw=Math.sin(sec*1.35+rig.phase),sw2=Math.sin(sec*1.05+rig.phase*.6);
  v.position.y+=Math.sin(sec*1.5+rig.phase)*.012;
  wingOpen=.95+.07*sw2;torso.rotation.x=-.04;torso.rotation.y+=.1*sw;head.rotation.x=-.07;head.rotation.y-=.08*sw;
  aR.shoulder.rotation.z+=.2+.05*sw;aR.shoulder.rotation.x-=.1+.07*sw2;aL.shoulder.rotation.z-=.18-.05*sw;aL.shoulder.rotation.x-=.13-.06*sw2;
  rig.weapon.rotation.z=.09*sw2;lR.hip.rotation.x+=.035*sw;lL.hip.rotation.x-=.035*sw;
 } else if(st==='win'){
  const xx=Math.abs(Math.sin(t*.085));
  v.position.y+=xx*.065;wingOpen=1.18;torso.rotation.x=-.06;head.rotation.x=-.1;
  aR.shoulder.rotation.x=base.sRx-1.6;aR.shoulder.rotation.z=base.sRz+.2;aR.elbow.rotation.x=base.eRx+.3;rig.weapon.rotation.x=base.wRx+.5;
  aL.shoulder.rotation.x=base.sLx-1.55;aL.shoulder.rotation.z=base.sLz-.34;aL.elbow.rotation.x=base.eLx+.25;
 } else if(st==='run'||st==='walk'){
  const run=st==='run',sp=run?.38:.21,amp=run?.88:.56,sw=Math.sin(t*sp+rig.phase);
  lR.hip.rotation.x=-sw*amp;lL.hip.rotation.x=sw*amp;
  lR.knee.rotation.x=Math.max(0,sw)*(run?1.1:.72);lL.knee.rotation.x=Math.max(0,-sw)*(run?1.1:.72);
  aR.shoulder.rotation.x=base.sRx+sw*amp*.58;aL.shoulder.rotation.x=base.sLx-sw*amp*.68;
  aR.elbow.rotation.x=base.eRx-.1*Math.max(0,sw);aL.elbow.rotation.x=base.eLx-.1*Math.max(0,-sw);
  torso.rotation.x=run?.16:.05;torso.rotation.z=sw*.03;head.rotation.x=-.04;
  v.position.y+=Math.abs(sw)*(run?.026:.008);wingOpen=run?.58:.4;
 } else if(st==='dash'||st==='backdash'){
  torso.rotation.x=st==='dash'?.32:-.2;v.position.y+=.012;wingOpen=.68;
  lR.hip.rotation.x=-.37;lL.hip.rotation.x=.44;lR.knee.rotation.x=.34;lL.knee.rotation.x=.58;
  aR.shoulder.rotation.x=base.sRx+.32;aL.shoulder.rotation.x=base.sLx+.28;head.rotation.x=-.06;
 } else if(st==='guard'||st==='block'||(f.guarding&&!mv)){
  wingOpen=.64;torso.rotation.x=.07;
  aR.shoulder.rotation.x=base.sRx-.82;aR.shoulder.rotation.z=base.sRz-.14;aR.elbow.rotation.x=base.eRx-.85;
  aL.shoulder.rotation.x=base.sLx-.85;aL.shoulder.rotation.z=base.sLz+.16;aL.elbow.rotation.x=base.eLx-.9;
  lR.knee.rotation.x=.24;lL.knee.rotation.x=.24;rig.weapon.rotation.x=base.wRx+.45;
 } else if(st==='crouch'){
  v.position.y-=.14;torso.rotation.x=.14;wingOpen=.4;
  lR.hip.rotation.x=-.5;lR.knee.rotation.x=.95;lL.hip.rotation.x=-.42;lL.knee.rotation.x=.86;
  aR.shoulder.rotation.x=base.sRx+.15;aL.shoulder.rotation.x=base.sLx+.15;
 } else if(air){
  wingOpen=.98;v.position.y+=.01;
  const tuck=f.vy<0?1:.65;
  lR.hip.rotation.x=-.48*tuck;lL.hip.rotation.x=-.22*tuck;lR.knee.rotation.x=.72*tuck;lL.knee.rotation.x=.45*tuck;
  aR.shoulder.rotation.x=base.sRx-.38;aL.shoulder.rotation.x=base.sLx-.5;aL.shoulder.rotation.z=base.sLz-.2;
  torso.rotation.x=-.05;
 }
 /* —— 招式姿势：由招式阶段驱动 —— */
 if(mv&&st!=='ko'&&st!=='down'){
  const su=mv.startup||1,ac=mv.active||1,tot=mv.total||(su+ac+(mv.recovery||10)),rec=Math.max(1,tot-su-ac),mtt=f.moveT||0;
  const wind=clamp01(mtt/su),strike=mtt<su?0:mtt<=su+ac?1:clamp01(1-(mtt-su-ac)/rec);
  const pose=String(mv.pose||'').toLowerCase();
  const isOver=/overhead|quake|slam|meteor|drush|dive/.test(pose)||mv.kin==='meteor'||mv.kin==='drush';
  const isKick=/kick|roundhouse|sweep|step|bicycle|airkick/.test(pose)&&!isOver;
  const isJab=/jab|punch|claw/.test(pose)&&!isOver;
  const isSup=(mv.active||0)>=40;
  glow=1;
  if(isSup){
   const pl=.5+.5*Math.sin(t*.29);
   wingOpen=1.34;v.position.y+=.02+Math.sin(t*.16)*.018;
   torso.rotation.x=.05+Math.sin(t*.13)*.024;torso.rotation.z=Math.sin(t*.19)*.04;
   aR.shoulder.rotation.x=base.sRx-1.05-pl*.38;aR.shoulder.rotation.z=base.sRz+.2;aR.elbow.rotation.x=base.eRx-.25-pl*.18;
   aL.shoulder.rotation.x=base.sLx-.98-(1-pl)*.25;aL.shoulder.rotation.z=base.sLz-.27;aL.elbow.rotation.x=base.eLx-.22;
   lR.hip.rotation.x=-.15;lR.knee.rotation.x=.2;lL.hip.rotation.x=.1;lL.knee.rotation.x=.16;
   rig.weapon.rotation.x=base.wRx-.15+pl*.28;
  } else if(isOver){
   const raise=wind*(1-strike);
   aR.shoulder.rotation.x=base.sRx-1.7*raise+.58*strike;aR.shoulder.rotation.z=base.sRz+.05*raise;
   aR.elbow.rotation.x=base.eRx-.25*raise-.08*strike;
   aL.shoulder.rotation.x=base.sLx-1.32*raise+.3*strike;aL.elbow.rotation.x=base.eLx-.25*raise;
   rig.weapon.rotation.x=base.wRx-.58*raise+.26*strike;
   torso.rotation.x=.12*strike-.16*raise;
   lR.hip.rotation.x=-.14*strike;lR.knee.rotation.x=.18*strike;lL.hip.rotation.x=.08*strike;
   wingOpen=Math.max(wingOpen,.75+.32*raise+.22*strike);
  } else if(isKick){
   const high=/roundhouse|bicycle|airkick/.test(pose),low=/sweep/.test(pose);
   const s=strike;
   lR.hip.rotation.x=-.18*wind*0-(low?.32:high?.88:1.05)*s;
   lR.hip.rotation.z=.025-(low?1.16:high?.84:.5)*s;
   lR.knee.rotation.x=.12+(high?.42:.22)*(1-s)*s*4;lR.knee.rotation.x=Math.min(.6,lR.knee.rotation.x);
   lL.hip.rotation.x=.05;lL.knee.rotation.x=.14;
   torso.rotation.z=-.16*s;torso.rotation.x=.06*s;
   aR.shoulder.rotation.x=base.sRx+.36*s;aR.shoulder.rotation.z=base.sRz+.25*s;
   aL.shoulder.rotation.x=base.sLx-.38*s;aL.shoulder.rotation.z=base.sLz-.34*s;
   rig.weapon.rotation.x=base.wRx+.5*s;
   wingOpen=Math.max(wingOpen,.55+.3*s);
  } else if(isJab){
   const s=strike;
   aL.shoulder.rotation.x=base.sLx-1.5*s;aL.shoulder.rotation.z=base.sLz+.34*s;aL.elbow.rotation.x=base.eLx-.35*s;
   torso.rotation.y=-.1*s;torso.rotation.x=.06*s;
   aR.shoulder.rotation.x=base.sRx+.15*s;
   lR.hip.rotation.x=-.09*s;lR.knee.rotation.x=.12*s;lL.hip.rotation.x=.06*s;
   wingOpen=Math.max(wingOpen,.42+.25*s);
  } else {
   const s=strike;
   aR.shoulder.rotation.x=base.sRx-1.34*s+.18*(wind*(1-s));aR.shoulder.rotation.z=base.sRz+.26*s;
   aR.elbow.rotation.x=base.eRx+.12*s;rig.weapon.rotation.x=base.wRx+.38*s;
   aL.shoulder.rotation.x=base.sLx-.44*s;aL.shoulder.rotation.z=base.sLz-.3*s;
   torso.rotation.x-=.08*wind*(1-s);torso.rotation.x+=.13*s;torso.rotation.y=.1*s;torso.rotation.z-=.05*s;
   lR.hip.rotation.x=-.18*s;lR.knee.rotation.x=.18*s;lL.hip.rotation.x=.14*s;lL.knee.rotation.x=.12*s;
   wingOpen=Math.max(wingOpen,.44+.36*s);
  }
 }
 if(st==='down'||st==='ko'||st==='thrown'){
  wingOpen=.44;glow=.25;
  v.rotation.z=-facing*1.3;v.position.y=.12;
  aR.shoulder.rotation.x=base.sRx+.25;aL.shoulder.rotation.x=base.sLx+.2;aL.shoulder.rotation.z=base.sLz-.15;
  lR.knee.rotation.x=.3;lL.knee.rotation.x=.15;
 } else if(!mv&&f.stun>0&&st!=='guard'){
  const k=Math.min(1,(f.stun||0)/16);
  torso.rotation.x-=.24*k;head.rotation.x-=.11*k;torso.rotation.z+=Math.sin(t*.3)*.07*k;
  aR.shoulder.rotation.x+=.28*k;aR.shoulder.rotation.z+=.15*k;aL.shoulder.rotation.x+=.24*k;aL.shoulder.rotation.z-=.15*k;
  wingOpen=Math.max(wingOpen,.5);
 }
 /* —— 神威阶段 —— */
 let tier=0;
 if(rig.kind==='divine'){
  const dv=f.divine||0;tier=dv>=300?3:dv>=200?2:dv>=100?1:0;
  wingOpen+=tier*.085;glow+=tier*.08;
 }
 wingOpen=Math.min(1.42,wingOpen);
 /* —— 双翼 —— */
 for(const w of rig.wings){
  const sc=(.7+.3*wingOpen)*(1+.015*Math.sin(sec*2+w.phase));
  w.pivot.scale.set(w.side*sc,sc,sc);
  w.pivot.rotation.z=w.rotZ*(.55+.45*wingOpen)+Math.sin(sec*1.25+w.phase)*.035+Math.sin(t*.05+w.i*.7)*.026;
  const op=(.62+.38*wingOpen)*(.9+.1*Math.sin(sec*2.1+w.i+w.side*.4));
  for(let wi=0;wi<w.mats.length;wi++)w.mats[wi].opacity=w.matsBase[wi]*op;
 }
 /* —— 神环 —— */
 if(rig.halo){
  rig.halo.rotation.z=sec*(.22+tier*.08);
  rig.halo.rotation.x=Math.sin(sec*.7)*.05+Math.sin(t*.04)*.02;
  const hs=.94+.055*wingOpen+.025*Math.sin(sec*1.7);
  rig.halo.scale.set(hs,hs,hs);
 }
 /* —— 披风、裙摆 —— */
 const capes=[];
 if(rig.cape)capes.push(rig.cape);if(rig.cape2)capes.push(rig.cape2);if(rig.capes)for(const c of rig.capes)capes.push(c);
 for(const cp of capes){
  const arr=cp.geo.attributes.position.array,bs=cp.base;
  for(let i=0;i<arr.length;i+=3){
   const yy=-bs[i+1],kk=Math.max(0,yy/cp.h);
   arr[i]=bs[i]+Math.sin(sec*1.55+yy*3.2+cp.phase)*kk*(.02+.024*kk);
   arr[i+2]=bs[i+2]-.11*kk*kk+Math.sin(sec*1.18+yy*3.8+cp.phase)*.034*kk-(st==='run'?.12*kk:0)-(st==='dash'?.2*kk:0);
  }
  cp.geo.attributes.position.needsUpdate=true;cp.geo.computeVertexNormals();
 }
 /* —— 星流双尾 —— */
 if(rig.tails)for(const tl of rig.tails){
  tl.g.rotation.z=Math.sin(sec*1.15+tl.ph)*.06-(st==='run'?.1:0)*tl.side;
  tl.g.rotation.x=Math.sin(sec*.86+tl.ph)*.025+(st==='run'?.13:0)+(st==='dash'?.18:0);
 }
 /* —— 浮游星 —— */
 for(const o of rig.orbs){
  const a=sec*o.sp+o.ph;
  o.mesh.position.set(Math.cos(a)*o.r,o.y+Math.sin(a*1.3)*.085,Math.sin(a)*.1);
  o.mesh.rotation.set(sec*.4+o.ph,sec*.6+o.ph,sec*.2);
  o.mat.opacity=.55+.25*Math.sin(a*2.1);
 }
 /* —— 地环与武器辉光 —— */
 if(rig.aura){
  const as=1+.035*Math.sin(sec*1.6);
  rig.aura.scale.set(as,as,1);
  if(rig.auraMats){rig.auraMats[0].opacity=.18+.16*wingOpen+.07*Math.sin(sec*1.8);rig.auraMats[1].opacity=.15+.14*wingOpen;}
 }
 if(rig.weaponBladeMat)rig.weaponBladeMat.emissiveIntensity=.24+.12*Math.sin(sec*2.2)+glow*.2;
 if(rig.weaponEdgeMat)rig.weaponEdgeMat.opacity=.22+.18*glow+.1*Math.sin(sec*2.6);
 if(rig.weaponGlowMat)rig.weaponGlowMat.emissiveIntensity=.38+.18*Math.sin(sec*2.4)+glow*.25;
 if(rig.energyMats){rig.energyMats[0].opacity=.46+.2*glow;rig.energyMats[1].opacity=.42+.22*glow+.05*Math.sin(sec*2);}
 /* —— 朝向 —— */
 rig.root.rotation.y=facing*(rig.kind==='divine'?.31:.27)+(st==='run'?facing*.06:0)+(mv?.05*facing*Math.sin(Math.PI*clamp01((f.moveT||0)/Math.max(1,mv.total||1))):0);
}

/* ================= 场景、环境光、预览与逐帧同步 ================= */
function glToonGradient(){
 if(GLX.toonGrad)return GLX.toonGrad;
 const steps=new Uint8Array([70,70,70,255, 138,138,138,255, 205,205,205,255, 255,255,255,255]);
 const t=new THREE.DataTexture(steps,4,1,THREE.RGBAFormat);t.minFilter=THREE.NearestFilter;t.magFilter=THREE.NearestFilter;t.generateMipmaps=false;t.needsUpdate=true;
 GLX.toonGrad=t;return t;
}
function glGltfColor(name,pal){
 const p=pal||{};
 const map={M_DARK:p.suit||'#141426',M_GOLD:p.vest||'#ffd166',M_GOLD2:p.vest2||'#a87321',M_IVORY:p.metal||'#fff2d2',M_BLADE:p.metal||'#dffaff',M_CYAN:p.fx2||'#8ff2ff',M_GLOWGOLD:p.fx||'#ffd166',M_HAIR:p.hair||'#fff6df',M_SKIN:p.arm||'#f2d9c5',M_CAPE:glCol(p.scarf||p.vest2||'#9f6b1c').multiplyScalar(.76),M_CAPE2:p.fx||'#ffd166',M_WING_A:p.fx2||'#8ff2ff',M_WING_B:p.fx||'#ffd166',M_CRIMSON:p.vest2||'#9e2038',M_MOUTH:'#8f3149',M_EYEW:'#f8f4ee',M_PUPIL:'#1a1524'};
 return glCol(map[name]||'#ffffff','#ffffff');
}
function glGltfMaterial(name,pal){
 const c=glGltfColor(name,pal);
 if(name==='M_CYAN'||name==='M_GLOWGOLD'||name==='M_WING_A'||name==='M_WING_B'){
  const wing=name==='M_WING_A'||name==='M_WING_B';
  return new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:wing?.58:.94,side:THREE.DoubleSide,depthWrite:!wing,blending:wing?THREE.AdditiveBlending:THREE.NormalBlending,toneMapped:false});
 }
 return new THREE.MeshToonMaterial({color:c,gradientMap:glToonGradient(),side:(name==='M_CAPE'||name==='M_CAPE2'||name==='M_HAIR')?THREE.DoubleSide:THREE.FrontSide});
}
function glCreateGltfRig(pal){
 const g=GLX.gltf;if(!g)return null;
 let root;
 try{root=g.SkeletonUtils.clone(g.template);}catch(e){console.warn('[GL3D] glTF clone failed',e);return null;}
 const rig={kind:'divine-gltf',root:root,pal:pal,gltf:true,mats:[],clips:{},actions:{},mixer:new THREE.AnimationMixer(root),current:null,currentName:''};
 const meshes=[];root.traverse(o=>{if(o.isMesh||o.isSkinnedMesh)meshes.push(o);});
 for(const o of meshes){
  const srcName=(o.material&&o.material.name)||'';
  const mat=glGltfMaterial(srcName,pal);rig.mats.push(mat);o.material=mat;o.frustumCulled=false;
  const glow=/M_(CYAN|GLOWGOLD|WING_A|WING_B)/.test(srcName);
  if(o.isSkinnedMesh&&!glow){
   const om=new THREE.MeshBasicMaterial({color:0x110b20,side:THREE.BackSide});rig.mats.push(om);
   try{
    const ol=new THREE.SkinnedMesh(o.geometry,om);ol.bind(o.skeleton,o.bindMatrix);ol.bindMode=o.bindMode||'attached';ol.frustumCulled=false;ol.scale.setScalar(1.018);ol.position.set(0,0,0);ol.rotation.set(0,0,0);o.add(ol);
   }catch(e){}
  }
 }
 for(const clip of g.animations){rig.clips[clip.name]=clip;try{rig.actions[clip.name]=rig.mixer.clipAction(clip);}catch(e){}}
 return rig;
}
function glGltfClipName(f){
 const mv=f.move,st=f.state||'';
 if(mv){
  if((mv.active||0)>=40)return 'Super';
  const pose=String(mv.pose||'').toLowerCase();
  if(/kick|roundhouse|sweep|step|bicycle|airkick/.test(pose))return 'Kick';
  if(/overhead|quake|slam|meteor|drush|dive/.test(pose)||mv.kin==='meteor'||mv.kin==='drush')return 'Overhead';
  return 'Slash';
 }
 if(st==='down'||st==='ko'||st==='thrown')return 'Hit';
 if(st==='intro')return 'Intro';
 if(st==='win')return 'Win';
 if(f.stun>0)return 'Hit';
 if(st==='guard'||st==='block'||(f.guarding&&!mv))return 'Block';
 if(st==='jump'||st==='rise'||st==='fall'||(f.y||0)<-.8)return 'Jump';
 if(st==='dash'||st==='backdash')return 'Dash';
 if(st==='run')return 'Run';if(st==='walk')return 'Walk';
 return 'Idle';
}
function glAnimateGltfRig(rig,f,now,dt){
 const name=glGltfClipName(f),at=rig.actions[name]||rig.actions.Idle;
 if(rig.currentName!==name&&at){
  if(rig.current)rig.current.fadeOut(.08);
  const loop=name==='Idle'||name==='Walk'||name==='Run'||name==='Block'||name==='Intro'||name==='Win';
  at.reset();at.enabled=true;at.setEffectiveWeight(1);at.setLoop(loop?THREE.LoopRepeat:THREE.LoopOnce,loop?Infinity:1);at.clampWhenFinished=true;
  at.timeScale=name==='Idle'?1:name==='Walk'?1.15:name==='Run'?1.15:1;
  const mv=f.move;
  if(mv&&!loop){const d=at.getClip().duration;const gd=Math.max(.16,(mv.total||24)/60);at.timeScale=Math.min(2.6,Math.max(.55,d/gd));}
  at.play();rig.current=at;rig.currentName=name;
 }
 if(dt>0&&rig.mixer)rig.mixer.update(dt);
 const facing=(f.facing||1)>=0?1:-1;
 rig.root.rotation.y=facing*.31+(f.state==='run'?facing*.06:0);
}
function glLoadGltfAsset(){
 if(GLX.gltfPromise)return GLX.gltfPromise;
 if(location.protocol==='file:'){GLX.gltfStatus='file:// (HTTP required)';return Promise.resolve(null);}
 GLX.gltfStatus='loading';
 GLX.gltfPromise=(async()=>{
  try{
   const gm=await import(new URL('vendor/three-addons/loaders/GLTFLoader.js',document.baseURI).href);
   const sk=await import(new URL('vendor/three-addons/utils/SkeletonUtils.js',document.baseURI).href);
   const res=await fetch(new URL('assets/divine_xu.glb',document.baseURI).href,{cache:'no-store'});if(!res.ok)throw new Error('glb HTTP '+res.status);
   const buf=await res.arrayBuffer();
   const gltf=await new gm.GLTFLoader().parseAsync(buf,'');
   GLX.gltf={template:gltf.scene,animations:gltf.animations,SkeletonUtils:sk};GLX.gltfStatus='ready';
   if(GLX.pv)GLX.pv.key='';
   console.info('[GL3D] Blender glTF ready:',gltf.animations.map(a=>a.name).join(', '));
   return GLX.gltf;
  }catch(e){GLX.gltfStatus='failed: '+(e&&e.message||e);console.warn('[GL3D] glTF unavailable; procedural Divine stays active',e);return null;}
 })();
 return GLX.gltfPromise;
}
function glCreateRig(kind,pal){
 if(kind==='divine'&&GLX.gltf){try{const gr=glCreateGltfRig(pal);if(gr)return gr;}catch(e){console.warn('[GL3D] glTF rig failed, fallback procedural',e);}}
 return kind==='divine'?glBuildDivine(pal):glBuildYaoguang(pal);
}
function glMakeEnv(renderer){
 try{
  const c=document.createElement('canvas');c.width=512;c.height=256;const x=c.getContext('2d');
  const gr=x.createLinearGradient(0,0,0,256);gr.addColorStop(0,'#e8f7ff');gr.addColorStop(.4,'#7892d8');gr.addColorStop(.56,'#342d5a');gr.addColorStop(1,'#090b18');
  x.fillStyle=gr;x.fillRect(0,0,512,256);
  const a=x.createRadialGradient(110,58,4,110,58,120);a.addColorStop(0,'rgba(255,255,255,1)');a.addColorStop(.22,'rgba(255,238,198,.95)');a.addColorStop(1,'rgba(255,230,160,0)');x.fillStyle=a;x.fillRect(0,0,270,190);
  const b=x.createRadialGradient(392,90,4,392,90,110);b.addColorStop(0,'rgba(180,244,255,.96)');b.addColorStop(.28,'rgba(88,204,255,.6)');b.addColorStop(1,'rgba(80,180,255,0)');x.fillStyle=b;x.fillRect(270,0,242,220);
  const d=x.createRadialGradient(240,250,8,240,250,240);d.addColorStop(0,'rgba(255,170,80,.6)');d.addColorStop(1,'rgba(255,140,60,0)');x.fillStyle=d;x.fillRect(0,130,512,126);
  const tex=new T.CanvasTexture(c);tex.mapping=T.EquirectangularReflectionMapping;tex.colorSpace=T.SRGBColorSpace;
  const pm=new T.PMREMGenerator(renderer);const env=pm.fromEquirectangular(tex).texture;pm.dispose();tex.dispose();return env;
 }catch(e){return null;}
}
function glLights(scene){
 scene.add(new T.HemisphereLight(0xc2efff,0x2a1436,.58));
 const k=new T.DirectionalLight(0xfff4e2,1.55);k.position.set(-120,230,360);scene.add(k);
 const r=new T.DirectionalLight(0x79ddff,1.22);r.position.set(220,90,270);scene.add(r);
 const b=new T.DirectionalLight(0xffc878,.78);b.position.set(-240,-30,160);scene.add(b);
 scene.add(new T.AmbientLight(0xffffff,.12));
}

function glSetupPreview(){
 try{
  const pv=document.getElementById('pvCanvas');if(!pv||!pv.parentNode)return;
  const pc=document.createElement('canvas');pc.id='gl3dPreview';
  pc.style.cssText='position:absolute;pointer-events:none;z-index:8;display:none;background:transparent;border-radius:8px;';
  pv.parentNode.insertBefore(pc,pv.nextSibling);
  const r=new T.WebGLRenderer({canvas:pc,alpha:true,antialias:true,premultipliedAlpha:true});
  r.setClearColor(0x000000,0);r.setPixelRatio(1);r.setSize(512,384,false);
  r.outputColorSpace=T.SRGBColorSpace;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=.84;
  const scene=new T.Scene();const env=glMakeEnv(r);if(env)scene.environment=env;glLights(scene);
  const camera=new T.PerspectiveCamera(31,4/3,.1,30);camera.position.set(.28,1.08,4.45);camera.lookAt(0,.98,0);
  GLX.pv={canvas:pc,renderer:r,scene:scene,camera:camera,key:'',rig:null};
 }catch(e){console.warn('[GL3D] preview unavailable',e);GLX.pv=null;}
}
function gl3dInit(SFFX){
 if(GLX.ready||GLX.bad)return;
 if(!T||!T.WebGLRenderer){GLX.bad=true;console.warn('[GL3D] THREE not loaded — 2D fallback active');return;}
 try{
  GLX.S=SFFX;
  const stage=document.getElementById('stage');if(!stage)throw new Error('stage missing');
  const canvas=document.createElement('canvas');canvas.id='gl3d';
  canvas.style.cssText='position:absolute;left:0;top:0;width:1280px;height:720px;pointer-events:none;z-index:1;display:none;';
  stage.appendChild(canvas);
  const renderer=new T.WebGLRenderer({canvas:canvas,alpha:true,antialias:true,premultipliedAlpha:true,powerPreference:'high-performance'});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));renderer.setSize(GW,GH,false);renderer.setClearColor(0x000000,0);
  renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=.84;
  const scene=new T.Scene();const env=glMakeEnv(renderer);if(env)scene.environment=env;glLights(scene);
  const camera=new T.OrthographicCamera(-GW/2,GW/2,GH/2,-GH/2,.1,1000);camera.position.set(0,0,500);camera.lookAt(0,0,0);
  GLX.canvas=canvas;GLX.renderer=renderer;GLX.scene=scene;GLX.camera=camera;GLX.ready=true;
  canvas.addEventListener('webglcontextlost',function(ev){ev.preventDefault();GLX.ready=false;canvas.style.display='none';try{for(const e of GLX.active)glDisposeRig(e.rig);}catch(e){}GLX.active=[];GLX.entries=new WeakMap();console.warn('[GL3D] context lost — fallback 2D');});
  glSetupPreview();
  glLoadGltfAsset();
  console.info('[GL3D] Three.js r'+T.REVISION+' 3D layer ready');
 }catch(e){GLX.bad=true;GLX.ready=false;console.warn('[GL3D] init failed, 2D fallback active:',e&&e.message||e);}
}
function gl3dHandlesFighter(f){
 if(!GLX.ready||!f||!f.CH||!f.CH.is3D)return false;
 const Gm=GLX.S&&GLX.S.G;if(!Gm)return false;
 if(f._glPreview)return Gm.screen==='select'&&!!GLX.pv;
 return Gm.screen==='fight';
}
function glDisposeRig(rig){
 if(!rig||!rig.root)return;
 const mats=new Set(),geos=new Set();
 try{rig.root.traverse(o=>{if(o.geometry)geos.add(o.geometry);if(o.material){(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>{if(m)mats.add(m);});}});}catch(e){}
 if(rig.root.parent)rig.root.parent.remove(rig.root);
 if(rig.mixer){try{rig.mixer.stopAllAction();rig.mixer.uncacheRoot(rig.root);}catch(e){}}
 // glTF clones share template geometry; only dispose per-instance materials / outlines.
 if(!rig.gltf)for(const g of geos){try{g.dispose();}catch(e){}}
 for(const m of mats){try{if(m.map)m.map.dispose();m.dispose();}catch(e){}}
}
function gl3dRenderPreview(now,S,Gm){
 if(!GLX.pv){return;}
 const pv=document.getElementById('pvCanvas'),pc=GLX.pv.canvas;
 if(Gm.screen!=='select'||!pv||!S.SEL){pc.style.display='none';return;}
 const cid=S.SEL.cursor,C=CHARS[cid];if(!C||!C.is3D){pc.style.display='none';return;}
 const par=pv.parentNode;if(!par)return;
 const pr=par.getBoundingClientRect(),cr=pv.getBoundingClientRect();
 if(cr.width<2||cr.height<2){pc.style.display='none';return;}
 pc.style.display='block';
 pc.style.left=(cr.left-pr.left)+'px';pc.style.top=(cr.top-pr.top)+'px';
 pc.style.width=cr.width+'px';pc.style.height=cr.height+'px';
 const idx=S.skinIdx?S.skinIdx(cid):0;
 const pal=S.skinPal?S.skinPal(C.pal,cid,idx):C.pal;
 const key=C.is3D+'|'+cid+'|'+idx;
 if(C.is3D==='divine'&&GLX.gltf&&GLX.pv.rig&&GLX.pv.rig.kind!=='divine-gltf')GLX.pv.key='';
 if(GLX.pv.key!==key){
  if(GLX.pv.rig)glDisposeRig(GLX.pv.rig);
  const rig=glCreateRig(C.is3D,pal);GLX.pv.rig=rig;GLX.pv.scene.add(rig.root);
  rig.root.position.set(0,0,0);rig.root.scale.setScalar(1.0);
  GLX.pv.key=key;GLX.pv.cid=cid;
 }
 const bw=Math.max(256,Math.round(cr.width*1.55)),bh=Math.max(192,Math.round(cr.height*1.55));
 if(pc.width!==bw||pc.height!==bh){GLX.pv.renderer.setSize(bw,bh,false);GLX.pv.camera.aspect=bw/bh;GLX.pv.camera.updateProjectionMatrix();}
 const fake={animT:(Gm.frame||0)+cid*17,state:'intro',move:null,stun:0,facing:1,y:0,vy:0,divine:C.is3D==='divine'?300:0,guarding:false,pscale:1};
 if(GLX.pv.rig.kind==='divine-gltf')glAnimateGltfRig(GLX.pv.rig,fake,performance.now(),.016);
 else glAnimateRig(GLX.pv.rig,fake,performance.now());
 GLX.pv.rig.root.rotation.y=C.is3D==='divine'?.26:.21;
 GLX.pv.renderer.clear();GLX.pv.renderer.render(GLX.pv.scene,GLX.pv.camera);
}
function gl3dRender(now){
 if(!GLX.ready)return;
 const S=GLX.S,Gm=S&&S.G;if(!Gm)return;
 const scr=Gm.screen||'';
 if(scr!=='fight'){
  GLX.lastNow=0;
  if(GLX.active&&GLX.active.length){
   for(const e of GLX.active){glDisposeRig(e.rig);if(GLX.entries.get(e.f)===e)GLX.entries.delete(e.f);}
   GLX.active.length=0;
  }
  if(GLX.canvas&&GLX.canvas.style.display!=='none')GLX.canvas.style.display='none';
  gl3dRenderPreview(now,S,Gm);
  return;
 }
 if(GLX.pv)GLX.pv.canvas.style.display='none';
 if(GLX.canvas&&GLX.canvas.style.display==='none')GLX.canvas.style.display='block';
 const camZ=(Gm.cam&&Gm.cam.z)||1,camX=(Gm.cam&&Gm.cam.x)||0;
 const shx=Gm.renderShakeX||0,shy=Gm.renderShakeY||0;
 const dtG=GLX.lastNow?Math.min(.05,(now-GLX.lastNow)/1000):.016;GLX.lastNow=now;
 const next=[];
 if(Gm.f)for(const f of Gm.f){
  if(!f||!f.CH||!f.CH.is3D)continue;
  const sig=f.char+'|'+(f.pal?((f.pal.hair||'')+(f.pal.vest||'')+(f.pal.fx||'')+(f.pal.fx2||'')):'');
  let e=GLX.entries.get(f);
  if(!e||e.sig!==sig){
   if(e)glDisposeRig(e.rig);
   const rig=glCreateRig(f.CH.is3D,f.pal||f.CH.pal);e={rig:rig,sig:sig,f:f};GLX.entries.set(f,e);
  }
  if(f.CH.is3D==='divine'&&GLX.gltf&&e.rig.kind!=='divine-gltf'){const gr=glCreateGltfRig(f.pal||f.CH.pal);if(gr){glDisposeRig(e.rig);e.rig=gr;}}
  if(next.indexOf(e)<0){next.push(e);if(e.rig.root.parent!==GLX.scene)GLX.scene.add(e.rig.root);}
  if(e.rig.kind==='divine-gltf')glAnimateGltfRig(e.rig,f,now,(Gm.paused||Gm.freeze||Gm.hitstop>0)?0:dtG);
  else glAnimateRig(e.rig,f,now);
  const sc=(f.CH.scale||1)*(f.pscale||1)*camZ*GUNIT;
  const sx=GW/2+shx+((f.x||0)-camX)*camZ;
  const sy=430+shy+((S.GROUND||0)+(f.y||0)-430)*camZ;
  e.rig.root.position.set(sx-GW/2,GH/2-sy,0);
  e.rig.root.scale.setScalar(sc);
  e.rig.root.visible=true;
 }
 for(const e of GLX.active){if(next.indexOf(e)<0){if(GLX.entries.get(e.f)===e)GLX.entries.delete(e.f);glDisposeRig(e.rig);}}
 GLX.active=next;
 /* Adaptive quality: if the 3D layer misses the frame budget, fall back to 1× render scale. */
 GLX.perf=GLX.perf||{last:0,acc:0,n:0,low:false};
 const pf=GLX.perf;
 if(pf.last){const dd=now-pf.last;if(dd>0&&dd<150){pf.acc+=dd;pf.n++;}}
 pf.last=now;
 if(!pf.low&&pf.n>=75&&pf.acc/pf.n>27){pf.low=true;try{GLX.renderer.setPixelRatio(1);GLX.renderer.setSize(GW,GH,false);}catch(e){}}
 GLX.renderer.clear();
 if(next.length)GLX.renderer.render(GLX.scene,GLX.camera);
}
window.gl3dInit=gl3dInit;
window.gl3dHandlesFighter=gl3dHandlesFighter;
window.gl3dRender=gl3dRender;
window.gl3dState=function(){
 let skinned=0;
 try{for(const e of GLX.active)e.rig.root.traverse(o=>{if(o.isSkinnedMesh&&!(o.parent&&o.parent.isSkinnedMesh))skinned++;});}catch(err){}
 return {ready:GLX.ready,active:GLX.active.length,bad:GLX.bad,three:T&&T.REVISION,pv:!!GLX.pv,lowQuality:!!(GLX.perf&&GLX.perf.low),gltf:GLX.gltfStatus||'none',gltfClips:GLX.gltf?GLX.gltf.animations.map(a=>a.name):[],kinds:GLX.active.map(e=>e.rig&&e.rig.kind),skinned};
};
})();
