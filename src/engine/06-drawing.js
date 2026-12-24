/* ================= drawing ================= */
function attackPose(f){if(f.CH.weapon==='football'&&typeof cr7AttackPose==='function')return cr7AttackPose(f);if(f.CH.weapon==='dragonheir'&&typeof wlAttackPose==='function')return wlAttackPose(f);const m=f.move,t=f.moveT;const base=POSES[m.crouch?'crouch':(m.air?'jump':'idle')],act=POSES[m.pose]||POSES.idle,wind=POSES[m.pose+'W']||base;
const su=m.startup,ac=m.active||0,tot=m.total;
if(t<su*.55)return lerpPose(base,wind,ease(clamp(t/(su*.55),0,1)));
if(t<su)return lerpPose(wind,act,ease(clamp((t-su*.55)/(su*.45),0,1)));
if(t<su+ac)return act;
return lerpPose(act,base,ease(clamp((t-su-ac)/Math.max(1,tot-su-ac),0,1)));}
if(typeof CR7_POSES!=='undefined')Object.assign(POSES,CR7_POSES);
if(typeof WL_POSES!=='undefined')Object.assign(POSES,WL_POSES);
function getPose(f){const t=f.animT;
 if(f.CH.weapon==='football'&&typeof cr7LivingPose==='function'){const _cp=cr7LivingPose(f);if(_cp)return _cp;}
 if(f.CH.weapon==='dragonheir'&&typeof wlLivingPose==='function'){const _wp=wlLivingPose(f);if(_wp)return _wp;}
 if(f.CH.galLook&&typeof galLivingPose==='function'){const _gp=galLivingPose(f);if(_gp)return _gp;}
if(f.state==='intro')return breath(POSES.intro,Math.sin(t*.06)*1.5);
if(f.state==='win'){const p=POSES.win.slice();p[0]+=Math.abs(Math.sin(t*.12))*-5;return p;}
if(f.state==='ko'||f.state==='down')return POSES.down;
if(f.state==='getup')return lerpPose(POSES.down,POSES.crouch,ease(1-f.stateT/18));
if(f.state==='land')return lerpPose(POSES.crouch,POSES.idle,1-f.stateT/5);
if(f.state==='throw'){const ct=G.cinema?G.cinema.t:0;return ct<20?POSES.reach:POSES.slam;}
if(f.state==='thrown'){const ct=G.cinema?G.cinema.t:0;if(G.cinema&&G.cinema.type==='throw')return ct<=8?POSES.hitHigh:ct<=26?POSES.hitAir:POSES.down;return POSES.hitHigh;}
if(f.stun>0){if(f.stunType==='block')return f.blockLow?POSES.blockCrouch:POSES.block;
const p=f.y<0?POSES.hitAir.slice():(f.hitLevel==='low'?POSES.hitLow.slice():POSES.hitHigh.slice());p[2]+=Math.sin(t*.9)*(f.stunType==='crush'?.12:.05);return p;}
if(f.move)return attackPose(f);
if(f.state==='guard')return breath(f.blockLow?POSES.blockCrouch:POSES.block,Math.sin(t*.07)*.8);
if(f.state==='run'){const c=t*.42,s1=Math.sin(c),s2=Math.sin(c+Math.PI),p=POSES.dash.slice();p[7]=-16+s1*22;p[8]=-Math.max(0,s1)*14;p[9]=16+s2*22;p[10]=-Math.max(0,s2)*14;p[0]=-50+Math.abs(Math.cos(c))*2.4;return p;}
if(f.state==='dash')return POSES.dash;if(f.state==='backdash')return POSES.backdash;if(f.state==='super')return POSES.superW;
if(f.y<0)return f.vy<0?POSES.jump:POSES.fall;
if(f.state==='crouch')return breath(POSES.crouch,Math.sin(t*.06)*1.2);
if(f.state==='walk'){const c=t*.28,s1=Math.sin(c),s2=Math.sin(c+Math.PI),p=POSES.idle.slice();p[7]=-13+s1*16;p[8]=-Math.max(0,s1)*9;p[9]=13+s2*16;p[10]=-Math.max(0,s2)*9;p[0]=-52+Math.abs(Math.cos(c))*2;p[3]+=s2*3;p[5]+=s1*3;return p;}
return breath(POSES.idle,Math.sin(t*.06)*1.8);}
function limb(c,rx,ry,tx,ty,l1,l2,bend,w,col){let dx=tx-rx,dy=ty-ry,dist=Math.hypot(dx,dy)||.001;const max=l1+l2-.5;
if(dist>max){tx=rx+dx/dist*max;ty=ry+dy/dist*max;dist=max;}
const a=Math.atan2(ty-ry,tx-rx),cos=clamp((l1*l1+dist*dist-l2*l2)/(2*l1*dist),-1,1),ang=a+bend*Math.acos(cos);
const jx=rx+Math.cos(ang)*l1,jy=ry+Math.sin(ang)*l1;c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';
c.beginPath();c.moveTo(rx,ry);c.lineTo(jx,jy);c.lineTo(tx,ty);c.stroke();return [tx,ty];}
function drawGreatsword(c,pal,t,swing,glow){c.rotate(swing?.45:-1.05);
c.strokeStyle='#5a1a1a';c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(-16,0);c.lineTo(0,0);c.stroke();
c.fillStyle=pal.fx;c.beginPath();c.arc(-17,0,3,0,7);c.fill();c.fillStyle=pal.metal;c.beginPath();c.arc(3,0,5.5,0,7);c.fill();
c.fillStyle=pal.metal;c.beginPath();c.moveTo(7,-4.5);c.lineTo(64,-3.2);c.lineTo(74,0);c.lineTo(64,3.2);c.lineTo(7,4.5);c.closePath();c.fill();
c.fillStyle='#fff';c.globalAlpha=.75;c.beginPath();c.moveTo(9,-2.2);c.lineTo(62,-1.4);c.lineTo(68,0);c.lineTo(62,.4);c.lineTo(9,-.2);c.closePath();c.fill();c.globalAlpha=1;
if(glow)glowDot(c,40,0,26,pal.fx,.35);}
function drawWeapon(c,f,hx2,hy2,pal,t,glow){const w=f.CH.weapon,atk=f.move&&f.moveT>(f.move.startup||0);c.save();c.translate(hx2,hy2);
switch(w){
case 'greatsword':drawGreatsword(c,pal,t,atk,glow);break;
case 'sword':{c.rotate(atk?-.15:-.9);c.fillStyle=pal.metal;c.beginPath();c.moveTo(2,-2.5);c.lineTo(44,-1.5);c.lineTo(50,0);c.lineTo(44,1.5);c.lineTo(2,2.5);c.closePath();c.fill();c.fillStyle=pal.trim;c.fillRect(-1,-5,3,10);if(glow)glowDot(c,26,0,18,pal.fx,.3);break;}
case 'hammer':{c.rotate(atk?.5:-1.1);c.strokeStyle='#6a4a2a';c.lineWidth=4;c.beginPath();c.moveTo(0,0);c.lineTo(34,0);c.stroke();c.fillStyle=pal.metal;rr(c,28,-11,16,22,3);c.fill();break;}
case 'gun':{c.fillStyle=pal.metal;rr(c,-2,-4,20,7,2);c.fill();c.fillRect(2,2,5,8);
if(f.move&&f.moveKey==='proj'&&f.moveT>=f.move.startup&&f.moveT<f.move.startup+5){c.fillStyle='#fff';c.beginPath();c.moveTo(20,0);c.lineTo(32,-5);c.lineTo(28,0);c.lineTo(32,5);c.closePath();c.fill();if(glow)glowDot(c,26,0,20,pal.fx,.6);}break;}
case 'railgun':{c.rotate(atk?-.05:-.35);c.fillStyle=pal.metal;rr(c,-6,-5,40,10,3);c.fill();c.fillStyle=pal.vest2;c.fillRect(0,-7,16,3);
c.strokeStyle=pal.fx;c.lineWidth=2;c.beginPath();c.moveTo(6,-6);c.lineTo(34,-6);c.moveTo(6,6);c.lineTo(34,6);c.stroke();
c.fillStyle=pal.glove;c.fillRect(-8,-3,6,8);if(glow)glowDot(c,36,0,22,pal.fx,.6);break;}
case 'drumstick':{c.rotate(atk?.6:-.5);c.strokeStyle=pal.metal;c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(-4,0);c.lineTo(24,0);c.stroke();
c.fillStyle=pal.trim;c.beginPath();c.arc(27,0,5,0,7);c.fill();if(glow)glowDot(c,27,0,18,pal.fx,.5);break;}
case 'brush':{c.rotate(atk?.25:-.75);c.strokeStyle='#3a2a1a';c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(-12,0);c.lineTo(20,0);c.stroke();
c.fillStyle=pal.metal;c.fillRect(18,-3,5,6);c.fillStyle=pal.fx;c.beginPath();c.moveTo(23,-4);c.quadraticCurveTo(36,-2,42,0);c.quadraticCurveTo(36,2,23,4);c.closePath();c.fill();
c.fillStyle=pal.fx2;c.beginPath();c.arc(41,0,2,0,7);c.fill();if(glow)glowDot(c,36,0,20,pal.fx,.45);break;}
case 'vine':{c.strokeStyle=pal.fx;c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(0,0);
for(let i=1;i<=5;i++)c.lineTo(i*7,Math.sin(t*.16+i)*5);c.stroke();
c.fillStyle=pal.fx2;for(let i=1;i<=3;i++){c.beginPath();c.ellipse(i*10,Math.sin(t*.16+i*1.4)*5-4,5,2.4,.5,0,7);c.fill();}break;}
case 'mirror':{c.rotate(atk?.3:-.2);c.fillStyle=pal.metal;c.beginPath();c.ellipse(14,0,13,17,0,0,7);c.fill();
c.fillStyle=pal.fx;c.globalAlpha=.6;c.beginPath();c.ellipse(14,0,9,13,0,0,7);c.fill();c.globalAlpha=1;
c.strokeStyle=pal.fx2;c.lineWidth=1.6;c.beginPath();c.moveTo(8,-8);c.lineTo(20,6);c.stroke();if(glow)glowDot(c,14,0,22,pal.fx,.5);break;}
case 'gavel':{c.rotate(atk?.55:-1);c.strokeStyle='#4a3a24';c.lineWidth=4;c.beginPath();c.moveTo(0,0);c.lineTo(28,0);c.stroke();
c.fillStyle=pal.metal;rr(c,24,-10,18,20,3);c.fill();c.fillStyle=pal.fx2;c.fillRect(24,-10,4,20);if(glow)glowDot(c,33,0,20,pal.fx,.45);break;}
case 'fan':{c.rotate(atk?.2:-.4);c.fillStyle=pal.fx;c.beginPath();c.moveTo(0,0);c.arc(0,0,22,-.7,.7);c.closePath();c.fill();c.strokeStyle=pal.metal;c.lineWidth=1;for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(i*.3)*22,Math.sin(i*.3)*22);c.stroke();}break;}
case 'claw':{c.strokeStyle=pal.metal;c.lineWidth=2;for(let i=-1;i<=1;i++){c.beginPath();c.moveTo(2,i*3);c.lineTo(14,i*4.5);c.stroke();}break;}
case 'chain':{c.strokeStyle=pal.metal;c.lineWidth=2.5;c.beginPath();c.moveTo(0,0);for(let i=1;i<=4;i++)c.lineTo(i*7,Math.sin(t*.2+i)*4+i*2);c.stroke();c.fillStyle=pal.fx;c.beginPath();c.arc(30,Math.sin(t*.2+4)*4+9,4,0,7);c.fill();break;}
case 'talisman':{c.rotate(Math.sin(t*.1)*.2);c.fillStyle='#fff8e0';c.fillRect(-3,-14,10,20);c.fillStyle=pal.fx;c.font='900 9px '+FONT;c.textAlign='center';c.fillText('封',2,-1);break;}
case 'orbstaff':{c.rotate(atk?.3:-.5);c.strokeStyle=pal.metal;c.lineWidth=3;c.beginPath();c.moveTo(-8,8);c.lineTo(22,-12);c.stroke();c.fillStyle=pal.fx;c.beginPath();c.arc(24,-14,5+Math.sin(t*.15)*1.2,0,7);c.fill();if(glow)glowDot(c,24,-14,16,pal.fx,.45);break;}
case 'ice':{c.fillStyle=pal.fx2;c.globalAlpha=.85;for(let i=-1;i<=1;i++){c.beginPath();c.moveTo(i*5,2);c.lineTo(i*6+2,-10);c.lineTo(i*5+4,2);c.closePath();c.fill();}c.globalAlpha=1;break;}
case 'dragonclaw':{c.strokeStyle=pal.metal;c.lineWidth=2.6;for(let i=-1;i<=1;i++){c.beginPath();c.moveTo(2,i*3);c.quadraticCurveTo(10,i*5,17,i*6.5);c.stroke();}if(glow)glowDot(c,4,0,16,pal.fx,.5);break;}}
c.restore();}
function drawFemaleHairBack(c,f,pal,hcx,hcy,nx,ny,t){
const sway=Math.sin(t*.085)*4.5,sway2=Math.sin(t*.06+1.3)*6.5;
const flow=clamp(-(f.vx||0)*(f.facing||1)*1.4,-15,15),lift=clamp((f.vy||0)*1.2,-11,11);
const endY=Math.min(ny+36-lift,-22);
c.fillStyle=pal.hair;c.globalAlpha=.9;c.beginPath();c.moveTo(hcx-10,hcy-9);
c.quadraticCurveTo(hcx-21-flow*.4,hcy+14,hcx-19-flow+sway,(hcy+endY)/2);
c.quadraticCurveTo(hcx-17-flow*1.2+sway2,endY-6,hcx-10-flow*1.3+sway2,endY);
c.quadraticCurveTo(hcx-2-flow*.8+sway,endY+4,hcx+3-flow*.5+sway,endY-3);
c.quadraticCurveTo(hcx+8,hcy+22,hcx+9,hcy-2);c.closePath();c.fill();c.globalAlpha=1;
c.strokeStyle=pal.fx2;c.globalAlpha=.3;c.lineWidth=1.6;c.beginPath();c.moveTo(hcx-12,hcy-2);
c.quadraticCurveTo(hcx-16-flow*.6+sway*.6,(hcy+endY)/2,hcx-9-flow+sway2,endY-4);c.stroke();c.globalAlpha=1;}
function drawFemaleTorso(c,pal,hx,hy,nx,ny,lean){
const mx=(hx+nx)/2+Math.sin(lean)*4,my=(hy+ny)/2;
c.strokeStyle=pal.suit;c.lineWidth=13;c.lineCap='round';c.beginPath();c.moveTo(hx,hy);c.quadraticCurveTo(mx,my,nx,ny);c.stroke();
c.strokeStyle=pal.vest2;c.lineWidth=9.5;c.beginPath();c.moveTo(hx+Math.sin(lean)*5,hy-Math.cos(lean)*5);c.quadraticCurveTo(mx,my,nx,ny);c.stroke();
c.strokeStyle=pal.vest;c.lineWidth=6;c.beginPath();c.moveTo(hx+Math.sin(lean)*9,hy-Math.cos(lean)*9);c.quadraticCurveTo(mx+1,my,nx,ny);c.stroke();
c.fillStyle=pal.vest;c.beginPath();c.arc(nx+4,ny+9,5.2,0,7);c.fill();
c.fillStyle=pal.trim;c.globalAlpha=.85;c.fillRect(mx-6,my-1,12,3);c.globalAlpha=1;
c.fillStyle=pal.head;c.globalAlpha=.5;c.beginPath();c.arc(hx,hy+1,8.5,0,7);c.fill();c.globalAlpha=1;}
function drawFemaleSkirt(c,f,pal,hx,hy,t){
const flow=clamp(-(f.vx||0)*(f.facing||1)*1.6,-13,13),air=f.y<0?7:0,sway=Math.sin(t*.12)*3+flow,hemY=hy+27+air;
c.fillStyle=pal.vest2;c.globalAlpha=.95;c.beginPath();c.moveTo(hx-9,hy-3);
c.quadraticCurveTo(hx-17-sway*.5,hy+12,hx-16-sway,hemY);
c.quadraticCurveTo(hx-8-sway*.6,hemY+4,hx-sway*.3,hemY+1);
c.quadraticCurveTo(hx+8-sway*.2,hemY+4,hx+15-sway*.4,hemY-1);
c.quadraticCurveTo(hx+14,hy+10,hx+9,hy-3);c.closePath();c.fill();
c.strokeStyle=pal.trim;c.lineWidth=1.6;c.globalAlpha=.8;c.beginPath();c.moveTo(hx-16-sway,hemY);
c.quadraticCurveTo(hx-8-sway*.6,hemY+4,hx-sway*.3,hemY+1);c.quadraticCurveTo(hx+8-sway*.2,hemY+4,hx+15-sway*.4,hemY-1);c.stroke();c.globalAlpha=1;}
function drawFemaleFace(c,f,pal,hcx,hcy,t,simple){
c.fillStyle=pal.hair;c.beginPath();c.arc(hcx,hcy-3.5,11,Math.PI*.95,Math.PI*2.05);c.fill();
c.beginPath();c.moveTo(hcx-10,hcy-5);c.quadraticCurveTo(hcx-12,hcy+4,hcx-9,hcy+9);c.lineTo(hcx-6,hcy-2);c.closePath();c.fill();
if(f.CH.hair==='buns'){c.beginPath();c.arc(hcx-9,hcy-10,5,0,7);c.arc(hcx+9,hcy-10,5,0,7);c.fill();}
c.strokeStyle=pal.hair;c.lineWidth=2.4;c.beginPath();c.moveTo(hcx+1,hcy-12);c.quadraticCurveTo(hcx+5+Math.sin(t*.1)*2,hcy-19,hcx+9,hcy-16);c.stroke();
c.fillStyle=pal.fx2;c.save();c.translate(hcx-8,hcy-8);c.rotate(t*.02);c.beginPath();
for(let i=0;i<5;i++){const a=i*Math.PI*2/5-Math.PI/2;c.lineTo(Math.cos(a)*3.4,Math.sin(a)*3.4);const a2=a+Math.PI/5;c.lineTo(Math.cos(a2)*1.5,Math.sin(a2)*1.5);}
c.closePath();c.fill();c.restore();
c.fillStyle=pal.eye;c.beginPath();c.ellipse(hcx+5,hcy-1,3.2,2.5,0,0,7);c.fill();
c.fillStyle='#fff';c.beginPath();c.arc(hcx+6,hcy-2,1.1,0,7);c.fill();
c.strokeStyle=pal.eye;c.lineWidth=1.2;c.beginPath();c.moveTo(hcx+2,hcy-4);c.lineTo(hcx+8.5,hcy-3.4);c.stroke();
c.fillStyle='#ff8ab4';c.globalAlpha=.3;c.beginPath();c.arc(hcx+3,hcy+4,2.4,0,7);c.fill();c.globalAlpha=1;
if(!simple)glowDot(c,hcx+5,hcy-1,8,pal.eye,.4);}
function drawFighterV7(c,f,gy,simple){const p=getPose(f),pal=f.burnout?BURNPAL:f.pal,sc=f.CH.scale*(f.pscale||1);
const [hy,hx,lean,bhx,bhy,fhx,fhy,bfx,bfy,ffx,ffy,hdx,hdy]=p;
const nx=hx+Math.sin(lean)*40,ny=hy-Math.cos(lean)*40;const hcx=nx+Math.sin(lean)*13+hdx,hcy=ny-Math.cos(lean)*13+hdy;
const fem=!!f.CH.female&&!f.burnout;const t=f.animT;
c.save();c.translate(f.x,gy+f.y);c.scale(f.facing*sc,sc);
if(fem)drawFemaleHairBack(c,f,pal,hcx,hcy,nx,ny,t);
if(f.CH.cape){c.fillStyle=pal.scarf;c.globalAlpha=.85;c.beginPath();c.moveTo(nx-4,ny+2);c.quadraticCurveTo(nx-26+Math.sin(t*.1)*4,ny+34,nx-20+Math.sin(t*.13)*6,hy+30);c.lineTo(hx-6,hy+8);c.closePath();c.fill();c.globalAlpha=1;}
if(!simple&&f.meter>=100&&!f.burnout)glowEllipse(c,0,hy+20,44,66,pal.aura,.14+.06*Math.sin(t*.15));
if(!simple&&f.CH.boss&&!f.burnout){c.globalAlpha=.12;c.strokeStyle=pal.fx;c.lineWidth=2;c.beginPath();c.arc(0,-58,58+Math.sin(t*.1)*5,0,7);c.stroke();c.globalAlpha=1;}
if(f.move&&f.move.armor&&f.moveT>=f.move.armor[0]&&f.moveT<=f.move.armor[1]){c.globalAlpha=.45;c.strokeStyle=pal.trim;c.lineWidth=3;c.beginPath();c.arc(0,-55,52+Math.sin(t*.5)*4,0,7);c.stroke();c.globalAlpha=1;}
if(f.move&&f.move.parry&&f.moveT>=f.move.parry[0]&&f.moveT<=f.move.parry[1]){c.globalAlpha=.6;c.strokeStyle=pal.trim;c.lineWidth=3;c.beginPath();c.arc(14,-62,30,-1.2,1.2);c.stroke();c.globalAlpha=1;}
if(f.guarding&&!f.move&&f.stun<=0&&f.state!=='ko'){c.globalAlpha=.22+(f.guardFlash>0?.4:0);c.strokeStyle=f.guardFlash>0?'#ffd166':pal.trim;c.lineWidth=2.5;c.beginPath();c.arc(16,-58,34,-1.1,1.1);c.stroke();c.globalAlpha=1;}
if(f.rootT>0){c.strokeStyle='#3bff9e';c.globalAlpha=.6;c.lineWidth=3;for(let i=0;i<3;i++){c.beginPath();c.moveTo(-14+i*14,2);c.quadraticCurveTo(-10+i*14,-18,-16+i*14,-30);c.stroke();}c.globalAlpha=1;}
if(f.magT>0){c.globalAlpha=.5;c.strokeStyle='#ff2d78';c.lineWidth=2;c.beginPath();c.arc(0,-58,44,0,7);c.stroke();c.globalAlpha=1;}
const armW=fem?5.5:7,legW=fem?7.5:9;
const bHand=limb(c,nx-3,ny+4,bhx,bhy,20,20,1,armW,pal.arm);
const bFoot=limb(c,hx-3,hy,bfx,bfy,27,27,-1,legW,pal.leg);
c.strokeStyle=pal.boot;c.lineWidth=fem?6.5:8;c.beginPath();c.moveTo(bFoot[0]-2,bFoot[1]);c.lineTo(bFoot[0]+8,bFoot[1]);c.stroke();
if(fem){drawFemaleTorso(c,pal,hx,hy,nx,ny,lean);drawFemaleSkirt(c,f,pal,hx,hy,t);}
else{c.strokeStyle=pal.suit;c.lineWidth=17;c.beginPath();c.moveTo(hx,hy);c.lineTo(nx,ny);c.stroke();
c.strokeStyle=pal.vest2;c.lineWidth=12;c.beginPath();c.moveTo(hx+Math.sin(lean)*6,hy-Math.cos(lean)*6);c.lineTo(nx,ny);c.stroke();
c.strokeStyle=pal.vest;c.lineWidth=7;c.beginPath();c.moveTo(hx+Math.sin(lean)*10,hy-Math.cos(lean)*10);c.lineTo(nx,ny);c.stroke();
if(f.CH.perfect){c.strokeStyle=pal.trim;c.lineWidth=2;c.globalAlpha=.8;c.beginPath();c.moveTo(hx-6,hy-8);c.lineTo(nx-4,ny+4);c.stroke();c.globalAlpha=1;}
c.fillStyle=pal.trim;c.fillRect(hx-8,hy-3,16,5);}
c.fillStyle=pal.head;c.beginPath();c.arc(hcx,hcy,fem?10.5:11,0,7);c.fill();
const hr=f.CH.hair;
if(fem)drawFemaleFace(c,f,pal,hcx,hcy,t,simple);
else{c.fillStyle=pal.hair;
if(hr==='flame'||hr==='wild'){for(let i=0;i<(hr==='wild'?6:4);i++){const bx=hcx-9+i*(hr==='wild'?3.6:5),fh=(hr==='wild'?12:8)+Math.sin(t*.3+i*2)*3.5;c.beginPath();c.moveTo(bx,hcy-6);c.lineTo(bx+2.5,hcy-6-fh);c.lineTo(bx+5,hcy-6);c.closePath();c.fill();}if(!simple)glowDot(c,hcx,hcy-14,20,pal.hair,.3);}
else if(hr==='pony'){c.beginPath();c.arc(hcx,hcy-4,10,Math.PI,0);c.fill();c.strokeStyle=pal.hair;c.lineWidth=5;c.beginPath();c.moveTo(hcx-8,hcy-6);c.quadraticCurveTo(hcx-20,hcy+2+Math.sin(t*.15)*3,hcx-24,hcy+16+Math.sin(t*.12)*4);c.stroke();}
else if(hr==='long'){c.beginPath();c.arc(hcx,hcy-3,11,Math.PI,0);c.fill();c.fillRect(hcx-11,hcy-3,5,22+Math.sin(t*.1)*2);c.fillRect(hcx+7,hcy-3,4,18);}
else if(hr==='buns'){c.beginPath();c.arc(hcx,hcy-4,10,Math.PI,0);c.fill();c.beginPath();c.arc(hcx-9,hcy-9,5,0,7);c.arc(hcx+9,hcy-9,5,0,7);c.fill();}
else if(hr==='mohawk'){c.beginPath();c.moveTo(hcx-3,hcy-8);c.lineTo(hcx,hcy-20);c.lineTo(hcx+4,hcy-8);c.closePath();c.fill();}
else if(hr==='hood'){c.fillStyle=pal.vest2;c.beginPath();c.arc(hcx,hcy-1,13,Math.PI*.9,Math.PI*2.15);c.fill();c.fillRect(hcx-13,hcy-2,4,12);}
else if(hr==='dragonhorn'){c.beginPath();c.arc(hcx,hcy-4,10,Math.PI,0);c.fill();c.strokeStyle=pal.metal;c.lineWidth=3.4;
for(const s of[-1,1]){c.beginPath();c.moveTo(hcx+s*6,hcy-8);c.quadraticCurveTo(hcx+s*13,hcy-18,hcx+s*9,hcy-26);c.stroke();}
if(!simple)glowDot(c,hcx,hcy-20,22,pal.fx,.3);}
else if(hr==='crown'){c.beginPath();c.arc(hcx,hcy-4,10,Math.PI,0);c.fill();c.fillStyle=pal.metal;
c.beginPath();c.moveTo(hcx-11,hcy-8);c.lineTo(hcx-11,hcy-15);c.lineTo(hcx-6,hcy-11);c.lineTo(hcx-3,hcy-20);c.lineTo(hcx,hcy-12);c.lineTo(hcx+3,hcy-20);c.lineTo(hcx+6,hcy-11);c.lineTo(hcx+11,hcy-15);c.lineTo(hcx+11,hcy-8);c.closePath();c.fill();
if(!simple)glowDot(c,hcx,hcy-14,26,pal.fx,.4);}
if(f.CH.scarf){c.strokeStyle=pal.scarf;c.lineWidth=6;c.globalAlpha=.92;c.beginPath();c.moveTo(nx-2,ny+2);for(let i=1;i<=4;i++)c.lineTo(nx-2-i*9,ny+2+Math.sin(t*.18+i)*4+i*1.5);c.stroke();c.globalAlpha=1;}
if(f.CH.weapon!=='dragonclaw'&&f.CH.weapon!=='greatsword'){c.fillStyle=pal.trim;c.fillRect(hcx-10,hcy-6,20,3);}
c.fillStyle=pal.eye;c.fillRect(hcx+3,hcy-3,7,3);if(!simple)glowDot(c,hcx+6,hcy-1,9,pal.eye,.5);}
const fFoot=limb(c,hx+3,hy,ffx,ffy,27,27,-1,legW,pal.leg);
c.strokeStyle=pal.boot;c.lineWidth=fem?6.5:8;c.beginPath();c.moveTo(fFoot[0]-2,fFoot[1]);c.lineTo(fFoot[0]+9,fFoot[1]);c.stroke();
const active=f.move&&f.move.box&&f.moveT>f.move.startup&&f.moveT<=f.move.startup+(f.move.active||0);
const fHand=limb(c,nx+3,ny+4,fhx,fhy,20,20,1,armW,pal.arm);
c.fillStyle=pal.glove;c.beginPath();c.arc(bHand[0],bHand[1],fem?4.2:5,0,7);c.fill();c.beginPath();c.arc(fHand[0],fHand[1],active?(fem?6:7):(fem?4.6:5.5),0,7);c.fill();
if(f.CH.weapon!=='fist')drawWeapon(c,f,fHand[0],fHand[1],pal,t,!simple&&active);
if(active){const m=f.move,bcx=(m.box[0]+m.box[1])/2,bcy=(m.box[2]+m.box[3])/2,prog=(f.moveT-m.startup)/Math.max(1,m.active);
c.globalAlpha=.55*(1-prog*.5);c.strokeStyle=m.ink?'#ff3b3b':pal.fx;c.lineWidth=10;c.beginPath();c.arc(bcx-14,bcy,36,-1.2+prog*.6,.6+prog*.6);c.stroke();
c.globalAlpha=.32*(1-prog);c.strokeStyle='#fff';c.lineWidth=4;c.beginPath();c.arc(bcx-14,bcy,28,-1+prog*.6,.5+prog*.6);c.stroke();c.globalAlpha=1;
if(!simple)glowDot(c,bcx,bcy,34,pal.fx,.35*(1-prog));}
if(!simple&&f.move&&f.move.spinFx&&active){c.globalAlpha=.5;c.strokeStyle=pal.fx;c.lineWidth=6;c.beginPath();c.arc(0,-60,66,0,7);c.stroke();c.globalAlpha=1;}
if(f.frozen>0){c.globalAlpha=.4;c.fillStyle='#bfe8ff';c.beginPath();c.ellipse(0,-55,26,58,0,0,7);c.fill();c.globalAlpha=1;}
if(f.flashT>0&&!simple)glowDot(c,0,-60,58,'#ffffff',f.flashT/12);
c.restore();}
function drawFighterScene(c,f,gy){
 if(typeof gl3dHandlesFighter==='function'&&gl3dHandlesFighter(f))return;
 const cine=G.cinema&&(G.cinema.arch==='dragon'||G.cinema.arch==='genesis')&&G.cinema.def===f;
 const pal=cine?G.cinema.att.pal:f.pal;if(mythicSkin(f.char)&&!f.burnout)drawMythicAura(c,f,gy);if((f.CH.perfect||f.CH.legendary)&&f.CH.weapon!=='football'&&f.CH.weapon!=='dragonheir')drawHalo(c,f,gy);if(f.CH.perfect||cine)drawCoil(c,f,'back',pal,gy);
 if(f.CH.weapon==='football'&&f.state!=='ko'&&f.y>-.5&&!f.siu&&!(G.cr7Ult&&G.cr7Ult.f===f)){c.save();c.globalAlpha=.28;drawSoccerBall(c,f.x-f.facing*24,gy-9,10,G.frame*.05);c.restore();}
 if(f.CH.weapon==='dragonheir'&&typeof wlSceneBack==='function')wlSceneBack(c,f,gy);
 if(typeof mySceneBack==='function')mySceneBack(c,f,gy);
 drawFighter(c,f,gy,false);if(f.CH.perfect||cine)drawCoil(c,f,'front',pal,gy);
 if(f.CH.weapon==='dragonheir'&&typeof wlSceneFront==='function')wlSceneFront(c,f,gy);if(typeof mySceneFront==='function')mySceneFront(c,f,gy);}
