/* ---------- VER 8.0 角色建模：体型 / 服饰 / 武器 ---------- */
const LOOKS={
 fist:{shW:23.5,hipW:15,waistK:.32,upper:'arm',fore:'arm',bracer:'trim',glove:1.06,bare:true},
 football:{shW:24,hipW:15,waistK:.32,upper:'vest',fore:'arm',bracer:'trim',glove:.98,shin:'boot',bare:true},
 claw:{shW:21.5,hipW:14,waistK:.3,upper:'suit',fore:'arm',bracer:'metal',glove:.96,shin:'suit'},
 sword:{shW:21.5,hipW:15,waistK:.3,upper:'suit',fore:'vest2',bracer:'trim',glove:.92},
 ice:{shW:22,hipW:15,waistK:.31,upper:'suit',fore:'arm',bracer:'trim',glove:1.02,shin:'boot'},
 fan:{shW:17.5,hipW:13,waistK:.28,upper:'vest2',fore:'arm',bracer:null,glove:.82,hem:23},
 hammer:{shW:29.5,hipW:19.5,waistK:.35,upper:'arm',fore:'arm',bracer:'trim',glove:1.22,bare:true,shin:'boot'},
 gun:{shW:21,hipW:14,waistK:.3,upper:'suit',fore:'vest2',bracer:'metal',glove:.96,shin:'boot'},
 talisman:{shW:21.5,hipW:15,waistK:.31,upper:'vest',fore:'vest',bracer:'trim',glove:.9},
 chain:{shW:24.5,hipW:15.5,waistK:.32,upper:'arm',fore:'arm',bracer:'trim',glove:1.06,bare:true},
 orbstaff:{shW:17,hipW:12.5,waistK:.27,upper:'vest2',fore:'arm',bracer:'metal',glove:.8,hem:22},
 dragonclaw:{shW:27.5,hipW:18.5,waistK:.34,upper:'metal',fore:'metal',bracer:'trim',glove:1.16,shin:'boot'},
 greatsword:{shW:28.5,hipW:18.5,waistK:.34,upper:'metal',fore:'metal',bracer:'trim',glove:1.16,shin:'boot'},
 brush:{shW:21,hipW:15,waistK:.3,upper:'vest',fore:'vest',bracer:'trim',glove:.9},
 railgun:{shW:21,hipW:14,waistK:.29,upper:'suit',fore:'metal',bracer:'metal',glove:.96,shin:'boot'},
 drumstick:{shW:28.5,hipW:18,waistK:.36,upper:'arm',fore:'arm',bracer:'trim',glove:1.1,bare:true},
 vine:{shW:17.5,hipW:12.5,waistK:.28,upper:'arm',fore:'arm',bracer:'trim',glove:.8,hem:21},
  mirror:{shW:17.5,hipW:12.5,waistK:.27,upper:'vest2',fore:'arm',bracer:null,glove:.8,hem:23},
  gavel:{shW:30.5,hipW:19.5,waistK:.35,upper:'suit',fore:'suit',bracer:'trim',glove:1.14,shin:'boot'},
  /* VER 9.0 六位新斗士 */
  shadow:{shW:18,hipW:13,waistK:.28,upper:'vest2',fore:'arm',bracer:'metal',glove:.8,hem:21},
  spear:{shW:26,hipW:17,waistK:.33,upper:'arm',fore:'metal',bracer:'trim',glove:1.1,bare:true,shin:'boot'},
  trident:{shW:19,hipW:13.5,waistK:.29,upper:'vest',fore:'arm',bracer:'trim',glove:.84,hem:22},
  threads:{shW:21.5,hipW:15,waistK:.3,upper:'vest',fore:'vest2',bracer:'metal',glove:.92},
  cards:{shW:20,hipW:14,waistK:.29,upper:'vest',fore:'arm',bracer:null,glove:.88},
  scythe:{shW:25.5,hipW:17,waistK:.33,upper:'suit',fore:'metal',bracer:'trim',glove:1.06,shin:'boot'},
  /* VER 10 六位新斗士 */
  bow:{shW:17.5,hipW:12.5,waistK:.28,upper:'vest2',fore:'arm',bracer:'trim',glove:.82,hem:22},
  shield:{shW:29,hipW:19,waistK:.35,upper:'arm',fore:'metal',bracer:'trim',glove:1.2,bare:true,shin:'boot'},
  bomb:{shW:22,hipW:15,waistK:.31,upper:'vest',fore:'arm',bracer:'trim',glove:1.0,shin:'boot'},
 twinblade:{shW:22.5,hipW:15,waistK:.3,upper:'suit',fore:'vest2',bracer:'trim',glove:.94},
 glaive:{shW:24,hipW:16,waistK:.31,upper:'vest2',fore:'arm',bracer:'metal',glove:1.0,shin:'boot'},
 divine:{shW:29,hipW:19,waistK:.34,upper:'metal',fore:'metal',bracer:'trim',glove:1.18,shin:'boot'},
 /* VER 11 */
 thunderfist:{shW:23.5,hipW:15,waistK:.32,upper:'arm',fore:'arm',bracer:'trim',glove:1.06,bare:true},
 football:{shW:24,hipW:15,waistK:.32,upper:'vest',fore:'arm',bracer:'trim',glove:.98,shin:'boot',bare:true},
 frostblade:{shW:21,hipW:14.5,waistK:.3,upper:'suit',fore:'vest2',bracer:'trim',glove:.92},
 emberclaw:{shW:21.5,hipW:14,waistK:.3,upper:'suit',fore:'arm',bracer:'metal',glove:.96,shin:'suit'},
 staraxe:{shW:29.5,hipW:19.5,waistK:.35,upper:'arm',fore:'arm',bracer:'trim',glove:1.22,bare:true,shin:'boot'},
 voidscythe:{shW:23,hipW:15,waistK:.31,upper:'vest2',fore:'vest2',bracer:'metal',glove:.94},
 zenblade:{shW:22,hipW:15,waistK:.3,upper:'vest',fore:'vest',bracer:'trim',glove:.92},
 /* VER 12 */
 jadedragon:{shW:22.5,hipW:15,waistK:.3,upper:'suit',fore:'arm',bracer:'trim',glove:.98,cape:true},
 tigerfist:{shW:26,hipW:17.5,waistK:.33,upper:'metal',fore:'metal',bracer:'trim',glove:1.12,shin:'boot',cape:true},
 windblade:{shW:21,hipW:14.5,waistK:.3,upper:'suit',fore:'vest2',bracer:'trim',glove:.92},
 stinger:{shW:20.5,hipW:13.5,waistK:.29,upper:'suit',fore:'arm',bracer:'metal',glove:.9,shin:'suit'},
 flamedge:{shW:22,hipW:15,waistK:.3,upper:'vest',fore:'arm',bracer:'trim',glove:.94},
 ironfist:{shW:31,hipW:20.5,waistK:.36,upper:'metal',fore:'metal',bracer:'trim',glove:1.26,shin:'boot'}
};
function pcol(pal,key){return key?(pal[key]||key):null;}
function seg8(c,x1,y1,x2,y2,w,col){c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();}
function gp8(c,x,y,rx,ry,rot){c.beginPath();c.ellipse(x,y,rx,ry,rot||0,0,7);}
function starPath8(c,x,y,R,r,n,rot){c.beginPath();for(let i=0;i<n*2;i++){const a=(rot||0)+i*Math.PI/n,rr=i%2?r:R;const px=x+Math.cos(a)*rr,py=y+Math.sin(a)*rr;if(i===0)c.moveTo(px,py);else c.lineTo(px,py);}c.closePath();}
function spikePath8(c,x,y,ang,len,w){const bx=Math.cos(ang),by=Math.sin(ang),px=-by,py=bx;c.beginPath();c.moveTo(x-px*w,y-py*w);c.quadraticCurveTo(x+bx*len*.6-px*w*.35,y+by*len*.6-py*w*.35,x+bx*len,y+by*len);c.quadraticCurveTo(x+bx*len*.6+px*w*.35,y+by*len*.6+py*w*.35,x+px*w,y+py*w);c.closePath();}
function ikJ8(rx,ry,tx,ty,l1,l2,bend){let dx=tx-rx,dy=ty-ry;const dist=Math.hypot(dx,dy)||.001,max=l1+l2-.5;if(dist>max){tx=rx+dx/dist*max;ty=ry+dy/dist*max;dx=tx-rx;dy=ty-ry;}
 const d2=Math.hypot(dx,dy)||.001,a=Math.atan2(dy,dx),cos=clamp((l1*l1+d2*d2-l2*l2)/(2*l1*d2),-1,1),ang=a+bend*Math.acos(cos);
 return {jx:rx+Math.cos(ang)*l1,jy:ry+Math.sin(ang)*l1,tx,ty};}
