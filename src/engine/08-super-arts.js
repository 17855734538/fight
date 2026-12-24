/* ---------- 奥义演出：专属背景与逐帧粒子 ---------- */
function cinemaFlair(c){
 const a=c.att,d=c.def,t=c.t,arch=c.arch,ax=a.x,ay=GROUND+a.y,dx=d.x,dy=GROUND+d.y;
 switch(arch){
  case 'rush':if(t%2===0)addP({type:'flame',x:ax+a.facing*rnd(-20,30),y:ay-rnd(20,100),vx:-a.facing*rnd(1,2.4),vy:rnd(-.8,.2),life:16,max:16,size:rnd(6,12),col:a.pal.fx});break;
  case 'blitz':if(t%3===0)addBolt(dx+rnd(-40,40),dy-rnd(40,130),dx+rnd(-14,14),dy-60,a.pal.fx,2.6,6);break;
  case 'aerial':if(t%2===0)addStreak(dx+rnd(-30,30),dy-rnd(10,70),a.facing*rnd(4,8),rnd(-2,1),26,a.pal.fx);break;
  case 'field':if(t%3===0)addP({type:'shard',x:dx+rnd(-56,56),y:dy-rnd(0,120),vx:rnd(-.4,.4),vy:rnd(-.6,.4),rot:rnd(0,6),vr:.08,grav:.01,life:30,max:30,size:rnd(3,6),col:a.pal.fx2});break;
  case 'storm':if(t%2===0)addP({type:'petal',x:dx+rnd(-90,90),y:dy-rnd(0,130),vx:rnd(-1.4,1.4)*a.facing,vy:rnd(-1.5,1.2),life:26,max:26,size:rnd(3,5.5),col:t%4?a.pal.fx:a.pal.fx2});break;
  case 'grab':if(t>8&&t%4===0)addShard(dx,dy,'#c9a878',3,5);break;
  case 'barrage':if(t%2===0)addP({type:'flash',x:a.x+a.facing*34,y:GROUND-74,life:4,max:4,size:16,col:a.pal.fx2});break;
  case 'summon':if(t%4===0)addP({type:'pstar',x:ax+rnd(-50,50),y:ay-rnd(20,120),vx:rnd(-.5,.5),vy:rnd(-1.2,-.3),life:24,max:24,size:rnd(3,6),col:a.pal.fx2});break;
  case 'chain':if(t%3===0)addTracer(ax+a.facing*30,GROUND-58,dx+rnd(-14,14),dy-70,a.pal.metal);break;
  case 'dragon':case 'genesis':if(t%2===0)addP({type:'flame',x:dx+rnd(-60,60),y:GROUND-rnd(10,160),vx:rnd(-.6,.6),vy:rnd(-2.2,-.8),life:22,max:22,size:rnd(6,13),col:t%4?a.pal.fx:a.pal.fx2});break;
  case 'ink':if(t%2===0)addInk(rnd(dx-120,dx+120),rnd(GROUND-160,GROUND-20),'#16161e',2);break;
  case 'rail':if(t%2===0)addBolt(ax+a.facing*40,GROUND-76,dx+rnd(-20,20),GROUND-rnd(40,110),a.pal.fx,2,5);break;
  case 'drum':if(t%3===0)addShock(ax,GROUND-60,60+(t%30)*2,a.pal.fx,16);break;
  case 'bloom':if(t%2===0)addLeaf(dx+rnd(-50,50),GROUND-rnd(10,140),a.pal.fx,2);break;
  case 'mirror':if(t%3===0)addShard(dx+rnd(-60,60),dy-rnd(0,120),a.pal.fx2,2,5,[a.pal.fx2,'#fff',a.pal.fx]);break;
   case 'judgement':if(t%3===0)addGlyph(dx+rnd(-60,60),GROUND-rnd(120,180),'判',a.pal.fx2,16,22);break;
   case 'shadow':if(t%2===0)addBolt(dx+rnd(-50,50),dy-rnd(20,120),dx+rnd(-14,14),dy-60,a.pal.fx,2.2,6);break;
   case 'magma':if(t%2===0)addP({type:'flame',x:dx+rnd(-70,70),y:GROUND-rnd(0,60),vx:rnd(-.5,.5),vy:rnd(-3,-1),life:20,max:20,size:rnd(6,13),col:t%4?a.pal.fx:a.pal.fx2});break;
   case 'tide':if(t%3===0)addStreak(dx+rnd(-70,70),dy-rnd(10,140),rnd(-2,2),rnd(3,6),26,a.pal.fx);break;
   case 'gear':if(t%2===0)addP({type:'spark',x:ax+a.facing*rnd(10,50),y:ay-rnd(40,110),vx:rnd(-3,3),vy:rnd(-3,3),life:10,max:10,size:1.6,col:a.pal.fx2,grav:0});break;
   case 'fate':if(t%4===0)addP({type:'glyph',x:ax+rnd(-60,60),y:ay-rnd(20,130),text:pick(['♠','♥','♣','♦']),col:a.pal.fx2,size:16,life:24,max:24,vy:-.6});break;
    case 'chrono':if(t%3===0)addArc(dx,dy-64,40+(t%40),t*.1,t*.1+4.4,a.pal.fx,2.5,10);break;
    case 'divine':if(t%2===0)addP({type:'flame',x:dx+rnd(-70,70),y:GROUND-rnd(10,170),vx:rnd(-.6,.6),vy:rnd(-2.4,-.9),life:22,max:22,size:rnd(6,13),col:t%4?a.pal.fx:a.pal.fx2});
     if(t%5===0)addGlyph(dx+rnd(-60,60),GROUND-rnd(120,190),'神',a.pal.fx2,18,22);break;
    case 'cr7':{
     if(t%2===0)addP({type:'pstar',x:ax+a.facing*rnd(-36,56),y:ay-rnd(10,140),vx:-a.facing*rnd(.5,2),vy:rnd(-1.4,.2),life:20,max:20,size:rnd(2.2,4.6),col:t%4?a.pal.fx:a.pal.fx2});
     if(t%3===0)addP({type:'soccer',x:ax+a.facing*rnd(14,92),y:ay-rnd(24,112),vx:a.facing*rnd(1,3.5),vy:rnd(-1.2,.8),grav:.03,rot:rnd(0,6),vr:rnd(-.12,.12),life:26,max:26,size:rnd(2.5,4.4),col:a.pal.fx2});
     if(t===20||t===c.fin-8)addArc(dx,dy-rnd(64,110),75,t*.08,t*.08+4.6,a.pal.fx2,4,15);
     break;}
    case 'wenlei':{
     if(t%2===0)addP({type:'pstar',x:ax+a.facing*rnd(-40,60),y:ay-rnd(10,150),vx:a.facing*rnd(-1.6,1.8),vy:rnd(-1.8,.2),life:20,max:20,size:rnd(2.2,4.6),col:t%4?a.pal.fx:a.pal.fx2});
     if(t%3===0)addP({type:'flame',x:dx+rnd(-50,50),y:GROUND-rnd(10,130),vx:rnd(-.6,.6),vy:rnd(-2.4,-.8),life:20,max:20,size:rnd(5,11),col:t%4?a.pal.fx:a.pal.fx2});
     if(t===18||t===c.fin-6)addArc(dx,dy-rnd(64,110),82,t*.08,t*.08+4.6,a.pal.fx2,4.5,16);
     break;}
    default:break;
 }
}
function drawCinemaBackdrop(c,f,prog){
 const arch=G.cinema?G.cinema.arch:'',pal=f.pal,t=G.frame*.05;
 const g=c.createRadialGradient(W/2,H*.55,60,W/2,H*.55,H*.9);g.addColorStop(0,pal.fx+'44');g.addColorStop(.5,'rgba(6,3,14,.82)');g.addColorStop(1,'rgba(2,1,6,.94)');
 c.fillStyle=g;c.fillRect(0,0,W,H);
 if(arch==='cr7'){
  c.save();c.globalCompositeOperation='lighter';const cx=W*.5,cy=H*.53;
  for(let i=0;i<18;i++){const ang=i*Math.PI/9+t*.004,sp=.028+.015*Math.sin(i*2.3);c.globalAlpha=.035+.05*Math.abs(Math.sin(i*1.7+t*.06));c.fillStyle=i%2?pal.fx2:pal.fx;c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.cos(ang-sp)*1100,cy+Math.sin(ang-sp)*1100);c.lineTo(cx+Math.cos(ang+sp)*1100,cy+Math.sin(ang+sp)*1100);c.closePath();c.fill();}
  for(let i=0;i<5;i++){const pr=142+i*76+((t*1.8+i*23)%76);c.globalAlpha=.2*(1-(pr-142)/470);c.strokeStyle=i%2?pal.fx2:pal.fx;c.lineWidth=2.6;c.beginPath();c.ellipse(cx,cy+112,pr*1.35,pr*.33,0,0,7);c.stroke();}
  c.restore();
  c.save();c.font='900 400px '+FONT;c.textAlign='center';c.globalAlpha=.065;c.fillStyle=pal.fx2;c.fillText('7',W*.66,H*.69);c.globalAlpha=.2;c.lineWidth=3.5;c.strokeStyle=pal.fx2;c.strokeText('7',W*.66,H*.69);c.restore();
  if(G.cinema.balls){
   const cam=G.cam.x,z=G.cam.z;
   const bp=(b,uu)=>{const wx=lerp(b.x0,b.x1,uu),wy=lerp(b.y0,b.y1,uu)-Math.sin(uu*Math.PI)*b.arc+(b.bend||0)*Math.sin(uu*Math.PI*2)*(b.big?.45:1);return [(wx-cam)*z+W/2,(wy-430)*z+430];};
   for(const b of G.cinema.balls){const u=clamp(b.t/b.dur,0,1);c.save();c.globalCompositeOperation='lighter';c.lineCap='round';
    for(let k=1;k<=6;k++){const uu=Math.max(0,u-k*.035),p0=bp(b,uu),p1=bp(b,Math.min(u,uu+.035));c.globalAlpha=.36*(1-k/7);c.strokeStyle=k%2?b.col:pal.fx;c.lineWidth=(b.big?10:6)*(1-k/8);c.beginPath();c.moveTo(p0[0],p0[1]);c.lineTo(p1[0],p1[1]);c.stroke();}
    const [bx,by]=bp(b,u);glowDot(c,bx,by,(b.big?58:34)*(1+u*.32),b.col,.72);if(b.big)glowDot(c,bx,by,90,'#ffffff',.25);
    c.globalAlpha=.6;c.strokeStyle=b.col;c.lineWidth=2.2;c.beginPath();c.arc(bx,by,(b.big?34:21)+Math.sin(b.t*.6)*2,-1.6,.35);c.stroke();c.restore();
    cr7DrawBall(c,bx,by,b.big?25:15,b.t*.35+(b.spin||0));}
  }
 }
 c.save();c.globalCompositeOperation='lighter';
 if(arch==='field'){for(let i=0;i<30;i++){const x=(i*97+t*130+i*i*13)%W,y=(i*53+t*180)%H;c.globalAlpha=.25;c.fillStyle='#bfe8ff';c.beginPath();c.arc(x,y,1+i%3,0,7);c.fill();}}
 else if(arch==='storm'){for(let i=0;i<26;i++){const x=(i*131+Math.sin(t*3+i)*80+t*90)%W,y=(i*71+t*110)%H;c.globalAlpha=.35;c.fillStyle=i%2?'#ff6ca8':'#ffd8e8';c.save();c.translate(x,y);c.rotate(t*4+i);c.beginPath();c.ellipse(0,0,6,2.4,0,0,7);c.fill();c.restore();}}
 else if(arch==='barrage'||arch==='rail'){for(let i=0;i<10;i++){const y=(80+i*58+((t*160)%58))%H;c.globalAlpha=.25;c.fillStyle=i%2?pal.fx:pal.fx2;c.fillRect(0,y,W,2);}}
 else if(arch==='summon'||arch==='judgement'){for(let i=0;i<8;i++){const a=t*2+i*.785,r=170+i%3*60,x=W/2+Math.cos(a)*r,y=H*.46+Math.sin(a)*r*.5;c.globalAlpha=.35;c.strokeStyle=i%2?pal.fx:pal.fx2;c.lineWidth=2;c.strokeRect(x-10,y-18,20,36);}}
 else if(arch==='dragon'||arch==='genesis'){for(let i=0;i<12;i++){const a=-Math.PI/2+i*Math.PI/6+t*.6;c.globalAlpha=.16;c.strokeStyle=pal.fx;c.lineWidth=3;c.beginPath();c.moveTo(W/2,H*.5);c.lineTo(W/2+Math.cos(a)*W*.7,H*.5+Math.sin(a)*H*.7);c.stroke();}}
 else if(arch==='ink'){for(let i=0;i<14;i++){const x=(i*173+t*70)%W,y=(i*97+t*110)%H;c.globalAlpha=.22;c.fillStyle=i%3?'#16161e':pal.fx2;c.beginPath();c.ellipse(x,y,12+i%5*5,7+i%4*4,i,0,7);c.fill();}}
 else if(arch==='drum'||arch==='mirror'){for(let i=1;i<=5;i++){const r=((t*240+i*70)%360);c.globalAlpha=.28*(1-r/360);c.strokeStyle=i%2?pal.fx:pal.fx2;c.lineWidth=3;c.beginPath();c.arc(W/2,H*.5,r,0,7);c.stroke();}}
 else if(arch==='rain'){for(let i=0;i<40;i++){const x=(i*89)%W,y=(i*67+t*50)%H;c.globalAlpha=.45+.3*Math.sin(t*6+i);c.fillStyle=i%3?'#fff':'#ffe9a8';c.fillRect(x,y,2,2);}}
 else if(arch==='bloom'){for(let i=0;i<16;i++){const x=(i*151+t*90)%W,y=H-(i*83+t*150)%H;c.globalAlpha=.25;c.fillStyle=pal.fx;c.beginPath();c.ellipse(x,y,9,4,t*2+i,0,7);c.fill();}}
  else if(arch==='chain'){for(let i=0;i<6;i++){const y=110+i*84;c.globalAlpha=.18;c.strokeStyle=pal.fx;c.lineWidth=5;c.setLineDash([18,12]);c.beginPath();c.moveTo(0,y+Math.sin(t*2+i)*20);c.lineTo(W,y-Math.sin(t*2+i)*20);c.stroke();c.setLineDash([]);}}
  else if(arch==='shadow'){for(let i=0;i<9;i++){const x=(i*151+t*220)%W,y=(i*89)%H;c.globalAlpha=.18;c.strokeStyle=i%2?pal.fx:pal.fx2;c.lineWidth=2;c.beginPath();c.moveTo(x,y);c.lineTo(x+60,y+14);c.stroke();}}
  else if(arch==='magma'){for(let i=0;i<10;i++){const x=(i*167)%W,h=120+(i*53)%160;c.globalAlpha=.2+.1*Math.sin(t*3+i);c.fillStyle=i%2?pal.fx:pal.fx2;c.fillRect(x,H-46-h,W*.06,h);}}
  else if(arch==='tide'){for(let i=0;i<5;i++){const y=H*.3+i*70+Math.sin(t*1.4+i)*18;c.globalAlpha=.16;c.strokeStyle=i%2?pal.fx:pal.fx2;c.lineWidth=5;c.beginPath();c.moveTo(0,y);for(let x=0;x<=W;x+=80)c.lineTo(x,y+Math.sin(x*.008+t*2+i)*22);c.stroke();}}
  else if(arch==='gear'){for(let i=0;i<7;i++){const x=(i*193)%W,y=(i*97)%H,r=40+i%3*26,a=t*(i%2?1.2:-.9)+i;c.globalAlpha=.2;c.strokeStyle=i%2?pal.fx:pal.fx2;c.lineWidth=7;c.beginPath();c.arc(x,y,r,0,7);c.stroke();for(let k=0;k<8;k++){const b=k*Math.PI/4+a;c.beginPath();c.moveTo(x+Math.cos(b)*r,y+Math.sin(b)*r);c.lineTo(x+Math.cos(b)*(r+13),y+Math.sin(b)*(r+13));c.stroke();}}}
  else if(arch==='fate'){for(let i=0;i<12;i++){const x=(i*139+t*60)%W,y=(i*83+t*90)%H;c.globalAlpha=.2;c.fillStyle=i%2?pal.fx2:'#fff';c.save();c.translate(x,y);c.rotate(t*2+i);c.fillRect(-8,-12,16,24);c.restore();}}
   else if(arch==='chrono'){for(let i=1;i<=4;i++){c.globalAlpha=.22;c.strokeStyle=i%2?pal.fx:pal.fx2;c.lineWidth=2.5;c.beginPath();c.arc(W/2,H*.5,i*70+((t*40)%70),0,7);c.stroke();}for(let i=0;i<12;i++){const a=i*Math.PI/6+t*.3;c.globalAlpha=.2;c.fillStyle=pal.fx2;c.fillRect(W/2+Math.cos(a)*300-2,H*.5+Math.sin(a)*300-2,5,5);}}
   else if(arch==='divine'){for(let i=0;i<16;i++){const a=i*Math.PI/8+t*.5;c.globalAlpha=.14;c.strokeStyle=i%2?pal.fx:pal.fx2;c.lineWidth=4;c.beginPath();c.moveTo(W/2,H*.5);c.lineTo(W/2+Math.cos(a)*W*.8,H*.5+Math.sin(a)*H*.8);c.stroke();}
    for(let i=1;i<=4;i++){c.globalAlpha=.2;c.strokeStyle=pal.fx2;c.lineWidth=2.5;c.beginPath();c.arc(W/2,H*.5,i*80+((t*50)%80),0,7);c.stroke();}}
 else{for(let i=0;i<14;i++){const x=(i*211+t*300)%W,y=(i*127)%H;c.globalAlpha=.16;c.fillStyle=i%2?pal.fx:pal.fx2;c.fillRect(x,y,4,H);}}
 c.restore();
 if(arch==='wenlei'&&typeof wlDrawSuperBg==='function'){const _c=G.cinema||{};wlDrawSuperBg(c,pal,_c.t||0,_c.dur||96,W,H,FONT);}
 if(typeof mySuperBg==='function'){const _mc=G.cinema||{};mySuperBg(c,pal,_mc.t||0,_mc.dur||96,W,H,FONT,arch,_mc.att);}
 c.fillStyle='rgba(3,1,8,.86)';c.fillRect(0,0,W,46);c.fillRect(0,H-46,W,46);
 c.fillStyle=pal.fx;c.globalAlpha=.7;c.fillRect(0,46,W,1);c.fillRect(0,H-47,W,1);c.globalAlpha=1;
}