/* ---------- VER 9.0 机关兽（千机） ---------- */
function drawConstructs(c){for(const f of G.f){const T=f.turret;if(!T)continue;const pal=f.pal,dir=T.dir||1;
 c.save();c.translate(T.x,GROUND);
 c.fillStyle='rgba(0,0,0,.3)';c.beginPath();c.ellipse(0,5,20,4.5,0,0,7);c.fill();
 c.fillStyle=pal.vest2;rr(c,-15,-22,30,22,5);c.fill();c.strokeStyle=pal.trim;c.lineWidth=1.5;rr(c,-15,-22,30,22,5);c.stroke();
 c.fillStyle=pal.metal;rr(c,-9,-34,18,13,3);c.fill();c.strokeStyle=pal.trim;c.lineWidth=1.2;rr(c,-9,-34,18,13,3);c.stroke();
 c.fillStyle=pal.fx;c.beginPath();c.arc(dir*4,-27.5,3.2,0,7);c.fill();if(!G.demo)glowDot(c,dir*4,-27.5,10,pal.fx,.5);
 c.fillStyle=pal.metal;c.fillRect(dir>0?9:-24,-30,15,5);
 c.strokeStyle=pal.fx2;c.lineWidth=1.4;c.globalAlpha=.8;c.beginPath();c.moveTo(-11,-12);c.lineTo(-17,-2);c.moveTo(11,-12);c.lineTo(17,-2);c.stroke();c.globalAlpha=1;
  c.fillStyle=pal.fx2;for(let i=0;i<3;i++)c.fillRect(-10+i*8,-16,4,4);
  c.restore();}
 /* 延时炸弹（爆） */
 for(const f of G.f){if(!f.bombs||!f.bombs.length)continue;for(const b of f.bombs){
  const bl=(b.t%20<10)?1:.4;
  c.save();c.translate(b.x,GROUND);
  c.fillStyle='rgba(0,0,0,.3)';c.beginPath();c.ellipse(0,5,12,3.4,0,0,7);c.fill();
  c.fillStyle=f.pal.vest2;c.beginPath();c.arc(0,-10,10,0,7);c.fill();c.strokeStyle=f.pal.trim;c.lineWidth=1.6;c.beginPath();c.arc(0,-10,10,0,7);c.stroke();
  c.fillStyle=f.pal.fx;c.beginPath();c.arc(-3,-13,3,0,7);c.fill();
  c.strokeStyle=f.pal.trim;c.lineWidth=1.4;c.beginPath();c.moveTo(4,-18);c.quadraticCurveTo(8,-24,6,-28);c.stroke();
  c.fillStyle=f.pal.fx2;c.globalAlpha=bl;c.beginPath();c.arc(6,-28,2.6,0,7);c.fill();c.globalAlpha=1;
  c.restore();}}}
