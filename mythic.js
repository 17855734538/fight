/* ============================================================
   mythic.js · 无双再铸（VER 15）
   对象：五位老牌无双角色
     10 创世龙皇 许文磊 (dragonclaw)
     11 真龙剑皇 完全体·许文磊 (greatsword)
     29 神化·许文磊 (divine)
     36 醉龙 许文磊 (jadedragon)
     37 虎尊 许乐 (tigerfist)
   内容：精修骨相面部 + 专属发型/冠冕 + 背光/领域 + 武器辉光 +
         专属弹道 + 奥义天幕 + 第三皮肤（见 data.js MYTHIC_SKINS）
   复用 wenlei.js 的调色/发光工具（wlShade / wlLight / wlRGBA / wlGlow / wlDrawDragon）
   ============================================================ */
function myIsMythicLook(look){ return look==='dragonclaw'||look==='greatsword'||look==='divine'||look==='jadedragon'||look==='tigerfist'; }

/* ---------- 精修面部：写实骨相（复用龙的传人重制版五官比例，正侧朝右） ---------- */
function myFacePath(c){
 c.beginPath();c.moveTo(-8.6,-11.0);
 c.bezierCurveTo(-6.0,-13.4,-1.0,-13.4,3.4,-12.4);
 c.bezierCurveTo(7.4,-12.3,10.4,-9.3,10.65,-6.2);
 c.bezierCurveTo(10.75,-5.4,11.0,-4.95,11.1,-4.35);
 c.bezierCurveTo(11.35,-3.0,11.95,-.8,12.45,1.15);
 c.bezierCurveTo(12.9,2.4,13.3,3.4,12.2,3.98);
 c.bezierCurveTo(11.9,4.1,11.6,4.18,11.42,4.32);
 c.bezierCurveTo(11.25,4.62,11.18,4.95,11.28,5.25);
 c.bezierCurveTo(11.62,5.55,11.72,5.95,11.32,6.32);
 c.bezierCurveTo(11.0,6.52,10.92,6.72,10.92,6.84);
 c.bezierCurveTo(11.1,7.12,11.18,7.5,10.88,7.92);
 c.bezierCurveTo(10.42,8.4,10.05,8.62,10.0,9.0);
 c.bezierCurveTo(10.08,9.66,9.92,10.5,9.2,11.5);
 c.bezierCurveTo(8.72,12.35,7.1,12.85,5.4,12.5);
 c.bezierCurveTo(2.4,12.05,-.8,11.0,-3.3,9.5);
 c.bezierCurveTo(-5.9,8.05,-8.1,5.6,-9.0,3.3);
 c.bezierCurveTo(-9.85,2.2,-10.25,.4,-10.3,-1.4);
 c.bezierCurveTo(-10.35,-4.6,-10.05,-7.8,-8.6,-11.0);
 c.closePath();
}
function myFaceBase(c,f,pal,t,simple,shout,o){
 o=o||{};const mood=o.mood||'calm';
 const skin=pal.arm||'#e9b78e',skinD=wlShade(skin,.70),skinL=wlLight(skin,.27);
 const hair=pal.hair||'#16131c',eyeCol=pal.eye||'#ffd166';
 const glow=(mood==='divine')||(o.charged&&mood!=='drunk');
 const hHex=String(hair).replace('#',''),hR=parseInt(hHex.slice(0,2),16)||0,hG=parseInt(hHex.slice(2,4),16)||0,hB=parseInt(hHex.slice(4,6),16)||0;
 const lightHair=(hR*.3+hG*.59+hB*.11)>150;
 const blink=(Math.sin(t*.031+o.seed||0)>.992)?1:0;
 /* —— 耳廓 —— */
 c.fillStyle=wlShade(skin,.86);c.strokeStyle='rgba(84,42,28,.8)';c.lineWidth=.95;
 c.beginPath();c.ellipse(-8.45,2.2,2.0,3.35,-.16,0,Math.PI*2);c.fill();c.stroke();
 c.strokeStyle=wlShade(skin,.52);c.lineWidth=.85;c.lineCap='round';c.beginPath();c.arc(-8.28,2.05,1.42,-1.45,1.35);c.stroke();
 c.fillStyle=wlShade(skin,.68);c.beginPath();c.ellipse(-8.3,2.55,.66,1.08,-.12,0,Math.PI*2);c.fill();
 c.fillStyle='rgba(255,232,208,.28)';c.beginPath();c.ellipse(-8.95,1.3,.62,1.35,-.15,0,Math.PI*2);c.fill();
 /* —— 脸部主体 —— */
 const fg=c.createLinearGradient(-6,-12,10,13);fg.addColorStop(0,skinL);fg.addColorStop(.48,skin);fg.addColorStop(1,skinD);
 c.fillStyle=fg;myFacePath(c);c.fill();
 c.strokeStyle='rgba(84,40,26,.9)';c.lineWidth=1.06;c.lineJoin='round';c.stroke();
 /* —— 面部明暗 —— */
 c.save();myFacePath(c);c.clip();
 const jg=c.createLinearGradient(0,6,2,13.2);jg.addColorStop(0,'rgba(96,44,28,0)');jg.addColorStop(.6,'rgba(96,44,28,.05)');jg.addColorStop(1,'rgba(96,44,28,.17)');
 c.fillStyle=jg;c.beginPath();c.moveTo(-11.4,2.6);c.lineTo(-8.6,8.4);c.lineTo(-3.4,12.2);c.lineTo(3.4,14);c.lineTo(8.4,12.4);c.lineTo(1.6,10.4);c.lineTo(-4.6,8.0);c.lineTo(-8.4,1.2);c.closePath();c.fill();
 const softHi=(mood==='divine')?.6:1;
 const hl=c.createRadialGradient(3.2,-7.4,0.5,3.2,-7.4,6.4);hl.addColorStop(0,'rgba(255,244,230,'+(0.22*softHi)+')');hl.addColorStop(1,'rgba(255,244,230,0)');
 c.fillStyle=hl;c.fillRect(-4,-13,14,11);
 const hc2=c.createRadialGradient(4.6,3.4,0.4,4.6,3.4,4.4);hc2.addColorStop(0,'rgba(255,240,224,'+(0.2*softHi)+')');hc2.addColorStop(1,'rgba(255,240,224,0)');
 c.fillStyle=hc2;c.fillRect(0,-1,9.5,9.5);
 if(o.blush){const bl=c.createRadialGradient(4.8,4.2,.3,4.8,4.2,4.2);bl.addColorStop(0,'rgba(255,110,96,.26)');bl.addColorStop(1,'rgba(255,110,96,0)');c.fillStyle=bl;c.fillRect(0,0,10,9);}
 if(!simple){c.strokeStyle='rgba(255,236,214,.2)';c.lineWidth=.95;c.lineCap='round';c.beginPath();c.moveTo(1.2,10.0);c.quadraticCurveTo(4.8,10.6,7.4,9.55);c.stroke();}
 c.restore();
 /* —— 剑眉 —— */
 const browCol=lightHair?wlShade(hair,.5):'#16121b';
 c.fillStyle=browCol;
 if(mood==='angry'||shout){
  c.beginPath();c.moveTo(2.7,-4.55);c.quadraticCurveTo(6.6,-5.55,10.45,-3.85);c.quadraticCurveTo(10.5,-3.35,9.95,-3.38);c.quadraticCurveTo(6.7,-4.75,3.0,-4.05);c.closePath();c.fill();
 }else if(mood==='drunk'){
  c.beginPath();c.moveTo(3.0,-3.85);c.quadraticCurveTo(6.6,-5.15,10.4,-4.3);c.quadraticCurveTo(10.35,-3.85,9.85,-3.85);c.quadraticCurveTo(6.6,-4.45,3.2,-3.5);c.closePath();c.fill();
 }else{
  c.beginPath();c.moveTo(3.1,-4.0);c.quadraticCurveTo(6.7,-5.55,10.5,-4.7);c.quadraticCurveTo(10.42,-4.28,9.95,-4.25);c.quadraticCurveTo(6.7,-4.92,3.35,-3.7);c.closePath();c.fill();
 }
 /* —— 星目 —— */
 c.save();c.translate(6.35,-2.05);
  const lid=(mood==='drunk')?.66:(mood==='angry'?1.04:1),eh=blink?.12:lid;
  const eyeOpen=function(){c.beginPath();c.moveTo(-2.6,-.02);c.bezierCurveTo(-1.6,-1.5*eh,.7,-1.72*eh,2.62,-.34*eh);c.bezierCurveTo(2.4,.46*eh,.4,1.08*eh,-1.0,.95*eh);c.bezierCurveTo(-1.9,.82*eh,-2.45,.42*eh,-2.6,-.02);c.closePath();};
  c.fillStyle='#f8f1e7';eyeOpen();c.fill();
  c.save();eyeOpen();c.clip();
  const ig=c.createRadialGradient(.62,-.5,.15,.62,-.1,1.8);
  ig.addColorStop(0,glow?wlLight(eyeCol,.15):wlMixHex('#8a5326',eyeCol,.38));
  ig.addColorStop(.5,glow?wlMixHex(eyeCol,'#d08a1c',.25):wlMixHex('#5a3218',eyeCol,.28));
  ig.addColorStop(1,glow?wlShade(eyeCol,.8):'#2a160c');
  c.fillStyle=ig;c.beginPath();c.arc(.62,-.12,1.6,0,Math.PI*2);c.fill();
  c.fillStyle=glow?'#fff6d8':'#140c11';c.beginPath();c.arc(.78,-.12,.72,0,Math.PI*2);c.fill();
  c.fillStyle='rgba(40,20,26,.2)';c.beginPath();c.ellipse(0,-1.35,2.6,.5,0,0,Math.PI*2);c.fill();
  c.fillStyle='rgba(255,255,255,.97)';c.beginPath();c.arc(.28,-.5,.36,0,Math.PI*2);c.fill();
  c.fillStyle=glow?'rgba(255,248,220,.85)':'rgba(255,222,184,.5)';c.beginPath();c.arc(1.28,.36,.21,0,Math.PI*2);c.fill();
  c.restore();
  c.strokeStyle=glow?wlShade(eyeCol,.55):'#1d1218';c.lineWidth=1.34;c.lineCap='round';
  c.beginPath();c.moveTo(-2.7,.02);c.bezierCurveTo(-1.65,-1.62*eh,.72,-1.82*eh,2.68,-.36*eh);c.lineTo(3.18,-.64);c.stroke();
  c.strokeStyle='rgba(126,72,48,.48)';c.lineWidth=.72;c.beginPath();c.moveTo(-2.05,.82*eh);c.bezierCurveTo(-.6,1.22*eh,1.3,1.14*eh,2.2,.44*eh);c.stroke();
  if(!simple){c.strokeStyle='rgba(255,232,208,.28)';c.lineWidth=.82;c.beginPath();c.moveTo(-1.7,1.54*eh);c.bezierCurveTo(-.3,1.9*eh,1.2,1.74*eh,2.0,1.15*eh);c.stroke();}
  c.strokeStyle=wlShade(skin,.56);c.lineWidth=.72;c.beginPath();c.moveTo(-2.2,-1.68*eh- (lid<1?.25:0));c.bezierCurveTo(-1.0,-2.5*eh,.8,-2.46*eh,2.42,-1.52*eh);c.stroke();
 c.restore();
 if(glow&&!simple)wlGlow(c,6.5,-2.2,6,eyeCol,.18);
 /* —— 鼻 —— */
 const ng=c.createLinearGradient(9.6,0,12.4,1.6);
 ng.addColorStop(0,'rgba(96,46,30,0)');ng.addColorStop(.6,'rgba(96,46,30,.08)');ng.addColorStop(1,'rgba(96,46,30,.21)');
 c.fillStyle=ng;c.beginPath();c.moveTo(10.1,-3.4);c.bezierCurveTo(10.45,-1.4,11.25,.7,11.85,2.5);c.bezierCurveTo(11.85,3.1,11.25,3.6,10.4,3.45);c.bezierCurveTo(9.5,3.25,8.95,2.6,8.9,1.5);c.bezierCurveTo(9.1,-.2,9.65,-1.9,10.1,-3.4);c.closePath();c.fill();
 c.strokeStyle='rgba(96,46,30,.66)';c.lineWidth=.85;c.lineCap='round';c.beginPath();c.moveTo(11.65,3.92);c.quadraticCurveTo(11.1,4.0,10.45,3.62);c.stroke();
 c.strokeStyle='rgba(100,50,34,.55)';c.lineWidth=.85;c.beginPath();c.moveTo(9.5,2.7);c.quadraticCurveTo(9.2,3.4,9.72,3.9);c.stroke();
 c.fillStyle=wlRGBA('#3a1a12',.62);c.beginPath();c.ellipse(10.62,3.86,.82,.33,.16,0,Math.PI*2);c.fill();
 if(!simple){
  c.strokeStyle='rgba(255,247,228,.3)';c.lineWidth=.72;c.beginPath();c.moveTo(11.05,-2.2);c.quadraticCurveTo(11.75,0,12.15,1.5);c.stroke();
  c.fillStyle='rgba(255,244,224,.3)';c.beginPath();c.ellipse(12.58,2.72,.55,.4,-.4,0,Math.PI*2);c.fill();
  c.strokeStyle='rgba(120,60,40,.17)';c.lineWidth=.85;c.beginPath();c.moveTo(7.4,4.7);c.quadraticCurveTo(8.3,5.8,8.05,7.0);c.stroke();
 }
 c.strokeStyle=wlRGBA(wlShade(skin,.62),.45);c.lineWidth=.78;c.beginPath();c.moveTo(11.1,4.58);c.lineTo(10.94,5.35);c.stroke();
 /* —— 唇 —— */
 if(shout){
  c.fillStyle='rgba(176,88,72,.6)';c.beginPath();c.ellipse(7.5,8.2,3.35,2.3,.06,0,Math.PI*2);c.fill();
  c.strokeStyle='rgba(96,40,30,.6)';c.lineWidth=.85;c.stroke();
  const mg=c.createRadialGradient(7.6,8.9,.3,7.5,8.2,3.1);mg.addColorStop(0,'#7a2626');mg.addColorStop(.55,'#521a1c');mg.addColorStop(1,'#2c0d10');
  c.fillStyle=mg;c.beginPath();c.ellipse(7.48,8.15,2.8,1.82,.05,0,Math.PI*2);c.fill();
  c.fillStyle='#fffbf2';c.beginPath();c.moveTo(5.15,7.38);c.quadraticCurveTo(7.45,6.88,9.72,7.36);c.lineTo(9.58,7.98);c.quadraticCurveTo(7.4,7.62,5.28,7.96);c.closePath();c.fill();
  c.fillStyle='rgba(214,104,104,.82)';c.beginPath();c.ellipse(7.28,9.28,1.75,.82,.04,0,Math.PI*2);c.fill();
  c.strokeStyle='rgba(255,214,192,.36)';c.lineWidth=1.0;c.beginPath();c.moveTo(5.6,9.55);c.quadraticCurveTo(7.4,10.25,9.25,9.5);c.stroke();
 }else{
  c.fillStyle='rgba(158,78,62,.3)';
  c.beginPath();c.moveTo(4.2,7.3);c.quadraticCurveTo(6.6,6.75,7.7,6.96);c.quadraticCurveTo(8.9,6.44,10.8,6.7);c.quadraticCurveTo(7.4,7.9,4.2,7.3);c.closePath();c.fill();
  c.fillStyle='rgba(202,114,94,.32)';
  c.beginPath();c.moveTo(4.9,7.64);c.quadraticCurveTo(7.5,8.2,10.5,6.9);c.quadraticCurveTo(9.9,8.62,7.5,8.82);c.quadraticCurveTo(5.7,8.66,4.9,7.64);c.closePath();c.fill();
  if(!simple){c.fillStyle='rgba(255,238,218,.42)';c.beginPath();c.ellipse(7.3,8.02,1.15,.26,.1,0,Math.PI*2);c.fill();}
  c.strokeStyle='#4a221b';c.lineWidth=1.46;c.lineCap='round';c.beginPath();c.moveTo(4.0,7.32);c.quadraticCurveTo(7.4,(mood==='angry'?8.12:7.98),11.02,(mood==='angry'?6.82:6.6));c.stroke();
  c.lineWidth=1.0;c.beginPath();c.moveTo(9.9,(mood==='angry'?6.68:6.46));c.quadraticCurveTo(10.62,(mood==='angry'?6.5:6.3),11.05,(mood==='angry'?6.7:6.5));c.stroke();
  c.strokeStyle='rgba(120,58,40,.28)';c.lineWidth=1.0;c.beginPath();c.moveTo(5.8,9.3);c.quadraticCurveTo(7.4,9.66,8.8,9.22);c.stroke();
 }
 if(!simple){c.fillStyle='rgba(255,240,222,.24)';c.beginPath();c.ellipse(7.9,10.85,1.25,.5,.05,0,Math.PI*2);c.fill();}
}

