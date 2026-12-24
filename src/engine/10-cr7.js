/* ================= C.Ronaldo（CR7）专属系统 ================= */
function cr7SiuStep(f){const s=f.siu,opp=G.f[1-f.id];s.t++;const k=s.t;f.vx=0;f.vy=0;
 if(k<34){f.y=-Math.sin(clamp(k/34,0,1)*Math.PI)*168;f.spinRot=(k/34)*Math.PI*2;if(k%20===1||k===1)setFakePose(f,'siu');
  if(k%3===0)addP({type:'pstar',x:f.x+rnd(-24,24),y:GROUND+f.y-rnd(20,90),vx:rnd(-.5,.5),vy:rnd(-1.4,-.4),life:18,max:18,size:rnd(2,3.6),col:f.pal.fx2});
  if(k%4===0){addArc(f.x,GROUND+f.y-68,48+(k%16)*2.2,k*.17,k*.17+2.1,k%8?f.pal.fx2:f.pal.fx,4.2,12);addP({type:'soccer',x:f.x-f.facing*rnd(8,28),y:GROUND+f.y-rnd(18,88),vx:-f.facing*rnd(.5,1.6),vy:rnd(-.8,.2),grav:.06,rot:rnd(0,6),vr:.16,life:28,max:28,size:rnd(2.5,4.2),col:f.pal.fx2});}
  if(k===17){addRing(f.x,GROUND-70,f.pal.fx,180);addRing(f.x,GROUND-70,f.pal.fx2,120);addRing(f.x,GROUND-70,'#ffffff',58);addShock(f.x,GROUND-8,178,f.pal.fx,20);addArc(f.x,GROUND-70,92,-2.5,.4,f.pal.fx2,8,16);addStarBurst(f.x,GROUND-78,f.pal.fx2,10,8);G.flash=Math.max(G.flash,.18);G.flashColor=f.pal.fx2;shake(9);addGlyph(f.x,GROUND-230,'SIUUU!',f.pal.fx2,30,36);
   if(opp.state!=='ko'&&opp.invuln<=0&&Math.abs(opp.x-f.x)<240*BATTLE_SCALE)resolveHit(f,opp,{dmg:118,hs:28,bs:16,push:9,level:'mid',special:true,chip:18,knockdown:true,hitstop:8,shake:9,sfx:'hitH',noElem:true},opp.x,GROUND-70,false);}}
 else if(k===34){f.y=0;f.spinRot=0;f.x=clamp(f.x,80,WORLD-80);addRing(f.x,GROUND-6,f.pal.fx,150);addRing(f.x,GROUND-6,f.pal.fx2,86);addShock(f.x,GROUND-8,138,f.pal.fx2,18);addStarBurst(f.x,GROUND-18,f.pal.fx2,8,6);addDust(f.x,GROUND,14);shake(7);setFakePose(f,'siu');}
 else if(k<58){f.y=0;setFakePose(f,'siu');}
 else if(k===58){const ox=f.x,bx=clamp(opp.x+opp.facing*78*BATTLE_SCALE,80,WORLD-80);for(let i=0;i<9;i++)addStreak(f.x,GROUND-rnd(30,100),-f.facing*rnd(6,14),rnd(-2,2),26,i%2?f.pal.fx:f.pal.fx2);
   addPillar(ox,f.pal.fx2,42);addRing(ox,GROUND-8,f.pal.fx,96);addArc(ox,GROUND-66,68,-2.3,.3,f.pal.fx2,6,14);
   f.x=bx;f.facing=opp.x>=f.x?1:-1;f.y=0;f.spinRot=0;addPillar(f.x,f.pal.fx,56);addRing(f.x,GROUND-8,f.pal.fx2,90);addRing(f.x,GROUND-8,'#fff',44);addShock(f.x,GROUND-8,112,f.pal.fx2,17);setFakePose(f,'flyingkick');AU.sfx('dash');
   if(opp.state!=='ko'&&opp.invuln<=0){addGlyph(opp.x,GROUND-214,'SIUUU!',f.pal.fx2,28,34);resolveHit(f,opp,{dmg:104,hs:26,bs:14,push:10,level:'high',special:true,chip:16,knockdown:true,hitstop:10,shake:10,sfx:'hitH',noElem:true},opp.x,GROUND-70,false);if(humanSide(f.id)&&!G.demo)unlockAch('siu');}}
 else{setFakePose(f,'flyingkick');if(k%4===0)addP({type:'pstar',x:f.x+rnd(-26,26),y:GROUND-rnd(20,100),vx:rnd(-.4,.4),vy:rnd(-1.2,-.3),life:18,max:18,size:3,col:f.pal.fx2});if(k%2===0)addStreak(f.x-rnd(8,34),GROUND-rnd(34,94),-f.facing*rnd(4,8),rnd(-1,1),22,k%4?f.pal.fx:f.pal.fx2);}
 if(k>=70){f.move=null;f.state='idle';f.moveT=0;f.y=0;f.spinRot=0;f.siu=null;addRing(f.x,GROUND-6,f.pal.fx2,64);addDust(f.x,GROUND,5);}}
function startCr7Ult(f){if(f.meter<100)return false;f.meter=0;f.meterLock=600;f.drive=0;f.burnout=true;f.cr7Ult=1;f.invuln=Math.max(f.invuln||0,140);f.vx=0;f.y=0;
 G.cr7Ult={f,t:0,dur:128,hit:false,exec:false,amount:0,guarding:false};G.flash=.55;G.flashColor=f.pal.fx2;AU.sfx('roar');shake(10);addRing(f.x,GROUND-60,f.pal.fx2,200);addRing(f.x,GROUND-60,f.pal.fx,132);addShock(f.x,GROUND-8,180,f.pal.fx,20);addStarBurst(f.x,GROUND-100,f.pal.fx2,12,8);addGlyph(f.x,GROUND-220,'世界进球先生',f.pal.fx2,30,52);return true;}
function cr7UltStep(f){const u=G.cr7Ult;if(!u)return;u.t++;const k=u.t,opp=G.f[1-f.id];f.vx=0;f.vy=0;if(f.y<0)f.y=Math.min(0,f.y+22);
 if(!G.freeze&&!G.cinema)setFakePose(f,k<70?'siu':(k<98?'kick':'flyingkick'));
 if(G.frame%2===0)addP({type:'pstar',x:f.x+rnd(-70,70),y:GROUND-rnd(20,180),vx:rnd(-1.4,1.4),vy:rnd(-2.4,-.4),life:24,max:24,size:rnd(2.4,5),col:k%2?f.pal.fx:f.pal.fx2});
 if(k%3===0)addP({type:'soccer',x:f.x+rnd(-86,86),y:GROUND-rnd(16,155),vx:rnd(-2,2),vy:rnd(-2.6,-.6),grav:.035,rot:rnd(0,6),vr:rnd(-.18,.18),life:rnd(28,44),max:44,size:rnd(3,5.6),col:f.pal.fx2});
 if(k%5===0&&k<118)addArc(f.x,GROUND+f.y-62,66+(k%34),k*.09,k*.09+3.4,k%10?f.pal.fx2:f.pal.fx,3.4,13);
 if(k===70||k===98){addRing(f.x,GROUND-10,f.pal.fx2,110);addShock(f.x,GROUND-8,124,f.pal.fx,17);addDust(f.x,GROUND,6);}
 if(k===30&&!u.hit){u.hit=true;cr7UltStrike(f,opp);}
 if(k>=u.dur){f.move=null;f.state='idle';f.moveT=0;f.y=0;f.cr7Ult=null;G.cr7Ult=null;addDust(f.x,GROUND,7);}}
function cr7UltStrike(f,opp){const fx=f.pal.fx2;G.flash=.85;G.flashColor='#ffffff';shake(24);AU.sfx('roar');AU.sfx('slam');
 addRing(f.x,GROUND-60,fx,300);addRing(f.x,GROUND-60,f.pal.fx,220);addRing(opp.x,GROUND-60,f.pal.fx,220);addRing(opp.x,GROUND-60,fx,136);addShock(f.x,GROUND-8,300,fx,22);addShock(opp.x,GROUND-8,250,f.pal.fx,22);addPillar(opp.x,fx,90);addPillar(f.x,f.pal.fx,70);
 addArc(f.x,GROUND-90,148,-2.6,.45,fx,10,20);addArc(opp.x,GROUND-70,112,1.1,4.6,f.pal.fx,8,20);cr7BallBurst(opp.x,GROUND-92,f.pal.fx,fx,true,false);
 for(let i=0;i<22;i++)addP({type:'pstar',x:opp.x+rnd(-220,220),y:GROUND-rnd(10,240),vx:rnd(-4,4),vy:rnd(-4,2),life:30,max:30,size:rnd(4,9),col:i%2?'#ffffff':fx});
 for(let i=0;i<8;i++)addP({type:'soccer',x:opp.x+rnd(-150,150),y:GROUND-rnd(30,190),vx:rnd(-5,5),vy:rnd(-5,2),grav:.12,rot:rnd(0,6),vr:rnd(-.25,.25),life:rnd(30,44),max:44,size:rnd(5,8),col:fx});
 if(humanSide(f.id)&&!G.demo)unlockAch('cr7ult');
 if(opp.state==='ko')return;
 const guarding=opp.state==='guard'||opp.state==='guardstun'||opp.guarding;
 const exec=opp.hp/opp.maxHp<.4;let amt=Math.round(opp.maxHp*.70);if(guarding)amt=Math.round(amt*.6);
 const u=G.cr7Ult;if(u){u.exec=exec;u.amount=amt;u.guarding=guarding;}
 if(exec){opp.hp=0;opp.ghostHp=0;}else{opp.hp=Math.max(1,opp.hp-amt);opp.ghostHp=Math.max(opp.hp,opp.ghostHp===undefined?opp.hp:opp.ghostHp);}
 opp.ghostDelay=40;opp.invuln=0;opp.stun=48;opp.stunType='hit';opp.move=null;opp.state=guarding?'guardstun':'hit';opp.animT+=10;
 if(guarding){opp.state='guard';opp.stun=30;opp.guarding=true;}opp.vx=(opp.x>=f.x?1:-1)*(guarding?9:13);opp.vy=guarding?0:-12;opp.downPending=!guarding;if(!guarding)opp.y=Math.min(opp.y,-.01);
 addGlyph(opp.x,GROUND-240,exec?'斩 杀!':'世界进球先生',exec?'#ff3b3b':fx,30,50);addText(opp.x,GROUND-190,exec?'世界杯金靴·斩杀!':'−'+amt+' HP',fx,20);
 if(exec&&G.phase==='fight'){G.lastHitSuper[f.id]=true;G.lastArch='cr7ult';startKO(f,opp);}}
function drawCup8(c,x,y,s,col){c.save();c.translate(x,y);c.scale(s,s);c.fillStyle=col;c.strokeStyle=col;c.lineWidth=3.4;c.lineJoin='round';
 c.beginPath();c.moveTo(-26,-46);c.lineTo(26,-46);c.quadraticCurveTo(24,-8,0,-4);c.quadraticCurveTo(-24,-8,-26,-46);c.closePath();c.fill();
 c.beginPath();c.arc(-26,-33,11,-Math.PI*.5,Math.PI*.6);c.stroke();c.beginPath();c.arc(26,-33,11,Math.PI*.4,Math.PI*1.5);c.stroke();
 c.fillRect(-4,-4,8,14);c.beginPath();c.moveTo(-19,12);c.lineTo(19,12);c.lineTo(14,21);c.lineTo(-14,21);c.closePath();c.fill();
 c.strokeStyle='rgba(255,255,255,.72)';c.lineWidth=1.6;c.beginPath();c.moveTo(-18,-39);c.lineTo(18,-39);c.stroke();
 c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.arc(-9,-25,2.1,0,7);c.fill();c.restore();}