/* ============================================================
   VER 9.0 · 六星降临 — 元素特效 / 角色专属特技 KIT / 新建模 / 全新地图
   ============================================================ */
const _colCache=new Map(),_shadeCache=new Map();
function parseHex(h){let v=_colCache.get(h);if(v)return v;let s=String(h).replace('#','');if(s.length===3)s=s[0]+s[0]+s[1]+s[1]+s[2]+s[2];v=[parseInt(s.slice(0,2),16)||0,parseInt(s.slice(2,4),16)||0,parseInt(s.slice(4,6),16)||0];_colCache.set(h,v);return v;}
function shade(col,f){const k=col+'|'+f;let v=_shadeCache.get(k);if(v)return v;const c=parseHex(col),q=x=>clamp(Math.round(x*f),0,255);v='rgb('+q(c[0])+','+q(c[1])+','+q(c[2])+')';_shadeCache.set(k,v);return v;}
function mixCol(a,b,t){const A=parseHex(a),B=parseHex(b);return 'rgb('+Math.round(lerp(A[0],B[0],t))+','+Math.round(lerp(A[1],B[1],t))+','+Math.round(lerp(A[2],B[2],t))+')';}
const ELEM={
 fist:{id:'fire',glyph:'炎'}, claw:{id:'thunder',glyph:'雷'}, sword:{id:'wind',glyph:'岚'}, ice:{id:'ice',glyph:'霜'},
 fan:{id:'petal',glyph:'樱'}, hammer:{id:'earth',glyph:'罡'}, gun:{id:'gun',glyph:'枭'}, talisman:{id:'holy',glyph:'泽'},
 chain:{id:'ember',glyph:'烬'}, orbstaff:{id:'star',glyph:'星'}, dragonclaw:{id:'dragon',glyph:'龍'}, greatsword:{id:'genesis',glyph:'皇'},
  brush:{id:'ink',glyph:'墨'}, railgun:{id:'magnet',glyph:'磁'}, drumstick:{id:'drum',glyph:'鼓'}, vine:{id:'vine',glyph:'藤'},
  mirror:{id:'mirror',glyph:'鏡'}, gavel:{id:'verdict',glyph:'判'},
  /* VER 9.0 六位新斗士 */
  shadow:{id:'shadow',glyph:'胧'}, spear:{id:'magma',glyph:'熔'}, trident:{id:'tide',glyph:'潮'},
  threads:{id:'gear',glyph:'機'}, cards:{id:'fate',glyph:'爻'}, scythe:{id:'chrono',glyph:'時'},
  /* VER 10 六位新斗士 */
  bow:{id:'moon',glyph:'月'}, shield:{id:'steel',glyph:'壁'}, bomb:{id:'blast',glyph:'爆'},
  twinblade:{id:'crimson',glyph:'修'}, glaive:{id:'abyss',glyph:'鲲'}, divine:{id:'divine',glyph:'神'},
  /* VER 11 六位新斗士 */
  thunderfist:{id:'thunder',glyph:'霆'}, frostblade:{id:'ice',glyph:'月'}, emberclaw:{id:'ember',glyph:'鸦'},
  staraxe:{id:'star',glyph:'罡'},   football:{id:'wind',glyph:'球'}, voidscythe:{id:'shadow',glyph:'冥'}, zenblade:{id:'wind',glyph:'剑'},
  /* VER 12 六位新斗士 */
  jadedragon:{id:'dragon',glyph:'樂'}, tigerfist:{id:'holy',glyph:'虎'}, windblade:{id:'wind',glyph:'朔'},
  stinger:{id:'verdict',glyph:'蜂'}, flamedge:{id:'crimson',glyph:'焰'}, ironfist:{id:'earth',glyph:'岳'},
  /* VER 14 龙的传人-许文磊 */
  dragonheir:{id:'dragon',glyph:'龍'},
  /* VER 17 珍品·姝 */
  shu:{id:'petal',glyph:'姝'}
 };