/* ============================================================
   五位无双角色的发型 / 冠冕 / 领域（坐标与面部同一缩放空间）
   ============================================================ */
const MY_LOOKS={
/* ---------- 10 创世龙皇：黑金长鬃 + 龙角金冠 + 金瞳龙纹 ---------- */
 dragonclaw:{
  mood:'angry',charged:true,
  back(c,f,pal,t,simple){
   const hair=pal.hair||'#16131c',fx=pal.fx||'#ffc23f';
   /* 披散长鬃：自后脑向肩背垂落，发梢染金 */
   const gr=c.createLinearGradient(0,-12,-18,34);gr.addColorStop(0,hair);gr.addColorStop(.62,hair);gr.addColorStop(1,fx);
   c.fillStyle=gr;c.beginPath();c.moveTo(-6,-12);
   c.bezierCurveTo(-15,-14,-20,-5,-22,4);
   c.bezierCurveTo(-27,12+Math.sin(t*.06)*2,-29,24,-24,36+Math.sin(t*.05)*2);
   c.bezierCurveTo(-21,26,-19,22,-16,20);
   c.bezierCurveTo(-17,28,-14,34,-10,40+Math.sin(t*.06+1)*2);
   c.bezierCurveTo(-8,30,-8,18,-7,6);c.closePath();c.fill();
   if(!simple){c.strokeStyle=wlRGBA(wlLight(hair,.45),.42);c.lineWidth=1.1;c.lineCap='round';
    c.beginPath();c.moveTo(-10,-9);c.bezierCurveTo(-17,-4,-21,8,-23,22);c.stroke();
    c.beginPath();c.moveTo(-8,-2);c.bezierCurveTo(-13,6,-15,18,-16,30);c.stroke();}
  },
  front(c,f,pal,t,simple,shout){
   const hair=pal.hair||'#16131c',fx=pal.fx||'#ffc23f',metal=pal.metal||'#ffe9b0',trim=pal.trim||'#ffd166';
   /* 顶部向后梳的硬朗短发（发峰） */
   c.fillStyle=hair;c.beginPath();c.moveTo(-9.6,-4);
   c.bezierCurveTo(-11.4,-9,-7.5,-14.4,-1.5,-15.4);
   c.bezierCurveTo(-2.8,-18.2,.2,-20.2,3.2,-19.4);
   c.bezierCurveTo(2.6,-17.6,3.4,-16.6,5.4,-15.2);
   c.bezierCurveTo(9.4,-13.4,11.2,-9.2,10.4,-5.0);
   c.bezierCurveTo(9.2,-7.2,7.4,-8.4,5.2,-8.2);
   c.bezierCurveTo(2.6,-8.0,.2,-8.8,-2.4,-10.0);
   c.bezierCurveTo(-4.4,-8.4,-5.4,-5.6,-5.6,-2.6);
   c.bezierCurveTo(-7.2,-3.6,-8.8,-4.4,-9.6,-4);c.closePath();c.fill();
   /* 鬓角 */
   c.beginPath();c.moveTo(-5.5,-3);c.quadraticCurveTo(-4.4,-6,-3.4,-7.4);c.quadraticCurveTo(-3.2,-3.4,-4.2,.4);c.quadraticCurveTo(-5.2,-.6,-5.5,-3);c.closePath();c.fill();
   /* 金冠额带 + 侧翼 */
   c.fillStyle=metal;c.strokeStyle=wlShade(metal,.5);c.lineWidth=.7;
   c.beginPath();c.moveTo(-6.4,-9.2);c.quadraticCurveTo(0.4,-12.6,8.2,-9.8);c.lineTo(8.0,-6.8);c.quadraticCurveTo(0.6,-9.4,-6.2,-6.4);c.closePath();c.fill();c.stroke();
   c.fillStyle=trim;c.beginPath();c.moveTo(8.4,-10.6);c.lineTo(12.6,-13.6);c.lineTo(10.4,-9.0);c.lineTo(12.2,-8.2);c.lineTo(8.2,-7.2);c.closePath();c.fill();
   /* 额心赤金龙纹 + 宝石 */
   c.fillStyle=fx;c.beginPath();c.moveTo(5.2,-9.4);c.lineTo(6.5,-11.9);c.lineTo(7.8,-9.4);c.lineTo(6.5,-7.7);c.closePath();c.fill();
   if(!simple)wlGlow(c,6.5,-9.6,6.5,fx,.5);
   /* 一对分叉金龙角（自太阳穴后掠而上） */
   const horn=function(sx,bx,by,tx,ty,st){
    c.strokeStyle=wlShade(metal,.52);c.lineWidth=2.9;c.lineCap='round';c.beginPath();c.moveTo(bx,by);c.quadraticCurveTo((bx+tx)/2+sx*2,by+(ty-by)*.5,tx,ty);c.stroke();
    c.strokeStyle=metal;c.lineWidth=1.9;c.beginPath();c.moveTo(bx,by);c.quadraticCurveTo((bx+tx)/2+sx*2,by+(ty-by)*.5,tx,ty);c.stroke();
    c.lineWidth=1.5;c.beginPath();c.moveTo((bx+tx)/2,by+(ty-by)*.42);c.quadraticCurveTo((bx+tx)/2+sx*3.2,by+(ty-by)*.3,tx+sx*2.4,by+(ty-by)*.5);c.stroke();
    c.strokeStyle=wlRGBA(trim,.8);c.lineWidth=.7;c.beginPath();c.moveTo(bx-.3,by-.6);c.quadraticCurveTo((bx+tx)/2+sx*2,by+(ty-by)*.5-.6,tx-.2,ty-.5);c.stroke();};
   horn(1,-2.2,-11.8,-6.8,-19.4,1);
   horn(1,8.2,-11.4,11.4,-18.2,1);
   /* 颊侧金鳞纹 */
   if(!simple){c.strokeStyle=wlRGBA(fx,.55);c.lineWidth=1.0;c.lineCap='round';c.beginPath();c.moveTo(1.5,3.4);c.lineTo(3.3,4.9);c.moveTo(2.7,3.0);c.lineTo(4.4,4.5);c.stroke();}
  },
  glow(c,hcx,hcy,pal,t,f){if(f.meter>=100)wlGlow(c,hcx+2,hcy-30,22,pal.fx,.22);}
 },
/* ---------- 11 真龙剑皇：银白长发 + 羽翼剑冠 + 额心剑晶 ---------- */
 greatsword:{
  mood:'calm',
  back(c,f,pal,t,simple){
   const hair=pal.hair||'#fff',fx=pal.fx||'#ffc23f';
   const lite=wlMixHex(hair,'#ffffff',.35),gr=c.createLinearGradient(0,-10,-20,34);gr.addColorStop(0,lite);gr.addColorStop(.6,hair);gr.addColorStop(1,wlMixHex(hair,fx,.55));
   c.fillStyle=gr;c.beginPath();c.moveTo(-5,-12);
   c.bezierCurveTo(-14,-13,-21,-6,-24,4);
   c.bezierCurveTo(-29,12+Math.sin(t*.05)*2,-30,24,-25,36+Math.sin(t*.05+1)*2);
   c.bezierCurveTo(-22,28,-20,24,-17,22);
   c.bezierCurveTo(-18,30,-15,36,-10,42+Math.sin(t*.06)*2);
   c.bezierCurveTo(-9,32,-8,18,-7,6);c.closePath();c.fill();
   if(!simple){c.strokeStyle=wlRGBA(fx,.5);c.lineWidth=1.0;c.lineCap='round';
    c.beginPath();c.moveTo(-9,-10);c.bezierCurveTo(-16,-5,-22,6,-25,20);c.stroke();
    c.beginPath();c.moveTo(-7,-2);c.bezierCurveTo(-12,6,-15,18,-17,30);c.stroke();}
  },
  front(c,f,pal,t,simple,shout){
   const hair=pal.hair||'#fff',fx=pal.fx||'#ffc23f',metal=pal.metal||'#fffbe0',trim=pal.trim||'#ffd166';
   const lite=wlMixHex(hair,'#ffffff',.4),dark=wlShade(hair,.72);
   /* 后梳的银白短发 + 侧分刘海 */
   c.fillStyle=hair;c.beginPath();c.moveTo(-9.4,-3.6);
   c.bezierCurveTo(-11.6,-9,-8.2,-14.6,-2.2,-15.8);
   c.bezierCurveTo(-3.2,-18.4,-.4,-20.6,2.8,-19.8);
   c.bezierCurveTo(2.0,-18.0,2.8,-16.8,4.8,-15.5);
   c.bezierCurveTo(9.6,-13.6,11.6,-9.0,10.6,-4.6);
   c.bezierCurveTo(9.6,-7.2,8.0,-8.6,6.2,-9.0);
   c.bezierCurveTo(6.6,-7.6,6.2,-6.6,5.2,-6.0);
   c.bezierCurveTo(4.4,-7.6,3.0,-8.8,1.2,-9.2);
   c.bezierCurveTo(.8,-7.8,.2,-6.8,-.8,-6.2);
   c.bezierCurveTo(-1.4,-7.8,-2.6,-8.6,-4.2,-8.8);
   c.bezierCurveTo(-5.0,-6.4,-5.4,-4.2,-5.4,-2.4);
   c.bezierCurveTo(-7.0,-3.2,-8.6,-4.0,-9.4,-3.6);c.closePath();c.fill();
   if(!simple){c.strokeStyle=wlRGBA(lite,.75);c.lineWidth=.9;c.lineCap='round';
    c.beginPath();c.moveTo(-2.4,-15.8);c.bezierCurveTo(1.8,-15.2,6.2,-12.6,9.2,-8.8);c.stroke();
    c.beginPath();c.moveTo(-4.2,-13.4);c.bezierCurveTo(-1.2,-12.8,2.4,-11.4,5.0,-9.6);c.stroke();}
   c.fillStyle=dark;c.beginPath();c.moveTo(-5.4,-2.6);c.quadraticCurveTo(-4.6,-5.6,-3.8,-6.8);c.quadraticCurveTo(-3.4,-3,-4.2,.8);c.closePath();c.fill();
   /* 额心剑晶 */
   c.fillStyle=metal;c.beginPath();c.moveTo(6.2,-9.2);c.lineTo(7.4,-11.8);c.lineTo(8.6,-9.2);c.lineTo(7.4,-6.4);c.closePath();c.fill();
   c.fillStyle=pal.eye||'#fff2c8';c.beginPath();c.moveTo(7.0,-9.0);c.lineTo(7.4,-10.6);c.lineTo(7.8,-9.0);c.lineTo(7.4,-7.4);c.closePath();c.fill();
   if(!simple)wlGlow(c,7.4,-9.2,6,fx,.45);
   /* 羽翼剑冠：两侧银金羽片向后上方展开 */
   const feather=function(bx,by,ex,ey,w,col,edge){
    c.fillStyle=col;c.beginPath();c.moveTo(bx,by);c.quadraticCurveTo((bx+ex)/2,by+(ey-by)*.2-w,ex,ey);c.quadraticCurveTo((bx+ex)/2+w*.5,by+(ey-by)*.7,bx,by+w*.5);c.closePath();c.fill();
    c.strokeStyle=edge;c.lineWidth=.55;c.stroke();};
   c.save();c.translate(-1.6,-11.6);
   const wing=[[-8,-4.6,4.6,metal],[-10.6,-1.2,4.2,trim],[-11.4,2.8,3.4,metal],[-10.4,6.6,2.6,trim]];
   for(const w of wing){feather(0,0,w[0],w[1],w[2],w[3],wlRGBA('#ffffff',.7));}
   feather(-2,-2,-7.4,-4.0,2.6,trim,wlRGBA('#fff',.7));
   c.restore();
   /* 颊侧银纹 */
   if(!simple){c.strokeStyle=wlRGBA(fx,.5);c.lineWidth=.95;c.lineCap='round';c.beginPath();c.moveTo(1.8,3.6);c.lineTo(3.5,5.0);c.moveTo(3.0,3.2);c.lineTo(4.6,4.6);c.stroke();}
  },
  glow(c,hcx,hcy,pal,t,f){wlGlow(c,hcx+1,hcy-22,20,pal.fx,.16);}
 },
/* ---------- 29 神化：神环 + 日冕光发 + 三眼金纹 ---------- */
 divine:{
  mood:'divine',
  halo(c,f,pal,t,simple){
   const fx=pal.fx||'#ffd166',fx2=pal.fx2||'#8ff2ff';
   c.save();c.globalCompositeOperation='lighter';
   /* 背后双神环 */
   c.save();c.translate(1,-2);c.rotate(-.14);c.scale(1,.9);
   c.globalAlpha=.46;c.strokeStyle=fx;c.lineWidth=1.4;c.beginPath();c.arc(0,0,20.5+Math.sin(t*.08)*.8,0,Math.PI*2);c.stroke();
   c.globalAlpha=.3;c.strokeStyle=fx2;c.lineWidth=.95;c.beginPath();c.arc(0,0,24.5+t%40*.02,0,Math.PI*2);c.stroke();
   /* 光环日珥：16 道均匀细芒 */
   c.lineCap='round';
   for(let i=0;i<16;i++){const a=i*Math.PI/8+t*.012,rr=21.5+(i%2?1.5:2.6),len=i%2?2.4:4.2;c.globalAlpha=.4;
    c.strokeStyle=i%2?fx2:fx;c.lineWidth=i%2?.85:1.25;
    c.beginPath();c.moveTo(Math.cos(a)*rr,Math.sin(a)*rr);c.lineTo(Math.cos(a)*(rr+len),Math.sin(a)*(rr+len));c.stroke();}
   c.restore();c.restore();
  },
  back(c,f,pal,t,simple){
   const hair=pal.hair||'#fff8e0',fx=pal.fx||'#ffd166';
   /* 神性长发：向上飘起的发丝流 */
   const gr=c.createLinearGradient(0,-16,-14,28);gr.addColorStop(0,wlLight(hair,.3));gr.addColorStop(.55,hair);gr.addColorStop(1,wlRGBA(fx,.15));
   c.fillStyle=gr;c.beginPath();c.moveTo(-6,-11);
   c.bezierCurveTo(-14,-12+Math.sin(t*.07)*1.5,-21,-8,-24,2+Math.sin(t*.06)*2);
   c.bezierCurveTo(-28,10,-29,20+Math.sin(t*.05)*2,-25,30);
   c.bezierCurveTo(-22,22,-19,18,-16,16);
   c.bezierCurveTo(-17,24,-14,30,-10,34);
   c.bezierCurveTo(-8,24,-8,12,-7,4);c.closePath();c.fill();
  },
  front(c,f,pal,t,simple,shout){
   const hair=pal.hair||'#fff8e0',fx=pal.fx||'#ffd166',fx2=pal.fx2||'#8ff2ff',metal=pal.metal||'#fff8d8';
   /* 日冕光冠：五枚长短相间的太阳芒 */
   c.fillStyle=fx;c.beginPath();
   const rays=[[-7.2,-10.8,-9.4,-17.4],[-3.2,-13.8,-4.0,-21.4],[1.2,-15.6,1.6,-23.8],[5.6,-14.6,7.8,-21.6],[9.0,-11.6,12.6,-17.2]];
   for(const r of rays){const dx=r[2]-r[0],dy=r[3]-r[1],px=-dy*.14,py=dx*.14;
    c.moveTo(r[0]+px,r[1]+py);c.lineTo(r[2],r[3]);c.lineTo(r[0]-px,r[1]-py);c.closePath();}
   c.fill();
   c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=.5;c.stroke();
   /* 金白长发 + 中分刘丝 */
   const lite=wlLight(hair,.3);
   c.fillStyle=hair;c.beginPath();c.moveTo(-9.8,-2.8);
   c.bezierCurveTo(-12.4,-9,-9.0,-15.2,-2.6,-16.6);
   c.bezierCurveTo(-3.6,-19.4,-.6,-21.4,2.6,-20.4);
   c.bezierCurveTo(2.2,-18.4,3.2,-17.2,5.4,-16.0);
   c.bezierCurveTo(10.2,-13.8,11.8,-9.0,10.6,-4.0);
   c.bezierCurveTo(9.8,-6.6,8.6,-8.0,7.2,-8.6);
   c.bezierCurveTo(4.4,-7.6,2.2,-6.6,.6,-5.4);
   c.bezierCurveTo(-.8,-6.8,-2.8,-8.0,-5.0,-8.4);
   c.bezierCurveTo(-5.8,-6.0,-6.2,-4.2,-6.2,-2.2);
   c.bezierCurveTo(-7.6,-3.2,-8.8,-3.4,-9.8,-2.8);c.closePath();c.fill();
   if(!simple){c.strokeStyle=wlRGBA(lite,.7);c.lineWidth=.85;c.lineCap='round';
    c.beginPath();c.moveTo(1.2,-16.4);c.bezierCurveTo(5.6,-15.0,8.8,-11.6,10.0,-7.4);c.stroke();
    c.beginPath();c.moveTo(-6.6,-9.6);c.bezierCurveTo(-8.2,-6.6,-8.0,-3.6,-7.4,-1.2);c.stroke();}
   /* 额心第三眼（神目） */
   c.fillStyle=metal;c.beginPath();c.moveTo(5.6,-9.6);c.quadraticCurveTo(7.0,-12.2,8.4,-9.6);c.quadraticCurveTo(7.0,-7.0,5.6,-9.6);c.closePath();c.fill();
   c.fillStyle=fx2;c.beginPath();c.ellipse(7.0,-9.6,.72,.95,0,0,Math.PI*2);c.fill();
   c.fillStyle='#fff';c.beginPath();c.arc(7.0,-9.6,.3,0,Math.PI*2);c.fill();
   if(!simple){wlGlow(c,7.0,-9.6,6.5,fx2,.36);}
   /* 神纹：颊侧两道金线 + 眉上金点 */
   if(!simple){c.strokeStyle=wlRGBA(fx,.62);c.lineWidth=.95;c.lineCap='round';
    c.beginPath();c.moveTo(1.4,3.3);c.lineTo(3.6,4.9);c.moveTo(2.8,2.8);c.lineTo(4.9,4.4);c.stroke();
    c.beginPath();c.moveTo(3.4,-6.2);c.lineTo(4.4,-6.9);c.stroke();}
  },
  glow(c,hcx,hcy,pal,t,f){wlGlow(c,hcx+1,hcy-4,20,pal.fx,.08);}
 },
/* ---------- 36 醉龙：乱发长鬓 + 玉簪酒葫芦 + 微醺红晕 ---------- */
 jadedragon:{
  mood:'drunk',blush:true,
  back(c,f,pal,t,simple){
   const hair=pal.hair||'#f4f0e4',fx=pal.fx||'#3bff9e';
   /* 披肩乱发 */
   const gr=c.createLinearGradient(0,-12,-16,30);gr.addColorStop(0,hair);gr.addColorStop(.7,hair);gr.addColorStop(1,wlMixHex(hair,fx,.5));
   c.fillStyle=gr;c.beginPath();c.moveTo(-5,-12);
   c.bezierCurveTo(-14,-14,-20,-7,-22,3);
   c.bezierCurveTo(-26,12+Math.sin(t*.07)*2,-25,22,-21,32+Math.sin(t*.06+1)*2);
   c.bezierCurveTo(-19,24,-17,20,-15,18);
   c.bezierCurveTo(-15,26,-12,32,-8,36);
   c.bezierCurveTo(-8,26,-8,14,-7,4);c.closePath();c.fill();
   if(f&&f.wineForm){c.globalCompositeOperation='lighter';c.globalAlpha=.5;c.strokeStyle=fx;c.lineWidth=1.8;c.beginPath();c.arc(-2,-4,19+Math.sin(t*.1)*1.5,0,Math.PI*2);c.stroke();c.globalAlpha=1;c.globalCompositeOperation='source-over';}
   if(!simple){c.strokeStyle=wlRGBA(wlShade(hair,.66),.55);c.lineWidth=1.1;c.lineCap='round';c.beginPath();c.moveTo(-9,-10);c.bezierCurveTo(-16,-4,-20,8,-21,22);c.stroke();c.beginPath();c.moveTo(-8,-1);c.bezierCurveTo(-12,8,-13,18,-13,28);c.stroke();}
  },
  front(c,f,pal,t,simple,shout){
   const hair=pal.hair||'#f4f0e4',fx=pal.fx||'#3bff9e',trim=pal.trim||'#ffe9a8';
   const dark=wlShade(hair,.66),lite=wlLight(hair,.35);
   const sway=Math.sin(t*.07)*1.2;
   /* 顶部凌乱束发：几缕翘起的发梢 */
   c.fillStyle=hair;c.beginPath();c.moveTo(-9.6,-2.6);
   c.bezierCurveTo(-12.2,-8,-9.6,-14.2,-3.4,-15.8);
   c.bezierCurveTo(-4.8,-17.8,-3.0,-19.6,-.4,-19.6);
   c.bezierCurveTo(-.2,-17.8,1.0,-16.8,2.8,-16.2);
   c.bezierCurveTo(2.2,-18.6,4.0,-20.2,6.6,-19.6);
   c.bezierCurveTo(6.0,-17.6,6.8,-16.2,8.6,-15.0);
   c.bezierCurveTo(11.0,-12.6,11.0,-8.4,9.8,-4.8);
   c.bezierCurveTo(8.8,-6.8,7.6,-8.0,6.2,-8.4);
   c.bezierCurveTo(6.4,-6.8,5.8,-5.6,4.6,-5.0);
   c.bezierCurveTo(3.8,-7.0,2.0,-8.4,-.6,-8.8);
   c.bezierCurveTo(-1.2,-7.0,-2.2,-5.8,-3.4,-5.2);
   c.bezierCurveTo(-3.8,-7.0,-4.8,-8.6,-6.2,-9.0);
   c.bezierCurveTo(-6.8,-6.4,-7.2,-4.2,-7.0,-2.4);
   c.bezierCurveTo(-8.2,-3.2,-9.0,-3.2,-9.6,-2.6);c.closePath();c.fill();
   if(!simple){c.strokeStyle=wlRGBA(lite,.65);c.lineWidth=.85;c.lineCap='round';
    c.beginPath();c.moveTo(-1.0,-16.8);c.bezierCurveTo(3.4,-15.8,7.4,-13.2,9.6,-9.6);c.stroke();}
   /* 两条垂落长鬓（随风摆） */
   c.fillStyle=hair;
   c.beginPath();c.moveTo(-7.4,-2.0);c.quadraticCurveTo(-10.4+sway*.5,6,-9.0+sway,17);c.quadraticCurveTo(-6.6+sway*.6,9,-5.8,.6);c.closePath();c.fill();
   c.beginPath();c.moveTo(-4.8,.8);c.quadraticCurveTo(-6.0+sway*.4,8,-5.0+sway,16);c.quadraticCurveTo(-3.6+sway*.5,9,-3.6,1.4);c.closePath();c.fill();
   if(!simple){c.strokeStyle=wlRGBA(fx,.7);c.lineWidth=.7;c.beginPath();c.moveTo(-8.4+sway*.4,4);c.quadraticCurveTo(-9.4+sway*.6,10,-8.8+sway,15);c.stroke();}
   /* 碧玉发簪 + 葫芦坠 */
   c.strokeStyle=wlShade(fx,.55);c.lineWidth=2.1;c.lineCap='round';c.beginPath();c.moveTo(-4.2,-12.4);c.lineTo(8.6,-14.4);c.stroke();
   c.strokeStyle=fx;c.lineWidth=1.2;c.beginPath();c.moveTo(-4.2,-12.4);c.lineTo(8.6,-14.4);c.stroke();
   c.fillStyle=fx;c.beginPath();c.ellipse(9.6,-14.6,1.9,1.5,0,0,Math.PI*2);c.fill();
   c.fillStyle=trim;c.beginPath();c.ellipse(9.6,-13.0,1.0,.6,0,0,Math.PI*2);c.fill();
   if(!simple)wlGlow(c,9.6,-14.4,5.5,fx,.4);
   /* 青玉耳坠 */
   c.strokeStyle=fx;c.lineWidth=1.0;c.beginPath();c.arc(-9.2,6.4,1.25,0,Math.PI*2);c.stroke();
   /* 真龙帝形态：金玉龙角 + 帝纹额印 */
   if(f&&f.wineForm){
    const gold='#ffd166',dg=wlShade(gold,.5);
    c.lineCap='round';
    c.strokeStyle=dg;c.lineWidth=2.6;c.beginPath();c.moveTo(-2.4,-11.6);c.quadraticCurveTo(-5.6,-17.4,-2.2,-21.6);c.stroke();c.beginPath();c.moveTo(6.2,-12.6);c.quadraticCurveTo(9.8,-17.4,7.6,-21.8);c.stroke();
    c.strokeStyle=gold;c.lineWidth=1.6;c.beginPath();c.moveTo(-2.4,-11.6);c.quadraticCurveTo(-5.6,-17.4,-2.2,-21.6);c.stroke();c.beginPath();c.moveTo(6.2,-12.6);c.quadraticCurveTo(9.8,-17.4,7.6,-21.8);c.stroke();
    c.lineWidth=1.2;c.beginPath();c.moveTo(-4.0,-16.6);c.lineTo(-6.4,-18.2);c.moveTo(8.4,-16.8);c.lineTo(10.8,-18.4);c.stroke();
    c.fillStyle=gold;c.beginPath();c.moveTo(7.4,-11.4);c.lineTo(8.8,-13.8);c.lineTo(10.2,-11.4);c.lineTo(8.8,-9.4);c.closePath();c.fill();
    if(!simple)wlGlow(c,8.8,-11.4,6,gold,.45);
    /* 帝纹金瞳光晕 */
    c.globalCompositeOperation='lighter';c.globalAlpha=.35;c.fillStyle=gold;c.beginPath();c.ellipse(6.5,-2,4,1.6,0,0,Math.PI*2);c.fill();c.globalAlpha=1;c.globalCompositeOperation='source-over';
   }
  },
  glow(c,hcx,hcy,pal,t,f){if(!f._myQ)wlGlow(c,hcx-2,hcy+2,14,'#ffb08a',(f.wineLv||0)>=2?.14:.07);}
 },
/* ---------- 37 虎尊：银白短刺发 + 虎纹额带 + 王字虎徽 + 颊侧虎斑 ---------- */
 tigerfist:{
  mood:'angry',
  back(c,f,pal,t,simple){},
  front(c,f,pal,t,simple,shout){
   const hair=pal.hair||'#f0e8d8',fx=pal.fx||'#ffd166',fx2=pal.fx2||'#b48aff',trim=pal.trim||'#ffd166';
   const dark=wlShade(hair,.62),lite=wlLight(hair,.4);
   /* 银白尖刺短发：外翻后掠的层次发束 */
   c.fillStyle=hair;
   const spikes=[[-8.6,-6,-2.9,10,-.86,3.4],[-5.2,-9.4,-2.5,13.4,-.74,3.6],[-1.2,-11.4,-2.1,15.2,-.5,3.5],[3.0,-11.6,-1.75,14.4,-.3,3.3],[6.8,-10.2,-1.35,12.0,-.05,3.0],[9.4,-7.6,-.95,8.6,.35,2.4]];
   for(const s of spikes){const a=s[4],dx=Math.cos(a)*s[3],dy=Math.sin(a)*s[3],nx=-Math.sin(a)*s[5],ny=Math.cos(a)*s[5];
    c.moveTo(s[0]+nx,s[1]+ny);c.lineTo(s[0]+dx,s[1]+dy);c.lineTo(s[0]-nx,s[1]-ny);c.closePath();}
   c.fill();
   /* 额前碎发（压在额带之上） */
   c.fillStyle=hair;c.beginPath();c.moveTo(-9.4,-3.4);
   c.bezierCurveTo(-10.4,-8.4,-6.0,-12.8,-.4,-12.6);
   c.bezierCurveTo(4.6,-12.4,9.2,-9.4,9.8,-5.6);
   c.bezierCurveTo(8.2,-7.4,6.4,-8.2,4.4,-8.0);
   c.bezierCurveTo(4.0,-6.6,3.0,-5.4,1.6,-4.8);
   c.bezierCurveTo(1.2,-6.6,.2,-7.8,-1.4,-8.2);
   c.bezierCurveTo(-2.0,-6.4,-3.0,-5.2,-4.4,-4.6);
   c.bezierCurveTo(-4.8,-6.4,-5.6,-7.4,-6.8,-7.6);
   c.bezierCurveTo(-7.4,-5.4,-7.6,-3.8,-7.4,-2.2);
   c.bezierCurveTo(-8.4,-2.8,-9.0,-3.0,-9.4,-3.4);c.closePath();c.fill();
   if(!simple){c.strokeStyle=wlRGBA(lite,.8);c.lineWidth=.8;c.lineCap='round';
    c.beginPath();c.moveTo(-4.0,-10.6);c.quadraticCurveTo(0.4,-9.8,3.6,-7.6);c.stroke();
    c.beginPath();c.moveTo(3.4,-11.6);c.lineTo(4.2,-14.6);c.stroke();}
   /* 虎纹额带（白底黑纹 + 金边） */
   c.fillStyle=pal.suit||'#1c1420';c.beginPath();c.moveTo(-8.2,-6.6);c.quadraticCurveTo(.6,-10.6,9.6,-6.2);c.lineTo(9.4,-3.6);c.quadraticCurveTo(.6,-7.8,-8.0,-4.0);c.closePath();c.fill();
   c.strokeStyle=fx;c.lineWidth=1.0;c.beginPath();c.moveTo(-7.6,-6.2);c.quadraticCurveTo(.6,-10.0,9.2,-5.9);c.stroke();
   c.strokeStyle='#121018';c.lineWidth=1.1;c.lineCap='round';
   c.beginPath();c.moveTo(-5.6,-6.0);c.lineTo(-4.6,-4.2);c.moveTo(-2.4,-6.8);c.lineTo(-1.4,-4.8);c.moveTo(2.6,-7.2);c.lineTo(3.4,-5.4);c.moveTo(6.4,-6.8);c.lineTo(7.0,-5.2);c.stroke();
   /* 金虎头徽 + 王字 */
   c.fillStyle=fx;c.beginPath();c.moveTo(7.0,-10.4);c.quadraticCurveTo(9.6,-12.0,11.4,-10.6);c.lineTo(10.6,-9.4);c.lineTo(11.2,-8.4);c.quadraticCurveTo(9.6,-6.6,7.4,-7.4);c.closePath();c.fill();
   c.fillStyle=pal.suit||'#1c1420';c.beginPath();c.moveTo(8.0,-9.6);c.lineTo(10.2,-9.6);c.moveTo(8.3,-8.9);c.lineTo(10.2,-8.9);c.moveTo(8.6,-8.2);c.lineTo(10.0,-8.2);c.strokeStyle='#1c1420';c.lineWidth=.8;c.stroke();
   if(!simple)wlGlow(c,9.4,-9.2,5.5,fx,.4);
   /* 颊侧虎斑（三道） */
   c.strokeStyle=wlRGBA(fx2==='#b48aff'?'#3a2030':fx2,.75);c.lineWidth=1.0;c.lineCap='round';
   c.beginPath();c.moveTo(-.8,1.2);c.lineTo(1.0,1.8);c.moveTo(-1.0,2.7);c.lineTo(1.1,3.3);c.moveTo(-.6,4.2);c.lineTo(.9,4.7);c.stroke();
  },
  glow(c,hcx,hcy,pal,t,f){if(f.mountT>0)wlGlow(c,hcx+1,hcy-2,24,pal.fx,.24);}
 }
};