function drawCr7Ult(c){const u=G.cr7Ult;if(!u)return;const f=u.f,k=u.t,dur=u.dur,p=f.pal;
 const a=Math.min(clamp(k/9,0,1),clamp((dur-k)/13,0,1));
 c.save();
 // 深色球场底 + 金色顶光
 const bg=c.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#0a1020');bg.addColorStop(.48,'#07100e');bg.addColorStop(1,'#05060f');
 c.globalAlpha=a*.96;c.fillStyle=bg;c.fillRect(0,0,W,H);
 c.globalCompositeOperation='lighter';
 for(let i=0;i<16;i++){const ang=i*Math.PI/8+k*.004,spread=.045+.025*Math.sin(i*1.9);c.globalAlpha=a*(.045+.07*Math.abs(Math.sin(i*1.31+k*.045)));
  c.fillStyle=i%2?p.fx2:p.fx;c.beginPath();c.moveTo(W/2,H*.47);c.lineTo(W/2+Math.cos(ang-spread)*1100,H*.47+Math.sin(ang-spread)*1100);c.lineTo(W/2+Math.cos(ang+spread)*1100,H*.47+Math.sin(ang+spread)*1100);c.closePath();c.fill();}
 const g=c.createRadialGradient(W/2,H*.49,16,W/2,H*.49,H*.78);g.addColorStop(0,'rgba(255,225,152,.68)');g.addColorStop(.32,p.fx+'66');g.addColorStop(.7,'rgba(16,72,48,.16)');g.addColorStop(1,'rgba(0,0,0,0)');c.globalAlpha=a;c.fillStyle=g;c.fillRect(0,0,W,H);
 // 球场中圈透视光环
 c.lineCap='round';
 for(let i=0;i<4;i++){const pr=((k*1.7+i*80)%310);c.globalAlpha=a*(1-pr/310)*.42;c.strokeStyle=i%2?p.fx2:p.fx;c.lineWidth=2.6;c.beginPath();c.ellipse(W/2,H*.61,pr*1.55,pr*.37,0,0,7);c.stroke();}
 // 围绕主角盘旋的足球流星
 const flash=k<64?1:clamp((dur-k)/32,0,1);
 for(let i=0;i<34;i++){const a2=i*2.399+k*.055,orb=170+(i%6)*78;const x=W/2+Math.cos(a2)*orb*1.34;const y=H*.49+Math.sin(a2*.92)*orb*.53;
  if(x<-40||x>W+40||y<-40||y>H+40)continue;c.globalAlpha=a*flash*(.3+.55*Math.abs(Math.sin(i*1.7+k*.055)));
  cr7DrawBall(c,x,y,7+(i%4)*2.7,k*.16+i);}
 c.globalCompositeOperation='source-over';
 c.globalAlpha=a;c.textAlign='center';
 // 顶部黄金椭圆绶带
 c.fillStyle='rgba(5,10,18,.72)';c.strokeStyle=p.fx2;c.lineWidth=1.6;rr(c,W/2-205,H*.197-18,410,36,18);c.fill();c.stroke();
 c.font='900 13px '+FONT;c.fillStyle=p.fx2;c.fillText('CR7 · WORLD ICON · 1000 球里程碑',W/2,H*.197+4);
 c.font='900 38px '+FONT;c.fillStyle=p.fx2;c.shadowColor=p.fx2;c.shadowBlur=16;c.fillText('世 界 进 球 先 生',W/2,H*.257);c.shadowBlur=0;
 // 五座金杯：错峰弹入 + 光晕 + 跳动的杯沿
 for(let i=0;i<5;i++){const st=38+i*8;if(k<st)continue;const uu=cr7EaseOutBack(clamp((k-st)/16,0,1)),bob=Math.sin(k*.08+i*1.7)*4;
  const cx=W/2+(i-2)*150,cy=H*.635-bob-(1-uu)*40;c.globalAlpha=a*clamp(uu,0,1);
  const cg=c.createRadialGradient(cx,cy-18,2,cx,cy-18,68);cg.addColorStop(0,'rgba(255,226,150,.35)');cg.addColorStop(1,'rgba(255,209,102,0)');c.fillStyle=cg;c.fillRect(cx-72,cy-90,144,150);
  drawCup8(c,cx,cy,.86*Math.max(.2,uu),i%2?'#ffd166':'#fff2c0');}
 c.globalAlpha=a;c.textAlign='center';
 if(k>=30){const res=u.exec?'斩 杀':(u.guarding?'重 创':'进 球');const cs=k<38?lerp(1.45,1,ease(clamp((k-30)/8,0,1))):1;
  c.save();c.translate(W/2,H*.5);c.scale(cs,cs);c.font='900 92px '+FONT;c.lineJoin='round';
  c.strokeStyle='rgba(36,8,14,.8)';c.lineWidth=10;c.strokeText(res,0,0);
  c.fillStyle=u.exec?'#fff2c0':'#ffffff';c.shadowColor=u.exec?'#ff2d55':p.fx2;c.shadowBlur=30;c.fillText(res,0,0);c.shadowBlur=0;c.restore();
  if(u.amount){c.font='900 19px '+FONT;c.fillStyle=p.fx2;c.fillText((u.guarding?'防御减伤 · ':'')+'− '+u.amount+' HP',W/2,H*.542);}}
 c.font='900 68px '+FONT;c.fillStyle='#ffffff';c.shadowColor=p.fx2;c.shadowBlur=22;c.fillText(k>=30?'SIUUUU!':'C.Ronaldo',W/2,H*.92);c.shadowBlur=0;
 c.font='900 17px '+FONT;c.fillStyle=p.fx;c.fillText('CR7 · THE GOAT · 五座金杯 · 一千球',W/2,H*.963);
 if(k>=30){c.globalAlpha=a*(.35+.25*Math.sin(k*.18));c.strokeStyle=p.fx2;c.lineWidth=3;c.beginPath();c.ellipse(W/2,H*.5,330+(k%20)*3,112+(k%20)*1.2,0,0,7);c.stroke();c.globalAlpha=a;}
 c.restore();}