const ELGLYPH={fire:'炎',thunder:'雷',wind:'岚',ice:'霜',petal:'樱',earth:'罡',gun:'枭',holy:'泽',ember:'烬',star:'星',dragon:'龍',genesis:'皇',ink:'墨',magnet:'磁',drum:'鼓',vine:'藤',mirror:'鏡',verdict:'判',
 shadow:'胧',magma:'熔',tide:'潮',gear:'機',fate:'爻',chrono:'時',
 moon:'月',steel:'壁',blast:'爆',crimson:'修',abyss:'鲲',divine:'神'};
function addBolt(x1,y1,x2,y2,col,w,life){life=life||9;addP({type:'bolt',x:x1,y:y1,x2,y2,col,size:w||3,life,max:life,seed:rnd(0,99)});}
function addArc(x,y,r,a1,a2,col,w,life){life=life||13;addP({type:'arc',x,y,r,a1,a2,col,size:w||8,life,max:life});}
function addShock(x,y,rx,col,life){life=life||18;addP({type:'shock',x,y,size:rx||80,col,life,max:life});}
function addGlyph(x,y,text,col,size,life){life=life||26;addP({type:'glyph',x,y,text,col,size:size||26,life,max:life,vy:-1.3});}
function addStreak(x,y,vx,vy,len,col){addP({type:'streak',x,y,vx,vy,len:len||22,col,life:12,max:12});}
function addShard(x,y,col,n,pow,cols){const q=QUAL.level===2?1:.6;n=Math.max(2,Math.round((n||6)*q));for(let i=0;i<n;i++){const a=rnd(0,Math.PI*2),s=rnd(1.5,pow||6);addP({type:'shard',x:x+rnd(-6,6),y:y+rnd(-6,6),vx:Math.cos(a)*s,vy:Math.sin(a)*s-rnd(0,3),rot:rnd(0,6),vr:rnd(-.3,.3),grav:.22,life:rnd(16,30),max:30,size:rnd(4,9),col:cols&&Math.random()<.5?cols[i%cols.length]:col});}}
function addFlame(x,y,col,n,spread){const q=QUAL.level===2?1:.6;n=Math.max(2,Math.round((n||5)*q));for(let i=0;i<n;i++)addP({type:'flame',x:x+rnd(-(spread||14),spread||14),y:y+rnd(-8,6),vx:rnd(-.9,.9),vy:rnd(-3.2,-1),life:rnd(16,28),max:28,size:rnd(6,13),col:Math.random()<.35?'#fff3c4':col});}
function addLeaf(x,y,col,n){const q=QUAL.level===2?1:.6;n=Math.max(2,Math.round((n||5)*q));for(let i=0;i<n;i++)addP({type:'leaf',x:x+rnd(-14,14),y:y+rnd(-14,14),vx:rnd(-2.2,2.2),vy:rnd(-2.6,.4),rot:rnd(0,6),vr:rnd(-.25,.25),life:rnd(22,38),max:38,size:rnd(4,7),col:col||'#3bff9e'});}
function addSmoke(x,y,n,col){const q=QUAL.level===2?1:.5;n=Math.max(1,Math.round((n||3)*q));for(let i=0;i<n;i++)addP({type:'smoke',x:x+rnd(-8,8),y:y+rnd(-8,8),vx:rnd(-.7,.7),vy:rnd(-1.1,-.2),life:rnd(20,34),max:34,size:rnd(9,18),col:col||'#4a3a66'});}
function addStarBurst(x,y,col,n,pow){const q=QUAL.level===2?1:.6;n=Math.max(2,Math.round((n||5)*q));for(let i=0;i<n;i++){const a=rnd(0,Math.PI*2),s=rnd(1,pow||5);addP({type:'pstar',x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:rnd(16,28),max:28,size:rnd(5,10),col});}}
function elemBurst(el,x,y,col,col2,heavy){
 const big=heavy?1.5:1;
 switch(el){
  case 'fire':addFlame(x,y,col,heavy?9:5,18*big);addPillar(x,col,heavy?34:22);addRing(x,y,col2,50*big);if(heavy)addGlyph(x,y-26,'炎',col2,30);break;
  case 'thunder':for(let i=0;i<(heavy?4:2);i++){const a=rnd(0,6.28),l=rnd(30,60)*big;addBolt(x,y,x+Math.cos(a)*l,y+Math.sin(a)*l-10,col,i%2?2:3,8);}addRing(x,y,'#fff',36*big);if(heavy)addGlyph(x,y-26,'雷',col2,28);break;
  case 'wind':addArc(x,y,44*big,-1.5,.9,col,8,12);addArc(x-8,y,34*big,-1.2,1.1,'#fff',4,10);for(let i=0;i<4;i++)addStreak(x+rnd(-20,20),y+rnd(-20,20),rnd(4,9)*(Math.random()<.5?-1:1),rnd(-1,1),26,col);break;
  case 'ice':addShard(x,y,col2,heavy?10:6,7,[col2,col,'#fff']);addRing(x,y,col,44*big);if(heavy)addGlyph(x,y-26,'霜',col2,28);break;
  case 'petal':{const q=heavy?12:6;for(let i=0;i<q;i++)addP({type:'petal',x,y,vx:rnd(-4,4),vy:rnd(-4,2),life:rnd(20,34),max:34,size:rnd(3,5.5),col:i%2?col:col2});addRing(x,y,col,40*big);break;}
  case 'earth':addShock(x,GROUND-8,70*big,col,16);addDust(x,GROUND,heavy?8:4);addShard(x,y,'#c9a878',heavy?8:5,6);break;
  case 'gun':addTracer(x-40,y,x+26,y,col2);addStreak(x,y,6,rnd(-1.5,1.5),22,'#fff');addSmoke(x,y,2,'#5a4a7a');break;
  case 'holy':addRing(x,y,col,52*big);addRing(x,y,'#fff',26*big);addStarBurst(x,y,col2,heavy?8:4,6);addGlyph(x,y-28,'泽',col2,24);break;
  case 'ember':addFlame(x,y,col,heavy?8:4,16);addBolt(x,y,x+rnd(-40,40),y+rnd(-40,10),col2,2,8);addRing(x,y,col,44*big);break;
  case 'star':addStarBurst(x,y,col2,heavy?9:5,7);addRing(x,y,col,40*big);addRing(x,y,col2,24*big);if(heavy)addGlyph(x,y-26,'星',col2,28);break;
  case 'dragon':case 'genesis':addFlame(x,y,col,heavy?10:5,20);addRing(x,y,col2,60*big);addRing(x,y,col,38*big);addPillar(x,col,heavy?54:32);if(heavy)addGlyph(x,y-32,el==='genesis'?'皇':'龍',col2,34);break;
  case 'ink':for(let i=0;i<(heavy?8:4);i++)addP({type:'dust',x:x+rnd(-22,22),y:y+rnd(-22,22),vx:rnd(-4,4),vy:rnd(-4,1),life:rnd(18,30),max:30,size:rnd(4,11),col:i%3===0?col2:'#16161e'});addRing(x,y,col2,36*big);break;
  case 'magnet':for(let i=0;i<3;i++){const a=rnd(0,6.28);addBolt(x,y,x+Math.cos(a)*rnd(26,52)*big,y+Math.sin(a)*rnd(26,52)*big,i%2?col2:col,2.5,8);}addRing(x,y,col,44*big);addRing(x,y,col2,26*big);break;
  case 'drum':addShock(x,y,64*big,col,16);addShock(x,y,40*big,col2,14);addGlyph(x,y-26,'鼓',col2,26);break;
  case 'vine':addLeaf(x,y,col,heavy?10:6);addRing(x,y,col,42*big);break;
  case 'mirror':addShard(x,y,col2,heavy?9:5,6,[col2,col,'#fff']);addRing(x,y,col,44*big);break;
   case 'verdict':addRing(x,y,col2,50*big);addGlyph(x,y-28,'判',col2,30);for(let i=0;i<4;i++)addStreak(x+rnd(-24,24),y+rnd(-24,24),rnd(-7,-3),rnd(-2,2),24,col);break;
   case 'shadow':for(let i=0;i<(heavy?4:2);i++)addBolt(x+rnd(-6,6),y+rnd(-6,6),x+rnd(-46,46)*big,y+rnd(-40,40)*big,i?col2:col,2.4,8);addRing(x,y,col,42*big);if(heavy)addGlyph(x,y-28,'胧',col2,28);break;
   case 'magma':addFlame(x,y,col,heavy?9:5,18*big);addPillar(x,col,heavy?40:24);addShard(x,y,'#ff9a3f',heavy?8:4,6,[col,col2,'#5a2a10']);if(heavy)addGlyph(x,y-28,'熔',col2,30);break;
   case 'tide':addRing(x,y,col,48*big);addRing(x,y,col2,26*big);for(let i=0;i<(heavy?5:3);i++){const a=rnd(0,6.28);addStreak(x,y,Math.cos(a)*rnd(4,8),Math.sin(a)*rnd(3,6),22,col);}if(heavy)addGlyph(x,y-28,'潮',col2,28);break;
   case 'gear':addShard(x,y,col2,heavy?8:5,6,[col,col2,'#fff']);addRing(x,y,col,44*big);for(let i=0;i<(heavy?3:2);i++){const a=rnd(0,6.28);addBolt(x,y,x+Math.cos(a)*rnd(24,44),y+Math.sin(a)*rnd(24,44),col2,2,7);}if(heavy)addGlyph(x,y-28,'機',col2,28);break;
   case 'fate':addStarBurst(x,y,col,heavy?8:5,6);addRing(x,y,col2,44*big);for(let i=0;i<(heavy?4:2);i++)addP({type:'glyph',x:x+rnd(-34,34),y:y-rnd(8,40),text:String(1+Math.floor(rnd(6))),col:i?col2:col,size:16,life:20,max:20,vy:-.8});break;
    case 'chrono':addRing(x,y,col,50*big);addRing(x,y,col2,30*big);addArc(x,y,38*big,G.frame*.05,G.frame*.05+4.6,col,4,14);if(heavy)addGlyph(x,y-30,'時',col2,32);break;
   default:addRing(x,y,col,42*big);break;
   case 'moon':addRing(x,y,col,46*big);addStarBurst(x,y,col2,heavy?9:5,6);addArc(x,y,34*big,-2.4,-.6,col2,4,12);if(heavy)addGlyph(x,y-28,'月',col2,28);break;
   case 'steel':addShard(x,y,col2,heavy?9:5,6,[col,col2,'#fff']);addRing(x,y,col,48*big);addShock(x,GROUND-8,60*big,col,14);if(heavy)addGlyph(x,y-28,'壁',col2,28);break;
   case 'blast':addFlame(x,y,col,heavy?12:6,22*big);addPillar(x,col,heavy?46:28);addRing(x,y,col2,56*big);if(heavy)addGlyph(x,y-30,'爆',col2,30);break;
   case 'crimson':addArc(x,y,48*big,-1.4,1.4,col,9,12);addArc(x,y,36*big,-1.2,1.2,col2,4,10);addP({type:'flame',x:x+rnd(-10,10),y:y+rnd(-10,10),vx:rnd(-.5,.5),vy:rnd(-1.6,-.5),life:16,max:16,size:rnd(5,9),col});if(heavy)addGlyph(x,y-28,'修',col2,28);break;
   case 'abyss':addRing(x,y,col,50*big);addRing(x,y,col2,28*big);for(let i=0;i<(heavy?5:3);i++){const a=rnd(0,6.28);addStreak(x,y,Math.cos(a)*rnd(4,8),Math.sin(a)*rnd(3,6),22,col2);}if(heavy)addGlyph(x,y-28,'鲲',col2,28);break;
   case 'divine':addFlame(x,y,col,heavy?12:6,24*big);addRing(x,y,col2,64*big);addRing(x,y,'#fff',30*big);addPillar(x,col2,heavy?60:36);addStarBurst(x,y,col2,heavy?10:6,7);if(heavy)addGlyph(x,y-32,'神',col2,34);break;
 }
}
function hitBurst(att,def,m,px,py,heavy,isProj){
 const el=ELEM[att.CH.weapon]||ELEM.fist;
 elemBurst(el.id,px,py,att.pal.fx,att.pal.fx2,heavy);
 if(heavy){for(let i=0;i<4;i++){const a=rnd(0,6.283);addStreak(px,py,Math.cos(a)*rnd(6,10),Math.sin(a)*rnd(6,10),rnd(18,32),'#ffffff');}}
}
/* ---------- 通用弹道工具 ---------- */
function emitProj(f,o){
 const p=Object.assign({owner:f.id,x:f.x+f.facing*50,y:GROUND-72,vx:f.facing*8,vy:0,r:12,hits:1,dmg:20,chip:8,t:0,dead:false,ex:false,shape:f.CH.u.shape,col:f.pal.fx,col2:f.pal.fx2,char:f.char,phase:rnd(0,6),kit:f.CH.weapon},o);
 if(p.y<GROUND)p.y=GROUND-(GROUND-p.y)*BATTLE_SCALE; /* 弹道高度随人物放大 */
 p.r=Math.round(p.r*BATTLE_SCALE);
 G.projectiles.push(p);return p;
}
function projExplode(p){
 if(p.exploded)return;p.exploded=true;
 const E=p.explode||{ratio:.4,r:80},att=G.f[p.owner],def=G.f[1-p.owner];
 const el=ELEM[att.CH.weapon]||ELEM.fist,col=p.col,col2=p.col2,sx=p.x,sy=Math.max(GROUND-140,Math.min(GROUND-16,p.y));
 if(p.shape==='soccer')cr7BallBurst(sx,sy,col,col2,E.r>80,true);
 addRing(sx,sy,col,E.r*.9);addRing(sx,sy,col2,E.r*.5);
  if(el.id==='fire'||el.id==='ember'||el.id==='dragon'||el.id==='genesis'||el.id==='magma'){addFlame(sx,sy,col,10,E.r*.28);addPillar(sx,col,E.r*.42);}
  else if(el.id==='earth'){addShock(sx,GROUND-8,E.r,col,18);addDust(sx,GROUND,10);addShard(sx,sy,'#c9a878',8,7);}
  else if(el.id==='ice'){addShard(sx,sy,col2,10,7,[col2,col,'#fff']);}
  else if(el.id==='holy'||el.id==='fate'){addStarBurst(sx,sy,col2,8,7);}
  else if(el.id==='tide'){addRing(sx,sy,col2,E.r*.8);addRing(sx,sy,'#fff',E.r*.45);for(let i=0;i<5;i++)addStreak(sx,sy,rnd(-7,7),rnd(-5,3),24,col);}
  else if(el.id==='shadow'){for(let i=0;i<3;i++)addBolt(sx+rnd(-10,10),sy+rnd(-10,10),sx+rnd(-60,60),sy+rnd(-50,50),i?col2:col,2.4,8);}
  else if(el.id==='gear'){addShard(sx,sy,col2,8,7,[col,col2,'#fff']);}
  else if(el.id==='chrono'){addArc(sx,sy,E.r*.6,0,6.28,col,4,18);}
 else if(el.id==='petal'){for(let i=0;i<8;i++)addP({type:'petal',x:sx,y:sy,vx:rnd(-3.5,3.5),vy:rnd(-3.5,1.5),life:26,max:26,size:rnd(3,5.5),col:i%2?col:col2});}
 if(p.shape!=='soccer')addGlyph(sx,sy-26,el.glyph,col2,26,22);sparks(sx,sy,col,12,8);shake(E.shake||6);G.flash=Math.max(G.flash,p.shape==='soccer'?.2:.12);G.flashColor=col;
 AU.sfx(p.shape==='soccer'?'slam':el.id==='earth'?'quake':el.id==='ice'?'ice':el.id==='holy'?'bell':el.id==='drum'?'drum':el.id==='vine'?'vine':'fire');
 if(!def||def.invuln>0||['down','getup','ko'].includes(def.state))return;
 const dx=Math.abs(def.x-sx),dy=Math.abs((GROUND+def.y-52)-sy);
 if(dx<E.r+26&&(E.r>=90||dy<E.r+46)){
  resolveHit(att,def,{dmg:Math.max(4,Math.round(p.dmg*(E.ratio||.4))),hs:22,bs:12,push:E.push||7,level:E.low?'low':'mid',special:true,chip:24,hitstop:6,shake:6,sfx:'hitH',knockdown:!!E.kd,noElem:true},sx,sy,true);
 }
}