/* ---------- Hooks ---------- */
function myHead(c,f,pal,hcx,hcy,nx,ny,t,simple,fem,look,K){
 if(look==='spear'&&isTianceChar(f&&f.CH))return myTianceHead(c,f,pal,hcx,hcy,nx,ny,t,simple);
 const H=MY_LOOKS[look];if(!H)return false;
 const mv=f.move,shout=!!(mv&&(mv.special||mv.super)&&f.moveT>=Math.max(2,(mv.startup||0)-2)&&f.moveT<=(mv.startup||0)+(mv.active||0)+8);
 const skin=pal.arm||'#e9b78e';
 /* 颈部（与脸衔接） */
 c.save();
 c.fillStyle=wlShade(skin,.84);c.strokeStyle='rgba(84,40,26,.7)';c.lineWidth=1.05;c.lineJoin='round';
 c.beginPath();c.moveTo(nx-4.3,ny+1.8);c.lineTo(hcx-4.2,hcy+6.6);c.lineTo(hcx+4.8,hcy+6.6);c.lineTo(nx+4.4,ny+4.2);c.closePath();c.fill();c.stroke();
 c.restore();
 const charged=!!(f.meter>=100&&!f.wlAwake)||!!f._myCharge;
 c.save();c.translate(hcx,hcy);c.scale(.9,.9);
 if(H.halo&&!simple)H.halo(c,f,pal,t,simple);
 if(H.back)H.back(c,f,pal,t,simple);
 myFaceBase(c,f,pal,t,simple,shout,{mood:shout?'angry':(H.mood||'calm'),blush:!!H.blush,charged:charged||H.mood==='divine',seed:(f.id||0)*1.7});
 if(H.front)H.front(c,f,pal,t,simple,shout);
 c.restore();
 if(!simple&&H.glow)H.glow(c,hcx,hcy,pal,t,f);
 return true;
}