function drawWeapon8(c,f,hx2,hy2,pal,t,glow,simple){
 const w=f.CH.weapon,wa=({football:'fist',thunderfist:'fist',emberclaw:'claw',staraxe:'hammer',voidscythe:'scythe',jadedragon:'fist',tigerfist:'claw',stinger:'claw',ironfist:'hammer'})[w]||w,atk=f.move&&f.moveT>(f.move.startup||0);
 c.save();c.translate(hx2,hy2);c.lineCap='round';c.lineJoin='round';
 switch(wa){
 case 'greatsword':{
  c.rotate(atk?.5:.06);
  seg8(c,-22,0,2,0,4.6,'#5a1a1a');seg8(c,-22,0,2,0,2.2,'#8a2a2a');
  c.fillStyle=pal.fx;c.beginPath();c.arc(-23,0,4,0,7);c.fill();
  c.fillStyle=pal.metal;c.beginPath();c.moveTo(2,-11);c.lineTo(8,-6);c.lineTo(8,6);c.lineTo(2,11);c.lineTo(-2,0);c.closePath();c.fill();
  c.fillStyle=pal.fx2;c.beginPath();c.arc(4,0,2.6,0,7);c.fill();
  const bg=c.createLinearGradient(0,-6,0,6);bg.addColorStop(0,'#fff');bg.addColorStop(.45,pal.metal);bg.addColorStop(1,shade(pal.metal,.68));
  c.fillStyle=bg;c.beginPath();c.moveTo(8,-6);c.lineTo(66,-5);c.lineTo(84,0);c.lineTo(66,5);c.lineTo(8,6);c.closePath();c.fill();
  seg8(c,12,0,60,0,1.8,pal.fx);
  c.fillStyle=pal.fx2;for(let i=0;i<4;i++){c.beginPath();c.arc(20+i*11,0,1.4,0,7);c.fill();}
  c.strokeStyle='#fff';c.lineWidth=1.1;c.globalAlpha=.8;c.beginPath();c.moveTo(10,-4);c.lineTo(66,-3.2);c.stroke();c.globalAlpha=1;
  if(glow&&!simple)glowDot(c,46,0,34,pal.fx,.45);break;}
 case 'windblade':{ /* 朔风：风晶弯剑 · 青晶薄刃与风环 */
  c.rotate(atk?.12:-.72);
  seg8(c,-12,0,4,0,3.4,'#144a4a');c.fillStyle=pal.metal;c.beginPath();c.arc(4,0,4.5,0,7);c.fill();
  c.fillStyle=pal.fx;c.beginPath();c.moveTo(5,-10);c.quadraticCurveTo(38,-15,68,-2);c.quadraticCurveTo(34,-3,6,6);c.closePath();c.fill();
  c.fillStyle='#e8fff8';c.globalAlpha=.85;c.beginPath();c.moveTo(8,-6);c.quadraticCurveTo(34,-8,62,-2);c.quadraticCurveTo(32,-3,8,1);c.closePath();c.fill();c.globalAlpha=1;
  c.strokeStyle=pal.fx2;c.lineWidth=1.5;c.beginPath();c.arc(30,0,26,-.8,.8);c.stroke();
  if(glow&&!simple)glowDot(c,30,0,38,pal.fx,.45);break;}
 case 'frostblade':{ /* 冷月：冰晶细弯太刀 · 长弧冰刃与冰棱 */
  c.rotate(atk?-.05:-.95);
  seg8(c,-13,0,3,0,3,'#1a3a5a');c.fillStyle=pal.metal;c.fillRect(2,-6,3.4,12);
  const bg=c.createLinearGradient(0,-4,0,4);bg.addColorStop(0,'#ffffff');bg.addColorStop(.5,pal.fx2);bg.addColorStop(1,pal.fx);
  c.fillStyle=bg;c.beginPath();c.moveTo(5,-3);c.quadraticCurveTo(40,-12,74,-7);c.lineTo(78,-4);c.quadraticCurveTo(42,2,5,3);c.closePath();c.fill();
  c.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<4;i++){c.beginPath();c.moveTo(18+i*13,-4);c.lineTo(22+i*13,-12-i);c.lineTo(25+i*13,-4);c.closePath();c.fill();}
  if(glow&&!simple)glowDot(c,40,0,42,pal.fx,.5);break;}
 case 'flamedge':{ /* 焰罗：赤焰重砍刀 · 宽背锯齿 + 火焰 */ 
  c.rotate(atk?.15:-.8);
  seg8(c,-14,0,4,0,5,'#3a1208');c.fillStyle=pal.trim;c.beginPath();c.arc(4,0,5,0,7);c.fill();
  c.fillStyle=pal.vest2;c.beginPath();c.moveTo(6,-9);c.lineTo(58,-15);c.lineTo(74,-6);c.lineTo(62,8);c.lineTo(6,7);c.closePath();c.fill();
  c.fillStyle=pal.fx;c.beginPath();c.moveTo(10,-6);c.lineTo(56,-11);c.lineTo(68,-5);c.lineTo(56,3);c.lineTo(10,4);c.closePath();c.fill();
  c.fillStyle=pal.fx2;for(let i=0;i<4;i++){c.beginPath();c.moveTo(16+i*12,-11);c.lineTo(21+i*12,-20);c.lineTo(26+i*12,-12);c.closePath();c.fill();}
  if(glow&&!simple)glowDot(c,38,0,48,pal.fx,.58);break;}
 case 'zenblade':{ /* 独孤：墨玉细身唐刀 · 极细直刃 */
  c.rotate(atk?.06:-1);
  seg8(c,-15,0,3,0,2.6,'#123a34');c.fillStyle=pal.trim;c.fillRect(2,-6,3.4,12);
  c.strokeStyle=pal.scarf;c.lineWidth=1.4;c.beginPath();c.moveTo(2,5);c.quadraticCurveTo(-2,20+Math.sin(t*.15)*4,-6,26);c.stroke();
  c.fillStyle='#eafff8';c.beginPath();c.moveTo(5,-2.6);c.lineTo(74,-1.6);c.lineTo(80,0);c.lineTo(74,1.4);c.lineTo(5,2.6);c.closePath();c.fill();
  seg8(c,6,0,72,0,1.2,pal.fx);
  if(glow&&!simple)glowDot(c,40,0,30,pal.fx,.42);break;}
 case 'sword':{
  c.rotate(atk?-.12:-.85);
  seg8(c,-10,0,2,0,3.6,'#1a2a2a');c.fillStyle=pal.metal;c.beginPath();c.arc(3,0,4.2,0,7);c.fill();
  const bg=c.createLinearGradient(0,-3,0,3);bg.addColorStop(0,'#fff');bg.addColorStop(.5,pal.metal);bg.addColorStop(1,pal.trim);
  c.fillStyle=bg;c.beginPath();c.moveTo(6,-2.6);c.quadraticCurveTo(32,-4,56,-1.5);c.lineTo(63,.6);c.quadraticCurveTo(34,-.4,6,2.6);c.closePath();c.fill();
  seg8(c,10,0,54,.2,1.1,pal.fx);
  if(glow&&!simple)glowDot(c,34,0,22,pal.fx,.35);break;}
 case 'hammer':{
  c.rotate(atk?.55:-.5);
  seg8(c,-12,0,46,0,5,'#4a2e18');seg8(c,-12,0,46,0,2.4,'#7a5230');
  c.fillStyle=pal.metal;rr(c,40,-17,25,34,5);c.fill();c.strokeStyle=pal.trim;c.lineWidth=2.2;rr(c,40,-17,25,34,5);c.stroke();
  c.fillStyle=pal.vest2;c.fillRect(48,-17,4,34);c.fillRect(56,-17,4,34);
  c.fillStyle=pal.fx;c.beginPath();c.arc(52,0,3.2,0,7);c.fill();
  if(glow&&!simple)glowDot(c,52,0,30,pal.fx,.4);break;}
 case 'gun':{
  c.rotate(atk?-.04:.1);
  c.fillStyle=pal.metal;rr(c,-6,-5,30,9,2.5);c.fill();
  c.fillStyle=pal.vest2;rr(c,18,-3.4,14,6,2);c.fill();
  c.fillStyle='#1a1626';rr(c,2,3,6,11,1.6);c.fill();
  c.fillStyle=pal.fx;c.fillRect(8,-6.4,14,1.6);
  if(f.move&&(f.moveKey==='proj'||f.moveKey==='ex'||f.moveKey==='lowu'||f.moveKey==='exlow'||f.moveKey==='airu')&&f.moveT>=f.move.startup-1&&f.moveT<f.move.startup+5){c.fillStyle='#fff';c.beginPath();c.moveTo(32,0);c.lineTo(46,-6);c.lineTo(41,0);c.lineTo(46,6);c.closePath();c.fill();if(glow&&!simple)glowDot(c,36,0,24,pal.fx,.7);}
  if(glow&&!simple&&atk)glowDot(c,22,0,16,pal.fx2,.35);break;}
 case 'railgun':{
  c.rotate(atk?-.06:-.12);
  c.fillStyle=pal.metal;rr(c,-8,-6,46,12,3);c.fill();
  c.fillStyle=pal.vest2;rr(c,-4,-8,18,4,1.5);c.fill();
  c.strokeStyle=pal.fx;c.lineWidth=2.2;c.beginPath();c.moveTo(4,-6.6);c.lineTo(38,-6.6);c.moveTo(4,6.6);c.lineTo(38,6.6);c.stroke();
  c.fillStyle=pal.fx2;for(let i=0;i<3;i++)c.fillRect(8+i*9,-4.6,4,9.2);
  c.fillStyle=pal.fx;c.fillRect(36,-3.4,6,6.8);
  c.fillStyle=pal.glove;rr(c,-10,-4,6,10,1.5);c.fill();
  if(glow&&!simple)glowDot(c,40,0,26,pal.fx,.6);break;}
 case 'drumstick':{
  c.rotate(atk?.62:-.5);
  seg8(c,-6,0,24,0,4.4,'#6a3a1a');seg8(c,-6,0,24,0,1.8,'#9a5a2a');
  seg8(c,12,0,15,0,4.8,pal.trim);
  c.fillStyle=pal.trim;c.beginPath();c.arc(28,0,6.2,0,7);c.fill();c.strokeStyle=pal.fx2;c.lineWidth=1.6;c.beginPath();c.arc(28,0,6.2,0,7);c.stroke();
  c.strokeStyle=pal.fx2;c.lineWidth=1.6;c.beginPath();c.moveTo(-5,1);c.quadraticCurveTo(-13,6+Math.sin(t*.2)*2,-18,3+Math.sin(t*.2)*3);c.stroke();c.beginPath();c.moveTo(-5,1);c.quadraticCurveTo(-12,-3+Math.sin(t*.2)*2,-17,-6+Math.sin(t*.2)*3);c.stroke();
  if(glow&&!simple)glowDot(c,28,0,22,pal.fx,.5);break;}
 case 'brush':{
  c.rotate(atk?.25:-.55);
  seg8(c,-16,0,22,0,4.4,'#2a2018');seg8(c,-16,0,22,0,1.8,'#5a4630');
  c.fillStyle=pal.metal;rr(c,20,-3.6,6,7,1.5);c.fill();
  c.fillStyle=pal.fx;c.beginPath();c.moveTo(26,-5.4);c.quadraticCurveTo(44,-3.8,54,1.2);c.quadraticCurveTo(42,4.4,26,5.4);c.closePath();c.fill();
  c.strokeStyle=pal.fx2;c.lineWidth=1.4;c.beginPath();c.moveTo(28,0);c.quadraticCurveTo(40,-.6,52,1.2);c.stroke();
  c.fillStyle=pal.fx2;c.beginPath();c.arc(26,4,1.8,0,7);c.fill();
  if(glow&&!simple)glowDot(c,44,0,24,pal.fx,.45);break;}
 case 'vine':{
  c.strokeStyle=pal.vest;c.lineWidth=4.6;c.beginPath();c.moveTo(-2,0);
  let lx=-2,ly=0;for(let i=1;i<=6;i++){lx=i*7.5;ly=Math.sin(t*.16+i*1.1)*6;c.lineTo(lx,ly);}c.stroke();
  c.strokeStyle=pal.fx;c.lineWidth=2;c.beginPath();c.moveTo(-2,0);for(let i=1;i<=6;i++)c.lineTo(i*7.5,Math.sin(t*.16+i*1.1)*6);c.stroke();
  for(let i=1;i<=4;i++){c.fillStyle=pal.fx2;c.save();c.translate(i*10,Math.sin(t*.16+i*1.4)*6-4);c.rotate(.5-i*.2);gp8(c,0,0,5,2.3,0);c.fill();c.restore();}
  c.fillStyle='#ffe066';c.beginPath();c.arc(lx,ly,3,0,7);c.fill();
  if(glow&&!simple)glowDot(c,lx,ly,16,pal.fx,.45);break;}
 case 'mirror':{
  c.rotate(atk?.3:-.2);
  seg8(c,-4,2,6,-2,4,'#2a3444');
  c.fillStyle=pal.metal;c.beginPath();c.ellipse(16,0,15,20,0,0,7);c.fill();
  const mg=c.createLinearGradient(4,-16,28,16);mg.addColorStop(0,'#fff');mg.addColorStop(.5,pal.fx);mg.addColorStop(1,pal.vest2);
  c.fillStyle=mg;c.beginPath();c.ellipse(16,0,11,16,0,0,7);c.fill();
  c.strokeStyle=pal.fx2;c.lineWidth=1.4;c.beginPath();c.ellipse(16,0,13,18,0,0,7);c.stroke();
  c.strokeStyle='#fff';c.lineWidth=1.6;c.globalAlpha=.85;c.beginPath();c.moveTo(10,-8);c.lineTo(21,5);c.stroke();c.globalAlpha=1;
  if(glow&&!simple)glowDot(c,16,0,26,pal.fx,.55);break;}
 case 'gavel':{
  c.rotate(atk?.55:-.5);
  seg8(c,-8,0,30,0,4.6,'#3a2a18');seg8(c,-8,0,30,0,1.8,'#6a4a2a');
  c.fillStyle=pal.metal;rr(c,26,-11,22,22,4);c.fill();
  c.strokeStyle=pal.trim;c.lineWidth=1.8;rr(c,26,-11,22,22,4);c.stroke();
  c.fillStyle=pal.fx2;rr(c,33,-7,8,14,1.5);c.fill();
  c.fillStyle='#fff';c.font='900 9px '+FONT;c.textAlign='center';c.fillText('判',37,3);
  if(glow&&!simple)glowDot(c,37,0,24,pal.fx,.5);break;}
 case 'fan':{
  c.rotate(atk?.22:.34);
  c.fillStyle=pal.vest2;c.beginPath();c.arc(0,0,30,-.92,.92);c.closePath();c.fill();
  const fg=c.createRadialGradient(0,0,4,0,0,30);fg.addColorStop(0,pal.fx2);fg.addColorStop(.6,pal.fx);fg.addColorStop(1,shade(pal.fx,.75));
  c.fillStyle=fg;c.beginPath();c.arc(0,0,28,-.86,.86);c.closePath();c.fill();
  c.strokeStyle=pal.metal;c.lineWidth=1.4;for(let i=-4;i<=4;i++){const a=i*.2;c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(a)*28,Math.sin(a)*28);c.stroke();}
  c.strokeStyle=pal.trim;c.lineWidth=2;c.beginPath();c.arc(0,0,28,-.86,.86);c.stroke();
  c.fillStyle=pal.fx2;for(let i=-2;i<=2;i++){const a=i*.34;c.beginPath();c.arc(Math.cos(a)*20,Math.sin(a)*20,2.4,0,7);c.fill();}
  if(glow&&!simple)glowDot(c,20,0,26,pal.fx,.45);break;}
 case 'claw':{
  c.fillStyle=pal.metal;rr(c,-4,-6,13,12,3);c.fill();
  c.strokeStyle=pal.trim;c.lineWidth=1.2;rr(c,-4,-6,13,12,3);c.stroke();
  for(let i=-1;i<=1;i++){c.strokeStyle=pal.metal;c.lineWidth=4.2;c.beginPath();c.moveTo(6,i*4);c.quadraticCurveTo(18,i*5.4,28,i*6.4);c.stroke();
   c.strokeStyle=pal.fx;c.lineWidth=1.6;c.beginPath();c.moveTo(8,i*4);c.quadraticCurveTo(18,i*5.4,27,i*6);c.stroke();}
  if(glow&&!simple)glowDot(c,16,0,22,pal.fx,.5);break;}
 case 'talisman':{
  c.rotate(Math.sin(t*.1)*.16);
  c.fillStyle='#fff6d8';c.fillRect(-6,-16,12,30);c.strokeStyle=pal.fx2;c.lineWidth=1.4;c.strokeRect(-6,-16,12,30);
  c.fillStyle='#c8322b';c.font='900 10px '+FONT;c.textAlign='center';c.fillText('封',0,0);c.fillRect(-4,5,8,2);c.fillRect(-4,9,5,1.6);
  c.save();c.rotate(.35);c.globalAlpha=.75;c.fillStyle='#fff6d8';c.fillRect(5,-10,7,20);c.strokeStyle=pal.fx;c.lineWidth=1;c.strokeRect(5,-10,7,20);c.restore();
  if(glow&&!simple)glowDot(c,0,0,22,pal.fx,.45);break;}
 case 'orbstaff':{
  c.rotate(atk?.3:-.5);
  seg8(c,-16,12,28,-14,4.2,pal.metal);seg8(c,-16,12,28,-14,1.6,pal.trim);
  c.strokeStyle=pal.metal;c.lineWidth=3.4;c.beginPath();c.arc(30,-16,11,-2.2,.6);c.stroke();
  const og=c.createRadialGradient(29,-18,1,29,-16,9);og.addColorStop(0,'#fff');og.addColorStop(.5,pal.fx);og.addColorStop(1,pal.vest);
  c.fillStyle=og;c.beginPath();c.arc(29,-16,7.6+Math.sin(t*.15)*.8,0,7);c.fill();
  c.strokeStyle=pal.fx2;c.lineWidth=1.4;c.beginPath();c.arc(29,-16,9.4+Math.sin(t*.15)*.8,0,7);c.stroke();
  if(!simple){c.fillStyle=pal.fx2;starPath8(c,29,-16,4,1.6,4,t*.05);c.fill();}
  if(glow&&!simple)glowDot(c,29,-16,26,pal.fx,.6);break;}
 case 'ice':{
  c.fillStyle=pal.vest2;rr(c,-4,-6,13,12,3);c.fill();
  c.fillStyle=pal.fx2;for(let i=-1;i<=1;i++){c.beginPath();c.moveTo(i*4.4-1,3);c.lineTo(i*5+1,-11-Math.abs(i)*-2);c.lineTo(i*4.4+4,3);c.closePath();c.fill();}
  c.strokeStyle='#fff';c.lineWidth=.9;c.globalAlpha=.8;c.beginPath();c.moveTo(0,2);c.lineTo(1,-9);c.stroke();c.globalAlpha=1;
  if(glow&&!simple)glowDot(c,2,-4,18,pal.fx,.55);break;}
  case 'dragonclaw':{
   c.fillStyle=pal.metal;rr(c,-5,-7,14,14,3.5);c.fill();
   c.strokeStyle=pal.trim;c.lineWidth=1.4;rr(c,-5,-7,14,14,3.5);c.stroke();
   for(let i=-1;i<=1;i++){c.strokeStyle=pal.metal;c.lineWidth=4.8;c.beginPath();c.moveTo(7,i*4.6);c.quadraticCurveTo(20,i*6.2,32,i*7.2);c.stroke();
    c.strokeStyle=pal.fx;c.lineWidth=1.8;c.beginPath();c.moveTo(9,i*4.6);c.quadraticCurveTo(20,i*6.2,31,i*6.8);c.stroke();}
   if(glow&&!simple)glowDot(c,18,0,26,pal.fx,.55);break;}
  /* ---------- VER 9.0 六位新斗士武器 ---------- */
  case 'shadow':{
   c.rotate(atk?0:-.5);
   c.fillStyle=pal.metal;rr(c,-4,-5.4,12,10.8,3);c.fill();
   c.fillStyle=pal.fx2;starPath8(c,16,0,13,4.4,4,t*.3);c.fill();c.fillStyle=pal.fx;starPath8(c,16,0,7,2.6,4,-t*.3);c.fill();
   c.fillStyle='#16101f';c.beginPath();c.arc(16,0,2.2,0,7);c.fill();
   if(glow&&!simple)glowDot(c,16,0,22,pal.fx,.55);break;}
  case 'spear':{
   c.rotate(atk?.05:-.42);
   seg8(c,-26,0,40,0,4,'#3a1a0c');seg8(c,-26,0,40,0,1.8,'#7a3a18');
   c.fillStyle=pal.metal;c.beginPath();c.moveTo(40,-5);c.lineTo(58,-3.4);c.lineTo(72,0);c.lineTo(58,3.4);c.lineTo(40,5);c.closePath();c.fill();
   c.fillStyle=pal.fx;c.beginPath();c.moveTo(44,-1.6);c.lineTo(66,0);c.lineTo(44,1.6);c.closePath();c.fill();
   c.fillStyle=pal.trim;rr(c,36,-6.4,5,12.8,1.6);c.fill();
   c.fillStyle=pal.fx2;c.beginPath();c.moveTo(38,-5);c.lineTo(32,-11);c.lineTo(42,-6);c.closePath();c.fill();c.beginPath();c.moveTo(38,5);c.lineTo(32,11);c.lineTo(42,6);c.closePath();c.fill();
   if(glow&&!simple)glowDot(c,56,0,24,pal.fx,.5);break;}
  case 'trident':{
   c.rotate(atk?.12:-.46);
   seg8(c,-24,0,38,0,3.8,'#0e2c40');seg8(c,-24,0,38,0,1.6,'#1f6a8a');
   c.fillStyle=pal.metal;rr(c,36,-7,6,14,2);c.fill();
   c.strokeStyle=pal.metal;c.lineWidth=3.4;c.lineCap='round';
   c.beginPath();c.moveTo(40,0);c.lineTo(64,0);c.moveTo(40,-6);c.quadraticCurveTo(50,-9,60,-8);c.moveTo(40,6);c.quadraticCurveTo(50,9,60,8);c.stroke();
   c.fillStyle=pal.fx2;for(const yy of[-8,0,8]){c.beginPath();c.moveTo(58,yy-2.6);c.lineTo(70,yy);c.lineTo(58,yy+2.6);c.closePath();c.fill();}
   if(glow&&!simple)glowDot(c,56,0,24,pal.fx,.5);break;}
  case 'threads':{
   c.rotate(atk?.1:-.2);
   c.fillStyle=pal.vest2;rr(c,-6,-7,13,14,3);c.fill();c.strokeStyle=pal.trim;c.lineWidth=1.3;rr(c,-6,-7,13,14,3);c.stroke();
   c.strokeStyle=pal.fx2;c.lineWidth=1.4;c.globalAlpha=.8;for(let i=0;i<4;i++){c.beginPath();c.moveTo(4,i*3-4.5);c.quadraticCurveTo(22,i*4-6+Math.sin(t*.2+i)*3,38,i*4-6);c.stroke();}c.globalAlpha=1;
   c.fillStyle=pal.metal;c.beginPath();c.moveTo(36,-9);c.lineTo(46,0);c.lineTo(36,9);c.lineTo(31,0);c.closePath();c.fill();
   if(glow&&!simple)glowDot(c,40,0,20,pal.fx,.5);break;}
  case 'cards':{
   c.rotate(atk?-.1:Math.sin(t*.1)*.2-.15);
   for(let i=0;i<3;i++){c.save();c.translate(i*3.4,-i*1.6);c.rotate(i*.22-.22);c.fillStyle='#fff';rr(c,-7,-10,14,20,2.2);c.fill();c.strokeStyle=pal.fx;c.lineWidth=1.2;rr(c,-7,-10,14,20,2.2);c.stroke();
    c.fillStyle=i===1?pal.fx2:pal.fx;c.font='900 9px '+FONT;c.textAlign='center';c.fillText(['♠','♥','♣'][i],0,3.4);c.restore();}
   if(glow&&!simple)glowDot(c,0,0,20,pal.fx,.45);break;}
  case 'scythe':{
   c.rotate(atk?.42:-.36);
   seg8(c,-30,0,50,0,4.2,'#1a2030');seg8(c,-30,0,50,0,1.8,'#3a4a66');
   c.fillStyle=pal.metal;c.beginPath();c.moveTo(48,-4);c.quadraticCurveTo(52,-34,26,-40);c.quadraticCurveTo(48,-28,42,-3);c.closePath();c.fill();
   c.strokeStyle=pal.fx2;c.lineWidth=1.4;c.beginPath();c.moveTo(47,-5);c.quadraticCurveTo(51,-32,27,-39);c.stroke();
   c.fillStyle=pal.fx;c.beginPath();c.arc(48,0,4.4,0,7);c.fill();c.fillStyle=pal.fx2;c.beginPath();c.arc(48,0,2,0,7);c.fill();
   if(!simple){c.strokeStyle=pal.fx;c.lineWidth=1.6;c.globalAlpha=.6+.3*Math.sin(t*.2);c.beginPath();c.arc(40,-18,15,0,7);c.stroke();c.globalAlpha=1;}
    if(glow&&!simple)glowDot(c,40,-18,26,pal.fx,.5);break;}
   case 'bow':{
    c.rotate(atk?-.06:-.18);
    c.strokeStyle=pal.metal;c.lineWidth=3.2;c.beginPath();c.moveTo(6,-30);c.quadraticCurveTo(26,0,6,30);c.stroke();
    c.strokeStyle=pal.fx2;c.lineWidth=1.2;c.beginPath();c.moveTo(6,-30);c.lineTo(6,30);c.stroke();
    c.fillStyle=pal.trim;rr(c,0,-5,10,10,2.5);c.fill();
    const aw=atk?16:4;
    c.strokeStyle='#fff';c.lineWidth=1.6;c.beginPath();c.moveTo(6-aw,0);c.lineTo(36,0);c.stroke();
    c.fillStyle=pal.fx;c.beginPath();c.moveTo(36,-4);c.lineTo(46,0);c.lineTo(36,4);c.closePath();c.fill();
    if(glow&&!simple)glowDot(c,26,0,20,pal.fx,.45);break;}
   case 'shield':{
    c.rotate(atk?.1:-.05);
    c.fillStyle=pal.metal;c.beginPath();c.moveTo(4,-26);c.quadraticCurveTo(26,-24,28,0);c.quadraticCurveTo(26,24,4,26);c.quadraticCurveTo(-4,0,4,-26);c.closePath();c.fill();
    c.strokeStyle=pal.trim;c.lineWidth=2.4;c.beginPath();c.moveTo(4,-26);c.quadraticCurveTo(26,-24,28,0);c.quadraticCurveTo(26,24,4,26);c.quadraticCurveTo(-4,0,4,-26);c.closePath();c.stroke();
    c.fillStyle=pal.fx;c.beginPath();c.arc(15,0,6,0,7);c.fill();
    c.fillStyle=pal.vest2;c.beginPath();c.arc(15,0,3,0,7);c.fill();
    c.strokeStyle=pal.fx2;c.lineWidth=1.4;c.beginPath();c.moveTo(15,-14);c.lineTo(15,14);c.moveTo(6,0);c.lineTo(24,0);c.stroke();
    if(glow&&!simple)glowDot(c,15,0,26,pal.fx,.4);break;}
   case 'bomb':{
    c.rotate(atk?.2:Math.sin(t*.12)*.15);
    c.fillStyle=pal.vest2;c.beginPath();c.arc(10,0,9,0,7);c.fill();
    c.fillStyle=pal.fx;c.beginPath();c.arc(7,-3,3,0,7);c.fill();
    c.strokeStyle=pal.trim;c.lineWidth=1.6;c.beginPath();c.moveTo(16,-6);c.quadraticCurveTo(22,-12,20,-18);c.stroke();
    c.fillStyle=pal.fx2;c.beginPath();c.arc(20,-18,2.2+Math.sin(t*.5)*.8,0,7);c.fill();
    if(glow&&!simple)glowDot(c,20,-18,14,pal.fx2,.6);break;}
   case 'twinblade':{
    c.rotate(atk?-.3:-.75);
    seg8(c,-8,0,2,0,3,'#2a0c12');c.fillStyle=pal.trim;rr(c,-1,-5,4,10,1.5);c.fill();
    const bg=c.createLinearGradient(0,-4,0,4);bg.addColorStop(0,'#fff');bg.addColorStop(.5,pal.metal);bg.addColorStop(1,shade(pal.metal,.6));
    c.fillStyle=bg;c.beginPath();c.moveTo(3,-3.4);c.quadraticCurveTo(26,-6,44,-2);c.lineTo(50,.5);c.quadraticCurveTo(26,-1,3,3.4);c.closePath();c.fill();
    seg8(c,6,0,42,-1,1.2,pal.fx);
    c.save();c.translate(-4,8);c.rotate(.5);c.fillStyle=bg;c.beginPath();c.moveTo(0,-2.6);c.quadraticCurveTo(18,-5,32,-1.6);c.lineTo(36,.4);c.quadraticCurveTo(18,-.8,0,2.6);c.closePath();c.fill();c.restore();
    if(glow&&!simple)glowDot(c,30,0,24,pal.fx,.5);break;}
   case 'glaive':{
    c.rotate(atk?.1:-.5);
    seg8(c,-28,0,42,0,4,'#0e2c40');seg8(c,-28,0,42,0,1.8,'#1f6a8a');
    c.fillStyle=pal.metal;c.beginPath();c.moveTo(40,-4);c.quadraticCurveTo(60,-12,76,-2);c.quadraticCurveTo(62,2,40,6);c.closePath();c.fill();
    c.strokeStyle=pal.fx2;c.lineWidth=1.4;c.beginPath();c.moveTo(42,-3);c.quadraticCurveTo(60,-9,74,-2);c.stroke();
    c.fillStyle=pal.fx;c.beginPath();c.arc(40,0,3.6,0,7);c.fill();
    c.fillStyle=pal.fx2;for(let i=0;i<3;i++){c.beginPath();c.ellipse(30+i*4,-9-i*2,5,1.8,-.6,0,7);c.fill();}
    if(glow&&!simple)glowDot(c,58,-2,26,pal.fx,.5);break;}
   case 'divine':{
    c.rotate(atk?-.16:-.6);
    seg8(c,-10,0,4,0,4,'#fff2c0');c.fillStyle=pal.fx;c.beginPath();c.arc(4,0,5,0,7);c.fill();
    c.fillStyle=pal.fx2;c.beginPath();c.moveTo(4,-12);c.lineTo(12,-5);c.lineTo(12,5);c.lineTo(4,12);c.lineTo(0,0);c.closePath();c.fill();
    const bg=c.createLinearGradient(0,-6,0,6);bg.addColorStop(0,'#fff');bg.addColorStop(.4,pal.fx);bg.addColorStop(1,pal.fx2);
    c.fillStyle=bg;c.beginPath();c.moveTo(12,-5.4);c.lineTo(70,-4.4);c.lineTo(90,0);c.lineTo(70,4.4);c.lineTo(12,5.4);c.closePath();c.fill();
    seg8(c,16,0,74,0,2,pal.fx2);
    for(let i=0;i<3;i++){const a=t*.08+i*2.1;c.fillStyle=i%2?pal.fx:pal.fx2;c.beginPath();c.arc(44+Math.cos(a)*16,Math.sin(a)*14,3,0,7);c.fill();}
    if(glow&&!simple){glowDot(c,50,0,40,pal.fx,.5);glowDot(c,50,0,22,pal.fx2,.5);}break;}
   default:break;
 }
 c.restore();
}
function drawSwing8(c,f,pal,m,prog,simple,fem){
 const bcx=(m.box[0]+m.box[1])/2,bcy=(m.box[2]+m.box[3])/2,col=m.ink?'#ff3b3b':pal.fx,col2=pal.fx2;
 const w=f.CH.weapon,big=(w==='sword'||w==='greatsword'||w==='brush'||w==='spear'||w==='trident'||w==='scythe'||w==='twinblade'||w==='glaive'||w==='divine'||w==='frostblade'||w==='voidscythe'||w==='zenblade'||w==='windblade'||w==='flamedge'),blunt=(w==='hammer'||w==='gavel'||w==='drumstick'||w==='shield'||w==='staraxe'||w==='ironfist'),ranged=(w==='gun'||w==='railgun'||w==='bow'||w==='bomb');
 const rad=ranged?22:big?(w==='greatsword'?78:60):blunt?58:44;
 const a0=-1.35+prog*.75,a1=.75+prog*.75;
 c.save();if(!simple)c.globalCompositeOperation='lighter';
 c.globalAlpha=(blunt?.6:.5)*(1-prog*.45);c.strokeStyle=col;c.lineWidth=big?12:blunt?14:9;c.lineCap='round';
 c.beginPath();c.arc(bcx-14,bcy,rad,a0,a1);c.stroke();
 c.globalAlpha=.38*(1-prog*.3);c.strokeStyle='#fff';c.lineWidth=big?4.5:3.6;c.beginPath();c.arc(bcx-14,bcy,rad-7,a0+.06,a1-.06);c.stroke();
 if(!simple){
  c.globalAlpha=.35*(1-prog);c.strokeStyle=col2;c.lineWidth=2.4;c.beginPath();c.arc(bcx-14,bcy,rad+5,a0-.1,a1+.06);c.stroke();
  const E=ELEM[w]||ELEM.fist;
  for(let i=0;i<2;i++){const a=lerp(a0,a1,rnd()),px=bcx-14+Math.cos(a)*rad,py=bcy+Math.sin(a)*rad;
   if(E.id==='petal')addP({type:'petal',x:px,y:py,vx:rnd(-1,1),vy:rnd(-1,.4),life:18,max:18,size:rnd(2.5,4.5),col:col2});
   else if(E.id==='wind')addStreak(px,py,Math.cos(a)*5*(Math.random()<.5?-1:1),Math.sin(a)*5,18,col);
   else if(E.id==='ice')addShard(px,py,col2,1,3,[col2,'#fff']);
   else if(E.id==='fire'||E.id==='ember'||E.id==='dragon'||E.id==='genesis')addP({type:'flame',x:px,y:py,vx:rnd(-.5,.5),vy:rnd(-1.2,-.3),life:14,max:14,size:rnd(4,8),col});
   else if(E.id==='ink')addP({type:'dust',x:px,y:py,vx:rnd(-2,2),vy:rnd(-2,1),life:18,max:18,size:rnd(3,7),col:'#16161e'});
   else if(E.id==='star')addP({type:'pstar',x:px,y:py,vx:rnd(-1,1),vy:rnd(-1,1),life:16,max:16,size:rnd(3,6),col:col2});
   else if(E.id==='vine'){if(i===0)addLeaf(px,py,col,1);}
   else if(E.id==='mirror'||E.id==='holy')addP({type:'pstar',x:px,y:py,vx:rnd(-1,1),vy:rnd(-1,1),life:14,max:14,size:rnd(2.5,5),col:col2});
   else if(E.id==='thunder'||E.id==='magnet'){if(i===0)addBolt(px,py,px+rnd(-16,16),py+rnd(-16,16),col,1.8,5);}
    else if(E.id==='drum'||E.id==='verdict'||E.id==='earth'){if(i===0)addShock(px,py,26,col,10);}
    else if(E.id==='shadow'){if(i===0)addBolt(px,py,px+rnd(-18,18),py+rnd(-18,18),col,1.8,5);}
    else if(E.id==='magma')addP({type:'flame',x:px,y:py,vx:rnd(-.5,.5),vy:rnd(-1.2,-.3),life:14,max:14,size:rnd(4,8),col});
    else if(E.id==='tide')addStreak(px,py,rnd(-3,3),rnd(1,3),18,col);
    else if(E.id==='gear'){if(i===0)addShard(px,py,col2,1,3,[col,col2]);}
     else if(E.id==='fate'||E.id==='chrono')addP({type:'pstar',x:px,y:py,vx:rnd(-1,1),vy:rnd(-1,1),life:16,max:16,size:rnd(3,6),col:col2});
     else if(E.id==='moon'||E.id==='divine')addP({type:'pstar',x:px,y:py,vx:rnd(-1,1),vy:rnd(-1,1),life:16,max:16,size:rnd(3,6),col:i?col2:col});
     else if(E.id==='steel'){if(i===0)addShock(px,py,26,col,10);}
     else if(E.id==='blast'||E.id==='crimson')addP({type:'flame',x:px,y:py,vx:rnd(-.5,.5),vy:rnd(-1.4,-.4),life:14,max:14,size:rnd(4,8),col});
     else if(E.id==='abyss')addStreak(px,py,rnd(-3,3),rnd(2,4),18,col2);
  }
  glowDot(c,bcx,bcy,rad*.62,col,.3*(1-prog));
 }
 c.restore();c.globalAlpha=1;
}
function drawWhiteTiger(c,t,mounted){
 /* 白色神虎坐骑：白毛 + 黑虎纹 + 琥珀眼 + 「王」字纹 */
 c.save();if(!mounted)c.translate(-38,0),c.scale(.72,.72),c.globalAlpha=.92;
 const fur='#f4f1ea',fur2='#d8d4e4',dark='#2a2238',acc='#ffb02e',ph=t*.16;
 /* 尾巴 */
 c.strokeStyle=fur;c.lineWidth=7;c.lineCap='round';c.beginPath();c.moveTo(-30,-28);c.quadraticCurveTo(-54,-40,-52+Math.sin(ph)*6,-58);c.stroke();
 c.strokeStyle=dark;c.lineWidth=3;c.beginPath();c.moveTo(-50,-47);c.lineTo(-54,-50);c.stroke();
 /* 四条腿 */
 const sw=Math.sin(ph*2)*6;
 seg8(c,-20,-24,-22+sw,-2,8,dark);seg8(c,-20,-24,-20-sw*.5,2,7,fur);
 seg8(c,20,-24,22-sw,-2,8,fur);seg8(c,20,-24,24+sw*.5,2,7,dark);
 /* 躯干 */
 c.fillStyle=fur;gp8(c,0,-30,34,16,0);c.fill();
 c.fillStyle=fur2;c.globalAlpha=.45;gp8(c,0,-24,28,9,0);c.fill();c.globalAlpha=1;
 /* 虎纹 */
 c.fillStyle=dark;for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(i*11-3,-43);c.lineTo(i*11+2,-30);c.lineTo(i*11+5,-43);c.closePath();c.fill();}
 /* 虎头 */
 c.fillStyle=fur;gp8(c,34,-40,16,14,0);c.fill();
 c.beginPath();c.moveTo(24,-50);c.lineTo(22,-64);c.lineTo(33,-55);c.closePath();c.fill();
 c.beginPath();c.moveTo(40,-52);c.lineTo(47,-64);c.lineTo(50,-50);c.closePath();c.fill();
 c.fillStyle=acc;gp8(c,48,-36,8,6,0);c.fill();
 c.fillStyle='#241a2c';gp8(c,42,-43,3,3,0);c.fill();
 c.strokeStyle=dark;c.lineWidth=1.6;c.beginPath();c.moveTo(30,-49);c.lineTo(37,-47);c.moveTo(28,-45);c.lineTo(35,-44);c.moveTo(47,-30);c.lineTo(45,-24);c.stroke();
 c.strokeStyle='#fff';c.lineWidth=1.2;c.beginPath();c.moveTo(50,-32);c.lineTo(50,-26);c.stroke();
 c.restore();
}
function drawFighter(c,f,gy,simple){
 if(typeof gl3dHandlesFighter==='function'&&gl3dHandlesFighter(f))return;
 const p=getPose(f),pal=f.burnout?BURNPAL:f.pal,sc=f.CH.scale*(f.pscale||1);
 const [hy,hx,lean,bhx,bhy,fhx,fhy,bfx,bfy,ffx,ffy,hdx,hdy]=p;
 const nx=hx+Math.sin(lean)*40,ny=hy-Math.cos(lean)*40;
 const hcx=nx+Math.sin(lean)*13+hdx,hcy=ny-Math.cos(lean)*13+hdy;
 const fem=!!f.CH.female&&!f.burnout,t=f.animT,look=f.CH.weapon,K=LOOKS[look]||LOOKS.fist;
 const edge=shade(pal.suit,.46),armEdge=K.bare?shade(pal.arm,.5):shade(pal.suit,.3);
 const armW=fem?5.2:clamp(K.shW*.28,5.8,8.3),legW=fem?7.2:clamp(K.hipW*.5,7.6,10.6);
 c.save();c.translate(f.x,gy+f.y);c.scale(f.facing*sc,sc);
 if(f.spinRot){c.translate(0,-56);c.rotate(f.spinRot);c.translate(0,56);}
 if(f.CH.weapon==='football'&&typeof drawCr7Fighter==='function'){drawCr7Fighter(c,f,pal,p,simple);c.restore();return;}
 if(f.CH.weapon==='dragonheir'&&typeof drawWlFighter==='function'){
  const _wsk=typeof skinIdx==='function'?skinIdx(f.char):0;
  if(typeof galDrawWLRegaliaBack==='function')galDrawWLRegaliaBack(c,f,pal,p,simple,_wsk);
  drawWlFighter(c,f,pal,p,simple);
  if(typeof galDrawWLRegaliaFront==='function')galDrawWLRegaliaFront(c,f,pal,p,simple,_wsk);
  c.restore();return;}
 if(f.CH.galLook&&typeof galDrawFighter==='function'){galDrawFighter(c,f,pal,p,simple);c.restore();return;}
 if(f.PS&&f.PS.tiger&&!f.burnout&&f.state!=='ko'){const mt=f.mountT>0;drawWhiteTiger(c,t,mt);if(mt)c.translate(0,-26);}
 /* --- 背后层 --- */
 if(fem)drawHairBack8(c,f,pal,hcx,hcy,nx,ny,t,look);
 drawLookBack8(c,f,pal,nx,ny,hx,hy,hcx,hcy,t,simple,fem,look);
 /* --- 状态环 --- */
 if(!simple&&f.meter>=100&&!f.burnout)glowEllipse(c,0,hy+20,44,66,pal.aura,.14+.06*Math.sin(t*.15));
 if(!simple&&f.CH.boss&&!f.burnout){c.globalAlpha=.12;c.strokeStyle=pal.fx;c.lineWidth=2;c.beginPath();c.arc(0,-58,58+Math.sin(t*.1)*5,0,7);c.stroke();c.globalAlpha=1;}
 if(f.move&&f.move.armor&&f.moveT>=f.move.armor[0]&&f.moveT<=f.move.armor[1]){c.globalAlpha=.45;c.strokeStyle=pal.trim;c.lineWidth=3;c.beginPath();c.arc(0,-55,52+Math.sin(t*.5)*4,0,7);c.stroke();c.globalAlpha=1;}
 if(f.move&&f.move.parry&&f.moveT>=f.move.parry[0]&&f.moveT<=f.move.parry[1]){c.globalAlpha=.6;c.strokeStyle=pal.trim;c.lineWidth=3;c.beginPath();c.arc(14,-62,30,-1.2,1.2);c.stroke();c.globalAlpha=1;}
 if(f.guarding&&!f.move&&f.stun<=0&&f.state!=='ko'){c.globalAlpha=.22+(f.guardFlash>0?.4:0);c.strokeStyle=f.guardFlash>0?'#ffd166':pal.trim;c.lineWidth=2.5;c.beginPath();c.arc(16,-58,34,-1.1,1.1);c.stroke();c.globalAlpha=1;}
 if(f.rootT>0){c.strokeStyle='#3bff9e';c.globalAlpha=.6;c.lineWidth=3;for(let i=0;i<3;i++){c.beginPath();c.moveTo(-14+i*14,2);c.quadraticCurveTo(-10+i*14,-18,-16+i*14,-30);c.stroke();}c.globalAlpha=1;}
 if(f.magT>0){c.globalAlpha=.5;c.strokeStyle='#ff2d78';c.lineWidth=2;c.beginPath();c.arc(0,-58,44,0,7);c.stroke();c.globalAlpha=1;}
 if(f.timeStopT>0&&!simple){c.globalAlpha=.6;c.strokeStyle='#8ffff0';c.lineWidth=2.4;c.beginPath();c.arc(0,-58,50+Math.sin(t*.3)*3,0,7);c.stroke();c.lineWidth=2;c.beginPath();c.moveTo(0,-58);c.lineTo(Math.cos(t*.05)*30,-58+Math.sin(t*.05)*30);c.moveTo(0,-58);c.lineTo(Math.cos(t*.01)*18,-58+Math.sin(t*.01)*18);c.stroke();c.globalAlpha=1;}
 if(f.chillT>0&&!simple){c.globalAlpha=.35;c.strokeStyle='#8fd0ff';c.lineWidth=2;c.beginPath();c.ellipse(0,-8,28,7,0,0,7);c.stroke();c.globalAlpha=1;}
 if(f.inkT>0&&!simple){c.globalAlpha=.3;c.fillStyle='#16161e';for(let i=0;i<3;i++){c.beginPath();c.arc(-18+i*18+rnd(-3,3),-6,4+i,0,7);c.fill();}c.globalAlpha=1;}
 /* --- 后侧手脚 --- */
 const shOff=Math.min(6.4,K.shW*.21);
 const bHand=drawArm8(c,false,nx-shOff,ny+5,bhx,bhy,pal,K,armW,armEdge,fem,simple,t);
 drawLeg8(c,true,hx-3,hy,bfx,bfy,legW,pal,K,fem,edge,simple);
 /* --- 裙摆 / 躯干 --- */
 if(fem)drawSkirt8(c,f,pal,hx,hy,K,look,t);
 drawTorso8(c,f,pal,hx,hy,nx,ny,K,fem,look,t,simple,edge);
 /* --- 头部 --- */
 drawHead8(c,f,pal,hcx,hcy,nx,ny,t,simple,fem,look,K);
 /* --- 前侧手脚 --- */
 drawLeg8(c,false,hx+3,hy,ffx,ffy,legW,pal,K,fem,edge,simple);
 const fHand=drawArm8(c,true,nx+shOff,ny+5,fhx,fhy,pal,K,armW,armEdge,fem,simple,t);
 const active=f.move&&f.move.box&&f.moveT>f.move.startup&&f.moveT<=f.move.startup+(f.move.active||0);
 if(f.CH.weapon!=='fist')drawWeapon8(c,f,fHand[0],fHand[1],pal,t,!simple&&!!(active||f.move),simple);
 else if(active&&!simple)glowDot(c,fHand[0],fHand[1],18,pal.fx,.55);
 if(typeof myWeaponPlus==='function')myWeaponPlus(c,f,pal,fHand,t,!simple&&!!(active||f.move),simple);
 /* --- 服饰/护甲前层 --- */
 drawLookOver8(c,f,pal,nx,ny,hx,hy,hcx,hcy,fHand,bHand,t,simple,fem,look,K,active);
 if(typeof myLookOverPlus==='function')myLookOverPlus(c,f,pal,nx,ny,hx,hy,hcx,hcy,fHand,bHand,t,simple,fem,look,K,active);
 /* --- 攻击轨迹 --- */
 if(active){const m=f.move,prog=(f.moveT-m.startup)/Math.max(1,m.active);drawSwing8(c,f,pal,m,prog,simple,fem);}
 if(!simple&&f.move&&f.move.spinFx&&active){c.globalAlpha=.5;c.strokeStyle=pal.fx;c.lineWidth=6;c.beginPath();c.arc(0,-60,66,0,7);c.stroke();c.globalAlpha=1;}
 if(f.frozen>0){c.globalAlpha=.42;c.fillStyle='#bfe8ff';c.beginPath();c.ellipse(0,-55,26,58,0,0,7);c.fill();c.strokeStyle='#fff';c.lineWidth=1.6;c.globalAlpha=.6;c.stroke();c.globalAlpha=1;}
 if(f.flashT>0&&!simple)glowDot(c,0,-60,58,'#ffffff',Math.min(1,f.flashT/12));
 c.restore();
}
/* ---------- VER 8.0 弹道生成 / 行为 / 绘制 ---------- */
function spawnProjectile(f,m){
 const ex=!!m.ex,C=f.CH,u=C.u,spec=ex?C.ex:u;const n=spec.hits||1,pattern=spec.pattern||'twin';
 const shape=spec.shape||u.shape,low=!!(spec.low||u.low||m.lowProj),arc=(spec.arc||u.arc)&&!m.lowProj&&!m.airProj;const airP=!!m.airProj;
 const big=m.ink?1.4:1;
 for(let i=0;i<n;i++){let vy=0,delay=0,xoff=0;
  if(pattern==='fan')vy=(i-(n-1)/2)*1.7;if(pattern==='rapid')delay=i*-5;if(pattern==='spiral')delay=i*-3;if(pattern==='twin')xoff=-i*26;
   const p={owner:f.id,x:f.x+f.facing*(44*BATTLE_SCALE+xoff),y:airP?(GROUND+f.y-58*BATTLE_SCALE):(low?GROUND-14*BATTLE_SCALE:GROUND-72*BATTLE_SCALE)-(arc?40*BATTLE_SCALE:0),
    vx:f.facing*(spec.spd||u.spd)*(airP?.92:1),vy:airP?4.2:arc?-3.2:vy,diag:airP,r:(spec.r||u.r||(ex?17:13))*big*BATTLE_SCALE,hits:1,
   dmg:Math.round(spec.dmg*(m.dmgMul||1)*(airP?.85:1)*(m.lowProj?.9:1)),kd:!!(m.lowKd||(m.lowProj&&C.mv&&C.mv.lowu&&C.mv.lowu.knockdown)),
   chip:Math.round(spec.dmg*.14),t:delay,dead:false,ex,shape,col:f.pal.fx,col2:f.pal.fx2,char:f.char,kit:C.weapon,wavy:spec.wavy||u.wavy,homing:spec.homing||u.homing,arc,fan:pattern==='fan',
   freeze:spec.freeze||u.freeze||0,pull:spec.pull||u.pull,push:spec.push||u.push,wallSplat:spec.wallSplat,low,phase:i*2.1,
   mark:spec.mark,root:spec.root||u.root,ink:m.ink,lowProj:!!m.lowProj,airProj:airP,specSpd:spec.spd||u.spd};
   decorateProj(f,p,m,spec,ex,airP);
   if(f.PS.tide&&f.tide==='flood'){p.r=Math.round(p.r*1.3);p.tidalBig=true;}
   if(p.explode&&ex)p.explode=Object.assign({},p.explode,{r:(p.explode.r||80)*1.05});
   G.projectiles.push(p);}
  AU.sfx(shape==='bullet'?'gun':shape==='rail'?'rail':shape==='gsword'?'swordthrow':shape==='ink'?'ink':shape==='sonic'?'drum':shape==='seed'?'vine':shape==='glass'?'glass':shape==='bell'||shape==='chrono'?'bell':shape==='kunai'||shape==='wave'||shape==='spike'||shape==='greatwave'||shape==='shuriken'||shape==='tidal'?'slash':shape==='shard'?'ice':shape==='magma'?'fire':shape==='gear'?'clash':shape==='card'?'pop':ex?'exfire':'fire');
}
function projMove(p){return {dmg:p.dmg,hs:20+(p.freeze||0),bs:14,push:p.push||(p.pull?-6:4),level:p.low?'low':'mid',special:true,chip:p.chip,hitstop:5,shake:3,sfx:'hitM',freezeFx:p.freeze,pullFx:p.pull,wallSplat:p.wallSplat,knockdown:p.kd,super:!!p.superArch,superArch:p.superArch,markFx:p.mark,rootFx:p.root,proj:p,projShape:p.shape,projWeapon:p.kit,chainZap:p.chainZap,onHitSplit:p.onHitSplit,starBurst:p.starBurst,recoverMirror:p.recoverMirror,verdictApp:p.verdictApp,drainDrive:p.drainDrive,inkApp:p.inkApp,chillInk:p.chillInk,chill:p.chill,sandApp:p.sandApp};}
function growProj(p){if(p.growOnPierce){if(!p.grew){p.grew=true;p.r*=1.18;p.dmg=Math.round(p.dmg*1.15);addRing(p.x,p.y,p.col2,52);addGlyph(p.x,p.y-34,'岚',p.col2,22,20);}}else addRing(p.x,p.y,p.col,36);}
function plantVines(p){if(p.planted)return;p.planted=true;const x=clamp(p.x,80,WORLD-80);addLeaf(x,GROUND-12,p.col,6);addRing(x,GROUND-8,p.col,44);addShock(x,GROUND-8,52,p.col,14);
 for(let i=0;i<3;i++)addP({type:'leaf',x:x+rnd(-22,22),y:GROUND-rnd(6,34),vx:rnd(-.5,.5),vy:rnd(-1.6,-.6),rot:rnd(0,6),vr:.06,grav:.02,life:34,max:34,size:rnd(3,5),col:p.col});}