function torsoPts(hx,hy,nx,ny,shW,hipW,waistK){
 const dx=nx-hx,dy=ny-hy,len=Math.hypot(dx,dy)||1,ux=dx/len,uy=dy/len,px=-uy,py=ux;
 const Sx=nx,Sy=ny+1.5,Hx=hx,Hy=hy+4.5;
 const hw=u=>{u=clamp(u,0,1);if(u<.38)return lerp(shW*.5,shW*.43,u/.38);if(u<.72)return lerp(shW*.43,shW*waistK,(u-.38)/.34);return lerp(shW*waistK,hipW*.5,(u-.72)/.28);};
 const at=(u,v)=>[Sx+(Hx-Sx)*u+px*hw(u)*v,Sy+(Hy-Sy)*u+py*hw(u)*v];
 return {ux,uy,px,py,shW,hipW,len,at};
}
function drawArm8(c,front,sx,sy,tx,ty,pal,K,armW,edge,fem,simple,t){
 const j=ikJ8(sx,sy,tx,ty,20,20,1);
 const uc=pcol(pal,K.upper)||pal.suit,fc=pcol(pal,K.fore)||pal.arm;
 seg8(c,sx,sy,j.jx,j.jy,armW+3.4,edge);seg8(c,j.jx,j.jy,j.tx,j.ty,armW+2.6,edge);
 seg8(c,sx,sy,j.jx,j.jy,armW,uc);
 if(!simple&&!fem){c.globalAlpha=.32;seg8(c,sx,sy-1,j.jx,j.jy-1,Math.max(1.2,armW*.3),'#ffffff');c.globalAlpha=1;}
 seg8(c,j.jx,j.jy,j.tx,j.ty,armW*.86,fc);
 if(!simple&&!fem){c.globalAlpha=.22;seg8(c,j.jx,j.jy-1,j.tx,j.ty-1,Math.max(1,armW*.24),'#ffffff');c.globalAlpha=1;}
 c.fillStyle=uc;c.beginPath();c.arc(sx,sy,armW*.72,0,7);c.fill();c.strokeStyle=edge;c.lineWidth=1.6;c.beginPath();c.arc(sx,sy,armW*.72,0,7);c.stroke();
 if(fem&&!simple){c.globalAlpha=.32;seg8(c,j.jx,j.jy-1,j.tx,j.ty-1,Math.max(1,armW*.28),'#ffffff');c.globalAlpha=1;}
 if(K.bracer){const bc=pcol(pal,K.bracer)||pal.trim;
  const mx=lerp(j.jx,j.tx,.58),my=lerp(j.jy,j.ty,.58),mx2=lerp(j.jx,j.tx,.9),my2=lerp(j.jy,j.ty,.9);
  seg8(c,mx,my,mx2,my2,armW*.98,bc);
  if(!simple){c.globalAlpha=.55;seg8(c,mx,my,mx2,my2,Math.max(1,armW*.2),'#ffffff');c.globalAlpha=1;}}
 if(K.shW>=27&&!fem){c.fillStyle=pal.trim;c.beginPath();c.arc(j.jx,j.jy,armW*.5,0,7);c.fill();c.fillStyle=shade(pal.trim,.68);c.beginPath();c.arc(j.jx,j.jy,armW*.22,0,7);c.fill();}
 const gr=armW*(K.glove||1)*(fem?.82:.78);
 c.fillStyle=pal.glove;c.beginPath();c.arc(j.tx,j.ty,gr,0,7);c.fill();
 c.strokeStyle=edge;c.lineWidth=1.2;c.beginPath();c.arc(j.tx,j.ty,gr,0,7);c.stroke();
 if(!simple){c.globalAlpha=.55;c.fillStyle='#ffffff';c.beginPath();c.arc(j.tx-1,j.ty-gr*.35,gr*.28,0,7);c.fill();c.globalAlpha=1;}
 return [j.tx,j.ty];
}
function drawLeg8(c,back,hx,hy,fx,fy,legW,pal,K,fem,edge,simple){
 const j=ikJ8(hx,hy,fx,fy,27,27,-1);
 const th=pcol(pal,K.thigh||'leg')||pal.leg,sh=pcol(pal,K.shin||'leg')||pal.leg,bt=pcol(pal,K.boot||'boot')||pal.boot;
 seg8(c,hx,hy,j.jx,j.jy,legW+2.2,edge);seg8(c,j.jx,j.jy,j.tx,j.ty,legW+1.7,edge);
 seg8(c,hx,hy,j.jx,j.jy,legW,th);
 if(!simple){c.globalAlpha=back?.16:.26;seg8(c,hx,hy-1,j.jx,j.jy-1,Math.max(1.2,legW*.3),'#ffffff');c.globalAlpha=1;}
 seg8(c,j.jx,j.jy,j.tx,j.ty,legW*.84,sh);
 if(K.shW>=24&&!fem){c.fillStyle=pal.trim;c.beginPath();c.arc(j.jx,j.jy,legW*.42,0,7);c.fill();}
 const bw=Math.max(15,legW*1.85),bh=Math.max(8,legW*.95),bx=j.tx-bw*.42,by=j.ty-bh+2;
 c.fillStyle=bt;rr(c,bx,by,bw,bh,Math.min(4,bh*.45));c.fill();
 c.strokeStyle=edge;c.lineWidth=1.2;rr(c,bx,by,bw,bh,Math.min(4,bh*.45));c.stroke();
 c.globalAlpha=.85;c.fillStyle=pal.trim;rr(c,j.tx+bw*.08,by+bh*.18,bw*.26,bh*.4,1.5);c.fill();c.globalAlpha=1;
 c.fillStyle=shade(bt,.55);c.fillRect(bx+bw*.08,j.ty+bh*.22-2,bw*.52,2.2);
 if(!simple){c.globalAlpha=.3;c.fillStyle='#ffffff';c.fillRect(bx+bw*.2,by+bh*.2,bw*.3,1.4);c.globalAlpha=1;}
 return [j.tx,j.ty];
}
function drawSkirt8(c,f,pal,hx,hy,K,look,t){
 const hemW=K.hem||22,flow=clamp(-(f.vx||0)*(f.facing||1)*1.5,-11,11),air=f.y<0?6:0,sway=Math.sin(t*.11)*2.6+flow,hemY=hy+28+air;
 const base=look==='vine'?pal.vest:look==='mirror'?mixCol(pal.vest2,pal.vest,.4):pal.vest2;
 c.fillStyle=base;c.beginPath();
 c.moveTo(hx-8,hy-3);c.quadraticCurveTo(hx-hemW*.8-sway*.4,hy+12,hx-hemW-sway,hemY);
 c.quadraticCurveTo(hx-hemW*.4-sway*.5,hemY+4,hx-1-sway*.2,hemY+1.5);
 c.quadraticCurveTo(hx+hemW*.45-sway*.2,hemY+4,hx+hemW*.95-sway*.35,hemY-2);
 c.quadraticCurveTo(hx+hemW*.72,hy+11,hx+8,hy-3);c.closePath();c.fill();
 c.fillStyle=pal.vest;c.globalAlpha=.8;c.beginPath();
 c.moveTo(hx-2,hy-1);c.quadraticCurveTo(hx+hemW*.2-sway*.2,hy+13,hx+hemW*.18-sway*.25,hemY);
 c.quadraticCurveTo(hx+hemW*.5-sway*.25,hemY+2,hx+hemW*.8-sway*.35,hemY-2);
 c.quadraticCurveTo(hx+hemW*.62,hy+11,hx+7,hy-2);c.closePath();c.fill();c.globalAlpha=1;
 c.strokeStyle=pal.trim;c.lineWidth=1.7;c.globalAlpha=.85;c.beginPath();
 c.moveTo(hx-hemW-sway,hemY);c.quadraticCurveTo(hx-hemW*.4-sway*.5,hemY+4,hx-1-sway*.2,hemY+1.5);
 c.quadraticCurveTo(hx+hemW*.45-sway*.2,hemY+4,hx+hemW*.95-sway*.35,hemY-2);c.stroke();c.globalAlpha=1;
 c.strokeStyle=shade(base,.65);c.lineWidth=1.1;c.globalAlpha=.55;
 c.beginPath();c.moveTo(hx-3,hy+5);c.quadraticCurveTo(hx-5-sway*.3,hy+16,hx-7-sway*.5,hemY-2);c.stroke();
 c.beginPath();c.moveTo(hx+3,hy+5);c.quadraticCurveTo(hx+6-sway*.2,hy+16,hx+8-sway*.4,hemY-3);c.stroke();c.globalAlpha=1;
 if(look==='fan'){c.fillStyle=pal.fx2;for(let i=0;i<3;i++){gp8(c,hx-8+i*8-sway*.35,hemY-7-i%2*4,2.6,1.6,.4);c.fill();}}
 else if(look==='vine'){c.fillStyle=pal.fx;for(let i=0;i<4;i++){const px=hx-hemW*.7+i*11-sway*.4,py=hemY-3-i%2*3;c.save();c.translate(px,py);c.rotate(.5-i*.3);gp8(c,0,0,5,2.2);c.fill();c.restore();}}
 else if(look==='orbstaff'){c.fillStyle=pal.fx2;for(let i=0;i<5;i++)c.fillRect(hx-12+i*6-sway*.3,hy+9+i%2*9,1.8,1.8);}
 else if(look==='mirror'){c.strokeStyle=pal.fx2;c.lineWidth=1.1;c.globalAlpha=.6;c.beginPath();c.moveTo(hx+4,hy+30+air-sway*.4);c.lineTo(hx+7,hy+44+air-sway*.4);c.stroke();c.globalAlpha=1;}
}
function drawTorso8(c,f,pal,hx,hy,nx,ny,K,fem,look,t,simple,edge){
 const T=torsoPts(hx,hy,nx,ny,K.shW,K.hipW,K.waistK),at=T.at;
 // 主轮廓
 c.fillStyle=pal.suit;c.beginPath();
 let p0=at(0,-1);c.moveTo(p0[0],p0[1]);
 p0=at(.38,-1);c.lineTo(p0[0],p0[1]);p0=at(.72,-1);c.lineTo(p0[0],p0[1]);p0=at(1,-1);c.lineTo(p0[0],p0[1]);
 p0=at(1,1);c.lineTo(p0[0],p0[1]);p0=at(.72,1);c.lineTo(p0[0],p0[1]);p0=at(.38,1);c.lineTo(p0[0],p0[1]);p0=at(0,1);c.lineTo(p0[0],p0[1]);c.closePath();c.fill();
 if(K.bare){
  // 裸露胸肌/腹肌（拳手、重装、狂战、鼓手）
  c.fillStyle=pal.arm;c.beginPath();
  p0=at(.06,-.66);c.moveTo(p0[0],p0[1]);p0=at(.38,-.66);c.lineTo(p0[0],p0[1]);p0=at(.72,-.56);c.lineTo(p0[0],p0[1]);p0=at(.98,-.56);c.lineTo(p0[0],p0[1]);
  p0=at(.98,.56);c.lineTo(p0[0],p0[1]);p0=at(.72,.56);c.lineTo(p0[0],p0[1]);p0=at(.38,.66);c.lineTo(p0[0],p0[1]);p0=at(.06,.66);c.lineTo(p0[0],p0[1]);c.closePath();c.fill();
  c.strokeStyle=shade(pal.arm,.7);c.lineWidth=1.1;c.globalAlpha=.6;
  let q1=at(.12,0),q2=at(.72,0);c.beginPath();c.moveTo(q1[0],q1[1]);c.lineTo(q2[0],q2[1]);c.stroke();
  for(const u of[.36,.5,.64]){q1=at(u,-.42);q2=at(u,.42);c.beginPath();c.moveTo(q1[0],q1[1]);c.lineTo(q2[0],q2[1]);c.stroke();}
  q1=at(.16,.42);q2=at(.34,.1);c.beginPath();c.moveTo(q1[0],q1[1]);c.quadraticCurveTo((q1[0]+q2[0])/2-2,(q1[1]+q2[1])/2+5,q2[0],q2[1]);c.stroke();
  q1=at(.16,-.42);q2=at(.34,-.1);c.beginPath();c.moveTo(q1[0],q1[1]);c.quadraticCurveTo((q1[0]+q2[0])/2+2,(q1[1]+q2[1])/2+5,q2[0],q2[1]);c.stroke();
  c.globalAlpha=1;
  // 战袍/外褂两侧布片
  if(look==='fist'||look==='chain'||look==='hammer'){
   c.fillStyle=pal.suit;c.beginPath();
   p0=at(.02,-1);c.moveTo(p0[0],p0[1]);p0=at(.7,-.74);c.lineTo(p0[0],p0[1]);p0=at(.98,-.56);c.lineTo(p0[0],p0[1]);p0=at(.98,-.86);c.lineTo(p0[0],p0[1]);p0=at(.02,-.86);c.closePath();c.fill();
   c.beginPath();p0=at(.02,1);c.moveTo(p0[0],p0[1]);p0=at(.7,.74);c.lineTo(p0[0],p0[1]);p0=at(.98,.56);c.lineTo(p0[0],p0[1]);p0=at(.98,.86);c.lineTo(p0[0],p0[1]);p0=at(.02,.86);c.closePath();c.fill();
  }
 }else{
  // 内衬背心
  c.fillStyle=pal.vest2;c.beginPath();
  p0=at(.04,-.66);c.moveTo(p0[0],p0[1]);p0=at(.38,-.68);c.lineTo(p0[0],p0[1]);p0=at(.72,-.58);c.lineTo(p0[0],p0[1]);p0=at(.97,-.6);c.lineTo(p0[0],p0[1]);
  p0=at(.97,.6);c.lineTo(p0[0],p0[1]);p0=at(.72,.58);c.lineTo(p0[0],p0[1]);p0=at(.38,.68);c.lineTo(p0[0],p0[1]);p0=at(.04,.66);c.lineTo(p0[0],p0[1]);c.closePath();c.fill();
  // 前襟亮面
  c.fillStyle=pal.vest;c.globalAlpha=.94;c.beginPath();
  p0=at(.04,.24);c.moveTo(p0[0],p0[1]);p0=at(.4,.26);c.lineTo(p0[0],p0[1]);p0=at(.72,.3);c.lineTo(p0[0],p0[1]);p0=at(.97,.3);c.lineTo(p0[0],p0[1]);
  p0=at(.97,.6);c.lineTo(p0[0],p0[1]);p0=at(.72,.58);c.lineTo(p0[0],p0[1]);p0=at(.4,.66);c.lineTo(p0[0],p0[1]);p0=at(.04,.64);c.lineTo(p0[0],p0[1]);c.closePath();c.fill();c.globalAlpha=1;
  if(!simple){c.globalAlpha=.18;c.strokeStyle='#ffffff';c.lineWidth=1.2;p0=at(.06,.3);c.beginPath();c.moveTo(p0[0],p0[1]);p0=at(.6,.36);c.lineTo(p0[0],p0[1]);c.stroke();c.globalAlpha=1;}
 }
 // 背侧暗边
 c.strokeStyle=edge;c.lineWidth=1.6;c.globalAlpha=.72;c.beginPath();
 p0=at(0,-1);c.moveTo(p0[0],p0[1]);p0=at(.38,-1);c.lineTo(p0[0],p0[1]);p0=at(.72,-1);c.lineTo(p0[0],p0[1]);p0=at(1,-1);c.lineTo(p0[0],p0[1]);c.stroke();c.globalAlpha=1;
 // 领口
 c.strokeStyle=pal.trim;c.lineWidth=1.8;c.globalAlpha=.85;c.beginPath();
 p0=at(.02,-.3);c.moveTo(p0[0],p0[1]);p0=at(.16,.04);c.lineTo(p0[0],p0[1]);p0=at(.02,.42);c.stroke();c.globalAlpha=1;
 // 腰带（女性由服饰层绘制）
 if(!fem){const b1=at(.84,-.92),b2=at(.84,.92),bc=at(.84,0);
  seg8(c,b1[0],b1[1],b2[0],b2[1],4.8,pal.trim);
  c.fillStyle=pal.metal;c.beginPath();c.arc(bc[0],bc[1],3.1,0,7);c.fill();
  c.fillStyle=shade(pal.trim,.6);c.fillRect(bc[0]-1,bc[1]-2,2,4);}
}
function drawFace8(c,pal,hcx,hcy,t,simple,fem,mood){
 const dark='#241a22',skin=pal.arm;
 c.fillStyle=shade(skin,.8);c.beginPath();c.ellipse(hcx-6.4,hcy+1.6,2.5,3.3,0,0,7);c.fill();
 const ex=hcx+(fem?4.2:4.8),ey=hcy+(fem?-.1:-.5),r=fem?1.8:1.75;
 /* 火柴人式眼睛：两点墨点 + 一点高光（不画眼白 / 虹膜 / 睫毛） */
 c.fillStyle=dark;c.beginPath();c.arc(ex,ey,r,0,7);c.fill();
 if(mood==='glow'){c.fillStyle=pal.eye;c.beginPath();c.arc(ex,ey,r*.52,0,7);c.fill();}
 else{c.fillStyle='rgba(255,255,255,.85)';c.beginPath();c.arc(ex-.55,ey-.6,.55,0,7);c.fill();}
 /* 眉毛：一根短线 */
 const tilt=mood==='angry'?2.1:(mood==='calm'?.15:(mood==='glow'?-.45:.7));
 c.strokeStyle=mood==='angry'?dark:shade(pal.hair,.5);c.lineWidth=fem?1.1:1.45;c.lineCap='round';
 c.beginPath();c.moveTo(ex-3.3,ey-2.7-tilt*.55);c.lineTo(ex+3.1,ey-3.1+tilt*.65);c.stroke();
 /* 嘴：一根短线 */
 c.strokeStyle=shade(skin,.52);c.lineWidth=1.2;c.lineCap='round';
 c.beginPath();c.moveTo(ex-1.7,hcy+5.4);c.lineTo(ex+2.3,hcy+5.2+(fem?-.5:.1));c.stroke();
 if(!simple)glowDot(c,ex+.3,ey,fem?7:8,pal.eye,fem?.2:.28);
}
function drawHead8(c,f,pal,hcx,hcy,nx,ny,t,simple,fem,look,K){
 /* VER 11 新武器沿用对应头部造型 */
 if(look==='thunderfist')look='hammer';else if(look==='frostblade')look='ice';else if(look==='emberclaw')look='claw';else if(look==='staraxe')look='hammer';else if(look==='voidscythe')look='chain';else if(look==='stinger')look='claw';else if(look==='ironfist')look='hammer';else if(look==='football')look='fist';
 if(typeof myHead==='function'&&myHead(c,f,pal,hcx,hcy,nx,ny,t,simple,fem,look,K))return;
 /* 独孤 / 焰罗 / 朔风 专属剑客头型 */
 if(look==='zenblade'){seg8(c,nx-1,ny+2,hcx-1,hcy+8,5,shade(pal.arm,.78));c.fillStyle=pal.arm;gp8(c,hcx,hcy+1,10,10.6,0);c.fill();drawFace8(c,pal,hcx,hcy+1,t,simple,false,'calm');
  c.fillStyle='#cfa860';c.beginPath();c.moveTo(hcx-26,hcy-1);c.lineTo(hcx+1,hcy-19);c.lineTo(hcx+28,hcy-1);c.closePath();c.fill();
  c.strokeStyle='#8a6a30';c.lineWidth=1.2;for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(hcx+1,hcy-19);c.lineTo(hcx+6*i,hcy-1);c.stroke();}
  c.strokeStyle=pal.trim;c.lineWidth=1.6;c.beginPath();c.moveTo(hcx-9,hcy-2);c.lineTo(hcx,hcy+10);c.lineTo(hcx+9,hcy-2);c.stroke();return;}
 if(look==='flamedge'){seg8(c,nx-1,ny+2,hcx-1,hcy+8,5.6,shade(pal.arm,.78));c.fillStyle=pal.arm;gp8(c,hcx,hcy,10.6,11.4,0);c.fill();
  c.fillStyle=pal.hair;for(let i=0;i<7;i++){const a=-Math.PI/2+(i-3)*.26,len=12+Math.sin(i*2)*4+(i===3?5:0);spikePath8(c,hcx+(i-3)*3,hcy-5,a,len,3);c.fill();}
  c.fillStyle=pal.trim;spikePath8(c,hcx-8,hcy-8,-2.2,8,2.2);c.fill();spikePath8(c,hcx+8,hcy-8,-.95,8,2.2);c.fill();
  drawFace8(c,pal,hcx,hcy,t,simple,false,'angry');return;}
 if(look==='windblade'){seg8(c,nx-1,ny+2,hcx-1,hcy+8,5,shade(pal.arm,.78));c.fillStyle=pal.arm;gp8(c,hcx,hcy,10.2,11,0);c.fill();
  c.fillStyle=pal.hair;c.beginPath();c.moveTo(hcx-11,hcy+1);c.quadraticCurveTo(hcx-15,hcy-14,hcx+2,hcy-13);c.lineTo(hcx+16,hcy-9);c.lineTo(hcx+6,hcy-6);c.lineTo(hcx-3,hcy-8);c.closePath();c.fill();
  seg8(c,hcx-10,hcy-7,hcx+11,hcy-6.5,3,pal.fx2);c.strokeStyle=pal.hair;c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(hcx-10,hcy-7);c.quadraticCurveTo(hcx-26,hcy-14+Math.sin(t*.2)*4,hcx-34,hcy-2+Math.sin(t*.2)*5);c.stroke();
  drawFace8(c,pal,hcx,hcy,t,simple,false,'calm');return;}
 /* 无双级：中国之龙 / 中国之虎 专属头型（精细建模） */
 if(look==='jadedragon'||look==='tigerfist'){
  const jd=look==='jadedragon';
  seg8(c,nx-1,ny+2,hcx-1,hcy+8,jd?5:5.8,shade(pal.arm,.78));
  c.fillStyle=pal.arm;gp8(c,hcx,hcy,10.4,11.2,0);c.fill();
  if(jd){
   c.fillStyle=pal.hair;c.beginPath();c.moveTo(hcx-11,hcy+2);c.quadraticCurveTo(hcx-15,hcy-14,hcx,hcy-14);c.quadraticCurveTo(hcx+15,hcy-14,hcx+11,hcy-2);c.lineTo(hcx+5,hcy-8);c.lineTo(hcx,hcy-6);c.lineTo(hcx-5,hcy-8);c.closePath();c.fill();
   c.beginPath();c.moveTo(hcx-11,hcy-1);c.quadraticCurveTo(hcx-18,hcy+14+Math.sin(t*.1)*3,hcx-15,hcy+34);c.quadraticCurveTo(hcx-8,hcy+16,hcx-7,hcy-2);c.closePath();c.fill();
   c.fillStyle=pal.metal;spikePath8(c,hcx-7,hcy-11,-1.9,8,2.4);c.fill();spikePath8(c,hcx+7,hcy-11,-1.24,8,2.4);c.fill();
   rr(c,hcx-8,hcy-13,16,4,1.6);c.fillStyle=pal.trim;c.fill();
   c.fillStyle=pal.fx;c.beginPath();c.arc(hcx,hcy-11,1.8,0,7);c.fill();
   if(!simple)glowDot(c,hcx,hcy-12,18,pal.fx,.3);
   drawFace8(c,pal,hcx,hcy,t,simple,false,'glow');
  }else{
   c.fillStyle=pal.hair;for(let i=0;i<6;i++){const ln=10+Math.sin(i*1.4)*4+(i===2?4:0);spikePath8(c,hcx-8+i*3.1,hcy-5,(-Math.PI/2)+(i-2.5)*.2,ln,2.7);c.fill();}
   c.fillStyle=pal.vest2;c.beginPath();c.moveTo(hcx-11,hcy-8);c.quadraticCurveTo(hcx-16,hcy-20,hcx-9,hcy-24);c.lineTo(hcx-5,hcy-15);c.closePath();c.fill();c.beginPath();c.moveTo(hcx+11,hcy-8);c.quadraticCurveTo(hcx+16,hcy-20,hcx+9,hcy-24);c.lineTo(hcx+5,hcy-15);c.closePath();c.fill();
   rr(c,hcx-11,hcy-10,22,4.4,1.8);c.fillStyle=pal.trim;c.fill();
   c.strokeStyle=pal.fx2;c.lineWidth=1.1;c.beginPath();c.moveTo(hcx-5,hcy+2);c.lineTo(hcx-2,hcy+5.4);c.stroke();c.beginPath();c.moveTo(hcx+3,hcy+2);c.lineTo(hcx+6,hcy+5.4);c.stroke();
   drawFace8(c,pal,hcx,hcy,t,simple,false,'angry');
  }
  return;}
 seg8(c,nx-1,ny+2,hcx-1,hcy+8,fem?4.6:5.8,shade(pal.arm,.78));
 const skin=pal.arm;
 switch(look){
 case 'fist':{
  c.fillStyle=pal.hair;for(let i=0;i<5;i++){const bx=hcx-9+i*4.3,fh=10+Math.sin(t*.28+i*1.8)*3.2+(i===2?4:0);spikePath8(c,bx,hcy-4,(-Math.PI/2)+(i-2)*.28,fh,3.1);c.fill();}
  c.fillStyle=skin;gp8(c,hcx,hcy,10.4,11.2,0);c.fill();
  c.fillStyle=pal.hair;c.beginPath();c.moveTo(hcx-10,hcy-2);c.quadraticCurveTo(hcx-9,hcy-13,hcx+1,hcy-12);c.quadraticCurveTo(hcx+9,hcy-11,hcx+10,hcy-4);c.lineTo(hcx+5,hcy-7);c.lineTo(hcx+1,hcy-4);c.lineTo(hcx-4,hcy-7);c.closePath();c.fill();
  drawFace8(c,pal,hcx,hcy,t,simple,false,'glow');
  c.strokeStyle=pal.scarf;c.lineWidth=3.2;c.lineCap='round';c.beginPath();c.moveTo(hcx-10,hcy-5.4);c.quadraticCurveTo(hcx,hcy-8.4,hcx+10.4,hcy-4.6);c.stroke();
  c.fillStyle=pal.metal;c.beginPath();c.arc(hcx+2,hcy-6.8,1.8,0,7);c.fill();break;}
 case 'claw':{
  c.fillStyle=skin;gp8(c,hcx,hcy,10.3,11,0);c.fill();
  c.strokeStyle=pal.hair;c.lineCap='round';c.lineWidth=5;c.beginPath();c.moveTo(hcx-8,hcy-6);c.quadraticCurveTo(hcx-22,hcy-2+Math.sin(t*.16)*3,hcx-28,hcy+16+Math.sin(t*.12)*5);c.stroke();
  c.fillStyle=pal.hair;for(let i=0;i<4;i++){spikePath8(c,hcx-6+i*4,hcy-6,(-Math.PI/2)+(i-1.5)*.35,9+Math.sin(t*.25+i)*2,3.4);c.fill();}
  c.fillStyle=pal.suit;c.fillRect(hcx-10.4,hcy-8,20.8,4.4);
  c.fillStyle=pal.metal;rr(c,hcx-5,hcy-8.6,11,4.8,1.5);c.fill();
  c.fillStyle=pal.eye;c.beginPath();c.arc(hcx+.5,hcy-6.2,1.3,0,7);c.fill();
  drawFace8(c,pal,hcx,hcy,t,simple,false,'angry');
  c.fillStyle=pal.vest2;c.beginPath();c.moveTo(hcx-2,hcy+1.6);c.quadraticCurveTo(hcx+4,hcy+4.4,hcx+10.2,hcy+.6);c.lineTo(hcx+9,hcy+8);c.quadraticCurveTo(hcx+2,hcy+12.6,hcx-6,hcy+8);c.closePath();c.fill();
  c.strokeStyle=pal.trim;c.lineWidth=1.1;c.globalAlpha=.7;c.beginPath();c.moveTo(hcx-1,hcy+3.4);c.quadraticCurveTo(hcx+4,hcy+5.6,hcx+9.4,hcy+2.8);c.stroke();c.globalAlpha=1;break;}
 case 'sword':{
  c.fillStyle=skin;gp8(c,hcx,hcy,10.2,11,0);c.fill();
  c.fillStyle=pal.hair;c.beginPath();c.moveTo(hcx-11,hcy+2);c.quadraticCurveTo(hcx-13,hcy-12,hcx+1,hcy-13);c.quadraticCurveTo(hcx+12,hcy-12,hcx+11,hcy-3);c.lineTo(hcx+6,hcy-6);c.lineTo(hcx+2,hcy-3);c.lineTo(hcx-3,hcy-7);c.closePath();c.fill();
  c.beginPath();c.moveTo(hcx-10,hcy-4);c.quadraticCurveTo(hcx-14,hcy+6,hcx-10,hcy+14);c.lineTo(hcx-6,hcy+6);c.closePath();c.fill();
  const fl=Math.sin(t*.09)*5;
  c.strokeStyle=pal.hair;c.lineCap='round';c.lineWidth=6;c.beginPath();c.moveTo(hcx-8,hcy-7);c.bezierCurveTo(hcx-26,hcy-16+fl,hcx-38,hcy+2+fl,hcx-34,hcy+28+fl*1.5);c.stroke();
  c.strokeStyle=pal.fx;c.lineWidth=1.5;c.globalAlpha=.55;c.beginPath();c.moveTo(hcx-10,hcy-8);c.bezierCurveTo(hcx-26,hcy-15+fl,hcx-37,hcy+2+fl,hcx-34,hcy+26+fl*1.5);c.stroke();c.globalAlpha=1;
  seg8(c,hcx-9.6,hcy-6.5,hcx+10,hcy-5.5,2.2,pal.fx);
  drawFace8(c,pal,hcx,hcy,t,simple,false,'calm');break;}
 case 'ice':{
  c.fillStyle=skin;gp8(c,hcx,hcy,10.2,11,0);c.fill();
  c.fillStyle=pal.hair;
  c.beginPath();c.moveTo(hcx-11,hcy-1);c.quadraticCurveTo(hcx-15,hcy+10,hcx-12,hcy+22);c.quadraticCurveTo(hcx-8,hcy+12,hcx-7,hcy-4);c.closePath();c.fill();
  c.beginPath();c.moveTo(hcx+11,hcy-3);c.quadraticCurveTo(hcx+14,hcy+8,hcx+11,hcy+18);c.quadraticCurveTo(hcx+8,hcy+8,hcx+7,hcy-5);c.closePath();c.fill();
  c.beginPath();c.moveTo(hcx-11,hcy+1);c.quadraticCurveTo(hcx-12,hcy-12,hcx,hcy-13);c.quadraticCurveTo(hcx+12,hcy-12,hcx+11,hcy-2);c.lineTo(hcx+5,hcy-7);c.lineTo(hcx,hcy-3);c.lineTo(hcx-5,hcy-7);c.closePath();c.fill();
  c.fillStyle=pal.fx2;for(let i=0;i<5;i++){const len=i===2?12:(i===1||i===3?9:6);spikePath8(c,hcx+(i-2)*3.6,hcy-9,(-Math.PI/2)+(i-2)*.32,len,2.3);c.fill();}
  if(!simple)glowDot(c,hcx,hcy-14,20,pal.fx,.3);
  drawFace8(c,pal,hcx,hcy,t,simple,false,'calm');break;}
 case 'fan':{
  c.fillStyle=skin;gp8(c,hcx,hcy,9.7,10.8,0);c.fill();
  c.fillStyle=pal.hair;gp8(c,hcx-9,hcy-9.5,5.4,5.4,0);c.fill();gp8(c,hcx+8.5,hcy-9.5,4.6,4.6,0);c.fill();
  c.beginPath();c.moveTo(hcx-10,hcy+1);c.quadraticCurveTo(hcx-12,hcy-11,hcx,hcy-12);c.quadraticCurveTo(hcx+12,hcy-11,hcx+11,hcy-2);c.lineTo(hcx+6,hcy-7);c.lineTo(hcx+2,hcy-5);c.lineTo(hcx-3,hcy-8);c.lineTo(hcx-7,hcy-4);c.closePath();c.fill();
  c.strokeStyle=pal.fx2;c.lineWidth=2;c.lineCap='round';const rw=Math.sin(t*.16)*3;
  c.beginPath();c.moveTo(hcx-11,hcy-6);c.quadraticCurveTo(hcx-22,hcy-2+rw,hcx-26,hcy+12+rw*1.5);c.stroke();
  c.beginPath();c.moveTo(hcx+10,hcy-6);c.quadraticCurveTo(hcx+19,hcy-1-rw,hcx+22,hcy+10-rw*1.5);c.stroke();
  c.fillStyle=pal.fx2;for(let i=0;i<5;i++){const a=i*1.256;gp8(c,hcx-9.5+Math.cos(a)*3,hcy-10+Math.sin(a)*3,2.2,2.2,0);c.fill();}c.fillStyle='#ffd166';c.beginPath();c.arc(hcx-9.5,hcy-10,1.6,0,7);c.fill();
  drawFace8(c,pal,hcx,hcy,t,simple,true,'');break;}
 case 'hammer':{
  c.fillStyle=skin;gp8(c,hcx,hcy,10.8,11.6,0);c.fill();
  c.fillStyle=shade(skin,.84);c.globalAlpha=.5;gp8(c,hcx+2,hcy+7,7,4.2,0);c.fill();c.globalAlpha=1;
  c.fillStyle=pal.hair;for(let i=0;i<6;i++){const ln=11+Math.sin(i*1.3)*4;spikePath8(c,hcx-7+i*2.9,hcy-5,(-Math.PI/2)+(i-2.5)*.16,ln,2.7);c.fill();}
  if(!simple)glowDot(c,hcx,hcy-16,18,pal.fx,.22);
  c.strokeStyle=shade(skin,.55);c.lineWidth=1.2;c.beginPath();c.moveTo(hcx-2,hcy-4);c.lineTo(hcx+1,hcy+2);c.stroke();
  drawFace8(c,pal,hcx,hcy,t,simple,false,'angry');break;}
 case 'gun':{
  c.fillStyle=pal.vest2;c.beginPath();c.moveTo(hcx-13,hcy+14);c.quadraticCurveTo(hcx-19,hcy-4,hcx-8,hcy-13);c.quadraticCurveTo(hcx+2,hcy-18,hcx+11,hcy-12);c.quadraticCurveTo(hcx+17,hcy-5,hcx+12,hcy+3);c.lineTo(hcx+4,hcy+1);c.lineTo(hcx+3,hcy+12);c.closePath();c.fill();
  c.fillStyle=pal.head;c.beginPath();c.moveTo(hcx-5,hcy+9);c.quadraticCurveTo(hcx-8,hcy-4,hcx+1,hcy-8);c.quadraticCurveTo(hcx+11,hcy-7,hcx+10,hcy+2);c.lineTo(hcx+1,hcy+10);c.closePath();c.fill();
  c.strokeStyle=pal.fx;c.lineWidth=1.6;c.globalAlpha=.6;c.beginPath();c.moveTo(hcx-8,hcy-13);c.quadraticCurveTo(hcx+2,hcy-18,hcx+11,hcy-12);c.stroke();c.globalAlpha=1;
  c.fillStyle=pal.eye;c.beginPath();c.moveTo(hcx+2,hcy-1.6);c.lineTo(hcx+9,hcy-2.6);c.lineTo(hcx+8.4,hcy+.6);c.lineTo(hcx+3,hcy+1.4);c.closePath();c.fill();
  if(!simple)glowDot(c,hcx+6,hcy-1,12,pal.eye,.6);
  c.strokeStyle=pal.scarf;c.lineWidth=5.4;c.lineCap='round';c.beginPath();c.moveTo(hcx-8,hcy+10);c.quadraticCurveTo(hcx,hcy+13,hcx+8,hcy+8);c.stroke();
  c.strokeStyle=pal.trim;c.lineWidth=1.1;c.globalAlpha=.6;c.beginPath();c.moveTo(hcx-5,hcy+11);c.quadraticCurveTo(hcx+1,hcy+13,hcx+6,hcy+10);c.stroke();c.globalAlpha=1;break;}
 case 'talisman':{
  c.fillStyle=skin;gp8(c,hcx,hcy,10.2,11.2,0);c.fill();
  c.fillStyle=pal.hair;
  c.beginPath();c.moveTo(hcx-11,hcy+1);c.quadraticCurveTo(hcx-15,hcy+12,hcx-11,hcy+24);c.quadraticCurveTo(hcx-8,hcy+12,hcx-7,hcy-4);c.closePath();c.fill();
  c.beginPath();c.moveTo(hcx-11,hcy);c.quadraticCurveTo(hcx-12,hcy-12,hcx,hcy-13);c.quadraticCurveTo(hcx+12,hcy-12,hcx+11,hcy-2);c.lineTo(hcx+5,hcy-7);c.lineTo(hcx,hcy-4);c.lineTo(hcx-5,hcy-7);c.closePath();c.fill();
  gp8(c,hcx-2,hcy-16,4.4,4,0);c.fill();
  c.fillStyle=pal.metal;rr(c,hcx-7,hcy-19,10,4,1.5);c.fill();
  seg8(c,hcx-11,hcy-16,hcx+3,hcy-18,1.6,pal.fx2);
  c.fillStyle=pal.fx2;c.beginPath();c.moveTo(hcx+3,hcy-6.2);c.lineTo(hcx+4.6,hcy-4.4);c.lineTo(hcx+3,hcy-2.6);c.lineTo(hcx+1.4,hcy-4.4);c.closePath();c.fill();
  drawFace8(c,pal,hcx,hcy,t,simple,false,'glow');break;}
 case 'chain':{
  c.fillStyle=skin;gp8(c,hcx,hcy,10.5,11.4,0);c.fill();
  c.fillStyle=pal.hair;for(let i=0;i<7;i++){const ln=10+Math.sin(i*1.7)*5+(i===1||i===5?5:0);spikePath8(c,hcx-9+i*3,hcy-4,(-Math.PI/2)+(i-3)*.2,ln,2.6);c.fill();}
  c.beginPath();c.moveTo(hcx-11,hcy-1);c.lineTo(hcx-15,hcy+8+Math.sin(t*.2)*2);c.lineTo(hcx-9,hcy+2);c.closePath();c.fill();
  if(!simple)glowDot(c,hcx,hcy-16,20,pal.fx,.3);
  c.strokeStyle='#ffb08a';c.lineWidth=1.2;c.beginPath();c.moveTo(hcx+2,hcy-5);c.lineTo(hcx+8,hcy-3.6);c.stroke();
  drawFace8(c,pal,hcx,hcy,t,simple,false,'angry');break;}
 case 'orbstaff':{
  c.fillStyle=skin;gp8(c,hcx,hcy,9.7,10.8,0);c.fill();
  c.fillStyle=pal.hair;c.beginPath();c.moveTo(hcx-10.5,hcy+1);c.quadraticCurveTo(hcx-12,hcy-11,hcx,hcy-12.5);c.quadraticCurveTo(hcx+12,hcy-11,hcx+11,hcy-2);c.lineTo(hcx+6,hcy-7);c.lineTo(hcx+1,hcy-5);c.lineTo(hcx-4,hcy-8);c.closePath();c.fill();
  c.fillStyle=pal.fx2;starPath8(c,hcx-9.5,hcy-8.5,4,1.7,4,t*.02);c.fill();starPath8(c,hcx+9,hcy-8.5,3.4,1.5,4,-t*.02);c.fill();
  if(!simple)glowDot(c,hcx,hcy-14,18,pal.fx2,.3);
  drawFace8(c,pal,hcx,hcy,t,simple,true,'');break;}
 case 'dragonclaw':{
  c.fillStyle=skin;gp8(c,hcx,hcy,10.8,11.6,0);c.fill();
  c.fillStyle=pal.hair;for(let i=0;i<5;i++){spikePath8(c,hcx-8+i*3.4,hcy-6,(-Math.PI/2)+(i-2)*.3,10+Math.sin(i*1.5)*3,3);c.fill();}
  c.strokeStyle=pal.metal;c.lineCap='round';c.lineWidth=4.6;
  c.beginPath();c.moveTo(hcx-5,hcy-8);c.quadraticCurveTo(hcx-14,hcy-18,hcx-11,hcy-30);c.stroke();
  c.beginPath();c.moveTo(hcx+5,hcy-8);c.quadraticCurveTo(hcx+15,hcy-17,hcx+13,hcy-29);c.stroke();
  c.strokeStyle=pal.fx2;c.lineWidth=1.4;c.beginPath();c.moveTo(hcx-6,hcy-11);c.lineTo(hcx-12,hcy-16);c.moveTo(hcx+6,hcy-11);c.lineTo(hcx+12,hcy-16);c.stroke();
  c.fillStyle=pal.fx;c.beginPath();c.moveTo(hcx+3,hcy-7);c.lineTo(hcx+5.4,hcy-4.4);c.lineTo(hcx+3,hcy-2);c.lineTo(hcx+.6,hcy-4.4);c.closePath();c.fill();
  if(!simple)glowDot(c,hcx,hcy-14,24,pal.fx,.35);
  drawFace8(c,pal,hcx,hcy,t,simple,false,'glow');break;}
 case 'greatsword':{
  c.fillStyle=skin;gp8(c,hcx,hcy,10.8,11.6,0);c.fill();
  c.fillStyle=pal.hair;for(let i=0;i<5;i++)spikePath8(c,hcx-8+i*3.4,hcy-6,(-Math.PI/2)+(i-2)*.28,9,3),c.fill();
  c.strokeStyle=pal.metal;c.lineWidth=4.2;c.lineCap='round';
  c.beginPath();c.moveTo(hcx-7,hcy-8);c.quadraticCurveTo(hcx-17,hcy-16,hcx-15,hcy-28);c.stroke();
  c.beginPath();c.moveTo(hcx+7,hcy-8);c.quadraticCurveTo(hcx+18,hcy-16,hcx+17,hcy-27);c.stroke();
  c.fillStyle=pal.metal;c.beginPath();c.moveTo(hcx-10,hcy-9);c.lineTo(hcx-12,hcy-17);c.lineTo(hcx-6,hcy-13);c.lineTo(hcx-3,hcy-23);c.lineTo(hcx,hcy-15);c.lineTo(hcx+3,hcy-23);c.lineTo(hcx+6,hcy-13);c.lineTo(hcx+12,hcy-17);c.lineTo(hcx+10,hcy-9);c.closePath();c.fill();
  c.fillStyle=pal.fx;c.beginPath();c.arc(hcx,hcy-12,2.1,0,7);c.fill();
  if(!simple)glowDot(c,hcx,hcy-16,30,pal.fx,.45);
  drawFace8(c,pal,hcx,hcy,t,simple,false,'glow');break;}
 case 'brush':{
  c.fillStyle=skin;gp8(c,hcx,hcy,10.2,11.2,0);c.fill();
  c.fillStyle=pal.hair;c.beginPath();c.moveTo(hcx-11,hcy+1);c.quadraticCurveTo(hcx-12,hcy-12,hcx,hcy-13);c.quadraticCurveTo(hcx+12,hcy-12,hcx+11,hcy-2);c.lineTo(hcx+6,hcy-7);c.lineTo(hcx+2,hcy-4);c.lineTo(hcx-3,hcy-8);c.lineTo(hcx-7,hcy-4);c.closePath();c.fill();
  gp8(c,hcx-3,hcy-15,4.2,4,0);c.fill();
  seg8(c,hcx-10,hcy-14,hcx+2,hcy-16,2.4,pal.fx2);
  c.fillStyle=pal.fx2;c.beginPath();c.arc(hcx+3.2,hcy-5.8,1.5,0,7);c.fill();
  drawFace8(c,pal,hcx,hcy,t,simple,false,'calm');break;}
 case 'railgun':{
  c.fillStyle=skin;gp8(c,hcx,hcy,10.2,11,0);c.fill();
  c.fillStyle=pal.hair;for(let i=0;i<5;i++)spikePath8(c,hcx-5+i*2.6,hcy-6,(-Math.PI/2)+(i-2)*.14,11+(i===2?4:0)+Math.sin(i)*2,2.5),c.fill();
  if(!simple)glowDot(c,hcx,hcy-16,20,pal.fx,.3);
  c.fillStyle=pal.vest2;rr(c,hcx-2,hcy-6,13,6,2);c.fill();
  c.fillStyle=pal.fx;c.globalAlpha=.92;rr(c,hcx-1,hcy-5,11,3.8,1.4);c.fill();c.globalAlpha=1;
  if(!simple){c.globalAlpha=.65;c.fillStyle='#fff';rr(c,hcx-1,hcy-5,11,1.2,1);c.fill();c.globalAlpha=1;glowDot(c,hcx+5,hcy-3,12,pal.fx,.45);}
  c.fillStyle=pal.metal;rr(c,hcx-9,hcy-3,5,7,1.5);c.fill();c.fillStyle=pal.fx2;c.beginPath();c.arc(hcx-6.5,hcy+.4,1.3,0,7);c.fill();
  c.strokeStyle=pal.metal;c.lineWidth=1.4;c.beginPath();c.moveTo(hcx-8,hcy-3);c.lineTo(hcx-11,hcy-11);c.stroke();
  c.strokeStyle=shade(skin,.6);c.lineWidth=1.1;c.beginPath();c.moveTo(hcx+4,hcy+5.6);c.lineTo(hcx+8,hcy+5.2);c.stroke();break;}
 case 'drumstick':{
  c.fillStyle=skin;gp8(c,hcx,hcy,10.6,11.4,0);c.fill();
  c.fillStyle=pal.hair;for(let i=0;i<6;i++)spikePath8(c,hcx-8+i*3,hcy-5,(-Math.PI/2)+(i-2.5)*.3,9+Math.sin(i*1.4)*3,2.8),c.fill();
  c.strokeStyle=pal.scarf;c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(hcx-10.5,hcy-5.6);c.quadraticCurveTo(hcx,hcy-8.2,hcx+10.5,hcy-4.8);c.stroke();
  c.fillStyle='#fff';c.beginPath();c.arc(hcx+5,hcy-6.8,2.2,0,7);c.fill();c.fillStyle=pal.fx2;c.beginPath();c.arc(hcx+5,hcy-6.8,1.2,0,7);c.fill();
  const wv=Math.sin(t*.2)*3;c.strokeStyle=pal.scarf;c.lineWidth=3;c.beginPath();c.moveTo(hcx-10,hcy-5);c.quadraticCurveTo(hcx-20,hcy-8+wv,hcx-27,hcy-2+wv);c.stroke();c.beginPath();c.moveTo(hcx-10,hcy-5);c.quadraticCurveTo(hcx-18,hcy+1-wv,hcx-26,hcy+5-wv);c.stroke();
  c.strokeStyle=pal.fx2;c.lineWidth=1.8;c.globalAlpha=.75;c.beginPath();c.moveTo(hcx+2,hcy+2.8);c.lineTo(hcx+8,hcy+2.2);c.moveTo(hcx+3,hcy+4.4);c.lineTo(hcx+8.5,hcy+3.8);c.stroke();c.globalAlpha=1;
  drawFace8(c,pal,hcx,hcy,t,simple,false,'angry');break;}
 case 'vine':{
  c.fillStyle=skin;gp8(c,hcx,hcy,9.7,10.8,0);c.fill();
  c.fillStyle=pal.hair;gp8(c,hcx-9,hcy-9.5,4.8,4.8,0);c.fill();
  c.beginPath();c.moveTo(hcx-10,hcy+1);c.quadraticCurveTo(hcx-12,hcy-11,hcx,hcy-12);c.quadraticCurveTo(hcx+12,hcy-11,hcx+11,hcy-2);c.lineTo(hcx+6,hcy-7);c.lineTo(hcx+1,hcy-5);c.lineTo(hcx-4,hcy-8);c.closePath();c.fill();
  for(let i=0;i<6;i++){const a=Math.PI+i*(Math.PI/5),fx=hcx+Math.cos(a)*10.4,fy=hcy-2+Math.sin(a)*9.6;c.fillStyle=i%2?pal.fx2:'#fff0f6';for(let p2=0;p2<5;p2++){const b=p2*1.256;gp8(c,fx+Math.cos(b)*2.2,fy+Math.sin(b)*2.2,1.9,1.9,0);c.fill();}c.fillStyle='#ffe066';c.beginPath();c.arc(fx,fy,1.4,0,7);c.fill();}
  c.fillStyle=pal.vest;c.save();c.translate(hcx-11,hcy-4);c.rotate(-.7);gp8(c,0,0,5.4,2.4,0);c.fill();c.restore();
  drawFace8(c,pal,hcx,hcy,t,simple,true,'');break;}
 case 'mirror':{
  c.fillStyle=skin;gp8(c,hcx,hcy,9.7,10.8,0);c.fill();
  c.fillStyle=pal.hair;c.beginPath();c.moveTo(hcx-11,hcy+1);c.quadraticCurveTo(hcx-12,hcy-11,hcx,hcy-12.5);c.quadraticCurveTo(hcx+12,hcy-11,hcx+11,hcy-2);c.lineTo(hcx+9,hcy-6);c.lineTo(hcx+2,hcy-5.4);c.lineTo(hcx-6,hcy-6.4);c.closePath();c.fill();
  c.beginPath();c.moveTo(hcx-10.5,hcy-4);c.lineTo(hcx-12,hcy+13);c.lineTo(hcx-7,hcy+13);c.lineTo(hcx-6,hcy-4);c.closePath();c.fill();
  c.beginPath();c.moveTo(hcx+10.5,hcy-4);c.lineTo(hcx+12,hcy+11);c.lineTo(hcx+8,hcy+11);c.lineTo(hcx+7,hcy-4);c.closePath();c.fill();
  c.fillStyle=pal.metal;c.beginPath();c.moveTo(hcx-9,hcy-10);c.lineTo(hcx-4,hcy-14);c.lineTo(hcx+1,hcy-10);c.lineTo(hcx-4,hcy-6);c.closePath();c.fill();
  c.fillStyle=pal.fx;c.beginPath();c.moveTo(hcx-8,hcy-10);c.lineTo(hcx-4,hcy-12.6);c.lineTo(hcx,hcy-10);c.lineTo(hcx-4,hcy-7.4);c.closePath();c.fill();
  if(!simple)glowDot(c,hcx-4,hcy-10,12,pal.fx,.45);
  drawFace8(c,pal,hcx,hcy,t,simple,true,'');break;}
 case 'gavel':{
  const sk2=shade(pal.arm,.62);c.fillStyle=sk2;gp8(c,hcx,hcy,10.6,11.4,0);c.fill();
  c.fillStyle='#cfc6b4';c.beginPath();c.moveTo(hcx-4,hcy+5);c.quadraticCurveTo(hcx-2,hcy+18,hcx+3,hcy+24);c.quadraticCurveTo(hcx+6,hcy+16,hcx+9,hcy+5);c.quadraticCurveTo(hcx+3,hcy+8,hcx-4,hcy+5);c.closePath();c.fill();
  c.strokeStyle='#b8ae9a';c.lineWidth=1;c.globalAlpha=.7;c.beginPath();c.moveTo(hcx+1,hcy+8);c.lineTo(hcx+2,hcy+19);c.moveTo(hcx+5,hcy+8);c.lineTo(hcx+4,hcy+17);c.stroke();c.globalAlpha=1;
  c.strokeStyle='#d8d0bc';c.lineWidth=2;c.lineCap='round';c.beginPath();c.moveTo(hcx+2,hcy+4.6);c.quadraticCurveTo(hcx+6,hcy+6,hcx+9.6,hcy+4.4);c.stroke();
  c.fillStyle=pal.eye;c.beginPath();c.moveTo(hcx+1.6,hcy-2.2);c.lineTo(hcx+8.6,hcy-2.8);c.lineTo(hcx+8,hcy+.4);c.lineTo(hcx+2.4,hcy+.8);c.closePath();c.fill();
  if(!simple)glowDot(c,hcx+5.4,hcy-1.2,12,pal.eye,.55);
  c.fillStyle=pal.vest2;rr(c,hcx-8,hcy-27,17,16,3);c.fill();c.strokeStyle=pal.trim;c.lineWidth=1.4;rr(c,hcx-8,hcy-27,17,16,3);c.stroke();
  rr(c,hcx-9.4,hcy-12.4,19.8,3.4,1.5);c.fill();c.fillStyle=pal.eye;c.beginPath();c.arc(hcx+1,hcy-23,2,0,7);c.fill();
  c.fillStyle=pal.vest2;  rr(c,hcx-34,hcy-25,28,4.6,2.2);c.fill();rr(c,hcx+8,hcy-25,28,4.6,2.2);c.fill();
  c.strokeStyle=pal.trim;c.lineWidth=1.1;c.beginPath();c.moveTo(hcx-34,hcy-20.4);c.lineTo(hcx-6,hcy-20.4);c.moveTo(hcx+8,hcy-20.4);c.lineTo(hcx+36,hcy-20.4);c.stroke();break;}
  /* ---------- VER 9.0 六位新斗士头部 ---------- */
  case 'shadow':{
   c.fillStyle=skin;gp8(c,hcx,hcy,9.7,10.8,0);c.fill();
   c.fillStyle=pal.hair;c.beginPath();c.moveTo(hcx-10.5,hcy+1);c.quadraticCurveTo(hcx-12,hcy-11,hcx,hcy-12.5);c.quadraticCurveTo(hcx+12,hcy-11,hcx+11,hcy-2);c.lineTo(hcx+5,hcy-7);c.lineTo(hcx-2,hcy-5);c.lineTo(hcx-7,hcy-2);c.closePath();c.fill();
   c.strokeStyle=pal.hair;c.lineCap='round';c.lineWidth=5;c.beginPath();c.moveTo(hcx-8,hcy-8);c.quadraticCurveTo(hcx-22,hcy-12+Math.sin(t*.16)*3,hcx-30,hcy+6+Math.sin(t*.12)*5);c.stroke();
   c.fillStyle=pal.vest2;c.beginPath();c.moveTo(hcx-3,hcy+1.4);c.quadraticCurveTo(hcx+4,hcy+4.2,hcx+10,hcy+.6);c.lineTo(hcx+8.6,hcy+8.4);c.quadraticCurveTo(hcx+2,hcy+12.4,hcx-6,hcy+8);c.closePath();c.fill();
   c.fillStyle=pal.fx;c.beginPath();c.moveTo(hcx+2,hcy-6.6);c.lineTo(hcx+10,hcy-7.4);c.lineTo(hcx+9.4,hcy-5.4);c.lineTo(hcx+2.6,hcy-4.8);c.closePath();c.fill();
   c.fillStyle=pal.fx2;c.beginPath();c.arc(hcx-9,hcy-9,2.2,0,7);c.fill();
   if(!simple)glowDot(c,hcx+6,hcy-6,11,pal.fx,.45);
   drawFace8(c,pal,hcx,hcy,t,simple,true,'');break;}
  case 'spear':{
   c.fillStyle=skin;gp8(c,hcx,hcy,10.6,11.4,0);c.fill();
   c.fillStyle=pal.hair;for(let i=0;i<6;i++){const ln=9+Math.sin(i*1.6)*4+(i===2||i===3?4:0);spikePath8(c,hcx-8+i*3.1,hcy-5,(-Math.PI/2)+(i-2.5)*.26,ln,2.8);c.fill();}
   c.fillStyle=pal.vest2;rr(c,hcx-11,hcy-8.6,22,4.2,1.6);c.fill();c.fillStyle=pal.trim;rr(c,hcx-2,hcy-9.4,9,5.6,1.4);c.fill();
   c.strokeStyle=shade(skin,.55);c.lineWidth=1.2;c.beginPath();c.moveTo(hcx+2,hcy-4.4);c.lineTo(hcx+9,hcy-3.4);c.stroke();
   if(!simple)glowDot(c,hcx,hcy-14,18,pal.fx,.25);
   drawFace8(c,pal,hcx,hcy,t,simple,false,'angry');break;}
  case 'trident':{
   c.fillStyle=skin;gp8(c,hcx,hcy,9.7,10.8,0);c.fill();
   c.fillStyle=pal.hair;c.beginPath();c.moveTo(hcx-11,hcy+2);c.quadraticCurveTo(hcx-13,hcy-12,hcx,hcy-13);c.quadraticCurveTo(hcx+12,hcy-12,hcx+11,hcy-2);c.lineTo(hcx+5,hcy-7);c.lineTo(hcx,hcy-4);c.lineTo(hcx-5,hcy-7);c.closePath();c.fill();
   c.beginPath();c.moveTo(hcx-10,hcy-2);c.quadraticCurveTo(hcx-15,hcy+10,hcx-11,hcy+22+Math.sin(t*.1)*2);c.quadraticCurveTo(hcx-7,hcy+12,hcx-6,hcy-3);c.closePath();c.fill();
   c.fillStyle=pal.metal;for(let i=0;i<3;i++)spikePath8(c,hcx-5+i*5,hcy-10,(-Math.PI/2)+(i-1)*.4,i===1?11:8,2.2),c.fill();
   c.fillStyle=pal.fx2;c.beginPath();c.arc(hcx,hcy-11,2.2,0,7);c.fill();
   if(!simple)glowDot(c,hcx,hcy-13,16,pal.fx,.3);
   drawFace8(c,pal,hcx,hcy,t,simple,true,'');break;}
  case 'threads':{
   c.fillStyle=skin;gp8(c,hcx,hcy,10.2,11,0);c.fill();
   c.fillStyle=pal.hair;c.beginPath();c.moveTo(hcx-11,hcy-1);c.quadraticCurveTo(hcx-12,hcy-12,hcx,hcy-13);c.quadraticCurveTo(hcx+12,hcy-12,hcx+11,hcy-2);c.lineTo(hcx+5,hcy-7);c.lineTo(hcx-5,hcy-7);c.closePath();c.fill();
   c.fillStyle=pal.vest2;rr(c,hcx-12,hcy-13.6,24,4.6,2);c.fill();c.fillStyle=pal.trim;c.fillRect(hcx-12,hcy-10.4,24,1.4);
   c.fillStyle=pal.metal;c.beginPath();c.arc(hcx+6,hcy-3.4,3.6,0,7);c.fill();c.fillStyle=pal.fx;c.beginPath();c.arc(hcx+6.6,hcy-3.4,1.9,0,7);c.fill();
   c.strokeStyle=pal.metal;c.lineWidth=1.3;c.beginPath();c.moveTo(hcx+3,hcy-4.6);c.lineTo(hcx+9.4,hcy-2);c.stroke();
   if(!simple)glowDot(c,hcx+6,hcy-3.4,11,pal.fx,.45);
   c.strokeStyle=shade(skin,.6);c.lineWidth=1.1;c.beginPath();c.moveTo(hcx+4.4,hcy+5.6);c.lineTo(hcx+8.4,hcy+5.2);c.stroke();break;}
  case 'cards':{
   c.fillStyle=skin;gp8(c,hcx,hcy,10.1,11,0);c.fill();
   c.fillStyle=pal.hair;c.beginPath();c.moveTo(hcx-11,hcy-1);c.quadraticCurveTo(hcx-12,hcy-13,hcx+1,hcy-13.5);c.quadraticCurveTo(hcx+13,hcy-12,hcx+11.5,hcy-3);c.lineTo(hcx+9,hcy-1);c.lineTo(hcx+7,hcy-7);c.lineTo(hcx-5,hcy-7);c.closePath();c.fill();
   c.fillStyle=pal.vest2;c.beginPath();c.moveTo(hcx-13,hcy-9.6);c.lineTo(hcx+14,hcy-11.6);c.lineTo(hcx+13,hcy-7.4);c.lineTo(hcx-12,hcy-6);c.closePath();c.fill();
   c.fillStyle=pal.trim;c.fillRect(hcx-12,hcy-8.6,25,1.5);
   c.fillStyle=pal.fx2;c.beginPath();c.arc(hcx+6,hcy-1,3.4,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(hcx+6.8,hcy-1.4,1.3,0,7);c.fill();
   c.strokeStyle=shade(skin,.6);c.lineWidth=1.1;c.beginPath();c.moveTo(hcx+4,hcy+5.8);c.quadraticCurveTo(hcx+6.6,hcy+7,hcx+9,hcy+5);c.stroke();
   if(!simple)glowDot(c,hcx+6,hcy-1,10,pal.fx,.35);break;}
  case 'scythe':{
   c.fillStyle=skin;gp8(c,hcx,hcy,10.4,11.2,0);c.fill();
   c.fillStyle=pal.hair;c.beginPath();c.moveTo(hcx-11.5,hcy+1);c.quadraticCurveTo(hcx-13,hcy-13,hcx,hcy-14);c.quadraticCurveTo(hcx+13,hcy-13,hcx+11.5,hcy-2);c.lineTo(hcx+6,hcy-8);c.lineTo(hcx+1,hcy-5);c.lineTo(hcx-4,hcy-8);c.closePath();c.fill();
   c.fillStyle=pal.vest2;c.beginPath();c.moveTo(hcx-12,hcy-9.4);c.quadraticCurveTo(hcx,hcy-19,hcx+12,hcy-9.4);c.lineTo(hcx+10,hcy-6.6);c.quadraticCurveTo(hcx,hcy-13,hcx-10,hcy-6.6);c.closePath();c.fill();
   c.fillStyle=pal.metal;spikePath8(c,hcx,hcy-13,(-Math.PI/2),9,2.6);c.fill();
   c.fillStyle=pal.eye;c.beginPath();c.moveTo(hcx+1.6,hcy-2.4);c.lineTo(hcx+9,hcy-3);c.lineTo(hcx+8.2,hcy+.6);c.lineTo(hcx+2.4,hcy+.8);c.closePath();c.fill();
   c.strokeStyle=pal.metal;c.lineWidth=1.2;c.beginPath();c.moveTo(hcx+2.4,hcy+5.4);c.lineTo(hcx+8.6,hcy+5);c.stroke();
   if(!simple)glowDot(c,hcx+5.4,hcy-1.2,13,pal.eye,.5);
   c.fillStyle=pal.fx2;c.beginPath();c.arc(hcx,hcy-9.6,1.9,0,7);c.fill();break;}
  case 'bow':{
   c.fillStyle=skin;gp8(c,hcx,hcy,9.8,10.9,0);c.fill();
   c.fillStyle=pal.hair;c.beginPath();c.moveTo(hcx-11,hcy+2);c.quadraticCurveTo(hcx-13,hcy-12,hcx,hcy-13);c.quadraticCurveTo(hcx+12,hcy-12,hcx+11,hcy-2);c.lineTo(hcx+6,hcy-7);c.lineTo(hcx+1,hcy-5);c.lineTo(hcx-4,hcy-8);c.lineTo(hcx-8,hcy-3);c.closePath();c.fill();
   const fl=Math.sin(t*.09)*5;
   c.strokeStyle=pal.hair;c.lineCap='round';c.lineWidth=6;c.beginPath();c.moveTo(hcx-8,hcy-7);c.bezierCurveTo(hcx-24,hcy-12+fl,hcx-30,hcy+8+fl,hcx-24,hcy+34+fl*1.4);c.stroke();
   c.strokeStyle=pal.fx2;c.lineWidth=1.4;c.globalAlpha=.6;c.beginPath();c.moveTo(hcx-9,hcy-8);c.bezierCurveTo(hcx-23,hcy-11+fl,hcx-29,hcy+8+fl,hcx-24,hcy+32+fl*1.4);c.stroke();c.globalAlpha=1;
   c.fillStyle=pal.fx;c.beginPath();c.arc(hcx-4,hcy-11,4,0,7);c.fill();c.fillStyle=pal.suit;c.beginPath();c.arc(hcx-2.4,hcy-11.6,3.2,0,7);c.fill();
   drawFace8(c,pal,hcx,hcy,t,simple,true,'');break;}
  case 'shield':{
   c.fillStyle=skin;gp8(c,hcx,hcy,10.9,11.6,0);c.fill();
   c.fillStyle=shade(skin,.84);c.globalAlpha=.5;gp8(c,hcx+2,hcy+7,7,4.2,0);c.fill();c.globalAlpha=1;
   c.fillStyle=pal.hair;for(let i=0;i<5;i++)spikePath8(c,hcx-7+i*3.2,hcy-6,(-Math.PI/2)+(i-2)*.2,8,2.8),c.fill();
   c.fillStyle=pal.trim;rr(c,hcx-11,hcy-9,22,4.4,1.6);c.fill();
   c.fillStyle=pal.fx;c.beginPath();c.arc(hcx+3,hcy-6.8,1.8,0,7);c.fill();
   c.strokeStyle=shade(skin,.55);c.lineWidth=1.2;c.beginPath();c.moveTo(hcx+1,hcy-3);c.lineTo(hcx+5,hcy+3);c.stroke();
   drawFace8(c,pal,hcx,hcy,t,simple,false,'angry');break;}
  case 'bomb':{
   c.fillStyle=skin;gp8(c,hcx,hcy,10.3,11.2,0);c.fill();
   c.fillStyle=pal.hair;for(let i=0;i<6;i++){const ln=9+Math.sin(i*1.9)*4;spikePath8(c,hcx-8+i*3.1,hcy-5,(-Math.PI/2)+(i-2.5)*.24,ln,2.7);c.fill();}
   c.fillStyle=pal.vest2;rr(c,hcx-11,hcy-9.6,22,5,2);c.fill();
   c.fillStyle=pal.fx2;c.beginPath();c.arc(hcx+2.6,hcy-7.1,2.6,0,7);c.fill();c.fillStyle=pal.fx;c.beginPath();c.arc(hcx+7.6,hcy-7.1,2.6,0,7);c.fill();
   c.strokeStyle='#fff';c.lineWidth=1;c.globalAlpha=.7;c.beginPath();c.arc(hcx+2.6,hcy-7.1,1.2,0,7);c.stroke();c.globalAlpha=1;
   drawFace8(c,pal,hcx,hcy,t,simple,false,'');break;}
  case 'twinblade':{
   c.fillStyle=skin;gp8(c,hcx,hcy,10.3,11.1,0);c.fill();
   c.fillStyle=pal.hair;for(let i=0;i<7;i++){const ln=11+Math.sin(i*1.4)*5+(i===3?5:0);spikePath8(c,hcx-9+i*3,hcy-4,(-Math.PI/2)+(i-3)*.24,ln,2.8);c.fill();}
   c.fillStyle=pal.vest2;rr(c,hcx-11.4,hcy-8.6,22.8,4.2,1.4);c.fill();
   c.strokeStyle=pal.trim;c.lineWidth=1.4;c.beginPath();c.moveTo(hcx-11,hcy-6.6);c.quadraticCurveTo(hcx-18,hcy-2+Math.sin(t*.2)*3,hcx-20,hcy+8+Math.sin(t*.16)*4);c.stroke();
   c.strokeStyle=pal.metal;c.lineCap='round';c.lineWidth=3.4;
   c.beginPath();c.moveTo(hcx-4,hcy-9);c.quadraticCurveTo(hcx-8,hcy-17,hcx-5,hcy-24);c.stroke();
   c.beginPath();c.moveTo(hcx+5,hcy-9);c.quadraticCurveTo(hcx+10,hcy-16,hcx+8,hcy-23);c.stroke();
   if(!simple)glowDot(c,hcx,hcy-14,22,pal.fx,.35);
   drawFace8(c,pal,hcx,hcy,t,simple,false,'angry');break;}
  case 'glaive':{
   c.fillStyle=skin;gp8(c,hcx,hcy,10.3,11.2,0);c.fill();
   c.fillStyle=pal.hair;c.beginPath();c.moveTo(hcx-11,hcy+1);c.quadraticCurveTo(hcx-12,hcy-12,hcx,hcy-13);c.quadraticCurveTo(hcx+12,hcy-12,hcx+11,hcy-2);c.lineTo(hcx+6,hcy-7);c.lineTo(hcx+1,hcy-5);c.lineTo(hcx-4,hcy-8);c.closePath();c.fill();
   gp8(c,hcx-1,hcy-16,4.6,4.2,0);c.fill();
   c.fillStyle=pal.fx2;for(let i=0;i<3;i++){c.save();c.translate(hcx-2+i*2,hcy-18);c.rotate(-.5+i*.3);c.beginPath();c.ellipse(0,-7,2.4,8,0,0,7);c.fill();c.restore();}
   seg8(c,hcx-11,hcy-14,hcx+3,hcy-16,2,pal.trim);
   drawFace8(c,pal,hcx,hcy,t,simple,false,'calm');break;}
  case 'divine':{
   c.fillStyle=skin;gp8(c,hcx,hcy,10.6,11.4,0);c.fill();
   const fl=Math.sin(t*.09)*6;
   c.strokeStyle=pal.hair;c.lineCap='round';c.lineWidth=7;c.beginPath();c.moveTo(hcx-7,hcy-8);c.bezierCurveTo(hcx-26,hcy-16+fl,hcx-40,hcy+6+fl,hcx-34,hcy+40+fl*1.5);c.stroke();
   c.strokeStyle=pal.fx2;c.lineWidth=1.6;c.globalAlpha=.6;c.beginPath();c.moveTo(hcx-8,hcy-9);c.bezierCurveTo(hcx-25,hcy-15+fl,hcx-38,hcy+6+fl,hcx-33,hcy+38+fl*1.5);c.stroke();c.globalAlpha=1;
   c.fillStyle=pal.hair;for(let i=0;i<6;i++)spikePath8(c,hcx-8+i*3.2,hcy-7,(-Math.PI/2)+(i-2.5)*.22,10+(i===2||i===3?4:0),2.8),c.fill();
   c.fillStyle=pal.fx;c.beginPath();c.moveTo(hcx-10,hcy-10);c.lineTo(hcx-11,hcy-19);c.lineTo(hcx-6,hcy-14);c.lineTo(hcx-3,hcy-25);c.lineTo(hcx,hcy-16);c.lineTo(hcx+3,hcy-25);c.lineTo(hcx+6,hcy-14);c.lineTo(hcx+11,hcy-19);c.lineTo(hcx+10,hcy-10);c.closePath();c.fill();
   c.fillStyle=pal.fx2;c.beginPath();c.arc(hcx,hcy-13,2.2,0,7);c.fill();
   if(!simple){c.strokeStyle=pal.fx2;c.lineWidth=1.8;c.globalAlpha=.55+.3*Math.sin(t*.1);c.beginPath();c.ellipse(hcx-1,hcy-26,13,3.6,0,0,7);c.stroke();c.globalAlpha=1;glowDot(c,hcx,hcy-16,32,pal.fx,.45);}
   drawFace8(c,pal,hcx,hcy,t,simple,false,'glow');break;}
  default:{
   c.fillStyle=skin;gp8(c,hcx,hcy,10.4,11.2,0);c.fill();drawFace8(c,pal,hcx,hcy,t,simple,fem,'');break;}
 }
}
function drawHairBack8(c,f,pal,hcx,hcy,nx,ny,t,look){
 const sw=Math.sin(t*.085)*4.5,flow=clamp(-(f.vx||0)*(f.facing||1)*1.5,-14,14),lift=clamp((f.vy||0)*1.1,-10,10);
 if(look==='orbstaff'){
  for(const sd of[-1,1]){
   c.strokeStyle=pal.hair;c.lineCap='round';
   for(let k=0;k<3;k++){c.lineWidth=6-k*1.5;c.beginPath();c.moveTo(hcx+sd*9,hcy-7);
    c.bezierCurveTo(hcx+sd*24-flow*.3,hcy+4+sw,hcx+sd*20-flow*.8,hcy+30+sw*1.4+lift*.4,hcx+sd*(24+Math.sin(t*.07+sd)*4)-flow,hcy+58+lift+sw*1.2);c.stroke();}
   c.fillStyle=pal.fx2;c.beginPath();c.arc(hcx+sd*24-flow+Math.sin(t*.07+sd)*4,hcy+58+lift+sw*1.2,2.4,0,7);c.fill();
  }
  return;
 }
 if(look==='mirror'){
  c.fillStyle=pal.hair;c.globalAlpha=.95;c.beginPath();c.moveTo(hcx-10,hcy-10);
  c.quadraticCurveTo(hcx-23-flow*.5,hcy+16,hcx-20-flow+sw,hcy+46+lift*.3);
  c.quadraticCurveTo(hcx-10-flow*1.1+sw*.8,hcy+54+lift*.3,hcx+2-flow*.5,hcy+44+lift*.2);
  c.lineTo(hcx+4,hcy+6);c.closePath();c.fill();
  c.strokeStyle=pal.fx2;c.globalAlpha=.35;c.lineWidth=1.4;c.beginPath();c.moveTo(hcx-14,hcy);c.quadraticCurveTo(hcx-18-flow*.5+sw*.5,hcy+24,hcx-13-flow+sw,hcy+44);c.stroke();c.globalAlpha=1;return;
 }
 const endY=Math.min(ny+34+lift,-24);
 c.fillStyle=pal.hair;c.globalAlpha=.92;c.beginPath();c.moveTo(hcx-10,hcy-9);
 c.quadraticCurveTo(hcx-19-flow*.4,hcy+12,hcx-17-flow+sw*.8,(hcy+endY)/2);
 c.quadraticCurveTo(hcx-15-flow*1.1+sw*1.2,endY-6,hcx-8-flow*1.2+sw*1.2,endY);
 c.quadraticCurveTo(hcx-1-flow*.7+sw*.8,endY+4,hcx+4-flow*.4+sw*.6,endY-3);
 c.quadraticCurveTo(hcx+8,hcy+18,hcx+8,hcy-2);c.closePath();c.fill();c.globalAlpha=1;
}
function drawLookBack8(c,f,pal,nx,ny,hx,hy,hcx,hcy,t,simple,fem,look){
 if(typeof myLookBackPlus==='function')myLookBackPlus(c,f,pal,nx,ny,hx,hy,hcx,hcy,t,simple,fem,look);
 if(look==='divine'){
  const fl=Math.sin(t*.09)*6;
  for(const sd of[-1,1]){
   c.save();c.translate(nx-4,ny+4);c.scale(sd,1);
   c.fillStyle=pal.fx2;c.globalAlpha=.72;
   c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-34,-30+fl,-58,-12+fl);c.quadraticCurveTo(-40,-4+fl,-52,10+fl);c.quadraticCurveTo(-30,6,-44,24+fl);c.quadraticCurveTo(-18,16,0,10);c.closePath();c.fill();
   c.globalAlpha=1;c.strokeStyle=pal.fx;c.lineWidth=1.4;c.beginPath();c.moveTo(0,2);c.quadraticCurveTo(-30,-20+fl,-54,-10+fl);c.stroke();
   c.restore();}
  if(!simple)glowDot(c,nx-24,ny-4,42,pal.fx,.3);
  return;}
 if(look==='bow'){
  c.save();c.translate(nx-10,ny+6);c.rotate(-.3);
  c.fillStyle=pal.vest2;rr(c,-5,0,10,30,3);c.fill();c.strokeStyle=pal.trim;c.lineWidth=1.2;rr(c,-5,0,10,30,3);c.stroke();
  c.fillStyle=pal.fx;for(let i=0;i<3;i++)c.fillRect(-4+i*3,-6,2,6);
  c.restore();return;}
 const sw=Math.sin(t*.1),sw2=Math.sin(t*.13+1.2),flow=clamp(-(f.vx||0)*(f.facing||1)*1.2,-12,12);
 switch(look){
 case 'fist':
  c.strokeStyle=pal.scarf;c.lineWidth=3.4;c.lineCap='round';
  for(let i=0;i<2;i++){c.beginPath();c.moveTo(hcx-9,hcy-5);c.quadraticCurveTo(hcx-20-flow*.3-i*3,hcy-6+sw*3+i*4,hcx-34-flow-i*6,hcy-2+sw2*5+i*7);c.stroke();}
  break;
 case 'claw':
  for(let i=0;i<2;i++){c.strokeStyle=i?pal.fx2:pal.scarf;c.lineWidth=i?2.2:5.4;c.lineCap='round';c.globalAlpha=i?.8:1;
   c.beginPath();c.moveTo(nx-4,ny+3+i*3);c.bezierCurveTo(nx-24-flow*.3,ny+8+sw*4+i*5,nx-42-flow*.7,ny+4+sw2*6+i*8,nx-64-flow,ny+14+sw*7+i*9);c.stroke();}
  c.globalAlpha=1;break;
 case 'sword':{
  const fl=sw*2.5-flow;
  c.fillStyle=pal.vest2;c.beginPath();c.moveTo(nx-8,ny+4);c.quadraticCurveTo(hx-26-fl*.6,hy*.6-6,hx-30-fl,hy+30+sw*2);c.quadraticCurveTo(hx-18-fl*.7,hy+34+sw*2,hx-8,hy+26);c.lineTo(hx+2,hy+4);c.closePath();c.fill();
  c.fillStyle=pal.vest;c.globalAlpha=.85;c.beginPath();c.moveTo(nx-5,ny+8);c.quadraticCurveTo(hx-20-fl*.5,hy*.6-4,hx-22-fl*.8,hy+25+sw*2);c.lineTo(hx-12,hy+22);c.lineTo(hx,hy+6);c.closePath();c.fill();c.globalAlpha=1;
  c.strokeStyle=pal.trim;c.lineWidth=1.8;c.beginPath();c.moveTo(nx-8,ny+4);c.quadraticCurveTo(hx-26-fl*.6,hy*.6-6,hx-30-fl,hy+30+sw*2);c.stroke();break;}
 case 'ice':{
  c.fillStyle=pal.vest2;c.globalAlpha=.9;c.beginPath();c.moveTo(nx-9,ny+6);c.quadraticCurveTo(hx-24-flow*.5,hy*.7-6,hx-24-flow,hy+26+sw*2);c.lineTo(hx-10,hy+22);c.lineTo(hx+2,hy+6);c.closePath();c.fill();c.globalAlpha=1;
  for(let i=0;i<4;i++){const a=t*.035+i*1.57,px=nx+Math.cos(a)*34,py=ny+8+Math.sin(a)*18;c.save();c.translate(px,py);c.rotate(a);c.fillStyle=pal.fx2;c.globalAlpha=.7;c.beginPath();c.moveTo(0,-5);c.lineTo(3,0);c.lineTo(0,5);c.lineTo(-3,0);c.closePath();c.fill();c.restore();}
  c.globalAlpha=1;break;}
 case 'fan':{
  const kx=hx-11,ky=hy+1;
  c.fillStyle=pal.vest2;c.strokeStyle=pal.trim;c.lineWidth=1.5;
  c.beginPath();c.moveTo(kx,ky);c.quadraticCurveTo(kx-20,ky-16-sw,kx-24,ky-2+sw);c.quadraticCurveTo(kx-18,ky+10,kx,ky+2);c.closePath();c.fill();c.stroke();
  c.beginPath();c.moveTo(kx,ky);c.quadraticCurveTo(kx-18,ky+14+sw2,kx-16,ky+26+sw);c.quadraticCurveTo(kx-6,ky+16,kx+2,ky+4);c.closePath();c.fill();
  c.fillStyle=pal.fx2;c.beginPath();c.arc(kx+1,ky+1,3.2,0,7);c.fill();break;}
 case 'gun':{
  c.fillStyle=pal.vest2;for(let i=0;i<2;i++){c.beginPath();c.moveTo(hx-8-i*2,hy+2);c.quadraticCurveTo(hx-20-flow*.5-i*4,hy+20,hx-16-flow-i*7,hy+42+sw*2);c.lineTo(hx-4-i*3,hy+38+sw*2);c.lineTo(hx+3-i*2,hy+4);c.closePath();c.fill();}
  c.strokeStyle=pal.fx;c.lineWidth=1.4;c.globalAlpha=.7;c.beginPath();c.moveTo(hx-8,hy+4);c.quadraticCurveTo(hx-20-flow*.5,hy+20,hx-16-flow,hy+42+sw*2);c.stroke();c.globalAlpha=1;break;}
 case 'talisman':{
  if(!simple){c.save();c.globalCompositeOperation='lighter';c.strokeStyle=pal.fx;c.lineWidth=1.6;c.globalAlpha=.5;c.beginPath();c.ellipse(nx-2,ny+14,32,22,0,0,7);c.stroke();c.restore();}
  for(let i=0;i<3;i++){const a=t*.045+i*2.1,px=nx-6+Math.cos(a)*36,py=ny+10+Math.sin(a)*19;c.save();c.translate(px,py);c.rotate(Math.cos(a)*.4);c.fillStyle='#fff6d8';c.fillRect(-4,-9,8,18);c.strokeStyle=pal.fx;c.lineWidth=1;c.strokeRect(-4,-9,8,18);c.fillStyle='#c8322b';c.font='900 7px '+FONT;c.textAlign='center';c.fillText('封',0,3);c.restore();}break;}
 case 'chain':{
  c.fillStyle=pal.vest2;c.globalAlpha=.9;c.beginPath();c.moveTo(hx-10,hy+2);c.quadraticCurveTo(hx-24-flow*.4,hy+18,hx-20-flow,hy+34+sw*3);c.lineTo(hx-8,hy+28);c.lineTo(hx-2-flow*.3,hy+30+sw*2);c.lineTo(hx+2,hy+4);c.closePath();c.fill();c.globalAlpha=1;
  c.strokeStyle=pal.metal;c.lineWidth=2.2;c.setLineDash([3,2.4]);c.beginPath();c.moveTo(nx-8,ny+6);c.quadraticCurveTo(nx-24-flow*.4,ny+20+sw*2,nx-14-flow,ny+36+sw*3);c.stroke();c.setLineDash([]);break;}
 case 'orbstaff':{
  const cx=nx-4,cy=ny+10;c.save();c.translate(cx,cy);c.rotate(t*.012);
  c.strokeStyle=pal.fx2;c.lineWidth=1.6;c.globalAlpha=.75;c.beginPath();c.arc(0,0,31,0,7);c.stroke();c.beginPath();c.arc(0,0,23,0,7);c.stroke();
  for(let i=0;i<8;i++){const a=i*Math.PI/4;c.beginPath();c.moveTo(Math.cos(a)*25,Math.sin(a)*25);c.lineTo(Math.cos(a)*31,Math.sin(a)*31);c.stroke();}
  starPath8(c,0,0,10,4,t*.03);c.fillStyle=pal.fx;c.globalAlpha=.8;c.fill();
  c.restore();c.globalAlpha=1;break;}
 case 'dragonclaw':{
  c.fillStyle=pal.hair;c.globalAlpha=.9;c.beginPath();c.moveTo(hcx-8,hcy-8);c.quadraticCurveTo(hcx-26-flow*.4,hcy+10+sw*2,hcx-30-flow,hcy+34+sw2*3);c.quadraticCurveTo(hcx-16,hcy+28,hcx-2,hcy+4);c.closePath();c.fill();c.globalAlpha=1;break;}
  case 'greatsword':{
   if(!simple){for(let i=0;i<3;i++){const a=-2.2+i*.75+Math.sin(t*.03+i)*.15,px=nx+Math.cos(a)*44,py=ny+12+Math.sin(a)*30;c.save();c.translate(px,py);c.rotate(a+.6);c.globalAlpha=.5;c.fillStyle=pal.fx;c.beginPath();c.moveTo(0,-2);c.lineTo(22,-1);c.lineTo(28,0);c.lineTo(22,1);c.lineTo(0,2);c.closePath();c.fill();c.restore();}}
   c.globalAlpha=1;break;}
 case 'brush':{
  c.fillStyle=pal.hair;c.beginPath();c.moveTo(hcx-8,hcy-8);c.quadraticCurveTo(hcx-26-flow*.4,hcy+6+sw*2,hcx-30-flow,hcy+34+sw2*3);c.quadraticCurveTo(hcx-18,hcy+18,hcx-4,hcy-2);c.closePath();c.fill();
  c.fillStyle=pal.fx2;c.save();c.translate(hcx-9,hcy-7);c.rotate(-.5);c.fillRect(-4,-2,8,4);c.restore();
  c.strokeStyle='#16161e';c.lineWidth=3;c.lineCap='round';c.globalAlpha=.8;c.beginPath();c.moveTo(hx-8,hy+2);c.quadraticCurveTo(hx-24-flow*.5,hy+14+sw*2,hx-32-flow,hy+30+sw2*3);c.stroke();c.globalAlpha=1;break;}
 case 'railgun':{
  const cx=nx-12,cy=ny+16;c.save();c.translate(cx,cy);c.rotate(-.18);
  c.fillStyle=pal.vest2;rr(c,-10,-15,20,30,5);c.fill();c.strokeStyle=pal.metal;c.lineWidth=1.6;rr(c,-10,-15,20,30,5);c.stroke();
  if(!simple){c.globalCompositeOperation='lighter';c.strokeStyle=pal.fx;c.lineWidth=2.4;c.globalAlpha=.55+.3*Math.sin(t*.25);c.beginPath();c.ellipse(0,-6,8,4,0,0,7);c.moveTo(8,4);c.ellipse(0,4,8,4,0,0,7);c.stroke();c.globalCompositeOperation='source-over';}
  c.restore();c.globalAlpha=1;break;}
 case 'drumstick':{
  const cx=nx-16,cy=ny+22;c.save();c.translate(cx,cy);c.rotate(-.15);
  c.fillStyle=pal.vest2;c.beginPath();c.ellipse(0,0,19,21,0,0,7);c.fill();
  c.fillStyle='#e8d8b8';c.beginPath();c.ellipse(1,0,15,17,0,0,7);c.fill();
  c.strokeStyle=pal.trim;c.lineWidth=2.4;c.beginPath();c.ellipse(0,0,19,21,0,0,7);c.stroke();
  c.fillStyle='#c8322b';for(let i=0;i<3;i++){const a=i*2.09+t*.01;c.beginPath();c.arc(1+Math.cos(a)*7,Math.sin(a)*8,3,0,7);c.fill();}
  c.restore();break;}
 case 'vine':{
  for(let i=0;i<3;i++){const sd=i-1,sw3=Math.sin(t*.08+i)*4;c.strokeStyle=pal.vest;c.lineWidth=2.6;c.lineCap='round';c.beginPath();c.moveTo(nx-4,ny+8);c.bezierCurveTo(nx+sd*18-14,ny-8-sw3,nx-22+sd*12,ny+6+sw3,nx-14+sd*10-flow*.5,ny-20+i*14);c.stroke();
   if(!simple){c.fillStyle=i%2?pal.fx2:'#e8f6ff';c.beginPath();c.arc(nx-14+sd*10-flow*.5,ny-20+i*14,3.2,0,7);c.fill();}}
  break;}
 case 'mirror':{
  const n=f.mirror||0;
  for(let i=0;i<n;i++){const a=t*.03+i*2.094,px=nx-4+Math.cos(a)*34,py=ny+12+Math.sin(a)*24,sc=Math.sin(a)*.35+1;c.save();c.translate(px,py);c.rotate(a*.5);
   c.globalAlpha=.85;c.fillStyle=pal.metal;c.beginPath();c.moveTo(0,-12*sc);c.lineTo(8*sc,0);c.lineTo(0,12*sc);c.lineTo(-8*sc,0);c.closePath();c.fill();
   c.fillStyle=pal.fx;c.globalAlpha=.6;c.beginPath();c.moveTo(0,-8*sc);c.lineTo(5*sc,0);c.lineTo(0,8*sc);c.lineTo(-5*sc,0);c.closePath();c.fill();
   c.strokeStyle='#fff';c.lineWidth=1;c.globalAlpha=.8;c.beginPath();c.moveTo(-4*sc,-4*sc);c.lineTo(3*sc,3*sc);c.stroke();c.restore();}
  c.globalAlpha=1;break;}
 case 'gavel':{
  if(!simple){c.save();c.translate(nx-2,ny+10);c.rotate(-t*.012);c.strokeStyle=pal.fx;c.lineWidth=2;c.globalAlpha=.4;c.beginPath();c.arc(0,0,36,0,7);c.stroke();c.globalAlpha=.55;c.fillStyle=pal.fx2;c.font='900 11px '+FONT;c.textAlign='center';for(let i=0;i<4;i++){const a=i*Math.PI/2;c.fillText('判',Math.cos(a)*30,Math.sin(a)*30+4);}c.restore();}
  c.globalAlpha=1;break;}
  case 'hammer':
   c.strokeStyle=pal.vest2;c.lineWidth=6;c.beginPath();c.moveTo(nx-8,ny+4);c.lineTo(hx+2,hy+2);c.stroke();break;
  /* ---------- VER 9.0 六位新斗士背层 ---------- */
  case 'shadow':{
   for(let i=0;i<2;i++){c.strokeStyle=i?pal.fx2:pal.scarf;c.lineWidth=i?2:4.6;c.lineCap='round';c.globalAlpha=i?.75:1;
    c.beginPath();c.moveTo(hcx-6,hcy+4);c.bezierCurveTo(hcx-22-flow*.3,hcy+12+sw*3,hcx-34-flow*.7,hcy+6+sw2*5,hcx-52-flow,hcy+18+sw*6+i*8);c.stroke();}
   c.globalAlpha=1;break;}
  case 'spear':{
   const fl=sw*2.4-flow;c.fillStyle=pal.vest2;c.beginPath();c.moveTo(nx-9,ny+3);c.quadraticCurveTo(hx-24-fl*.5,hy*.6,hx-26-fl,hy+30+sw*2);c.lineTo(hx-8,hy+26);c.lineTo(hx+2,hy+5);c.closePath();c.fill();
   c.strokeStyle=pal.trim;c.lineWidth=1.6;c.beginPath();c.moveTo(nx-9,ny+3);c.quadraticCurveTo(hx-24-fl*.5,hy*.6,hx-26-fl,hy+30+sw*2);c.stroke();break;}
  case 'trident':{
   c.fillStyle=pal.hair;c.globalAlpha=.9;c.beginPath();c.moveTo(hcx-8,hcy-8);c.quadraticCurveTo(hcx-24-flow*.4,hcy+8+sw*2,hcx-28-flow,hcy+34+sw2*3);c.quadraticCurveTo(hcx-15,hcy+26,hcx-2,hcy+4);c.closePath();c.fill();c.globalAlpha=1;
   if(!simple){c.strokeStyle=pal.fx;c.lineWidth=1.6;c.globalAlpha=.5;c.beginPath();c.arc(nx-4,ny+12,30,Math.PI*.7,Math.PI*1.6);c.stroke();c.globalAlpha=1;}break;}
  case 'threads':{
   c.fillStyle=pal.vest2;c.beginPath();c.moveTo(nx-8,ny+3);c.quadraticCurveTo(hx-22-flow*.5,hy+12,hx-20-flow,hy+32+sw*2);c.lineTo(hx-6,hy+28);c.lineTo(hx+3,hy+5);c.closePath();c.fill();
   if(!simple){c.strokeStyle=pal.fx;c.lineWidth=1.1;c.globalAlpha=.55;for(let i=0;i<3;i++){c.beginPath();c.moveTo(hx-4+i*4,hy+4);c.lineTo(hx-16+i*5+sw*2,hy+30+i*4);c.stroke();}c.globalAlpha=1;}break;}
  case 'cards':{
   for(let i=0;i<3;i++){const a=t*.04+i*2.09,px=nx-8+Math.cos(a)*34,py=ny+14+Math.sin(a)*22;c.save();c.translate(px,py);c.rotate(Math.sin(a)*.5);
    c.fillStyle='#fff';c.globalAlpha=.9;c.fillRect(-4,-6,8,12);c.fillStyle=i%2?pal.fx2:pal.fx;c.fillRect(-2,-3,4,5);c.restore();}
   c.globalAlpha=1;break;}
  case 'scythe':break;
  }
  /* 龙族 / 传说级：披风 */
  if(look==='dragonclaw'||look==='greatsword'||look==='scythe'||look==='twinblade'||look==='divine'){
   const fl=sw*3.2-flow,royal=look==='greatsword',leg=look==='scythe';
   const hemY=Math.min(hy+50,2),base=leg?pal.vest2:royal?pal.scarf:pal.vest2,lin=leg?pal.vest:royal?pal.vest:pal.fx;
   c.fillStyle=base;c.beginPath();c.moveTo(nx-11,ny+1);c.quadraticCurveTo(nx-22-fl*.3,ny+18,hx-26-fl*.8,(ny+hemY)/2);
   c.quadraticCurveTo(hx-34-fl,hemY-16,hx-36-fl*1.2,hemY);
   if(royal){c.quadraticCurveTo(hx-26-fl,hemY+5,hx-16-fl*.8,hemY-1);c.quadraticCurveTo(hx-6-fl*.6,hemY+5,hx+2,hemY-2);}
   else{c.lineTo(hx-24-fl,hemY+6);c.lineTo(hx-18-fl*.8,hemY-3);c.lineTo(hx-8-fl*.6,hemY+7);c.lineTo(hx-1,hemY-2);}
   c.quadraticCurveTo(hx+4,hy+16,nx+5,ny+2);c.closePath();c.fill();
   c.strokeStyle=shade(base,.62);c.lineWidth=1.4;c.stroke();
   c.fillStyle=lin;c.globalAlpha=.8;c.beginPath();c.moveTo(nx-5,ny+4);c.quadraticCurveTo(hx-14-fl*.6,hy*.5,hx-18-fl*.8,hemY-3);c.lineTo(hx-6,hemY-4);c.quadraticCurveTo(hx+1,hy+18,nx+3,ny+5);c.closePath();c.fill();c.globalAlpha=1;
   c.strokeStyle=royal||leg?pal.fx2:pal.trim;c.lineWidth=1.6;c.globalAlpha=.85;c.beginPath();c.moveTo(nx-11,ny+1);c.quadraticCurveTo(nx-22-fl*.3,ny+18,hx-26-fl*.8,(ny+hemY)/2);c.quadraticCurveTo(hx-34-fl,hemY-16,hx-36-fl*1.2,hemY);c.stroke();c.globalAlpha=1;
   if(!simple){c.fillStyle=pal.fx2;for(let i=0;i<3;i++){c.beginPath();c.arc(hx-28+i*12-fl*.7,hemY-9+(i%2)*3,1.5,0,7);c.fill();}}
  }
}
function drawLookOver8(c,f,pal,nx,ny,hx,hy,hcx,hcy,fHand,bHand,t,simple,fem,look,K,active){
 const sw=Math.sin(t*.1),sw2=Math.sin(t*.13+1.2);
 switch(look){
 case 'fist':{
  c.strokeStyle=pal.trim;c.lineWidth=2.2;c.lineCap='round';c.globalAlpha=.85;
  c.beginPath();c.moveTo(nx+5,ny+5);c.lineTo(hx+7,hy-8);c.stroke();
  c.beginPath();c.moveTo(nx-4,ny+5);c.lineTo(hx+1,hy-4);c.stroke();c.globalAlpha=1;
  c.fillStyle=pal.trim;c.beginPath();c.arc(hx+5,hy-6,3.4,0,7);c.fill();
  c.strokeStyle=pal.trim;c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(hx+5,hy-5);c.quadraticCurveTo(hx+2-sw*2,hy+6,hx-1-sw*3,hy+14);c.stroke();
  c.beginPath();c.moveTo(hx+5,hy-5);c.quadraticCurveTo(hx+8-sw2*2,hy+7,hx+7-sw2*3,hy+16);c.stroke();break;}
 case 'claw':{
  c.save();c.translate(nx+5,ny+9);c.rotate(-.16);c.scale(.8,.8);
  c.fillStyle=pal.metal;c.beginPath();c.moveTo(-9,-5);c.lineTo(8,-7);c.lineTo(12,0);c.lineTo(7,8);c.lineTo(-8,6);c.closePath();c.fill();
  c.strokeStyle=pal.trim;c.lineWidth=1.6;c.stroke();
  c.fillStyle=pal.fx;c.beginPath();c.arc(1,0,2,0,7);c.fill();c.restore();
  seg8(c,nx-6,ny+6,hx+4,hy-6,3.2,pal.vest2);
  c.fillStyle=pal.vest2;rr(c,hx+2,hy-2,8,11,2);c.fill();c.fillStyle=pal.trim;c.fillRect(hx+4,hy,4,2);break;}
 case 'sword':{
  c.strokeStyle=pal.vest;c.lineWidth=4.4;c.lineCap='round';c.beginPath();c.moveTo(nx+6,ny+4);c.lineTo(hx+7,hy-12);c.stroke();
  c.lineWidth=1.5;c.strokeStyle=pal.trim;c.beginPath();c.moveTo(nx+7,ny+4);c.lineTo(hx+8,hy-12);c.stroke();
  c.strokeStyle=pal.vest;c.lineWidth=4;c.beginPath();c.moveTo(nx-5,ny+4);c.lineTo(hx+1,hy-8);c.stroke();
  seg8(c,hx+4,hy+2,hx+12,hy-2,3.4,pal.fx2);
  seg8(c,hx-10,hy-3,hx-36,hy+20,5,'#14202a');seg8(c,hx-36,hy+20,hx-39,hy+23,5,pal.metal);break;}
 case 'ice':{
  for(let i=0;i<6;i++){const px=nx-12+i*5,py=ny+2+Math.sin(i*1.3)*2;c.fillStyle=i%2?'#e8f6ff':pal.fx2;c.beginPath();c.arc(px,py,4.4,0,7);c.fill();}
  c.strokeStyle=pal.vest;c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(nx+7,ny+6);c.lineTo(hx+6,hy-10);c.stroke();
  c.strokeStyle=pal.trim;c.lineWidth=1.6;c.beginPath();c.moveTo(nx+9,ny+6);c.lineTo(hx+8,hy-10);c.stroke();
  c.fillStyle=pal.fx2;c.beginPath();c.moveTo(nx+2,ny+13);c.lineTo(nx+5,ny+9);c.lineTo(nx+8,ny+13);c.lineTo(nx+5,ny+17);c.closePath();c.fill();c.strokeStyle='#fff';c.lineWidth=1;c.stroke();break;}
 case 'fan':{
  c.strokeStyle=pal.vest;c.lineWidth=4.2;c.lineCap='round';c.beginPath();c.moveTo(nx+6,ny+4);c.lineTo(hx+8,hy-11);c.stroke();
  c.strokeStyle=pal.trim;c.lineWidth=1.5;c.beginPath();c.moveTo(nx+8,ny+4);c.lineTo(hx+10,hy-11);c.stroke();
  // 宽袖
  c.fillStyle=pal.vest2;c.beginPath();c.moveTo(nx+2,ny+4);c.quadraticCurveTo(fHand[0]-2,fHand[1]-10,fHand[0]+2,fHand[1]+2);c.quadraticCurveTo(fHand[0]-6,fHand[1]+16,nx-2,ny+24);c.closePath();c.fill();
  c.strokeStyle=pal.trim;c.lineWidth=1.5;c.beginPath();c.moveTo(fHand[0]+2,fHand[1]+2);c.quadraticCurveTo(fHand[0]-6,fHand[1]+16,nx-2,ny+24);c.stroke();
  c.fillStyle=pal.trim;c.fillRect(hx-6,hy-2,18,6);
  c.fillStyle=pal.fx2;c.fillRect(hx+1,hy-1,4,4);break;}
 case 'hammer':{
  const pa=(px,py,sc2,dir)=>{c.save();c.translate(px,py);c.scale(dir,1);c.fillStyle=pal.metal;c.beginPath();c.moveTo(-11*sc2,-5*sc2);c.lineTo(8*sc2,-9*sc2);c.lineTo(14*sc2,-1*sc2);c.lineTo(9*sc2,9*sc2);c.lineTo(-10*sc2,7*sc2);c.closePath();c.fill();c.strokeStyle=pal.trim;c.lineWidth=1.6;c.stroke();
   c.fillStyle=pal.fx2;spikePath8(c,1*sc2,-7*sc2,-1.9,10*sc2,3*sc2);c.fill();spikePath8(c,8*sc2,-2*sc2,-.5,9*sc2,2.6*sc2);c.fill();
   c.fillStyle=pal.trim;for(let i=0;i<3;i++){c.beginPath();c.arc((-5+i*6)*sc2,1*sc2,1.4*sc2,0,7);c.fill();}c.restore();};
  pa(nx+8,ny+3,1,1);pa(nx-9,ny+4,.8,-1);
  c.fillStyle=pal.metal;c.beginPath();c.moveTo(nx-3,ny+12);c.lineTo(nx+7,ny+12);c.lineTo(nx+5.4,ny+27);c.lineTo(nx-2,ny+25.4);c.closePath();c.fill();
  c.strokeStyle=pal.trim;c.lineWidth=1.5;c.stroke();c.fillStyle=pal.fx;c.beginPath();c.arc(nx+2.4,ny+19,2.6,0,7);c.fill();
  if(!simple)glowDot(c,nx+2.4,ny+19,13,pal.fx,.4);
  c.strokeStyle=pal.vest2;c.lineWidth=3.4;c.beginPath();c.moveTo(nx-8,ny+6);c.lineTo(hx+5,hy-7);c.stroke();break;}
 case 'gun':{
  seg8(c,nx+6,ny+6,hx-5,hy-6,5,pal.suit);
  c.fillStyle=pal.trim;for(let i=0;i<4;i++){const k=(i+1)/5;c.beginPath();c.arc(lerp(nx+6,hx-5,k),lerp(ny+6,hy-6,k),1.5,0,7);c.fill();}
  c.strokeStyle=pal.vest;c.lineWidth=3.6;c.lineCap='round';c.beginPath();c.moveTo(nx+5,ny+5);c.lineTo(hx+5,hy-9);c.stroke();
  c.strokeStyle=pal.fx;c.lineWidth=1.2;c.globalAlpha=.7;c.beginPath();c.moveTo(nx+7,ny+5);c.lineTo(hx+7,hy-9);c.stroke();c.globalAlpha=1;
  c.fillStyle=pal.vest2;rr(c,nx-12,ny+6,8,18,2);c.fill();c.fillStyle=pal.fx2;c.fillRect(nx-10,ny+8,4,6);break;}
 case 'talisman':{
  c.fillStyle=pal.metal;for(let i=0;i<7;i++){const a=Math.PI*.15+i*(Math.PI*.7/6);c.beginPath();c.arc(nx-12+Math.cos(a)*22,ny+4+Math.sin(a)*15,2.1,0,7);c.fill();}
  c.strokeStyle=pal.trim;c.lineWidth=1.1;c.globalAlpha=.7;c.beginPath();c.arc(nx,ny+3,22,Math.PI*.15,Math.PI*.85);c.stroke();c.globalAlpha=1;
  c.fillStyle=pal.vest;c.beginPath();c.moveTo(nx+2,ny+4);c.quadraticCurveTo(fHand[0]-2,fHand[1]-10,fHand[0]+2,fHand[1]+2);c.quadraticCurveTo(fHand[0]-6,fHand[1]+16,nx-2,ny+24);c.closePath();c.fill();
  c.strokeStyle=pal.trim;c.lineWidth=1.5;c.beginPath();c.moveTo(fHand[0]+2,fHand[1]+2);c.quadraticCurveTo(fHand[0]-6,fHand[1]+16,nx-2,ny+24);c.stroke();
  const a2=t*.06,px=nx+18+Math.cos(a2)*10,py=ny+10+Math.sin(a2)*7;c.save();c.translate(px,py);c.rotate(Math.sin(a2)*.3);c.fillStyle='#fff6d8';c.fillRect(-4,-9,8,18);c.strokeStyle=pal.fx;c.lineWidth=1;c.strokeRect(-4,-9,8,18);c.fillStyle='#c8322b';c.font='900 7px '+FONT;c.textAlign='center';c.fillText('灵',0,3);c.restore();break;}
 case 'chain':{
  c.strokeStyle=pal.fx;c.lineWidth=1.9;c.globalAlpha=.75+.2*Math.sin(t*.3);
  c.beginPath();c.moveTo(nx-3,ny+8);c.lineTo(nx+3,ny+16);c.lineTo(nx-2,ny+23);c.lineTo(nx+4,ny+31);c.stroke();
  c.beginPath();c.moveTo(nx+6,ny+12);c.lineTo(nx+1,ny+19);c.lineTo(nx+6,ny+26);c.stroke();c.globalAlpha=1;
  // 断枷
  for(const hnd of[fHand,bHand]){if(!hnd)continue;c.strokeStyle=pal.metal;c.lineWidth=2.4;c.beginPath();c.arc(hnd[0],hnd[1],7,Math.PI*-1.05,Math.PI*-.28);c.stroke();
   c.strokeStyle=pal.fx2;c.lineWidth=1.2;c.beginPath();c.moveTo(hnd[0]-6,hnd[1]-1);c.lineTo(hnd[0]-8+sw,hnd[1]+5);c.moveTo(hnd[0]-8+sw,hnd[1]+5);c.lineTo(hnd[0]-7+sw*1.6,hnd[1]+11);c.stroke();}break;}
 case 'orbstaff':{
  c.strokeStyle=pal.vest2;c.lineWidth=3.2;c.beginPath();c.moveTo(nx-10,ny+4);c.quadraticCurveTo(nx,ny+13,nx+12,ny+3);c.stroke();
  c.fillStyle=pal.vest2;c.beginPath();c.moveTo(nx+2,ny+4);c.quadraticCurveTo(fHand[0]-2,fHand[1]-10,fHand[0]+2,fHand[1]+2);c.quadraticCurveTo(fHand[0]-6,fHand[1]+16,nx-2,ny+24);c.closePath();c.fill();
  c.strokeStyle=pal.trim;c.lineWidth=1.5;c.beginPath();c.moveTo(fHand[0]+2,fHand[1]+2);c.quadraticCurveTo(fHand[0]-6,fHand[1]+16,nx-2,ny+24);c.stroke();
  c.fillStyle=pal.fx2;starPath8(c,nx+4,ny+17,4,1.6,4,t*.02);c.fill();
  if(!simple)for(let i=0;i<2;i++){const a=t*.05+i*3.14;starPath8(c,fHand[0]+Math.cos(a)*16,fHand[1]-12+Math.sin(a)*12,3.4,1.4,4,a);c.fillStyle=pal.fx2;c.fill();}break;}
 case 'dragonclaw':{
  const pa=(px,py,sc2,dir)=>{c.save();c.translate(px,py);c.scale(dir,1);
   c.fillStyle=pal.metal;c.beginPath();c.moveTo(-12*sc2,-4*sc2);c.quadraticCurveTo(0, -12*sc2, 12*sc2,-7*sc2);c.lineTo(15*sc2,2*sc2);c.lineTo(8*sc2,8*sc2);c.lineTo(-9*sc2,7*sc2);c.closePath();c.fill();
   c.strokeStyle=pal.trim;c.lineWidth=1.6;c.stroke();
   c.fillStyle=pal.vest;spikePath8(c,4*sc2,-7*sc2,-1.5,11*sc2,3.2*sc2);c.fill();
   c.strokeStyle=pal.fx2;c.lineWidth=1.2;for(let i=0;i<2;i++){c.beginPath();c.arc((i*6-2)*sc2,(i*5-2)*sc2,4.4*sc2,.2,1.6);c.stroke();}c.restore();};
  pa(nx+8,ny+2,1,1);pa(nx-9,ny+3,.82,-1);
  c.fillStyle=pal.metal;c.beginPath();c.moveTo(nx-5,ny+9);c.lineTo(nx+8,ny+10);c.lineTo(nx+6,ny+24);c.lineTo(nx-3,ny+22);c.closePath();c.fill();
  c.strokeStyle=pal.trim;c.lineWidth=1.4;c.stroke();
  c.fillStyle=pal.fx;c.beginPath();c.arc(nx+2,ny+16,3.2,0,7);c.fill();c.strokeStyle=pal.trim;c.lineWidth=1.2;c.beginPath();c.arc(nx+2,ny+16,4.6,0,7);c.stroke();
  if(!simple)glowDot(c,nx+2,ny+16,18,pal.fx,.45);
  // 腰甲
  for(let i=0;i<3;i++){c.fillStyle=pal.vest2;c.beginPath();c.moveTo(hx-2+i*5,hy+1);c.lineTo(hx+3+i*5,hy+1);c.lineTo(hx+2+i*5,hy+13-i*2);c.lineTo(hx-1+i*5,hy+11-i*2);c.closePath();c.fill();c.strokeStyle=pal.trim;c.lineWidth=1;c.stroke();}
  break;}
 case 'greatsword':{
  const pa=(px,py,sc2,dir)=>{c.save();c.translate(px,py);c.scale(dir,1);
   c.fillStyle=pal.metal;c.beginPath();c.moveTo(-12*sc2,-5*sc2);c.quadraticCurveTo(0,-13*sc2,13*sc2,-8*sc2);c.lineTo(16*sc2,2*sc2);c.lineTo(8*sc2,9*sc2);c.lineTo(-10*sc2,7*sc2);c.closePath();c.fill();
   c.strokeStyle=pal.fx2;c.lineWidth=1.7;c.stroke();
   c.fillStyle=pal.fx;spikePath8(c,3*sc2,-8*sc2,-1.45,13*sc2,3.4*sc2);c.fill();
   c.fillStyle=pal.fx2;c.beginPath();c.arc(1*sc2,0,2.6*sc2,0,7);c.fill();c.restore();};
  pa(nx+8,ny+1,1.05,1);pa(nx-9,ny+2,.88,-1);
  c.fillStyle=pal.metal;c.beginPath();c.moveTo(nx-5,ny+9);c.lineTo(nx+8,ny+10);c.lineTo(nx+6,ny+26);c.lineTo(nx-3,ny+23);c.closePath();c.fill();
  c.strokeStyle=pal.fx2;c.lineWidth=1.5;c.stroke();
  c.fillStyle=pal.fx;c.beginPath();c.arc(nx+2,ny+17,3.4,0,7);c.fill();
  if(!simple)glowDot(c,nx+2,ny+17,20,pal.fx,.5);
  for(let i=0;i<3;i++){c.fillStyle=pal.vest;c.beginPath();c.moveTo(hx-2+i*5,hy+1);c.lineTo(hx+3+i*5,hy+1);c.lineTo(hx+2+i*5,hy+13-i*2);c.lineTo(hx-1+i*5,hy+11-i*2);c.closePath();c.fill();c.strokeStyle=pal.fx2;c.lineWidth=1;c.stroke();}
  if(!simple){c.globalAlpha=.35;c.fillStyle=pal.fx2;c.font='900 10px '+FONT;c.textAlign='center';c.fillText('皇',nx-26+sw*5,ny-4);c.fillText('皇',nx-36-sw2*4,ny+18);c.globalAlpha=1;}
  break;}
 case 'brush':{
  c.strokeStyle=pal.vest;c.lineWidth=4.2;c.lineCap='round';c.beginPath();c.moveTo(nx+6,ny+4);c.lineTo(hx+8,hy-11);c.stroke();
  c.fillStyle=pal.vest;c.beginPath();c.moveTo(nx+2,ny+4);c.quadraticCurveTo(fHand[0]-2,fHand[1]-10,fHand[0]+2,fHand[1]+2);c.quadraticCurveTo(fHand[0]-6,fHand[1]+16,nx-2,ny+24);c.closePath();c.fill();
  c.strokeStyle=pal.trim;c.lineWidth=1.5;c.beginPath();c.moveTo(fHand[0]+2,fHand[1]+2);c.quadraticCurveTo(fHand[0]-6,fHand[1]+16,nx-2,ny+24);c.stroke();
  c.fillStyle='#c8322b';rr(c,nx+2,ny+14,8,8,1.4);c.fill();c.fillStyle='#fff0e8';c.font='900 7px '+FONT;c.textAlign='center';c.fillText('墨',nx+6,ny+20.5);
  c.fillStyle='#16161e';c.globalAlpha=.75;c.beginPath();c.ellipse(hx-8,hy+26,9,5,.3,0,7);c.fill();c.beginPath();c.ellipse(hx+6,hy+30,7,4,-.2,0,7);c.fill();c.beginPath();c.arc(hx-14,hy+18,3.4,0,7);c.fill();c.globalAlpha=1;break;}
 case 'railgun':{
  c.save();c.translate(nx+7,ny+3);c.rotate(-.25);
  c.fillStyle=pal.metal;rr(c,-9,-6,17,11,3);c.fill();
  c.strokeStyle=pal.fx;c.lineWidth=2;c.globalAlpha=.85;c.beginPath();c.arc(0,0,4,0,7);c.stroke();c.globalAlpha=1;
  c.fillStyle=pal.fx2;c.fillRect(6,-3,3,6);
  if(!simple)glowDot(c,0,0,16,pal.fx,.4);c.restore();
  for(let i=0;i<3;i++){c.fillStyle=i===2?pal.fx2:pal.fx;rr(c,nx+2+i*1.2,ny+10+i*6-i*i*.5,5,5.4,1.2);c.fill();c.strokeStyle=pal.suit;c.lineWidth=1;c.stroke();}
  c.fillStyle=pal.vest2;c.fillRect(nx-12,hy-2,6,14);c.fillStyle=pal.fx;c.fillRect(nx-11,hy,4,3);break;}
 case 'drumstick':{
  for(let i=0;i<3;i++){c.strokeStyle=pal.fx2;c.lineWidth=3.2;c.lineCap='round';c.globalAlpha=.85;c.beginPath();c.moveTo(nx-7,ny+8+i*6);c.lineTo(nx+9,ny+5+i*6);c.stroke();}
  c.beginPath();c.moveTo(hx-3,hy-4);c.lineTo(hx+7-3,hy-9);c.stroke();c.globalAlpha=1;
  c.strokeStyle=pal.trim;c.lineWidth=5;c.beginPath();c.moveTo(hx-10,hy-2);c.lineTo(hx+11,hy-3);c.stroke();
  c.strokeStyle=shade(pal.trim,.6);c.lineWidth=1.4;c.setLineDash([2.4,2.6]);c.beginPath();c.moveTo(hx-10,hy-2);c.lineTo(hx+11,hy-3);c.stroke();c.setLineDash([]);
  for(const hnd of[fHand,bHand]){if(!hnd)continue;c.strokeStyle=pal.trim;c.lineWidth=2.2;c.beginPath();c.arc(hnd[0],hnd[1],7,0,7);c.stroke();}break;}
 case 'vine':{
  c.strokeStyle=pal.fx;c.lineWidth=2;c.lineCap='round';c.beginPath();c.moveTo(nx+4,ny+6);c.quadraticCurveTo(fHand[0]-4,fHand[1]-4,fHand[0],fHand[1]);
  c.globalAlpha=.85;c.stroke();c.globalAlpha=1;
  for(let i=0;i<3;i++){const k=.35+i*.25,px=lerp(nx+4,fHand[0],k)-4,py=lerp(ny+6,fHand[1],k)-3;c.fillStyle=pal.vest;c.save();c.translate(px,py);c.rotate(-.6+i*.5);gp8(c,0,0,4.6,2);c.fill();c.restore();}
  c.fillStyle=pal.fx2;for(let i=0;i<5;i++){const a=i*1.256;gp8(c,hx+4+Math.cos(a)*3,hy-3+Math.sin(a)*3,2,2,0);c.fill();}c.fillStyle='#ffe066';c.beginPath();c.arc(hx+4,hy-3,1.6,0,7);c.fill();break;}
 case 'mirror':{
  c.strokeStyle=pal.vest;c.lineWidth=3.8;c.lineCap='round';c.beginPath();c.moveTo(nx+6,ny+4);c.lineTo(hx+8,hy-11);c.stroke();
  c.strokeStyle=pal.fx2;c.lineWidth=1.4;c.beginPath();c.moveTo(nx+8,ny+4);c.lineTo(hx+10,hy-11);c.stroke();
  c.fillStyle=pal.vest2;c.beginPath();c.moveTo(nx+2,ny+4);c.quadraticCurveTo(fHand[0]-2,fHand[1]-10,fHand[0]+2,fHand[1]+2);c.quadraticCurveTo(fHand[0]-6,fHand[1]+16,nx-2,ny+24);c.closePath();c.fill();
  c.strokeStyle=pal.trim;c.lineWidth=1.5;c.beginPath();c.moveTo(fHand[0]+2,fHand[1]+2);c.quadraticCurveTo(fHand[0]-6,fHand[1]+16,nx-2,ny+24);c.stroke();
  if((f.mirror||0)>=3){c.save();c.translate(nx+22,ny-12);c.rotate(.3);c.fillStyle=pal.metal;c.beginPath();c.moveTo(0,-11);c.lineTo(7,0);c.lineTo(0,11);c.lineTo(-7,0);c.closePath();c.fill();c.fillStyle=pal.fx;c.globalAlpha=.65;c.beginPath();c.moveTo(0,-7);c.lineTo(4.5,0);c.lineTo(0,7);c.lineTo(-4.5,0);c.closePath();c.fill();c.restore();c.globalAlpha=1;}
  break;}
 case 'gavel':{
  const pa=(px,py,sc2,dir)=>{c.save();c.translate(px,py);c.scale(dir,1);c.fillStyle=pal.vest2;c.beginPath();c.moveTo(-12*sc2,-5*sc2);c.lineTo(8*sc2,-8*sc2);c.lineTo(14*sc2,0);c.lineTo(8*sc2,8*sc2);c.lineTo(-10*sc2,7*sc2);c.closePath();c.fill();c.strokeStyle=pal.trim;c.lineWidth=1.6;c.stroke();c.fillStyle=pal.eye;c.beginPath();c.arc(1*sc2,-1*sc2,1.9*sc2,0,7);c.fill();c.restore();};
  pa(nx+8,ny+3,1,1);pa(nx-9,ny+4,.82,-1);
  c.strokeStyle=pal.trim;c.lineWidth=2.6;c.lineCap='round';c.beginPath();c.moveTo(nx+4,ny+7);c.lineTo(hx+6,hy-12);c.stroke();
  c.beginPath();c.moveTo(nx-4,ny+7);c.lineTo(hx+1,hy-9);c.stroke();
  c.fillStyle=pal.eye;c.beginPath();c.arc(nx+3,ny+16,2.6,0,7);c.fill();
  c.strokeStyle=pal.metal;c.lineWidth=3;c.setLineDash([4,2.4]);c.beginPath();c.moveTo(hx-8,hy-10);c.lineTo(hx+12,hy-2);c.stroke();c.setLineDash([]);break;}
  /* ---------- VER 9.0 六位新斗士前层 ---------- */
  case 'shadow':{
   c.strokeStyle=pal.fx;c.lineWidth=1.6;c.globalAlpha=.8;c.beginPath();c.moveTo(nx-6,ny+4);c.lineTo(hx+2,hy-4);c.stroke();c.globalAlpha=1;
   c.fillStyle=pal.vest2;rr(c,hx-4,hy-3,10,7,2);c.fill();c.fillStyle=pal.fx2;c.fillRect(hx-2,hy-1,6,2);break;}
  case 'spear':{
   const pa=(px,py,sc2,dir)=>{c.save();c.translate(px,py);c.scale(dir,1);c.fillStyle=pal.metal;c.beginPath();c.moveTo(-10*sc2,-5*sc2);c.lineTo(8*sc2,-8*sc2);c.lineTo(13*sc2,0);c.lineTo(8*sc2,8*sc2);c.lineTo(-9*sc2,6*sc2);c.closePath();c.fill();c.strokeStyle=pal.trim;c.lineWidth=1.5;c.stroke();
    c.fillStyle=pal.fx;spikePath8(c,2*sc2,-6*sc2,-1.6,9*sc2,3*sc2);c.fill();c.restore();};
   pa(nx+8,ny+3,1,1);pa(nx-9,ny+4,.8,-1);
   c.strokeStyle=pal.fx;c.lineWidth=2;c.globalAlpha=.7+.25*Math.sin(t*.3);c.beginPath();c.moveTo(nx-2,ny+9);c.lineTo(nx+2,ny+20);c.lineTo(nx-2,ny+30);c.stroke();c.globalAlpha=1;
   c.fillStyle=pal.metal;rr(c,nx-6,ny+7,10,5,1.5);c.fill();break;}
  case 'trident':{
   c.strokeStyle=pal.vest;c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(nx+6,ny+4);c.lineTo(hx+8,hy-11);c.stroke();
   c.strokeStyle=pal.trim;c.lineWidth=1.4;c.beginPath();c.moveTo(nx+8,ny+4);c.lineTo(hx+10,hy-11);c.stroke();
   c.fillStyle=pal.vest2;c.beginPath();c.moveTo(nx+2,ny+4);c.quadraticCurveTo(fHand[0]-2,fHand[1]-10,fHand[0]+2,fHand[1]+2);c.quadraticCurveTo(fHand[0]-6,fHand[1]+16,nx-2,ny+24);c.closePath();c.fill();
   c.fillStyle=pal.fx2;for(let i=0;i<3;i++){const a=t*.08+i*2.1;c.beginPath();c.arc(nx+14+Math.cos(a)*9,ny+14+Math.sin(a)*6,1.8,0,7);c.fill();}break;}
  case 'threads':{
   c.strokeStyle=pal.vest;c.lineWidth=4.2;c.lineCap='round';c.beginPath();c.moveTo(nx+6,ny+4);c.lineTo(hx+8,hy-11);c.stroke();
   c.fillStyle=pal.metal;rr(c,nx-9,ny+5,18,7,2);c.fill();c.strokeStyle=pal.trim;c.lineWidth=1.2;rr(c,nx-9,ny+5,18,7,2);c.stroke();
   c.fillStyle=pal.fx;for(let i=0;i<4;i++){c.beginPath();c.arc(nx-5+i*3.6,ny+8.4,1.3,0,7);c.fill();}
   if(!simple){c.strokeStyle=pal.fx2;c.lineWidth=1.1;c.globalAlpha=.6;for(let i=0;i<3;i++){c.beginPath();c.moveTo(fHand[0],fHand[1]);c.quadraticCurveTo(fHand[0]-14-i*8,fHand[1]-12+i*10,fHand[0]-24-i*10+sw*3,fHand[1]+4+i*8);c.stroke();}c.globalAlpha=1;}break;}
  case 'cards':{
   c.strokeStyle=pal.vest;c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(nx+6,ny+4);c.lineTo(hx+8,hy-11);c.stroke();
   c.fillStyle=pal.vest2;rr(c,nx-7,ny+5,14,6,1.6);c.fill();c.fillStyle=pal.trim;c.fillRect(nx-7,ny+10,14,1.4);
   if(!simple){c.save();c.translate(fHand[0]-8,fHand[1]-10);c.rotate(-.5+sw*.1);c.fillStyle='#fff';c.fillRect(-3.4,-5,6.8,10);c.fillStyle=pal.fx2;c.fillRect(-1.6,-2.4,3.2,3.6);c.restore();}break;}
  case 'scythe':{
   const pa=(px,py,sc2,dir)=>{c.save();c.translate(px,py);c.scale(dir,1);c.fillStyle=pal.metal;c.beginPath();c.moveTo(-11*sc2,-5*sc2);c.quadraticCurveTo(0,-12*sc2,12*sc2,-7*sc2);c.lineTo(15*sc2,2*sc2);c.lineTo(8*sc2,8*sc2);c.lineTo(-9*sc2,6*sc2);c.closePath();c.fill();c.strokeStyle=pal.fx2;c.lineWidth=1.5;c.stroke();
    c.fillStyle=pal.vest;spikePath8(c,3*sc2,-7*sc2,-1.5,10*sc2,3*sc2);c.fill();c.restore();};
   pa(nx+8,ny+2,1,1);pa(nx-9,ny+3,.84,-1);
   c.fillStyle=pal.metal;c.beginPath();c.moveTo(nx-4,ny+9);c.lineTo(nx+7,ny+10);c.lineTo(nx+5,ny+24);c.lineTo(nx-3,ny+22);c.closePath();c.fill();c.strokeStyle=pal.fx2;c.lineWidth=1.3;c.stroke();
   if(!simple){c.strokeStyle=pal.fx;c.lineWidth=1.8;c.globalAlpha=.7;c.beginPath();c.arc(nx+1,ny+16,7,t*.06,t*.06+4.4);c.stroke();c.globalAlpha=1;}
   break;}
  }
}
/* ---------- VER 8.0 武器细化 ---------- */
function drawSoccerBall(c,x,y,r,rot){c.save();c.translate(x,y);c.rotate(rot||0);
 c.fillStyle='#ffffff';c.beginPath();c.arc(0,0,r,0,7);c.fill();
 c.fillStyle='#16161e';c.beginPath();
 for(let k=0;k<5;k++){const a=k*Math.PI*2/5-Math.PI/2,px=Math.cos(a)*r*.42,py=Math.sin(a)*r*.42;if(k===0)c.moveTo(px,py);else c.lineTo(px,py);}c.closePath();c.fill();
 for(let k=0;k<5;k++){const a=k*Math.PI*2/5-Math.PI/2+Math.PI/5;c.beginPath();c.arc(Math.cos(a)*r*.88,Math.sin(a)*r*.88,r*.17,0,7);c.fill();}
 c.strokeStyle='rgba(20,20,30,.8)';c.lineWidth=Math.max(1,r*.09);c.beginPath();c.arc(0,0,r*.98,0,7);c.stroke();
 c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=Math.max(1,r*.12);c.beginPath();c.arc(0,0,r*.6,Math.PI*1.05,Math.PI*1.4);c.stroke();
 c.restore();}