/* ============================================================
   特效层：场景背光 / 身前光环 / 武器辉光 / 逐帧氛围 /
           专属弹道 / 奥义天幕
   ============================================================ */
const MY_W=['dragonclaw','greatsword','divine','jadedragon','tigerfist'];
function _myFrame(){return (typeof SFFX!=='undefined'&&SFFX.G)?SFFX.G.frame:0;}
function _myPhase(){return (typeof SFFX!=='undefined'&&SFFX.G)?SFFX.G.phase:'';}

/* ---------- 1) 背后层（躯干之前）：领域背光 ---------- */
function myLookBackPlus(c,f,pal,nx,ny,hx,hy,hcx,hcy,t,simple,fem,look){
 if(look==='spear'&&isTianceChar(f&&f.CH)){if(!simple)myTianceBack(c,f,pal,t);return;}
 if(!myIsMythicLook(look)||simple)return;
 const fx=pal.fx||'#ffc23f',fx2=pal.fx2||'#fff2c8',trim=pal.trim||'#ffd166',m=pal.metal||trim;
 c.save();c.globalCompositeOperation='lighter';
 if(look==='divine'){
  /* 六翼圣光：三层羽翼向两侧展开 */
  const fl=Math.sin(t*.08)*4;
  for(let sd=-1;sd<=1;sd+=2){
   for(let k=0;k<3;k++){
    const rot=.42+k*.32+Math.sin(t*.06+k)*.05+fl*.004;
    c.save();c.translate(sd*8,-72+k*7);c.scale(sd,1);c.rotate(-rot);
    const len=74-k*14,wd=13-k*3;
    const gr=c.createLinearGradient(0,0,len,0);gr.addColorStop(0,wlRGBA(fx,.42));gr.addColorStop(.6,wlRGBA(fx2,.22));gr.addColorStop(1,'rgba(255,255,255,0)');
    c.fillStyle=gr;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(len*.5,-wd,len,0);c.quadraticCurveTo(len*.5,wd*.6,0,wd*.35);c.closePath();c.fill();
    c.strokeStyle=wlRGBA(fx2,.35);c.lineWidth=.8;c.beginPath();c.moveTo(4,0);c.quadraticCurveTo(len*.5,-wd*.55,len*.94,-1);c.stroke();
    c.restore();
   }
  }
 }else if(look==='greatsword'){
  /* 剑域：环绕背后的五柄灵剑 */
  c.save();c.translate(0,-64);
  for(let k=0;k<5;k++){
   const a=-Math.PI*.5+(k-2)*.52+Math.sin(t*.04+k)*.05,rr=42+k%2*10;
   const sx=Math.cos(a)*rr*.95,sy=Math.sin(a)*rr*.55+8;
   c.save();c.translate(sx,sy);c.rotate(a+Math.PI*.5+Math.sin(t*.05+k)*.08);
   c.globalAlpha=.5;c.fillStyle=m;c.beginPath();c.moveTo(0,-26);c.lineTo(2.6,-20);c.lineTo(1.6,10);c.lineTo(-1.6,10);c.lineTo(-2.6,-20);c.closePath();c.fill();
   c.fillStyle=trim;c.fillRect(-5,10,10,2.2);c.fillRect(-1,12,2,7);
   c.globalAlpha=.28;c.strokeStyle=fx2;c.lineWidth=1;c.beginPath();c.moveTo(0,-24);c.lineTo(0,8);c.stroke();
   c.restore();
  }
  c.globalAlpha=.34;c.strokeStyle=trim;c.lineWidth=1.4;c.beginPath();c.ellipse(0,6,48,15,0,0,Math.PI*2);c.stroke();
  c.globalAlpha=.22;c.strokeStyle=fx;c.lineWidth=1;c.beginPath();c.ellipse(0,6,58,19,0,0,Math.PI*2);c.stroke();
  c.restore();
 }else if(look==='dragonclaw'){
  /* 龙皇：背后苍炎龙环 */
  c.globalAlpha=.34;c.strokeStyle=fx;c.lineWidth=3;c.beginPath();c.ellipse(0,-62,52+Math.sin(t*.1)*3,22,0,0,Math.PI*2);c.stroke();
  c.globalAlpha=.22;c.strokeStyle=fx2;c.lineWidth=1.6;c.beginPath();c.ellipse(0,-62,64,28,0,0,Math.PI*2);c.stroke();
  if(typeof wlDrawDragon==='function'&&_myFrame()%3===0)wlDrawDragon(c,-10,-64,120,.56,t*.05,fx2,fx,.2,-1,{amp:.8,thick:8,noGlow:true});
 }else if(look==='jadedragon'){
  /* 醉龙：碧影游龙 + 酒雾环（真龙帝形态：金龙加身） */
  const wf=!!(f&&f.wineForm);
  if(typeof wlDrawDragon==='function'){wlDrawDragon(c,-12,-60,128,.62,t*.055,fx,fx2,(wf?.44:.3)+.08*Math.sin(t*.08),-1,{amp:.9,thick:8,noGlow:true});if(wf)wlDrawDragon(c,-6,-72,168,.8,t*.06+1.2,fx2,fx,.4,-1,{amp:1,thick:9,noGlow:true});}
  c.globalAlpha=wf?.42:.26;c.strokeStyle=fx2;c.lineWidth=wf?2:1.3;c.beginPath();c.ellipse(0,-4,42,11,0,0,Math.PI*2);c.stroke();
  if(wf){c.globalAlpha=.36;c.strokeStyle=fx;c.lineWidth=1.8;c.beginPath();c.ellipse(0,-72,58+Math.sin(t*.12)*3,22,0,0,Math.PI*2);c.stroke();}
 }else if(look==='tigerfist'){
  /* 虎尊：背后白虎魂环（虎目 + 双弧爪痕） */
  const br=Math.sin(t*.1)*3;
  c.globalAlpha=.3;c.strokeStyle=fx;c.lineWidth=2.6;c.beginPath();c.ellipse(0,-66,54+br,23,0,0,Math.PI*2);c.stroke();
  c.globalAlpha=.42;c.fillStyle=fx2;
  c.beginPath();c.moveTo(-28,-78);c.lineTo(-16,-74);c.lineTo(-27,-70);c.closePath();c.fill();
  c.beginPath();c.moveTo(28,-78);c.lineTo(16,-74);c.lineTo(27,-70);c.closePath();c.fill();
  c.globalAlpha=.25;c.strokeStyle=fx2;c.lineWidth=2.2;c.lineCap='round';
  for(let k=0;k<3;k++){const sx=-30+k*30;c.beginPath();c.moveTo(sx,-52);c.quadraticCurveTo(sx+10,-44,sx+18,-32);c.stroke();}
 }
 c.restore();
}

/* ---------- 2) 身前层（躯干护甲之后）：胸前徽记 / 葫芦 / 爪焰 ---------- */
function myLookOverPlus(c,f,pal,nx,ny,hx,hy,hcx,hcy,fHand,bHand,t,simple,fem,look,K,active){
 if(look==='spear'&&isTianceChar(f&&f.CH)){myTianceOver(c,f,pal,hx,hy,nx,ny,hcx,hcy,t,simple);return;}
 if(!myIsMythicLook(look))return;
 const fx=pal.fx||'#ffc23f',fx2=pal.fx2||'#fff2c8',trim=pal.trim||'#ffd166',sw=Math.sin(t*.1);
 c.save();
 if(look==='jadedragon'){
  /* 腰间酒葫芦（随步伐轻摆） */
  const gx=hx-15,gy=hy-6,sw2=Math.sin(t*.14)*3;
  c.save();c.translate(gx,gy);c.rotate(-.25+sw2*.03);
  c.strokeStyle=pal.trim||'#ffe9a8';c.lineWidth=1.4;c.beginPath();c.moveTo(0,-14);c.quadraticCurveTo(3,-18,8,-19);c.stroke();
  const gg=c.createLinearGradient(-7,0,7,0);gg.addColorStop(0,'#9a6a10');gg.addColorStop(.5,'#ffd166');gg.addColorStop(1,'#a87a1a');
  c.fillStyle=gg;c.beginPath();c.arc(0,0,6.4,0,Math.PI*2);c.fill();
  c.beginPath();c.arc(0,-7.6,3.8,0,Math.PI*2);c.fill();
  c.strokeStyle='#7a4a08';c.lineWidth=1.1;c.beginPath();c.moveTo(-6,0);c.quadraticCurveTo(0,2.2,6,0);c.stroke();
  c.fillStyle='#c8102e';c.beginPath();c.arc(0,-11,1.3,0,Math.PI*2);c.fill();
  if(!simple)wlGlow(c,0,-2,14,fx,.26);
  c.restore();
 }else if(look==='dragonclaw'){
  /* 双拳苍炎 + 胸口龙徽光晕 */
  if(!simple&&active){for(const h of [fHand,bHand]){if(!h)continue;c.save();c.globalCompositeOperation='lighter';
   const gr=c.createRadialGradient(h[0],h[1],1,h[0],h[1],16);gr.addColorStop(0,wlRGBA(fx2,.7));gr.addColorStop(.5,wlRGBA(fx,.4));gr.addColorStop(1,'rgba(0,0,0,0)');
   c.fillStyle=gr;c.beginPath();c.arc(h[0],h[1],16,0,Math.PI*2);c.fill();c.restore();}}
  if(!simple){c.globalCompositeOperation='lighter';wlGlow(c,nx+3,ny+16,11,fx,.16+.06*sw);}
 }else if(look==='greatsword'){
  if(!simple){c.globalCompositeOperation='lighter';wlGlow(c,nx+3,ny+17,12,fx2,.13+.05*sw);
   c.globalAlpha=.5;c.fillStyle=trim;c.beginPath();c.moveTo(nx+3,ny+13);c.lineTo(nx+5.5,ny+17);c.lineTo(nx+3,ny+21);c.lineTo(nx+.5,ny+17);c.closePath();c.fill();}
 }else if(look==='divine'){
  if(!simple){c.globalCompositeOperation='lighter';
   for(let k=0;k<3;k++){const a=t*.06+k*2.094,px=nx+Math.cos(a)*26,py=ny+8+Math.sin(a)*7;
    wlGlow(c,px,py,5,k%2?fx:fx2,.5);
    c.globalAlpha=.6;c.fillStyle=k%2?fx2:fx;c.beginPath();c.moveTo(px,py-3);c.lineTo(px+3,py+1);c.lineTo(px,py+3);c.lineTo(px-3,py+1);c.closePath();c.fill();}}
 }else if(look==='tigerfist'){
  if(!simple&&active&&fHand){c.save();c.globalCompositeOperation='lighter';
   for(let k=0;k<3;k++){const a=-.5+k*.4;c.globalAlpha=.5;c.strokeStyle=k%2?fx2:fx;c.lineWidth=2;c.lineCap='round';
    c.beginPath();c.moveTo(fHand[0]+Math.cos(a)*4,fHand[1]+Math.sin(a)*4);c.lineTo(fHand[0]+Math.cos(a)*17,fHand[1]+Math.sin(a)*17);c.stroke();}
   c.restore();}
 }
 c.restore();
}