function projTrail(p){
 if(p.superArch)return;
 if(p.shape==='soccer'){
  const sg=Math.sign(p.vx||1)||1;
  addP({type:'pstar',x:p.x-sg*p.r*.8,y:p.y+rnd(-6,6),vx:-sg*rnd(.25,.9),vy:rnd(-.9,.5),life:16,max:16,size:rnd(2.2,4.4),col:p.t%4?p.col2:p.col});
  if(p.t%6===0)addP({type:'streak',x:p.x-sg*p.r,y:p.y+Math.sin(p.t*.35)*7,vx:sg*rnd(2.4,4.2),vy:rnd(-.7,.7),len:18,col:p.t%4?p.col:p.col2,life:11,max:11});
  if(p.t%10===0)addP({type:'ring',x:p.x,y:p.y,life:12,max:12,size:p.r*1.6,col:p.col2});
  return;
 }
 const el=ELEM[p.kit]?ELEM[p.kit].id:'fire',sg=Math.sign(p.vx||1)||1;
 if(el==='fire'||el==='ember')addP({type:'ember',x:p.x-sg*p.r,y:p.y+rnd(-6,6),vx:-sg*rnd(.4,1.2),vy:rnd(-1.2,.2),life:14,max:14,size:rnd(1.6,3.2),col:p.col});
 else if(el==='dragon'||el==='genesis')addP({type:'flame',x:p.x-sg*p.r*.6,y:p.y+rnd(-5,5),vx:-sg*rnd(.6,1.6),vy:rnd(-.6,.2),life:12,max:12,size:rnd(5,10),col:p.t%4?p.col:p.col2});
 else if(el==='thunder'||el==='magnet')addP({type:'spark',x:p.x,y:p.y+rnd(-6,6),vx:rnd(-2,2),vy:rnd(-2,2),life:8,max:8,size:rnd(1.2,2.2),col:p.t%4?p.col:p.col2,grav:0});
 else if(el==='ice')addP({type:'shard',x:p.x,y:p.y+rnd(-6,6),vx:-sg*rnd(.3,.9),vy:rnd(-.4,.6),rot:rnd(0,6),vr:.12,grav:.01,life:14,max:14,size:rnd(2,3.6),col:p.col2});
 else if(el==='petal')addP({type:'petal',x:p.x,y:p.y+rnd(-8,8),vx:-sg*rnd(.3,1),vy:rnd(-.4,.6),life:20,max:20,size:rnd(2.2,4),col:p.t%4?p.col:p.col2});
 else if(el==='wind')addP({type:'streak',x:p.x,y:p.y+rnd(-8,8),vx:sg*rnd(2,4),vy:rnd(-.6,.6),len:16,col:p.t%4?p.col:p.col2,life:10,max:10});
 else if(el==='ink')addP({type:'dust',x:p.x,y:p.y+rnd(-5,5),vx:rnd(-.6,.6),vy:rnd(-.8,.2),life:16,max:16,size:rnd(3,6),col:p.t%4?'#16161e':p.col2});
 else if(el==='star')addP({type:'pstar',x:p.x,y:p.y+rnd(-6,6),vx:rnd(-.3,.3),vy:rnd(-.4,.4),life:14,max:14,size:rnd(2.5,4.5),col:p.col2});
 else if(el==='holy')addP({type:'pstar',x:p.x,y:p.y+rnd(-6,6),vx:rnd(-.3,.3),vy:rnd(-.5,.1),life:16,max:16,size:rnd(2.5,4.5),col:p.col2});
 else if(el==='vine')addP({type:'leaf',x:p.x,y:p.y+rnd(-5,5),vx:rnd(-.6,.6),vy:rnd(-.4,.4),rot:rnd(0,6),vr:.1,grav:.01,life:16,max:16,size:rnd(2.5,4),col:p.col});
 else if(el==='mirror')addP({type:'pstar',x:p.x,y:p.y+rnd(-6,6),vx:rnd(-.4,.4),vy:rnd(-.4,.4),life:12,max:12,size:rnd(2,4),col:p.col2});
 else if(el==='drum')addP({type:'ring',x:p.x,y:p.y,life:9,max:9,size:p.r*1.2,col:p.col});
 else if(el==='verdict')addP({type:'spark',x:p.x,y:p.y+rnd(-6,6),vx:rnd(-1.5,1.5),vy:rnd(-1.5,1.5),life:10,max:10,size:rnd(1.2,2.2),col:p.col2,grav:0});
 else if(el==='earth')addP({type:'dust',x:p.x,y:p.y+rnd(-5,5),vx:rnd(-.5,.5),vy:rnd(-.6,.2),life:12,max:12,size:rnd(2,4),col:'#6a5a4a'});
 else if(el==='gun')addP({type:'smoke',x:p.x-sg*p.r,y:p.y,vx:rnd(-.2,.2),vy:rnd(-.3,.1),life:12,max:12,size:rnd(3,6),col:'#5a4a7a'});
 else if(el==='shadow')addP({type:'streak',x:p.x,y:p.y+rnd(-6,6),vx:-sg*rnd(1,3),vy:rnd(-.6,.6),len:14,col:p.t%4?p.col:p.col2,life:10,max:10});
 else if(el==='magma')addP({type:'flame',x:p.x-sg*p.r*.6,y:p.y+rnd(-5,5),vx:-sg*rnd(.4,1.2),vy:rnd(-.6,.2),life:14,max:14,size:rnd(5,9),col:p.t%4?p.col:p.col2});
 else if(el==='tide')addP({type:'streak',x:p.x,y:p.y+rnd(-6,6),vx:-sg*rnd(.5,1.5),vy:rnd(1,2.4),len:12,col:p.t%4?p.col:p.col2,life:12,max:12});
 else if(el==='gear')addP({type:'spark',x:p.x,y:p.y+rnd(-6,6),vx:rnd(-2,2),vy:rnd(-2,2),life:8,max:8,size:1.4,col:p.col2,grav:0});
  else if(el==='fate'||el==='chrono')addP({type:'pstar',x:p.x,y:p.y+rnd(-6,6),vx:-sg*rnd(.2,.8),vy:rnd(-.4,.4),life:14,max:14,size:rnd(2.5,4.5),col:p.t%4?p.col:p.col2});
  else if(el==='moon'||el==='divine')addP({type:'pstar',x:p.x-sg*p.r*.6,y:p.y+rnd(-6,6),vx:-sg*rnd(.3,1),vy:rnd(-.5,.3),life:16,max:16,size:rnd(2.5,5),col:p.t%4?p.col:p.col2});
  else if(el==='steel')addP({type:'spark',x:p.x,y:p.y+rnd(-5,5),vx:rnd(-1.5,1.5),vy:rnd(-1.5,1.5),life:9,max:9,size:rnd(1.2,2.2),col:p.col2,grav:0});
  else if(el==='blast'||el==='crimson')addP({type:'flame',x:p.x-sg*p.r*.6,y:p.y+rnd(-5,5),vx:-sg*rnd(.4,1.2),vy:rnd(-.8,.2),life:14,max:14,size:rnd(4,9),col:p.t%4?p.col:p.col2});
  else if(el==='abyss')addP({type:'streak',x:p.x,y:p.y+rnd(-6,6),vx:-sg*rnd(.5,1.5),vy:rnd(.6,1.8),len:12,col:p.t%4?p.col:p.col2,life:11,max:11});
}
function updateProjectiles(){
 const list=G.projectiles.slice();
 for(const p of list){if(p.dead)continue;p.t++;if(p.t<0)continue;
  if(p.life!==undefined){p.life--;if(p.life<=0){p.dead=true;if(p.explode)projExplode(p);continue;}}
  const def0=G.f[1-p.owner];
  if(p.sky){
   if(p.skyHome)p.x+=clamp((def0.x-p.x)*.16,-11,11);
   p.vy+=.55;p.y+=p.vy;
   if(p.t%2===0)addP({type:'ember',x:p.x+rnd(-7,7),y:p.y-16,vx:rnd(-.4,.4),vy:rnd(-2.4,-.6),life:16,max:16,size:rnd(2,3.6),col:p.t%4?p.col:p.col2});
   if(p.y>GROUND-8){p.dead=true;addRing(p.x,GROUND-8,p.col,50);sparks(p.x,GROUND-10,p.col,7,5);continue;}
  }else if(p.superArch){
   if(p.diag){p.y+=p.vy;p.x+=p.vx;if(p.y>GROUND-10){p.dead=true;addRing(p.x,GROUND-8,p.col,34);sparks(p.x,GROUND-10,p.col,6,4);continue;}}
   else{if(p.wavy)p.y=(p.low?GROUND-14:GROUND-76)+Math.sin(p.t*.18)*26;if(p.homing&&!p.low){const dy=(GROUND+def0.y-60)-p.y;p.y+=clamp(dy*.035,-1.4,1.4);}p.x+=p.vx;}
  }else{
   if(p.homing&&!p.diag){const spd=p.hspd||p.spd||Math.abs(p.vx)||6;const dx=def0.x-p.x,dy=(GROUND+def0.y-60)-p.y,dl=Math.hypot(dx,dy)||1;p.vx=lerp(p.vx,dx/dl*spd,.075);p.vy=lerp(p.vy,dy/dl*spd,.09);}
   if(p.diag){p.y+=p.vy;p.x+=p.vx;if(p.y>GROUND-10){p.dead=true;addRing(p.x,GROUND-8,p.col,34);sparks(p.x,GROUND-10,p.col,6,4);if(p.plantOnEnd)plantVines(p);continue;}}
   else if(p.arc){p.vy+=p.shape==='soccer'?.165:.14;if(p.shape==='soccer')p.vx*=1.008;p.y+=p.vy;if(p.y>GROUND-14){p.dead=true;
    if(p.landQuake){p.explode={ratio:p.landQuake.ratio,r:p.landQuake.r,push:p.landQuake.push,low:true,kd:true};projExplode(p);}
    else if(p.explode)projExplode(p);else if(p.plantOnEnd)plantVines(p);else{sparks(p.x,GROUND-10,p.col,5,4);addShock(p.x,GROUND-8,46,p.col,12);}continue;}}
   else if(p.fan)p.y+=p.vy;
   if(p.wavy)p.y=(p.low?GROUND-14:GROUND-72)+Math.sin(p.t*.18+(p.phase||0))*26;
   if(!p.diag)p.x+=p.vx;
   if(p.split&&!p.didSplit&&p.t>=p.split.at){p.didSplit=true;const sp=p.split,att=G.f[p.owner];
    for(let i=0;i<sp.n;i++)emitProj(att,{x:p.x,y:p.low?GROUND-14:Math.min(p.y,GROUND-40)-12,vx:p.vx*sp.spdMul,vy:(i-(sp.n-1)/2)*1.9,r:Math.max(8,p.r*.72),hits:1,dmg:Math.max(3,Math.round(p.dmg*sp.ratio/sp.n)),chip:Math.round(p.chip*.5),shape:sp.shape||p.shape,col:p.col,col2:p.col2,char:p.char,wavy:true,homing:!!sp.homing,hspd:sp.spdMul*7,spd:sp.spdMul*7,kit:p.kit,ex:false,child:true,noSplit:true,life:70,phase:i*2.1,t:i*2,low:false});
    addRing(p.x,p.y,p.col2,44);AU.sfx('pop');}
  }
  if(p.t%2===0)projTrail(p);
  if(p.shape==='soccer'){p.cr7Trail=p.cr7Trail||[];p.cr7Trail.push({x:p.x,y:p.y,t:p.t});if(p.cr7Trail.length>14)p.cr7Trail.shift();}
  if(p.x<-70||p.x>WORLD+70){p.dead=true;if(p.explode)projExplode(p);else if(p.plantOnEnd)plantVines(p);continue;}
  const def=G.f[1-p.owner],ub=hurtRect(def);
  if(ub&&p.x+p.r>ub.x1&&p.x-p.r<ub.x2&&p.y+p.r>ub.y1&&p.y-p.r<ub.y2){if(resolveHit(G.f[p.owner],def,projMove(p),p.x,p.y,true)){p.hits--;if(p.explode)projExplode(p);if(p.plantOnEnd)plantVines(p);if(p.hits<=0)p.dead=true;}}
 }
 for(let i=0;i<G.projectiles.length;i++)for(let j=i+1;j<G.projectiles.length;j++){const a=G.projectiles[i],b=G.projectiles[j];
  if(a.dead||b.dead||a.owner===b.owner||a.t<0||b.t<0||a.superArch||b.superArch)continue;
  if(Math.abs(a.x-b.x)<a.r+b.r&&Math.abs(a.y-b.y)<a.r+b.r){const mx=(a.x+b.x)/2,my=(a.y+b.y)/2;
   if(a.pierceProj||b.pierceProj){
    if(a.pierceProj&&!b.pierceProj){b.dead=true;growProj(a);sparks(mx,my,a.col,8,5);}
    else if(b.pierceProj&&!a.pierceProj){a.dead=true;growProj(b);sparks(mx,my,b.col,8,5);}
    else{a.dead=true;b.dead=true;sparks(mx,my,'#fff',7,5);addRing(mx,my,'#9ecfff',36);}
    continue;}
   sparks(mx,my,'#ffffff',9,6);addRing(mx,my,'#9ecfff',40);AU.sfx('clash');
   if(a.ex&&!b.ex)b.dead=true;else if(b.ex&&!a.ex)a.dead=true;else{a.dead=true;b.dead=true;}}}
 G.projectiles=G.projectiles.filter(p=>!p.dead);}
function drawProjectiles(c){
 for(const p of G.projectiles){if(p.t<0)continue;
  if(p.shape==='soccer'&&p.cr7Trail&&p.cr7Trail.length>1){
   const tr=p.cr7Trail,n=tr.length;c.save();c.globalCompositeOperation='lighter';c.lineCap='round';
   for(let k=1;k<n;k++){const u=k/n;c.globalAlpha=.08+.42*u;c.strokeStyle=k%2?p.col2:p.col;c.lineWidth=Math.max(1.5,u*p.r*.92);c.beginPath();c.moveTo(tr[k-1].x,tr[k-1].y);c.lineTo(tr[k].x,tr[k].y);c.stroke();}
   for(let k=1;k<n;k+=3){const u=k/n;c.globalAlpha=.34*u;c.strokeStyle=k%2?p.col:p.col2;c.lineWidth=1.5;c.beginPath();c.arc(tr[k].x,tr[k].y,(1-u)*p.r*1.3,-1,1.25);c.stroke();}
   c.restore();
  }
  glowDot(c,p.x,p.y,p.r*2.2,p.col,.72);if(!p.superArch)glowDot(c,p.x,p.y,p.r*1.25,p.col2,.45);
  c.save();c.translate(p.x,p.y);const dir=Math.sign(p.vx)||1;c.scale(dir,1);
  const t=p.t;
  if(typeof myProj==='function'&&myProj(c,p,t)){c.restore();continue;}
  if(typeof wlDrawProjectile==='function'&&wlDrawProjectile(c,p,t)){c.restore();continue;}
  if(typeof galProj==='function'&&galProj(c,p,t)){c.restore();continue;}
  switch(p.shape){
  case 'kunai':case 'spike':
   if(p.shape==='spike'){c.strokeStyle=p.col;c.lineWidth=2.2;c.beginPath();c.moveTo(-p.r,0);for(let i=1;i<=4;i++)c.lineTo(-p.r-i*6,Math.sin(t*.4+i)*5);c.stroke();}
   c.fillStyle=p.col2;c.beginPath();c.moveTo(p.r+7,0);c.lineTo(-p.r,-4.6);c.lineTo(-p.r+3,0);c.lineTo(-p.r,4.6);c.closePath();c.fill();
   c.strokeStyle='#fff';c.lineWidth=1;c.beginPath();c.moveTo(p.r+5,0);c.lineTo(-p.r+1,0);c.stroke();break;
  case 'wave':
   c.strokeStyle=p.col;c.lineWidth=5.5;c.beginPath();c.arc(-6,0,p.r+5,-1.15,1.15);c.stroke();
   c.globalAlpha=.5;c.strokeStyle=p.col2;c.lineWidth=3;c.beginPath();c.arc(-13,0,p.r+2,-1,1);c.stroke();c.globalAlpha=1;
   c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();c.arc(-6,0,p.r,-1.05,1.05);c.stroke();break;
  case 'greatwave':
   c.strokeStyle=p.col;c.lineWidth=10;c.beginPath();c.arc(-16,0,p.r+16,-1.25,1.25);c.stroke();
   c.globalAlpha=.55;c.strokeStyle=p.col2;c.lineWidth=5;c.beginPath();c.arc(-24,0,p.r+10,-1.15,1.15);c.stroke();c.globalAlpha=1;
   c.strokeStyle='#fff';c.lineWidth=4;c.beginPath();c.arc(-16,0,p.r+7,-1.1,1.1);c.stroke();break;
  case 'gsword':c.rotate(t*.42);c.scale(1.12,1.12);drawGreatsword(c,{metal:p.col2,fx:p.col,fx2:'#fff'},t,true,false);break;
  case 'icewave':
   c.fillStyle=p.col2;for(let i=-1;i<=1;i++){c.beginPath();c.moveTo(i*15-8,10);c.lineTo(i*15+2,-p.r-6-Math.abs(i)*-4);c.lineTo(i*15+8,10);c.closePath();c.fill();}
   c.strokeStyle='#fff';c.lineWidth=1.2;c.beginPath();c.moveTo(2,8);c.lineTo(2,-p.r-4);c.stroke();break;
   case 'arrow':{
    c.strokeStyle=p.col2;c.lineWidth=2.2;c.beginPath();c.moveTo(-p.r-10,0);c.lineTo(p.r,0);c.stroke();
    c.fillStyle=p.col;c.beginPath();c.moveTo(p.r+9,0);c.lineTo(p.r-2,-5);c.lineTo(p.r-2,5);c.closePath();c.fill();
    c.strokeStyle='#fff';c.lineWidth=1.2;c.beginPath();c.moveTo(-p.r-10,-4);c.lineTo(-p.r-4,0);c.lineTo(-p.r-10,4);c.stroke();
    if(p.fullMoon){c.strokeStyle=p.col2;c.lineWidth=1.6;c.globalAlpha=.8;c.beginPath();c.arc(p.r,0,p.r+4,-1.2,1.2);c.stroke();c.globalAlpha=1;}break;}
   case 'rivet':{
    c.rotate(t*.3);c.fillStyle=p.col2;rr(c,-p.r,-p.r*.7,p.r*2,p.r*1.4,3);c.fill();
    c.fillStyle=p.col;c.beginPath();c.arc(0,0,p.r*.5,0,7);c.fill();
    c.strokeStyle='#fff';c.lineWidth=1.2;c.beginPath();c.arc(0,0,p.r*.85,0,7);c.stroke();break;}
   case 'bomb':{
    c.fillStyle=p.col2;c.beginPath();c.arc(0,0,p.r,0,7);c.fill();
    c.fillStyle=p.col;c.beginPath();c.arc(-p.r*.3,-p.r*.3,p.r*.35,0,7);c.fill();
    c.strokeStyle='#fff';c.lineWidth=1.4;c.beginPath();c.moveTo(p.r*.4,-p.r*.8);c.quadraticCurveTo(p.r*.9,-p.r*1.4,p.r*.6,-p.r*1.7);c.stroke();
    c.fillStyle='#ffd166';c.beginPath();c.arc(p.r*.6,-p.r*1.7,2.4+Math.sin(t*.6)*.9,0,7);c.fill();break;}
   case 'blade':{
    c.fillStyle=p.col;c.beginPath();c.moveTo(p.r+10,0);c.quadraticCurveTo(0,-p.r*1.5,-p.r-6,-p.r*.4);c.quadraticCurveTo(-p.r*.2,0,-p.r-6,p.r*.4);c.quadraticCurveTo(0,p.r*1.5,p.r+10,0);c.closePath();c.fill();
    c.strokeStyle='#fff';c.lineWidth=1.4;c.beginPath();c.moveTo(p.r+8,0);c.quadraticCurveTo(0,-p.r*1.1,-p.r-4,-p.r*.3);c.stroke();break;}
   case 'feather':{
    c.rotate(Math.sin(t*.3)*.25);c.fillStyle=p.col2;c.beginPath();c.moveTo(p.r+8,0);c.quadraticCurveTo(0,-p.r*.9,-p.r-8,0);c.quadraticCurveTo(0,p.r*.9,p.r+8,0);c.closePath();c.fill();
    c.strokeStyle=p.col;c.lineWidth=1.4;c.beginPath();c.moveTo(p.r+6,0);c.lineTo(-p.r-6,0);c.stroke();
    for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(i*5,0);c.lineTo(i*5-4,-p.r*.5);c.moveTo(i*5,0);c.lineTo(i*5-4,p.r*.5);c.stroke();}break;}
   case 'divine':{
    c.rotate(t*.2);
    c.fillStyle=p.col;c.beginPath();c.arc(0,0,p.r,0,7);c.fill();
    c.fillStyle='#fff';c.beginPath();c.arc(0,0,p.r*.55,0,7);c.fill();
    c.strokeStyle=p.col2;c.lineWidth=2.2;c.beginPath();c.arc(0,0,p.r+5,0,7);c.stroke();
    for(let i=0;i<6;i++){const a=i*Math.PI/3+t*.1;c.fillStyle=p.col2;c.beginPath();c.arc(Math.cos(a)*(p.r+11),Math.sin(a)*(p.r+11),2.6,0,7);c.fill();}break;}
   case 'shard':
    c.rotate(t*.18);c.fillStyle=p.col2;c.beginPath();c.moveTo(p.r+6,0);c.lineTo(0,-p.r*.72);c.lineTo(-p.r,0);c.lineTo(0,p.r*.72);c.closePath();c.fill();
   c.strokeStyle='#fff';c.lineWidth=1.2;c.beginPath();c.moveTo(p.r+3,0);c.lineTo(-p.r*.6,0);c.stroke();
   c.globalAlpha=.5;c.fillStyle=p.col;c.beginPath();c.moveTo(p.r*.2,-p.r*.4);c.lineTo(-p.r*.5,0);c.lineTo(p.r*.2,p.r*.4);c.closePath();c.fill();c.globalAlpha=1;break;
  case 'soccer':c.save();cr7DrawBall(c,0,0,p.r*.95,t*.28);c.globalCompositeOperation='lighter';c.globalAlpha=.75;c.strokeStyle=p.col2;c.lineWidth=1.6;c.beginPath();c.arc(0,0,p.r+4+Math.sin(t*.55)*1.4,-1.0,.55);c.stroke();c.globalAlpha=.45;c.strokeStyle=p.col;c.lineWidth=2.2;c.beginPath();c.arc(0,0,p.r+1,-2.25,-.9);c.stroke();c.restore();break;
  case 'petal':
   c.rotate(t*.2);c.fillStyle=p.col;for(let i=0;i<5;i++){c.rotate(Math.PI*2/5);c.beginPath();c.ellipse(p.r*.62,0,p.r*.62,p.r*.32,0,0,7);c.fill();}
   c.fillStyle=p.col2;c.beginPath();c.arc(0,0,p.r*.24,0,7);c.fill();break;
  case 'axe':
   c.rotate(t*.38);c.strokeStyle='#8a6a4a';c.lineWidth=3.4;c.beginPath();c.moveTo(-p.r,0);c.lineTo(p.r,0);c.stroke();
   c.fillStyle=p.col2;c.beginPath();c.arc(p.r,0,p.r*.85,-1.7,1.7);c.closePath();c.fill();
   c.beginPath();c.arc(-p.r,0,p.r*.72,1.45,4.85);c.closePath();c.fill();
   c.fillStyle=p.col;c.beginPath();c.arc(0,0,3,0,7);c.fill();break;
  case 'bullet':
   c.fillStyle='#fff';rr(c,-p.r,-2.6,p.r*2.2,5.2,2.6);c.fill();
   c.strokeStyle=p.col;c.lineWidth=2.2;c.beginPath();c.moveTo(-p.r-16,0);c.lineTo(-p.r,0);c.stroke();
   c.globalAlpha=.5;c.strokeStyle=p.col2;c.beginPath();c.moveTo(-p.r-9,-4);c.lineTo(-p.r, -4);c.moveTo(-p.r-9,4);c.lineTo(-p.r,4);c.stroke();c.globalAlpha=1;break;
  case 'rail':{
   c.fillStyle='#fff';rr(c,-p.r*1.7,-3.2,p.r*3.4,6.4,3.2);c.fill();
   c.strokeStyle=p.col;c.lineWidth=2.6;c.beginPath();c.moveTo(-p.r*2.6,-6);c.lineTo(p.r*1.5,-6);c.moveTo(-p.r*2.6,6);c.lineTo(p.r*1.5,6);c.stroke();
   c.strokeStyle=p.col2;c.lineWidth=1.6;c.globalAlpha=.75;c.beginPath();c.arc(0,0,p.r*.95,0,7);c.stroke();
   for(let i=0;i<3;i++){c.beginPath();c.moveTo(-p.r*1.2-i*7,-6);c.lineTo(-p.r*1.2-i*7-4,-10);c.stroke();}c.globalAlpha=1;break;}
  case 'ink':{
   c.fillStyle=p.col;c.beginPath();c.ellipse(0,0,p.r*1.3,p.r*.82,Math.sin(t*.2)*.3,0,7);c.fill();
   c.fillStyle=p.col2;c.beginPath();c.arc(p.r*.5,-p.r*.22,p.r*.3,0,7);c.fill();
   c.fillStyle='#16161e';c.globalAlpha=.7;for(let i=1;i<=3;i++){c.beginPath();c.arc(-p.r*i*.82,Math.sin(t*.3+i)*5,p.r*(.52-i*.1),0,7);c.fill();}c.globalAlpha=1;
   c.strokeStyle='#16161e';c.lineWidth=2;c.beginPath();c.moveTo(-p.r*1.1,0);c.quadraticCurveTo(-p.r*1.6,-6,-p.r*2,-2);c.stroke();break;}
  case 'sonic':
   c.strokeStyle=p.col;c.lineWidth=4.2;for(let i=0;i<3;i++){c.globalAlpha=1-i*.28;c.beginPath();c.arc(-i*10,0,p.r*(1-i*.16),-1.15,1.15);c.stroke();}c.globalAlpha=1;
   c.fillStyle=p.col2;c.beginPath();c.arc(0,0,5,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(0,0,2.2,0,7);c.fill();break;
  case 'seed':
   c.fillStyle=p.col;c.beginPath();c.ellipse(0,0,p.r*.82,p.r*.62,t*.1,0,7);c.fill();
   c.strokeStyle=palOrCol(p.col2);c.lineWidth=2.2;for(let i=0;i<3;i++){const a=t*.12+i*2.1;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(Math.cos(a)*p.r,Math.sin(a)*p.r,Math.cos(a)*p.r*1.7,Math.sin(a)*p.r*1.25);c.stroke();}
   c.fillStyle=p.col2;c.beginPath();c.arc(p.r*.4,-p.r*.2,2,0,7);c.fill();break;
  case 'glass':
   c.rotate(t*.3);c.fillStyle=p.col;c.globalAlpha=.85;c.beginPath();c.moveTo(p.r,0);c.lineTo(0,-p.r*.62);c.lineTo(-p.r*.72,0);c.lineTo(0,p.r*.62);c.closePath();c.fill();c.globalAlpha=1;
   c.strokeStyle='#fff';c.lineWidth=1.6;c.beginPath();c.moveTo(-p.r*.4,-2);c.lineTo(p.r*.62,2);c.stroke();break;
  case 'bell':
   c.fillStyle=p.col;c.beginPath();c.moveTo(-p.r*.72,p.r*.5);c.quadraticCurveTo(-p.r*.62,-p.r*.84,0,-p.r*.92);c.quadraticCurveTo(p.r*.62,-p.r*.84,p.r*.72,p.r*.5);c.closePath();c.fill();
   c.fillStyle=p.col2;c.fillRect(-p.r*.82,p.r*.5,p.r*1.64,3.2);c.beginPath();c.arc(0,p.r*.78,3.4,0,7);c.fill();
   c.strokeStyle=palOrCol(p.col2);c.lineWidth=2;c.beginPath();c.moveTo(-p.r*.82,0);c.lineTo(-p.r*1.9,Math.sin(t*.3)*6);c.stroke();
   c.globalAlpha=.5;c.strokeStyle=p.col;c.lineWidth=1.6;c.beginPath();c.arc(0,0,p.r*1.5,-.7,.7);c.stroke();c.globalAlpha=1;break;
  case 'charm':
   c.rotate(Math.sin(t*.2)*.3);c.fillStyle='#fff6d8';c.fillRect(-7,-p.r,14,p.r*2);c.strokeStyle=p.col;c.lineWidth=1.6;c.strokeRect(-7,-p.r,14,p.r*2);
   c.fillStyle='#c8322b';c.font='900 11px '+FONT;c.textAlign='center';c.fillText('封',0,3);c.fillRect(-4,7,8,1.8);break;
  case 'star':
   c.rotate(t*.25);c.fillStyle=p.col2;starPath8(c,0,0,p.r,p.r*.45,5,-Math.PI/2);c.fill();
   c.strokeStyle='#fff';c.lineWidth=1.1;c.beginPath();c.moveTo(-p.r*.7,0);c.lineTo(p.r*.7,0);c.moveTo(0,-p.r*.7);c.lineTo(0,p.r*.7);c.stroke();break;
  case 'dragon':
   c.fillStyle=p.col;c.beginPath();c.ellipse(0,0,p.r*1.25,p.r*.74,0,0,7);c.fill();
   c.beginPath();c.moveTo(p.r*.9,-4);c.lineTo(p.r*1.95,-11);c.lineTo(p.r*1.65,2);c.lineTo(p.r*1.15,4);c.closePath();c.fill();
   c.fillStyle=palOrCol(p.col2);spikePath8(c,-p.r*.3,-p.r*.55,-1.9,12,3.4);c.fill();spikePath8(c,-p.r*.8,-p.r*.3,-2.1,10,3);c.fill();
   c.fillStyle='#fff';c.beginPath();c.arc(p.r*.86,-3,2.6,0,7);c.fill();
   c.strokeStyle=p.col;c.lineWidth=2.4;c.beginPath();c.moveTo(p.r*1.8,-4);c.quadraticCurveTo(p.r*2.5,-9+Math.sin(t*.4)*3,p.r*2.9,-3);c.stroke();
   c.lineWidth=4;c.beginPath();c.moveTo(-p.r*1.15,0);c.bezierCurveTo(-p.r*1.8,Math.sin(t*.35)*10,-p.r*2.4,-Math.sin(t*.35)*10,-p.r*2.9,Math.sin(t*.35+1)*6);c.stroke();
   c.globalAlpha=.6;c.fillStyle=p.col2;for(let i=0;i<3;i++){c.beginPath();c.arc(-p.r*.4-i*6,0,2-i*.4,0,7);c.fill();}c.globalAlpha=1;break;
   case 'shuriken':c.rotate(t*.5);c.fillStyle=p.col2;starPath8(c,0,0,p.r+4,p.r*.34,4,0);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(0,0,p.r*.24,0,7);c.fill();break;
   case 'magma':c.fillStyle=p.col;c.beginPath();c.ellipse(0,0,p.r*1.2,p.r*.85,0,0,7);c.fill();c.fillStyle=p.col2;c.beginPath();c.arc(p.r*.25,-p.r*.15,p.r*.42,0,7);c.fill();
    c.fillStyle='#5a2a10';c.globalAlpha=.7;for(let i=0;i<3;i++){c.beginPath();c.arc(-p.r*(.5+i*.55),Math.sin(t*.3+i)*4,p.r*(.5-i*.1),0,7);c.fill();}c.globalAlpha=1;break;
   case 'tidal':c.strokeStyle=p.col;c.lineWidth=5;c.beginPath();c.arc(-8,0,p.r+4,-1.2,1.2);c.stroke();c.globalAlpha=.55;c.strokeStyle=p.col2;c.lineWidth=3;c.beginPath();c.arc(-16,0,p.r,-1.05,1.05);c.stroke();c.globalAlpha=1;
    c.fillStyle='#fff';for(let i=0;i<3;i++){c.beginPath();c.arc(-2+i*7,Math.sin(t*.4+i*2)*p.r*.7,2,0,7);c.fill();}break;
   case 'gear':c.rotate(t*.45);c.fillStyle=p.col;for(let i=0;i<8;i++){c.rotate(Math.PI/4);c.fillRect(-2.6,-p.r-3,5.2,6);}c.beginPath();c.arc(0,0,p.r*.8,0,7);c.fill();c.fillStyle=p.col2;c.beginPath();c.arc(0,0,p.r*.34,0,7);c.fill();break;
   case 'card':{c.rotate(Math.sin(t*.25)*.4);c.fillStyle='#fff';rr(c,-p.r*.7,-p.r,p.r*1.4,p.r*2,2.4);c.fill();c.strokeStyle=p.col;c.lineWidth=1.6;rr(c,-p.r*.7,-p.r,p.r*1.4,p.r*2,2.4);c.stroke();
    const faces=['♠','♥','♣','♦','A','K'];c.fillStyle=p.col2;c.font='900 '+Math.round(p.r)+'px '+FONT;c.textAlign='center';c.fillText(faces[Math.abs(Math.round(p.phase||0))%6],0,p.r*.36);break;}
   case 'chrono':c.rotate(t*.3);c.strokeStyle=p.col;c.lineWidth=3;c.beginPath();c.arc(0,0,p.r,0,7);c.stroke();c.strokeStyle=p.col2;c.lineWidth=2;for(let i=0;i<12;i++){const a=i*Math.PI/6;c.beginPath();c.moveTo(Math.cos(a)*p.r*.78,Math.sin(a)*p.r*.78);c.lineTo(Math.cos(a)*p.r*.98,Math.sin(a)*p.r*.98);c.stroke();}
    c.lineWidth=2.6;c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(t*.2)*p.r*.7,Math.sin(t*.2)*p.r*.7);c.moveTo(0,0);c.lineTo(Math.cos(t*.05)*p.r*.45,Math.sin(t*.05)*p.r*.45);c.stroke();c.fillStyle='#fff';c.beginPath();c.arc(0,0,2.4,0,7);c.fill();break;
   default:
    c.fillStyle='#fff';c.beginPath();c.arc(0,0,p.r*.55,0,7);c.fill();c.strokeStyle=p.col;c.lineWidth=3;c.beginPath();c.arc(0,0,p.r*(1+Math.sin(t*.4)*.12),0,7);c.stroke();
    if(p.ex){c.strokeStyle=p.col2;c.beginPath();c.arc(0,0,p.r*1.45,t*.2,t*.2+4.5);c.stroke();}}
   c.restore();}
}
function palOrCol(c){return c||'#ffffff';}
/* ---------- VER 9.0 粒子绘制 ---------- */
function drawParticles(c){
 for(const p of G.particles){const a=clamp(p.life/p.max,0,1);
  switch(p.type){
   case 'spark':c.globalAlpha=a;c.strokeStyle=p.col;c.lineWidth=p.size;c.lineCap='round';c.beginPath();c.moveTo(p.x,p.y);c.lineTo(p.x-p.vx*2.3,p.y-p.vy*2.3);c.stroke();c.globalAlpha=1;break;
   case 'flash':glowDot(c,p.x,p.y,p.size,p.col,a*.85);break;
   case 'ring':c.globalAlpha=a;c.strokeStyle=p.col;c.lineWidth=3*a+1;c.beginPath();c.arc(p.x,p.y,p.size*(1-a)+8,0,7);c.stroke();c.globalAlpha=1;break;
   case 'dust':c.globalAlpha=a*.4;c.fillStyle=p.col;c.beginPath();c.arc(p.x,p.y,p.size*(1.4-a),0,7);c.fill();c.globalAlpha=1;break;
   case 'ember':glowDot(c,p.x,p.y,p.size*2.4,p.col,a*.6);break;
   case 'petal':c.globalAlpha=a*.8;c.fillStyle=p.col;c.save();c.translate(p.x,p.y);c.rotate(p.life*.1);c.beginPath();c.ellipse(0,0,p.size,p.size*.5,0,0,7);c.fill();c.restore();c.globalAlpha=1;break;
   case 'tracer':c.globalAlpha=a;c.globalCompositeOperation='lighter';c.strokeStyle=p.col;c.lineWidth=p.size*a+1;c.beginPath();c.moveTo(p.x,p.y);c.lineTo(p.x2,p.y2);c.stroke();c.globalCompositeOperation='source-over';c.globalAlpha=1;break;
   case 'pillar':{const h=170*(1-a*.4),w=p.size*(.6+a*.6);c.globalAlpha=a*.7;c.globalCompositeOperation='lighter';c.fillStyle=p.col;c.fillRect(p.x-w/2,p.y-h,w,h);c.fillStyle='#fff';c.fillRect(p.x-w*.18,p.y-h,w*.36,h);c.globalCompositeOperation='source-over';c.globalAlpha=1;break;}
   case 'wisp':glowDot(c,p.x,p.y,p.size*2,p.col,a*.85);c.globalAlpha=a*.7;c.strokeStyle=p.col;c.lineWidth=3;c.beginPath();c.moveTo(p.x,p.y);c.lineTo(p.x-p.vx*3,p.y-p.vy*3+Math.sin(p.life*.4)*4);c.stroke();c.globalAlpha=1;break;
   case 'meteor':glowDot(c,p.x,p.y,20,p.col,a);c.globalAlpha=a;c.fillStyle='#fff';c.save();c.translate(p.x,p.y);c.rotate(p.life*.3);c.beginPath();
    for(let i=0;i<5;i++){const an=i*Math.PI*2/5-Math.PI/2;c.lineTo(Math.cos(an)*p.size,Math.sin(an)*p.size);const an2=an+Math.PI/5;c.lineTo(Math.cos(an2)*p.size*.45,Math.sin(an2)*p.size*.45);}
    c.closePath();c.fill();c.restore();c.globalAlpha=1;break;
   case 'text':c.globalAlpha=Math.min(1,a*1.6);c.font='900 '+p.size+'px '+FONT;c.textAlign='center';c.fillStyle=p.col;c.shadowColor=p.col;c.shadowBlur=10;c.fillText(p.text,p.x,p.y);c.shadowBlur=0;c.globalAlpha=1;break;
   case 'bolt':{c.save();c.globalCompositeOperation='lighter';const N=5,dx=(p.x2-p.x)/N,dy=(p.y2-p.y)/N;
     for(let pass=0;pass<2;pass++){c.strokeStyle=pass?'#fff':p.col;c.lineWidth=(pass?p.size*.45:p.size)*a;c.globalAlpha=pass?a:a*.85;c.lineCap='round';c.beginPath();c.moveTo(p.x,p.y);
      let sd=p.seed;
      for(let i=1;i<=N;i++){sd=(sd*9301+49297)%233280;const off=i===N?0:(sd/233280-.5)*p.size*9;c.lineTo(p.x+dx*i-dy/(Math.hypot(dx,dy)||1)*off,p.y+dy*i+dx/(Math.hypot(dx,dy)||1)*off);}
      c.stroke();}
     c.restore();c.globalAlpha=1;break;}
   case 'arc':{c.save();c.globalCompositeOperation='lighter';c.lineCap='round';
     c.globalAlpha=a*.85;c.strokeStyle=p.col;c.lineWidth=p.size*a;c.beginPath();c.arc(p.x,p.y,p.r*(.88+(1-a)*.24),p.a1,p.a2);c.stroke();
     c.globalAlpha=a*.5;c.strokeStyle='#fff';c.lineWidth=Math.max(1.4,p.size*.36*a);c.beginPath();c.arc(p.x,p.y,p.r*(.88+(1-a)*.24)-4,p.a1+.08,p.a2-.08);c.stroke();
     c.restore();c.globalAlpha=1;break;}
   case 'shock':{const rx=p.size*(.5+(1-a)*1.1),ry=rx*.26;c.globalAlpha=a*.85;c.strokeStyle=p.col;c.lineWidth=3.4*a+1;c.beginPath();c.ellipse(p.x,p.y,rx,ry,0,0,7);c.stroke();
     c.globalAlpha=a*.4;c.strokeStyle='#fff';c.beginPath();c.ellipse(p.x,p.y,rx*.66,ry*.66,0,0,7);c.stroke();c.globalAlpha=1;break;}
   case 'glyph':{const sc=1+(1-a)*.45;c.save();c.globalAlpha=Math.min(1,a*1.8);c.font='900 '+Math.round(p.size*sc)+'px '+FONT;c.textAlign='center';c.fillStyle=p.col;c.shadowColor=p.col;c.shadowBlur=12;c.strokeStyle='rgba(8,4,16,.7)';c.lineWidth=3;c.strokeText(p.text,p.x,p.y);c.fillText(p.text,p.x,p.y);c.restore();c.globalAlpha=1;break;}
   case 'streak':{c.globalAlpha=a*.9;c.globalCompositeOperation='lighter';c.strokeStyle=p.col;c.lineWidth=2.2;c.lineCap='round';c.beginPath();c.moveTo(p.x,p.y);c.lineTo(p.x-p.vx*(p.len/6),p.y-p.vy*(p.len/6));c.stroke();c.globalCompositeOperation='source-over';c.globalAlpha=1;break;}
   case 'shard':{c.save();c.globalAlpha=a;c.translate(p.x,p.y);c.rotate(p.rot||0);c.fillStyle=p.col;c.beginPath();c.moveTo(0,-p.size);c.lineTo(p.size*.52,0);c.lineTo(0,p.size);c.lineTo(-p.size*.52,0);c.closePath();c.fill();
     c.globalAlpha=a*.6;c.fillStyle='#fff';c.beginPath();c.moveTo(0,-p.size*.72);c.lineTo(p.size*.2,0);c.lineTo(0,p.size*.72);c.closePath();c.fill();c.restore();c.globalAlpha=1;break;}
   case 'flame':glowDot(c,p.x,p.y,p.size*2.1,p.col,a*.7);glowDot(c,p.x,p.y,p.size*.9,'#fff7d6',a*.55);break;
   case 'smoke':c.globalAlpha=a*.32;c.fillStyle=p.col;c.beginPath();c.arc(p.x,p.y,p.size*(1.5-a*.6),0,7);c.fill();c.globalAlpha=1;break;
   case 'leaf':{c.save();c.globalAlpha=a*.9;c.translate(p.x,p.y);c.rotate(p.rot||0);c.fillStyle=p.col;c.beginPath();c.moveTo(-p.size,0);c.quadraticCurveTo(0,-p.size*.62,p.size,0);c.quadraticCurveTo(0,p.size*.62,-p.size,0);c.closePath();c.fill();
     c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=1;c.beginPath();c.moveTo(-p.size,0);c.lineTo(p.size,0);c.stroke();c.restore();c.globalAlpha=1;break;}
   case 'pstar':{c.save();c.globalAlpha=a;c.globalCompositeOperation='lighter';c.translate(p.x,p.y);c.rotate(p.life*.08);c.fillStyle=p.col;
     const R=p.size*(.7+.3*a),r=R*.3;c.beginPath();c.moveTo(0,-R);c.quadraticCurveTo(r*.4,-r*.4,R,0);c.quadraticCurveTo(r*.4,r*.4,0,R);c.quadraticCurveTo(-r*.4,r*.4,-R,0);c.quadraticCurveTo(-r*.4,-r*.4,0,-R);c.fill();c.restore();c.globalAlpha=1;break;}
     case 'ghost':{c.save();c.globalAlpha=a*.45;c.translate(p.x,p.y);c.scale(p.facing||1,1);c.fillStyle=p.col;c.beginPath();c.arc(0,-104,10,0,7);c.fill();c.fillRect(-8,-92,16,40);c.fillRect(-15,-90,6,34);c.fillRect(9,-90,6,34);c.fillRect(-9,-52,7,52);c.fillRect(2,-52,7,52);c.restore();c.globalAlpha=1;break;}
      case 'soccer':{c.save();c.globalAlpha=Math.min(1,a*1.5);c.translate(p.x,p.y);cr7DrawBall(c,0,0,p.size,p.rot||0);c.restore();c.globalAlpha=1;break;}
     default:break;
    }
  }
  if(typeof wlDrawFx==='function')wlDrawFx(c);
  c.globalAlpha=1;
}
/* == V8-END == */