/* ---------- 3) 武器辉光（武器绘制之后，角色局部坐标） ---------- */
function myWeaponPlus(c,f,pal,fHand,t,glow,simple){
 if(f&&f.CH&&isTianceChar(f.CH)){myTianceWeapon(c,f,pal,fHand,t,glow,simple);return;}
 const w=f.CH.weapon;if(!myIsMythicLook(w))return;
 const fx=pal.fx||'#ffc23f',fx2=pal.fx2||'#fff2c8',m=pal.metal||pal.trim||'#ffd166';
 c.save();c.globalCompositeOperation='lighter';
 if(w==='greatsword'&&fHand){
  const [wx,wy]=fHand,pulse=.5+.5*Math.sin(t*.16);
  /* 剑柄处的圣光十字星 + 环绕剑环 */
  wlGlow(c,wx,wy-34,30,fx2,.12+pulse*.08);
  c.globalAlpha=.5+pulse*.25;c.strokeStyle=fx2;c.lineWidth=1.3;
  c.beginPath();c.arc(wx,wy-34,21+pulse*3,t*.08,t*.08+1.3);c.stroke();
  c.beginPath();c.arc(wx,wy-34,21+pulse*3,t*.08+Math.PI,t*.08+Math.PI+1.3);c.stroke();
 }else if(w==='dragonclaw'&&fHand){
  const [wx,wy]=fHand;wlGlow(c,wx,wy,14,fx,.22);
  if(glow){c.globalAlpha=.55;c.strokeStyle=fx2;c.lineWidth=1.6;c.lineCap='round';
   for(let k=-1;k<=1;k++){c.beginPath();c.moveTo(wx+4,wy+k*4);c.quadraticCurveTo(wx+14,wy+k*5,wx+22,wy+k*7);c.stroke();}}
 }else if(w==='divine'&&fHand){
  const [wx,wy]=fHand;wlGlow(c,wx,wy-6,22,fx2,.2);
  c.globalAlpha=.42;c.strokeStyle=fx;c.lineWidth=1.1;
  for(let k=0;k<4;k++){const a=t*.11+k*Math.PI/2;c.beginPath();c.moveTo(wx+Math.cos(a)*26,wy-6+Math.sin(a)*26);c.lineTo(wx+Math.cos(a)*33,wy-6+Math.sin(a)*33);c.stroke();}
 }
 c.restore();
}

/* ---------- 4) 场景挂载：地面/背景元素（世界坐标） ---------- */
function mySceneBack(c,f,gy){
 if(f&&f.CH&&isTianceChar(f.CH)){myTianceSceneBack(c,f,gy);return;}
 const w=f.CH&&f.CH.weapon;if(!MY_W.includes(w)||f.state==='ko'||f.burnout)return;
 const pal=f.pal,fx=pal.fx||'#ffc23f',fx2=pal.fx2||'#fff2c8',t=f.animT,s=f.CH.scale*(f.pscale||1);
 c.save();c.translate(f.x,gy+f.y);c.globalCompositeOperation='lighter';
 if(w==='divine'){
  /* 神域：脚下双层圣环 + 背后十二芒神轮 */
  c.globalAlpha=.36;c.strokeStyle=fx;c.lineWidth=2;c.beginPath();c.ellipse(0,-2,52*s,14*s,0,0,Math.PI*2);c.stroke();
  c.globalAlpha=.24;c.strokeStyle=fx2;c.lineWidth=1.4;c.beginPath();c.ellipse(0,-2,64*s,18*s,0,0,Math.PI*2);c.stroke();
  c.save();c.translate(0,-132*s);
  for(let k=0;k<12;k++){const a=t*.02+k*Math.PI/6;c.globalAlpha=.14;c.strokeStyle=k%2?fx:fx2;c.lineWidth=2.4;
   c.beginPath();c.moveTo(Math.cos(a)*58*s,Math.sin(a)*58*s);c.lineTo(Math.cos(a)*(74*s),Math.sin(a)*(74*s));c.stroke();}
  c.restore();
 }else if(w==='dragonclaw'){
  c.globalAlpha=.3;c.strokeStyle=fx;c.lineWidth=2.2;c.beginPath();c.ellipse(0,-2,50*s,13*s,0,0,Math.PI*2);c.stroke();
  c.globalAlpha=.2;c.strokeStyle=fx2;c.lineWidth=1.3;c.beginPath();c.ellipse(0,-2,62*s,17*s,0,0,Math.PI*2);c.stroke();
 }else if(w==='greatsword'){
  c.globalAlpha=.3;c.strokeStyle=fx2;c.lineWidth=1.8;c.beginPath();c.ellipse(0,-2,52*s,14*s,0,0,Math.PI*2);c.stroke();
  for(let k=0;k<4;k++){const a=t*.03+k*Math.PI/2,px=Math.cos(a)*46*s,py=-6+Math.sin(a)*12*s;
   c.globalAlpha=.42;c.fillStyle=pal.metal||'#fff';c.beginPath();c.moveTo(px,py-9*s);c.lineTo(px+2.4*s,py);c.lineTo(px,py+7*s);c.lineTo(px-2.4*s,py);c.closePath();c.fill();}
 }else if(w==='jadedragon'){
  c.globalAlpha=.28;c.strokeStyle=fx;c.lineWidth=2;c.beginPath();c.ellipse(0,-2,46*s,12*s,0,0,Math.PI*2);c.stroke();
  if(typeof wlDrawDragon==='function')wlDrawDragon(c,-f.facing*16*s,-92*s,170*s,.78*s,t*.06,fx,fx2,.24,f.facing,{amp:.85,thick:8,noGlow:true});
 }else if(w==='tigerfist'){
  c.globalAlpha=.3;c.strokeStyle=fx;c.lineWidth=2;c.beginPath();c.ellipse(0,-2,50*s,13*s,0,0,Math.PI*2);c.stroke();
  if(f.mountT>0){c.globalAlpha=.3;c.strokeStyle=fx2;c.lineWidth=1.6;c.beginPath();c.ellipse(0,-2,72*s,19*s,0,0,Math.PI*2);c.stroke();}
 }
 c.restore();
}
function mySceneFront(c,f,gy){
 if(f&&f.CH&&isTianceChar(f.CH)){myTianceSceneFront(c,f,gy);return;}
 const w=f.CH&&f.CH.weapon;if(!MY_W.includes(w)||f.state==='ko'||f.burnout)return;
 const pal=f.pal,fx=pal.fx||'#ffc23f',fx2=pal.fx2||'#fff2c8',t=f.animT,s=f.CH.scale*(f.pscale||1);
 c.save();c.translate(f.x,gy+f.y);c.globalCompositeOperation='lighter';
 /* 环绕光尘：每种武器不同形态 */
 const seed=({dragonclaw:0,greatsword:1,divine:2,jadedragon:3,tigerfist:4})[w];
 for(let k=0;k<4;k++){
  const p=((t*.012+k*.25+seed*.13)%1),a=k*1.57+seed+t*.03;
  const px=Math.cos(a)*(30+p*14)*s,py=-20-p*100*s+Math.sin(a)*8*s;
  c.globalAlpha=(1-p)*.5;
  c.fillStyle=k%2?fx:fx2;
  if(w==='greatsword'||w==='divine'){ /* 光羽 */ c.save();c.translate(px,py);c.rotate(a*2);c.beginPath();c.ellipse(0,0,4.2*s,1.4*s,0,0,Math.PI*2);c.fill();c.restore();}
  else if(w==='jadedragon'){ c.save();c.translate(px,py);c.rotate(a);c.beginPath();c.ellipse(0,0,3.2*s,1.8*s,0,0,Math.PI*2);c.fill();c.restore();}
  else if(w==='tigerfist'){ c.beginPath();c.moveTo(px,py-3.2*s);c.lineTo(px+2.6*s,py);c.lineTo(px,py+3.2*s);c.lineTo(px-2.6*s,py);c.closePath();c.fill();}
  else { c.beginPath();c.arc(px,py,2.4*s*(1-p*.4),0,Math.PI*2);c.fill();}
 }
 c.restore();
}

/* ---------- 5) 逐帧氛围粒子（在引擎 updateFx 内调用） ---------- */
function myP(o){if(typeof SFFX!=='undefined'&&SFFX.addP)SFFX.addP(o);}
function myRnd(a,b){return (typeof SFFX!=='undefined'&&SFFX.rnd)?SFFX.rnd(a,b):(a+Math.random()*(b-a));}
function _myGround(){return (typeof SFFX!=='undefined'&&SFFX.GROUND!==undefined)?SFFX.GROUND:480;}
function myUpdateFighter(f){
 if(f&&f.CH&&isTianceChar(f.CH)){myTianceUpdate(f);return;}
 if(!f||!f.CH||_myPhase()!=='fight'||f.state==='ko'||f.burnout)return;
 const w=f.CH.weapon;if(!MY_W.includes(w))return;
 const fx=f.pal.fx||'#ffc23f',fx2=f.pal.fx2||'#fff2c8';
 /* 圣白龙皇等浅色皮肤下仍保持高可读性：以 fx/fx2 为主色 */
 if(w==='divine'){
  if(_myFrame()%7===0)myP({type:'pstar',x:f.x+myRnd(-44,44),y:_myGround()+f.y-myRnd(4,150),vx:myRnd(-.3,.3),vy:myRnd(-1.3,-.4),life:26,max:26,size:myRnd(2.2,4.6),col:_myFrame()%28?fx2:fx});
  if(_myFrame()%46===0)myP({type:'ring',x:f.x,y:_myGround()+f.y-92,life:16,max:16,size:56,col:fx2});
 }else if(w==='dragonclaw'){
  if(_myFrame()%6===0)myP({type:'flame',x:f.x+myRnd(-26,26),y:_myGround()+f.y-myRnd(10,120),vx:myRnd(-.4,.4),vy:myRnd(-2.2,-.8),life:18,max:18,size:myRnd(4,8),col:_myFrame()%18?fx:fx2});
  if(_myFrame()%40===0)myP({type:'ember',x:f.x-f.facing*20,y:_myGround()-12,vx:-f.facing*.6,vy:myRnd(-2.4,-1.2),life:24,max:24,size:2.6,col:'#ffe066'});
 }else if(w==='greatsword'){
  if(_myFrame()%7===0)myP({type:'pstar',x:f.x+myRnd(-42,42),y:_myGround()+f.y-myRnd(10,140),vx:myRnd(-.3,.3),vy:myRnd(-1.1,-.3),life:26,max:26,size:myRnd(2.2,4.2),col:_myFrame()%21?fx2:fx});
  if(_myFrame()%54===0)myP({type:'streak',x:f.x+myRnd(-30,30),y:_myGround()-90,vx:0,vy:myRnd(2.4,3.6),len:16,col:fx2,life:12,max:12});
 }else if(w==='jadedragon'){
  if(_myFrame()%8===0)myP({type:'flame',x:f.x+myRnd(-24,24),y:_myGround()+f.y-myRnd(10,110),vx:myRnd(-.5,.5),vy:myRnd(-1.8,-.6),life:18,max:18,size:myRnd(4,8),col:_myFrame()%24?fx:fx2});
  if(_myFrame()%22===0)myP({type:'petal',x:f.x+myRnd(-34,34),y:_myGround()-40-myRnd(0,60),vx:myRnd(-.5,.5),vy:myRnd(-.8,-.2),rot:myRnd(0,6),vr:.08,life:30,max:30,size:myRnd(2,3.4),col:fx2});
 }else if(w==='tigerfist'){
  if(_myFrame()%7===0)myP({type:'spark',x:f.x+myRnd(-30,30),y:_myGround()+f.y-myRnd(14,110),vx:myRnd(-1.2,1.2),vy:myRnd(-1.4,-.2),life:12,max:12,size:myRnd(1.4,2.4),col:_myFrame()%21?fx:fx2,grav:.04});
  if(f.mountT>0&&_myFrame()%10===0)myP({type:'streak',x:f.x-f.facing*26,y:_myGround()-60-myRnd(0,40),vx:-f.facing*myRnd(2,3.6),vy:myRnd(-.6,.6),len:18,col:fx2,life:11,max:11});
 }
}

/* ---------- 6) 专属弹道升级：在通用形状绘制之前接管 ---------- */
function myProj(c,p,t){
 if(isTianceProj(p))return myTianceProj(c,p,t);
 const k=p.kit;if(!MY_W.includes(k))return false;
 const r=p.r,col=p.col||'#ffc23f',col2=p.col2||'#fff2c8',big=!!p.ex;
 c.save();c.globalCompositeOperation='lighter';
 if(k==='dragonclaw'&&p.shape==='dragon'){
  /* 苍炎龙首：金红龙头 + 炎鬃拖尾 */
  for(let i=1;i<=5;i++){c.globalAlpha=.34*(1-i/6);c.strokeStyle=i%2?col2:col;c.lineWidth=r*.42*(1-i*.12);c.lineCap='round';
   c.beginPath();c.moveTo(-r*.7-i*r*.42,Math.sin(t*.4-i*1.1)*r*.4);c.lineTo(-r*1.25-i*r*.42,Math.sin(t*.4-i*1.1-.5)*r*.55);c.stroke();}
  c.globalAlpha=1;const hr=r*1.02;
  c.strokeStyle=col2;c.lineWidth=Math.max(1.6,hr*.19);c.lineCap='round';
  c.beginPath();c.moveTo(hr*.1,-hr*.62);c.quadraticCurveTo(-hr*.3,-hr*1.42,-hr*.95,-hr*1.5);c.stroke();
  c.beginPath();c.moveTo(hr*.62,-hr*.7);c.quadraticCurveTo(hr*.5,-hr*1.4,hr*.05,-hr*1.68);c.stroke();
  const hg=c.createLinearGradient(0,-hr,0,hr);hg.addColorStop(0,col2);hg.addColorStop(.45,col);hg.addColorStop(1,'#c2260a');
  c.fillStyle=hg;c.beginPath();c.moveTo(-hr*.95,-hr*.46);c.quadraticCurveTo(hr*.2,-hr*1.12,hr*1.15,-hr*.46);
  c.quadraticCurveTo(hr*1.9,-hr*.28,hr*2.2,hr*.06);c.quadraticCurveTo(hr*1.86,hr*.36,hr*1.36,hr*.3);
  c.lineTo(hr*.96,hr*.64);c.quadraticCurveTo(hr*.3,hr*.92,-hr*.4,hr*.7);c.quadraticCurveTo(-hr,hr*.4,-hr*.95,-hr*.46);c.closePath();c.fill();
  c.fillStyle='rgba(70,16,10,.75)';c.beginPath();c.moveTo(hr*1.1,hr*.28);c.lineTo(hr*2.05,hr*.1);c.lineTo(hr*1.4,hr*.56);c.closePath();c.fill();
  c.fillStyle='#fff8e0';c.beginPath();c.ellipse(hr*.74,-hr*.3,hr*.2,hr*.12,-.2,0,Math.PI*2);c.fill();
  c.fillStyle='#5a1408';c.beginPath();c.arc(hr*.8,-hr*.3,hr*.07,0,Math.PI*2);c.fill();
  c.strokeStyle=wlRGBA(col2,.9);c.lineWidth=Math.max(1.1,hr*.1);
  c.beginPath();c.moveTo(hr*2.0,hr*.12);c.bezierCurveTo(hr*2.7,-hr*.3,hr*2.9,hr*.6,hr*3.4,hr*.25+Math.sin(t*.5)*hr*.2);c.stroke();
  if(big){c.globalAlpha=.8;c.strokeStyle=col2;c.lineWidth=2.2;c.beginPath();c.arc(-hr*.3,0,hr*1.5,-1.1,1.1);c.stroke();}
  c.restore();return true;
 }
 if(k==='greatsword'&&p.shape==='greatwave'){
  /* 真龙剑气：白银月牙剑气 + 龙鳞刻纹 */
  c.globalAlpha=.9;const R=r*1.9;
  c.fillStyle=col2;c.beginPath();c.arc(-r*.2,0,R,-1.25,1.25);c.arc(-r*.2-r*.62,0,R- r*.62,1.25,-1.25,true);c.closePath();c.fill();
  c.fillStyle=col;c.beginPath();c.arc(-r*.2,0,R- r*.2,-1.15,1.15);c.arc(-r*.2-r*.56,0,R-r*.86,1.15,-1.15,true);c.closePath();c.fill();
  c.strokeStyle='#fff';c.lineWidth=2;c.globalAlpha=.75;c.beginPath();c.arc(-r*.2,0,R-1,-1.2,1.2);c.stroke();
  for(let i=-2;i<=2;i++){const a=i*.42;c.globalAlpha=.5;c.strokeStyle=col2;c.lineWidth=1.4;c.beginPath();c.moveTo(-r*.2+Math.cos(a)*R*.55,Math.sin(a)*R*.55);c.lineTo(-r*.2+Math.cos(a)*R*.9,Math.sin(a)*R*.9);c.stroke();}
  c.globalAlpha=.4;c.strokeStyle=col2;c.lineWidth=1.6;c.beginPath();c.arc(-r*.6,0,R*1.08,-1.0,1.0);c.stroke();
  c.restore();return true;
 }
 if(k==='greatsword'&&p.shape==='gsword'){
  /* 圣剑：白金光刃旋转 + 拖尾光环 */
  c.translate(0,0);c.rotate(t*.5);
  for(let i=1;i<=3;i++){c.globalAlpha=.22*(1-i/4);c.strokeStyle=col2;c.lineWidth=r*.2;c.beginPath();c.arc(0,0,r*1.25+i*5,-1.2,.6-i*.2);c.stroke();}
  c.globalAlpha=1;
  const gl=c.createLinearGradient(-r*1.8,0,r*1.8,0);gl.addColorStop(0,'#fff8e0');gl.addColorStop(.5,col2);gl.addColorStop(1,col);
  c.fillStyle=gl;c.beginPath();c.moveTo(r*1.9,0);c.lineTo(r*.5,-r*.34);c.lineTo(-r*.5,-r*.2);c.lineTo(-r*.5,r*.2);c.lineTo(r*.5,r*.34);c.closePath();c.fill();
  c.fillStyle=col2;c.fillRect(-r*.5-r*.16,-r*.72,r*.18,r*1.44);
  c.fillStyle=col;c.fillRect(-r*.5-r*.35,-r*.2,r*.28,r*.4);
  c.strokeStyle='#fff';c.lineWidth=1.6;c.globalAlpha=.8;c.beginPath();c.moveTo(r*.4,0);c.lineTo(r*1.7,0);c.stroke();
  c.restore();return true;
 }
 if(k==='divine'&&p.shape==='divine'){
  /* 神威日轮：光核 + 旋转圣环 + 神羽 */
  for(let i=1;i<=3;i++){c.globalAlpha=.26/i;c.fillStyle=i%2?col2:col;c.beginPath();c.arc(0,0,r*(1.1+i*.32),0,Math.PI*2);c.fill();}
  c.globalAlpha=.9;c.strokeStyle=col2;c.lineWidth=2;c.beginPath();c.arc(0,0,r*1.35,t*.09,t*.09+4.4);c.stroke();
  c.globalAlpha=.6;c.strokeStyle=col;c.lineWidth=1.4;for(let i=0;i<8;i++){const a=t*.07+i*Math.PI/4;c.beginPath();c.moveTo(Math.cos(a)*r*1.45,Math.sin(a)*r*1.45);c.lineTo(Math.cos(a)*r*1.95,Math.sin(a)*r*1.95);c.stroke();}
  const cg=c.createRadialGradient(0,0,1,0,0,r*1.05);cg.addColorStop(0,'#ffffff');cg.addColorStop(.35,col2);cg.addColorStop(1, 'rgba(255,255,255,0)');
  c.globalAlpha=1;c.fillStyle=cg;c.beginPath();c.arc(0,0,r*1.05,0,Math.PI*2);c.fill();
  c.fillStyle='#fff';c.beginPath();c.moveTo(r*.5,0);c.lineTo(0,-r*.34);c.lineTo(-r*.62,0);c.lineTo(0,r*.34);c.closePath();c.fill();
  c.fillStyle=col;c.beginPath();c.arc(0,0,r*.16,0,Math.PI*2);c.fill();
  c.restore();return true;
 }
 if(k==='jadedragon'&&(p.shape==='wave'||p.shape==='blade'||p.shape==='dragon')){
  /* 醉龙气劲：碧玉龙形波 + 酒滴 */
  const R=r*(p.shape==='wave'?1.9:1.4);
  for(let i=1;i<=3;i++){c.globalAlpha=.3/i;c.strokeStyle=i%2?col:col2;c.lineWidth=r*.44*(1-i*.15);c.lineCap='round';c.beginPath();c.arc(-r*.5-i*4,0,R-i*r*.34,-1.1,1.1);c.stroke();}
  c.globalAlpha=.95;c.fillStyle=col2;c.beginPath();c.arc(-r*.2,0,R*.72,-1.05,1.05);c.arc(-r*.2-r*.5,0,R*.72-r*.46,1.05,-1.05,true);c.closePath();c.fill();
  c.fillStyle=col;c.beginPath();c.arc(-r*.2-r*.08,0,R*.44,-.95,.95);c.arc(-r*.2-r*.4,0,R*.44-r*.32,.95,-.95,true);c.closePath();c.fill();
  /* 龙须火焰尾 */
  c.strokeStyle=col2;c.lineWidth=Math.max(1.2,r*.11);c.lineCap='round';
  c.beginPath();c.moveTo(-r*.7,-r*.5);c.bezierCurveTo(-r*1.6,-r*.9,-r*2.2,Math.sin(t*.4)*r*.5,-r*2.9,Math.sin(t*.4+.6)*r*.4);c.stroke();
  c.beginPath();c.moveTo(-r*.7,r*.5);c.bezierCurveTo(-r*1.6,r*.9,-r*2.2,Math.cos(t*.4)*r*.5,-r*2.9,Math.cos(t*.4+.6)*r*.4);c.stroke();
  for(let i=0;i<3;i++){const dx=-r*(1.0+i*.5),dy=Math.sin(t*.5+i*1.7)*r*.6;c.globalAlpha=.6;c.fillStyle=col;c.beginPath();c.arc(dx,dy,r*.13,0,Math.PI*2);c.fill();}
  c.restore();return true;
 }
 if(k==='tigerfist'&&(p.shape==='wave'||p.shape==='blade')){
  /* 白虎爪劲：三道白银爪痕 + 冲击环 */
  const R=r*(p.shape==='wave'?1.8:1.5);
  c.globalAlpha=.4;c.strokeStyle=col2;c.lineWidth=2;c.beginPath();c.arc(-r*.4,0,R*.95,-1.2,1.2);c.stroke();
  c.globalAlpha=.9;
  for(let i=-1;i<=1;i++){const yy=i*r*.42;c.fillStyle=i===0?'#ffffff':col2;c.beginPath();c.moveTo(R*.9,yy-r*.2);c.quadraticCurveTo(R*.2,yy-r*.06,-R*.5,yy+r*.02);c.quadraticCurveTo(R*.2,yy+r*.08,R*.9,yy+r*.2);c.closePath();c.fill();}
  c.fillStyle=col;c.globalAlpha=.8;c.beginPath();c.moveTo(R*.5,0);c.lineTo(0,-r*.24);c.lineTo(-R*.3,0);c.lineTo(0,r*.24);c.closePath();c.fill();
  c.strokeStyle=col2;c.lineWidth=1.6;c.globalAlpha=.55;c.lineCap='round';
  c.beginPath();c.moveTo(-R*.7,-r*.7);c.lineTo(-R*1.3,-r*.95);c.moveTo(-R*.7,r*.7);c.lineTo(-R*1.3,r*.95);c.stroke();
  c.restore();return true;
 }
 c.restore();return false;
}

/* ---------- 7) 奥义天幕升级（drawCinemaBackdrop 内调用） ---------- */
function mySuperBg(c,pal,k,dur,W,H,FONT,arch,att){
 if(att&&isTianceChar(att.CH)){myTianceSuperBg(c,pal,k,dur,W,H,FONT);return;}
 const w=att&&att.CH&&att.CH.weapon;if(!MY_W.includes(w))return;
 const fx=pal.fx||'#ffc23f',fx2=pal.fx2||'#fff2c8',trim=pal.trim||'#ffd166';
 const fade=Math.min(wlClamp(k/10,0,1),wlClamp((dur-k)/12,0,1));
 const t=k;
 c.save();c.globalCompositeOperation='lighter';
 if(w==='dragonclaw'){
  /* 龙皇：巨型盘龙横贯 + 火柱林立 + 苍炎雨 */
  const gr=c.createLinearGradient(0,0,0,H);gr.addColorStop(0,'rgba(60,10,4,.5)');gr.addColorStop(.55,'rgba(30,6,4,.2)');gr.addColorStop(1,'rgba(60,14,4,.45)');
  c.fillStyle=gr;c.globalAlpha=fade*.8;c.fillRect(0,0,W,H);
  if(typeof wlDrawDragon==='function'){wlDrawDragon(c,W*.5,H*.42+t*.3,W*.62,H*.34,t*.045,fx2,fx,fade*.62,1,{amp:1.05,thick:11});wlDrawDragon(c,W*.42,H*.6-t*.2,W*.44,H*.26,-t*.05+2.4,fx,fx2,fade*.4,-1,{amp:.9,thick:10,noGlow:true});}
  for(let i=0;i<6;i++){const x=W*(.1+i*.16),hh=H*(.22+.1*Math.sin(i*1.7+t*.06));c.globalAlpha=fade*(.2+.12*Math.abs(Math.sin(i+t*.08)));const pg=c.createLinearGradient(0,H,0,H-hh);pg.addColorStop(0,wlRGBA(fx,.8));pg.addColorStop(1,'rgba(255,120,40,0)');c.fillStyle=pg;c.fillRect(x,H-hh,W*.035,hh);}
  c.globalAlpha=fade*.4;c.fillStyle=fx2;c.font='900 '+Math.round(H*.46)+'px '+FONT;c.textAlign='center';c.fillText('龍',W*.14,H*.8);
 }else if(w==='greatsword'){
  /* 剑皇：万剑朝宗（自天而落的剑光）+ 白云剑环 */
  const gr=c.createLinearGradient(0,0,0,H);gr.addColorStop(0,'rgba(240,244,255,.2)');gr.addColorStop(.5,'rgba(40,50,90,.2)');gr.addColorStop(1,'rgba(10,14,36,.4)');
  c.fillStyle=gr;c.globalAlpha=fade*.85;c.fillRect(0,0,W,H);
  for(let i=0;i<18;i++){const x=(i*67+((i*37)%53))%W,ph=((t*.012+i*.11)%1),y=ph*H*1.1-30,x2=x+H*.12,len=H*.16*(.6+((i*13)%10)/14);
   c.globalAlpha=fade*.5*Math.sin(Math.min(1,ph*1.4)*Math.PI);
   const sg=c.createLinearGradient(x,y,x2,y+len);sg.addColorStop(0,'rgba(255,255,255,0)');sg.addColorStop(.5,fx2);sg.addColorStop(1,wlRGBA(fx,.8));
   c.strokeStyle=sg;c.lineWidth=3.2;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.lineTo(x2,y+len);c.stroke();}
  if(typeof wlDrawDragon==='function')wlDrawDragon(c,W*.5,H*.5+t*.25,W*.58,H*.3,t*.04,fx2,fx,fade*.5,1,{amp:.95,thick:10,noGlow:true});
  c.globalAlpha=fade*.36;c.strokeStyle=fx2;c.lineWidth=2;for(let i=1;i<=3;i++)c.strokeRect(W*.5-i*W*.12,H*.12-i*H*.05,i*W*.24,i*H*.1);
 }else if(w==='divine'){
  /* 神化：天穹神座光轮（十二翼环 + 万象星盘） */
  const gr=c.createRadialGradient(W/2,H*.46,20,W/2,H*.5,H*.9);gr.addColorStop(0,'rgba(255,240,200,.32)');gr.addColorStop(.4,wlRGBA(fx,.2));gr.addColorStop(1,'rgba(6,4,20,.5)');
  c.fillStyle=gr;c.globalAlpha=fade*.9;c.fillRect(0,0,W,H);
  const cx=W*.5,cy=H*.46;
  for(let ring=0;ring<3;ring++){const rr=150+ring*86+Math.sin(t*.05+ring)*5;c.globalAlpha=fade*.34;c.strokeStyle=ring%2?fx2:fx;c.lineWidth=2.4-ring*.4;
   c.beginPath();c.ellipse(cx,cy,rr*1.5,rr*.5,0,0,Math.PI*2);c.stroke();
   for(let i=0;i<12;i++){const a=t*(ring%2?-.015:.02)+i*Math.PI/6;c.globalAlpha=fade*.4;c.fillStyle=i%2?fx2:fx;c.beginPath();c.arc(cx+Math.cos(a)*rr*1.5,cy+Math.sin(a)*rr*.5,3.4+ring,0,Math.PI*2);c.fill();}}
  for(let i=0;i<10;i++){const y=H*(.1+i*.092)+Math.sin(t*.04+i)*6;c.globalAlpha=fade*.16;const lg=c.createLinearGradient(0,y,W,y);lg.addColorStop(0,'rgba(255,255,255,0)');lg.addColorStop(.5,fx2);lg.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=lg;c.fillRect(0,y,W,2);}
 }else if(w==='jadedragon'){
  /* 醉龙：酒海月轮 + 碧龙盘旋 + 漫天酒花 */
  const gr=c.createLinearGradient(0,0,0,H);gr.addColorStop(0,'rgba(8,40,32,.5)');gr.addColorStop(.55,'rgba(12,20,18,.25)');gr.addColorStop(1,'rgba(40,30,4,.4)');
  c.fillStyle=gr;c.globalAlpha=fade*.85;c.fillRect(0,0,W,H);
  c.globalAlpha=fade*.5;c.fillStyle=fx2;c.beginPath();c.arc(W*.78,H*.22,H*.1+Math.sin(t*.08)*4,0,Math.PI*2);c.fill();
  if(typeof wlDrawDragon==='function')wlDrawDragon(c,W*.46,H*.5+t*.3,W*.56,H*.3,t*.055,fx,fx2,fade*.56,1,{amp:1.02,thick:11});
  for(let i=0;i<26;i++){const x=(i*97+t*3)%W,y=H-((i*61+t*1.6)%(H+40));c.globalAlpha=fade*(.2+.3*Math.abs(Math.sin(i*1.9+t*.06)));c.fillStyle=i%3?fx2:fx;c.beginPath();c.ellipse(x,y,4+(i%3),2.4+(i%2),i,0,Math.PI*2);c.fill();}
 }else if(w==='tigerfist'){
  /* 虎尊：苍穹白虎虚影 + 巨爪裂空 */
  const gr=c.createRadialGradient(W*.5,H*.42,30,W*.5,H*.5,H*.95);gr.addColorStop(0,'rgba(255,250,230,.26)');gr.addColorStop(.45,wlRGBA(fx,.16));gr.addColorStop(1,'rgba(20,10,24,.5)');
  c.fillStyle=gr;c.globalAlpha=fade*.9;c.fillRect(0,0,W,H);
  const cx=W*.5,cy=H*.42;
  c.globalAlpha=fade*.3;c.strokeStyle=fx2;c.lineWidth=2.4;
  c.beginPath();c.ellipse(cx,cy,W*.2+Math.sin(t*.07)*6,H*.15,0,0,Math.PI*2);c.stroke();
  /* 虎目双焰 */
  for(const sd of [-1,1]){c.globalAlpha=fade*(.5+.2*Math.sin(t*.15+sd));c.fillStyle=sd<0?fx2:fx;c.beginPath();c.moveTo(cx+sd*W*.075,cy-H*.02);c.lineTo(cx+sd*W*.115,cy-H*.045);c.lineTo(cx+sd*W*.1,cy+H*.005);c.closePath();c.fill();}
  /* 裂空爪痕 */
  for(let i=0;i<3;i++){const ox=(i-1)*W*.095;c.globalAlpha=fade*.5;const cg=c.createLinearGradient(cx+ox-W*.05,H*1.02,cx+ox+W*.12,H*.08);cg.addColorStop(0,'rgba(255,255,255,0)');cg.addColorStop(.5,i%2?fx2:'#ffffff');cg.addColorStop(1,'rgba(255,255,255,0)');
   c.strokeStyle=cg;c.lineWidth=W*.011;c.lineCap='round';c.beginPath();c.moveTo(cx+ox-W*.06,H);c.quadraticCurveTo(cx+ox+W*.01,H*.55,cx+ox+W*.12,H*.08);c.stroke();}
 }
 c.restore();
}


/* ============================================================
   VER 16 · 天可汗-李世民（传说级 · weapon:'spear' + CH.tiance）
   唐皇金冠龙颜 / 赤金大纛 / 明光铠护心镜 / 金枪气劲 / 万国来朝奥义天幕
   ============================================================ */
function isTianceChar(C){return !!(C&&(C.tiance||(typeof TIANCE_CHAR!=='undefined'&&C===TIANCE_CHAR)));}
function isTianceProj(p){return !!(p&&p.kit==='spear'&&typeof TIANCE_CHAR!=='undefined'&&typeof CHARS!=='undefined'&&CHARS[p.char]===TIANCE_CHAR);}
function myTianceHead(c,f,pal,hcx,hcy,nx,ny,t,simple){
 const hair=pal.hair||'#1c1410',fx=pal.fx||'#ffcc33',fx2=pal.fx2||'#fff2c8',metal=pal.metal||'#ffe9b0',trim=pal.trim||'#ffd166',red=pal.scarf||'#b3121f';
 const mv=f.move,shout=!!(mv&&(mv.special||mv.super)&&f.moveT>=Math.max(2,(mv.startup||0)-2)&&f.moveT<=(mv.startup||0)+(mv.active||0)+8);
 const skin=pal.arm||'#f0d0b0';
 /* 颈部 */
 c.save();c.fillStyle=wlShade(skin,.84);c.strokeStyle='rgba(84,40,26,.7)';c.lineWidth=1.05;c.lineJoin='round';
 c.beginPath();c.moveTo(nx-4.4,ny+1.8);c.lineTo(hcx-4.3,hcy+6.6);c.lineTo(hcx+4.8,hcy+6.6);c.lineTo(nx+4.5,ny+4.2);c.closePath();c.fill();c.stroke();c.restore();
 c.save();c.translate(hcx,hcy);c.scale(.9,.9);
 /* 背后发束 */
 c.fillStyle=hair;c.beginPath();c.moveTo(-6,-10);c.bezierCurveTo(-13,-9,-16,-1,-15,8);c.bezierCurveTo(-13,4,-11,2,-9,2);c.closePath();c.fill();
 /* 面部 */
 myFaceBase(c,f,pal,t,simple,shout,{mood:'angry',seed:3.1});
 /* 黑色束发 + 发髻 */
 c.fillStyle=hair;c.beginPath();c.moveTo(-9.6,-3.2);
 c.bezierCurveTo(-11.8,-8.6,-8.6,-14.4,-2.4,-15.6);
 c.bezierCurveTo(1.2,-16.4,6.8,-15.6,9.8,-11.8);
 c.bezierCurveTo(10.8,-9.6,10.6,-7.4,9.8,-5.4);
 c.bezierCurveTo(8.6,-7.6,6.2,-8.6,3.4,-8.4);
 c.bezierCurveTo(.6,-8.2,-2.2,-8.8,-4.6,-9.8);
 c.bezierCurveTo(-6.2,-8.2,-7.0,-5.8,-7.2,-3.0);c.bezierCurveTo(-8.2,-3.4,-9.0,-3.4,-9.6,-3.2);c.closePath();c.fill();
 /* 发髻 + 金簪 */
 c.beginPath();c.ellipse(-1.6,-17.2,4.2,3.6,-.1,0,Math.PI*2);c.fill();
 c.strokeStyle=trim;c.lineWidth=1.5;c.lineCap='round';c.beginPath();c.moveTo(-8.2,-17.4);c.lineTo(6.4,-16.6);c.stroke();
 c.fillStyle=fx2;c.beginPath();c.arc(6.6,-16.6,1.2,0,Math.PI*2);c.fill();
 /* 赤缨 */
 c.strokeStyle=red;c.lineWidth=1.8;c.beginPath();c.moveTo(-4.6,-18.2);c.quadraticCurveTo(-8.4,-21.4+Math.sin(t*.12)*1.2,-11.6,-18.6+Math.sin(t*.1)*1.6);c.stroke();
 /* 金冠（翼善冠）：额带 + 双翼 */
 c.fillStyle=metal;c.strokeStyle=wlShade(metal,.5);c.lineWidth=.7;
 c.beginPath();c.moveTo(-6.8,-9.8);c.quadraticCurveTo(.6,-13.4,8.8,-10.4);c.lineTo(8.4,-7.2);c.quadraticCurveTo(.6,-10.2,-6.4,-6.8);c.closePath();c.fill();c.stroke();
 c.fillStyle=trim;c.beginPath();c.moveTo(-3.6,-12.8);c.quadraticCurveTo(-9.6,-19.4,-13.2,-14.2);c.quadraticCurveTo(-9.4,-14.6,-5.0,-10.4);c.closePath();c.fill();
 c.beginPath();c.moveTo(.2,-13.4);c.quadraticCurveTo(.6,-20.4,5.6,-18.6);c.quadraticCurveTo(2.4,-16.8,2.6,-12.4);c.closePath();c.fill();
 c.fillStyle=fx2;c.beginPath();c.moveTo(6.2,-11.4);c.lineTo(7.6,-14.2);c.lineTo(9.0,-11.4);c.lineTo(7.6,-8.6);c.closePath();c.fill();
 if(!simple)wlGlow(c,7.6,-11.4,5.5,fx,.42);
 /* 帝王龙眉加粗 + 八字胡 + 颔下短髯 */
 c.fillStyle=hair;
 c.beginPath();c.moveTo(2.4,-4.5);c.quadraticCurveTo(6.6,-5.7,10.6,-3.7);c.quadraticCurveTo(10.4,-3.2,9.8,-3.25);c.quadraticCurveTo(6.6,-4.7,2.9,-3.95);c.closePath();c.fill();
 c.strokeStyle=hair;c.lineCap='round';c.lineWidth=1.5;
 c.beginPath();c.moveTo(7.6,6.0);c.quadraticCurveTo(10.4,5.8,11.4,6.6);c.stroke();
 c.beginPath();c.moveTo(7.6,6.0);c.quadraticCurveTo(6.6,8.4,5.2,9.8);c.lineWidth=1.2;c.stroke();
 c.fillStyle=hair;c.beginPath();c.moveTo(6.4,12.4);c.quadraticCurveTo(8.6,13.2,9.4,14.6);c.quadraticCurveTo(8.2,16.8,6.8,17.8);c.quadraticCurveTo(6.8,15.0,5.6,13.2);c.closePath();c.fill();
 if(!simple){c.strokeStyle=wlRGBA(fx,.5);c.lineWidth=.95;c.lineCap='round';c.beginPath();c.moveTo(1.4,2.8);c.lineTo(3.2,4.2);c.moveTo(2.6,2.3);c.lineTo(4.4,3.7);c.stroke();}
 c.restore();
 if(!simple&&(f.meter>=100||(f.tianceN||0)>=4))wlGlow(c,hcx+2,hcy-20,20,fx,.2);
 return true;
}
function myTianceBack(c,f,pal,t){
 const fx=pal.fx||'#ffcc33',fx2=pal.fx2||'#fff2c8',red=pal.scarf||'#b3121f',gold=pal.trim||'#ffd166';
 c.save();
 /* 日轮金环 */
 c.globalCompositeOperation='lighter';
 const sw=Math.sin(t*.05)*5;
 c.globalAlpha=.26;c.strokeStyle=fx;c.lineWidth=2.6;c.beginPath();c.arc(-6,-68,42,0,Math.PI*2);c.stroke();
 c.globalAlpha=.18;c.strokeStyle=fx2;c.lineWidth=1.4;c.beginPath();c.arc(-6,-68,50+sw*.4,0,Math.PI*2);c.stroke();
 for(let k=0;k<12;k++){const a=k*Math.PI/6+t*.012;c.globalAlpha=.2;c.strokeStyle=k%2?fx:fx2;c.lineWidth=1.6;c.beginPath();c.moveTo(-6+Math.cos(a)*54,-68+Math.sin(a)*54);c.lineTo(-6+Math.cos(a)*64,-68+Math.sin(a)*64);c.stroke();}
 c.globalCompositeOperation='source-over';
 /* 赤金大纛：旗杆 + 随风摆动的旗面 */
 const poleX=-30,poleTop=-156;
 c.globalAlpha=.95;
 /* 旗后两杆副旗 */
 for(const off of [[-44,-132,.85],[-18,-118,.9]]){
  c.strokeStyle=wlShade(red,.5);c.lineWidth=1.8;c.beginPath();c.moveTo(off[0],-2);c.lineTo(off[0],off[1]);c.stroke();
  c.fillStyle=red;c.globalAlpha=.78;c.beginPath();c.moveTo(off[0],off[1]);const w1=18*off[2];
  c.quadraticCurveTo(off[0]-w1,off[1]+8+Math.sin(t*.08+off[0])*4,off[0]-w1-4,off[1]+26);c.quadraticCurveTo(off[0]-w1*.4,off[1]+18,off[0],off[1]+24);c.closePath();c.fill();c.globalAlpha=.95;
 }
 /* 主旗杆 */
 c.strokeStyle='#3a2408';c.lineWidth=3.2;c.beginPath();c.moveTo(poleX,0);c.lineTo(poleX,poleTop);c.stroke();
 c.strokeStyle=gold;c.lineWidth=1.6;c.beginPath();c.moveTo(poleX,0);c.lineTo(poleX,poleTop);c.stroke();
 c.fillStyle=gold;c.beginPath();c.moveTo(poleX,poleTop-8);c.lineTo(poleX+3.4,poleTop-1);c.lineTo(poleX,poleTop+4);c.lineTo(poleX-3.4,poleTop-1);c.closePath();c.fill();
 /* 主旗面（赤底金边 + 金龙纹） */
 const w2=Math.sin(t*.07)*4;
 c.fillStyle=red;c.beginPath();c.moveTo(poleX,poleTop+4);
 c.bezierCurveTo(poleX-18,poleTop+2+w2,poleX-34,poleTop+10-w2,poleX-46,poleTop+8+w2*.6);
 c.bezierCurveTo(poleX-42,poleTop+26-w2*.5,poleX-44,poleTop+44+w2*.6,poleX-38,poleTop+62);
 c.bezierCurveTo(poleX-24,poleTop+58-w2*.5,poleX-12,poleTop+62+w2*.4,poleX,poleTop+56);c.closePath();c.fill();
 c.strokeStyle=gold;c.lineWidth=2;c.beginPath();c.moveTo(poleX,poleTop+4);c.bezierCurveTo(poleX-18,poleTop+2+w2,poleX-34,poleTop+10-w2,poleX-46,poleTop+8+w2*.6);c.stroke();
 c.globalAlpha=.9;c.strokeStyle=fx2;c.lineWidth=1.6;c.lineCap='round';
 c.beginPath();c.moveTo(poleX-12,poleTop+22);c.bezierCurveTo(poleX-22,poleTop+16,poleX-28,poleTop+28,poleX-20,poleTop+36);c.bezierCurveTo(poleX-14,poleTop+42,poleX-26,poleTop+46,poleX-32,poleTop+44);c.stroke();
 c.fillStyle=fx2;c.beginPath();c.arc(poleX-12,poleTop+22,1.8,0,Math.PI*2);c.fill();
 c.restore();
}
function myTianceOver(c,f,pal,hx,hy,nx,ny,hcx,hcy,t,simple){
 const fx=pal.fx||'#ffcc33',fx2=pal.fx2||'#fff2c8',gold=pal.metal||'#ffe9b0',red=pal.scarf||'#b3121f',sw=Math.sin(t*.1);
 c.save();
 /* 胸前明光镜（护心镜） */
 c.save();c.translate(nx+2,ny+18);
 const mg=c.createRadialGradient(-1.6,-1.8,.4,0,0,6.8);mg.addColorStop(0,'#fffbe8');mg.addColorStop(.45,gold);mg.addColorStop(1,wlShade(fx,.62));
 c.fillStyle=mg;c.beginPath();c.arc(0,0,6.4,0,Math.PI*2);c.fill();
 c.strokeStyle='#7a5410';c.lineWidth=1.1;c.stroke();
 c.strokeStyle=wlRGBA(fx2,.8);c.lineWidth=.8;c.beginPath();c.arc(0,0,4.2,0,Math.PI*2);c.stroke();
 if(!simple)wlGlow(c,0,0,11,fx,.24+.08*sw);
 c.restore();
 /* 肩甲金龙扣 */
 c.save();c.translate(nx+9,ny+5);
 c.fillStyle=gold;c.beginPath();c.moveTo(-6,2);c.quadraticCurveTo(0,-5,7,-1);c.quadraticCurveTo(3,3,-6,5);c.closePath();c.fill();
 c.strokeStyle=wlShade(gold,.5);c.lineWidth=.8;c.stroke();
 c.restore();
 /* 赤披风领口 */
 c.strokeStyle=red;c.lineWidth=3.6;c.lineCap='round';c.beginPath();c.moveTo(nx-7,ny+2);c.quadraticCurveTo(nx+2,ny+7,nx+10,ny+2);c.stroke();
 c.strokeStyle=gold;c.lineWidth=1.1;c.beginPath();c.moveTo(nx-7,ny+3.4);c.quadraticCurveTo(nx+2,ny+8.4,nx+10,ny+3.4);c.stroke();
 /* 军令满：环绕唐纹金环 */
 if(!simple&&((f.tianceN||0)>=4||f.tianceCharge)){
  c.globalCompositeOperation='lighter';c.globalAlpha=.5+.2*sw;c.strokeStyle=fx;c.lineWidth=1.6;
  c.beginPath();c.ellipse(nx+2,ny+18,22+sw*2,10,0,0,Math.PI*2);c.stroke();
  c.globalAlpha=1;c.globalCompositeOperation='source-over';
 }
 c.restore();
}
function myTianceWeapon(c,f,pal,fHand,t,glow,simple){
 if(!fHand)return;const fx=pal.fx||'#ffcc33',fx2=pal.fx2||'#fff2c8',[wx,wy]=fHand;
 c.save();c.globalCompositeOperation='lighter';
 const pulse=.5+.5*Math.sin(t*.15);
 wlGlow(c,wx,wy,15,fx,.2+pulse*.08);
 c.globalAlpha=.55;c.strokeStyle=fx2;c.lineWidth=1.4;c.lineCap='round';
 c.beginPath();c.arc(wx,wy,9,t*.1,t*.1+1.6);c.stroke();c.beginPath();c.arc(wx,wy,9,t*.1+Math.PI,t*.1+Math.PI+1.6);c.stroke();
 if((f.tianceN||0)>=4||f.tianceCharge){c.globalAlpha=.6;c.strokeStyle=fx;c.lineWidth=1.3;c.beginPath();c.arc(wx,wy-22,20+pulse*3,t*.08,t*.08+1.2);c.stroke();}
 c.restore();
}
function myTianceSceneBack(c,f,gy){
 if(f.state==='ko'||f.burnout)return;
 const pal=f.pal,fx=pal.fx||'#ffcc33',fx2=pal.fx2||'#fff2c8',gold=pal.trim||'#ffd166',t=f.animT,s=f.CH.scale*(f.pscale||1),n=f.tianceN||0;
 c.save();c.translate(f.x,gy+f.y);c.globalCompositeOperation='lighter';
 c.globalAlpha=.3;c.strokeStyle=fx;c.lineWidth=2;c.beginPath();c.ellipse(0,-2,50*s,13*s,0,0,Math.PI*2);c.stroke();
 c.globalAlpha=.2;c.strokeStyle=fx2;c.lineWidth=1.4;c.beginPath();c.ellipse(0,-2,62*s,17*s,0,0,Math.PI*2);c.stroke();
 c.globalCompositeOperation='source-over';
 /* 玄甲军阵：根据军令层数显示随行铁骑矛旗 */
 const cnt=Math.min(4,n);
 for(let k=0;k<cnt;k++){const ox=(-f.facing)*(38+k*16)*s,sw=(k%2?-1:1)*f.facing;
  c.globalAlpha=.6;c.strokeStyle='#2a1c12';c.lineWidth=2.2*s;c.beginPath();c.moveTo(ox,-2);c.lineTo(ox+sw*3,-56*s);c.stroke();
  c.strokeStyle=gold;c.lineWidth=1*s;c.beginPath();c.moveTo(ox,-2);c.lineTo(ox+sw*3,-56*s);c.stroke();
  c.fillStyle=fx2;c.beginPath();c.moveTo(ox+sw*3,-56*s);c.lineTo(ox+sw*5.4,-50*s);c.lineTo(ox+sw*2.6,-49*s);c.closePath();c.fill();
  c.fillStyle='#b3121f';c.globalAlpha=.7;c.beginPath();c.moveTo(ox+sw*2.6,-46*s);c.quadraticCurveTo(ox+sw*12,-42*s,ox+sw*14,-34*s);c.quadraticCurveTo(ox+sw*8,-36*s,ox+sw*2.6,-38*s);c.closePath();c.fill();
 }
 /* 冲锋瞬间：金色铁骑虚影 */
 if(f.tianceRush||f.tianceRushing){const dir=((typeof SFFX!=='undefined'&&SFFX.G&&SFFX.G.f&&SFFX.G.f[1-f.id]&&SFFX.G.f[1-f.id].x>=f.x)?1:-1);
  for(let k=0;k<7;k++){const yy=-12-k%4*16,off=((t*11+k*23)%74);c.globalAlpha=.4*(1-off/90);c.strokeStyle=k%2?fx:fx2;c.lineWidth=2.4*s;c.beginPath();c.moveTo(dir*off*s,yy*s);c.lineTo(dir*(off+30)*s,yy*s);c.stroke();}}
 c.restore();
}
function myTianceSceneFront(c,f,gy){
 if(f.state==='ko'||f.burnout)return;
 const pal=f.pal,fx=pal.fx||'#ffcc33',fx2=pal.fx2||'#fff2c8',t=f.animT,s=f.CH.scale*(f.pscale||1),n=f.tianceN||0;
 c.save();c.translate(f.x,gy+f.y);c.globalCompositeOperation='lighter';
 for(let k=0;k<4;k++){const p=((t*.012+k*.25)%1),a=k*1.57+t*.03;
  const px=Math.cos(a)*(32+p*14)*s,py=-22-p*104*s+Math.sin(a)*8*s;
  c.globalAlpha=(1-p)*.5;c.fillStyle=k%2?fx:fx2;
  if(k<n||n>=4||f.tianceCharge){c.save();c.translate(px,py);c.rotate(a*2);c.fillRect(-4*s,-1.2*s,8*s,2.4*s);c.restore();}
  else{c.beginPath();c.arc(px,py,2.2*s,0,Math.PI*2);c.fill();}
 }
 c.restore();
}
function myTianceUpdate(f){
 if(!f||!f.CH||_myPhase()!=='fight'||f.state==='ko'||f.burnout)return;
 const fx=f.pal.fx||'#ffcc33',fx2=f.pal.fx2||'#fff2c8',n=f.tianceN||0;
 if(_myFrame()%7===0)myP({type:'pstar',x:f.x+myRnd(-38,38),y:_myGround()+f.y-myRnd(8,120),vx:myRnd(-.3,.3),vy:myRnd(-1.3,-.4),life:22,max:22,size:myRnd(2.2,4.2),col:_myFrame()%14?fx2:fx});
 if((n>=4||f.tianceCharge)&&_myFrame()%10===0)myP({type:'ember',x:f.x+myRnd(-22,22),y:_myGround()-myRnd(6,20),vx:0,vy:myRnd(-2.4,-1),life:18,max:18,size:2.6,col:'#ffd166'});
 if(f.tianceRush&&_myFrame()%2===0)myP({type:'streak',x:f.x+myRnd(-10,30),y:_myGround()-myRnd(22,74),vx:(f.facing||1)*myRnd(4,8),vy:myRnd(-.6,.4),len:22,col:fx2,life:10,max:10});
}
function myTianceProj(c,p,t){
 const r=p.r||16,col=p.col||'#ffcc33',col2=p.col2||'#fff2c8',big=!!p.ex;
 c.save();c.globalCompositeOperation='lighter';
 /* 金色枪芒：长枪虚影 + 拖尾 + 红缨 */
 c.lineCap='round';
 for(let k=1;k<=4;k++){c.globalAlpha=.3*(1-k/5);c.strokeStyle=k%2?col2:col;c.lineWidth=r*.34*(1-k*.14);c.beginPath();c.moveTo(-r*1.2-k*r*.5,Math.sin(t*.4-k*1.2)*r*.28);c.lineTo(-r*2.4-k*r*.6,Math.sin(t*.4-k*1.2-.4)*r*.36);c.stroke();}
 c.globalAlpha=1;
 const sg=c.createLinearGradient(-r*2.2,0,r*2.2,0);sg.addColorStop(0,'rgba(255,204,51,0)');sg.addColorStop(.45,col);sg.addColorStop(.82,col2);sg.addColorStop(1,'#ffffff');
 c.strokeStyle=sg;c.lineWidth=Math.max(2.4,r*.26);c.beginPath();c.moveTo(-r*2.1,0);c.lineTo(r*1.7,0);c.stroke();
 /* 枪头 */
 c.fillStyle='#ffffff';c.beginPath();c.moveTo(r*2.7,0);c.lineTo(r*1.72,-r*.5);c.lineTo(r*1.42,0);c.lineTo(r*1.72,r*.5);c.closePath();c.fill();
 c.strokeStyle=col2;c.lineWidth=1.4;c.beginPath();c.moveTo(r*2.7,0);c.lineTo(r*1.72,-r*.5);c.lineTo(r*1.42,0);c.lineTo(r*1.72,r*.5);c.closePath();c.stroke();
 /* 红缨 */
 c.strokeStyle='#c8102e';c.lineWidth=Math.max(1.6,r*.14);
 for(let k=0;k<3;k++){c.beginPath();c.moveTo(r*.9,0);c.quadraticCurveTo(r*.3,-r*(.5+k*.3),-r*(.5+k*.42),-r*(.34+k*.34)+Math.sin(t*.5+k)*r*.14);c.stroke();}
 /* 外环 */
 c.globalAlpha=.5;c.strokeStyle=col2;c.lineWidth=1.5;c.beginPath();c.arc(0,0,r*(1.5+(big?2.0:.9)),-1.15,1.15);c.stroke();
 if(big){c.globalAlpha=.5;c.strokeStyle=col;c.lineWidth=2;c.beginPath();c.arc(0,0,r*2.2,t*.12,t*.12+4.2);c.stroke();}
 /* 飘散金屑 */
 for(let k=0;k<4;k++){const a=t*.3+k*1.7;c.globalAlpha=.5;c.fillStyle=k%2?col:col2;c.beginPath();c.arc(-r*(1+k*.5),Math.sin(a)*r*.6,r*.11,0,Math.PI*2);c.fill();}
 c.restore();return true;
}
function myTianceSuperBg(c,pal,k,dur,W,H,FONT){
 const fx=pal.fx||'#ffcc33',fx2=pal.fx2||'#fff2c8',gold=pal.trim||'#ffd166',red=pal.scarf||'#b3121f';
 const fade=Math.min(wlClamp(k/10,0,1),wlClamp((dur-k)/12,0,1)),t=k;
 c.save();
 /* 暖金天幕 */
 const bg=c.createLinearGradient(0,0,0,H);bg.addColorStop(0,'rgba(60,28,6,.62)');bg.addColorStop(.42,'rgba(112,56,12,.34)');bg.addColorStop(1,'rgba(24,10,4,.6)');
 c.globalAlpha=fade*.9;c.fillStyle=bg;c.fillRect(0,0,W,H);
 c.globalCompositeOperation='lighter';
 /* 日轮与十二芒 */
 const cx=W*.5,cy=H*.34,R=H*.2+Math.sin(t*.06)*6;
 c.globalAlpha=fade*.5;c.fillStyle=fx2;c.beginPath();c.arc(cx,cy,R*.56,0,Math.PI*2);c.fill();
 c.globalAlpha=fade*.4;c.strokeStyle=fx;c.lineWidth=3;c.beginPath();c.arc(cx,cy,R*.86,0,Math.PI*2);c.stroke();
 for(let i=0;i<16;i++){const a=t*.01+i*Math.PI/8;c.globalAlpha=fade*(.16+.12*Math.abs(Math.sin(i*1.7+t*.05)));c.strokeStyle=i%2?fx:fx2;c.lineWidth=3.4;
  c.beginPath();c.moveTo(cx+Math.cos(a)*R*1.05,cy+Math.sin(a)*R*1.05);c.lineTo(cx+Math.cos(a)*R*(1.5+((i*7)%5)*.12),cy+Math.sin(a)*R*(1.5+((i*7)%5)*.12));c.stroke();}
 c.globalCompositeOperation='source-over';
 /* 长安城楼剪影（层叠飞檐） */
 const drawHall=(hx,base,w,h,tiers,col)=>{
  c.fillStyle=col;
  for(let ti=0;ti<tiers;ti++){
   const tw=w*(1-ti*.17),ty=base-ti*h/tiers,x0=hx-tw/2;
   /* 墙体 */
   c.fillRect(x0+tw*.1,ty-h*.62/tiers,tw*.8,h*.62/tiers);
   /* 飞檐屋顶（两端起翘） */
   c.beginPath();c.moveTo(x0-tw*.12,ty-h*.56/tiers);c.quadraticCurveTo(hx,ty-h*1.02/tiers,x0+tw*1.12,ty-h*.56/tiers);
   c.quadraticCurveTo(x0+tw*.86,ty-h*.4/tiers,hx,ty-h*.42/tiers);c.quadraticCurveTo(x0+tw*.14,ty-h*.4/tiers,x0-tw*.12,ty-h*.56/tiers);c.closePath();c.fill();
  }
  /* 金色檐线 */
  c.strokeStyle=wlRGBA(fx,.6);c.lineWidth=2;for(let ti=0;ti<tiers;ti++){const tw=w*(1-ti*.17),ty=base-ti*h/tiers,x0=hx-tw/2;
   c.beginPath();c.moveTo(x0-tw*.1,ty-h*.55/tiers);c.quadraticCurveTo(hx,ty-h*1.0/tiers,x0+tw*1.1,ty-h*.55/tiers);c.stroke();}
 };
 const wallY=H*.86;
 c.globalAlpha=fade*.9;
 drawHall(cx,wallY,W*.3,H*.34,3,'#140b06');
 drawHall(W*.2,wallY,W*.15,H*.22,2,'#120a05');
 drawHall(W*.8,wallY,W*.15,H*.22,2,'#120a05');
 /* 城墙垛口 */
 c.fillStyle='#100905';c.fillRect(0,wallY,W,H-wallY);
 for(let i=0;i<24;i++)c.fillRect(i*W/24+4,wallY-9,W/48,9);
 c.strokeStyle=wlRGBA(fx,.5);c.lineWidth=2;c.beginPath();c.moveTo(0,wallY);c.lineTo(W,wallY);c.stroke();
 /* 两侧列阵长枪与赤旗（万国来朝） */
 for(let sd=-1;sd<=1;sd+=2){
  for(let i=0;i<7;i++){
   const u=i/6,x=sd<0?W*(.06+u*.26):W*(.94-u*.26),base=H*.98-u*H*.16,tip=base-H*(.34-u*.12);
   c.strokeStyle=wlRGBA(fx2,.38);c.lineWidth=2.4;c.beginPath();c.moveTo(x,base);c.lineTo(x+sd*6,tip);c.stroke();
   c.fillStyle=wlRGBA(fx2,.62);c.beginPath();c.moveTo(x+sd*6,tip);c.lineTo(x+sd*6-5,tip+16);c.lineTo(x+sd*6+5,tip+16);c.closePath();c.fill();
   /* 旗 */
   c.fillStyle=wlRGBA(i%2?red:fx,.5);c.beginPath();c.moveTo(x+sd*6,tip+22);const ww=22+u*12,wv=Math.sin(t*.1+i+sd)*5;
   c.quadraticCurveTo(x+sd*(6+ww*.6),tip+26+wv,x+sd*(6+ww),tip+36+wv*.4);c.quadraticCurveTo(x+sd*(6+ww*.5),tip+46+wv*.4,x+sd*6,tip+52);c.closePath();c.fill();
  }
 }
 /* 万国旌旗缓缓飘落金屑 */
 for(let i=0;i<36;i++){const x=(i*97+t*(1.2+(i%4)*.5))%W,y=(i*61+t*(1.6+(i%3)))*1%H;c.globalAlpha=fade*(.2+.3*Math.abs(Math.sin(i*1.9+t*.06)));c.fillStyle=i%3?fx2:fx;
  c.save();c.translate(x,H-((H-y))) ;c.restore();c.beginPath();c.ellipse(x,y,3.4+(i%3),1.6+(i%2),i*.7+t*.02,0,Math.PI*2);c.fill();}
 c.restore();
}
