/* ================= projectiles ================= */
function spawnProjectileV7(f,m){const ex=!!m.ex,C=f.CH,u=C.u,spec=ex?C.ex:u;const n=spec.hits||1,pattern=spec.pattern||'twin';
const shape=spec.shape||u.shape,low=!!(spec.low||u.low||m.lowProj),arc=(spec.arc||u.arc)&&!m.lowProj&&!m.airProj;const airP=!!m.airProj;
const big=m.ink?1.4:1;
for(let i=0;i<n;i++){let vy=0,delay=0,xoff=0;
if(pattern==='fan')vy=(i-(n-1)/2)*1.7;if(pattern==='rapid')delay=i*-5;if(pattern==='spiral')delay=i*-3;if(pattern==='twin')xoff=-i*26;
G.projectiles.push({owner:f.id,x:f.x+f.facing*(44+xoff),y:airP?(GROUND+f.y-58):(low?GROUND-14:GROUND-72)-(arc?40:0),
vx:f.facing*(spec.spd||u.spd)*(airP?.92:1),vy:airP?4.2:arc?-3.2:vy,diag:airP,r:(spec.r||u.r||(ex?17:13))*big,hits:1,
dmg:Math.round(spec.dmg*(m.dmgMul||1)*(airP?.85:1)*(m.lowProj?.9:1)),kd:!!(m.lowKd||(m.lowProj&&C.mv&&C.mv.lowu&&C.mv.lowu.knockdown)),
chip:Math.round(spec.dmg*.14),t:delay,dead:false,ex,shape,col:f.pal.fx,col2:f.pal.fx2,char:f.char,wavy:spec.wavy||u.wavy,homing:spec.homing||u.homing,arc,fan:pattern==='fan',
freeze:spec.freeze||u.freeze||0,pull:spec.pull||u.pull,push:spec.push||u.push,wallSplat:spec.wallSplat,low,phase:i*2.1,
mark:spec.mark,root:spec.root||u.root,ink:m.ink});}
AU.sfx(shape==='bullet'?'gun':shape==='rail'?'rail':shape==='gsword'?'swordthrow':shape==='ink'?'ink':shape==='sonic'?'drum':shape==='seed'?'vine':shape==='glass'?'glass':shape==='bell'?'bell':shape==='kunai'||shape==='wave'||shape==='spike'||shape==='greatwave'?'slash':shape==='shard'?'ice':ex?'exfire':'fire');}
function spawnSuperProj(f,arch){const cfg={field:{shape:'icewave',spd:8,r:26,low:true},storm:{shape:'petal',spd:7,r:18,wavy:true,homing:true},barrage:{shape:'bullet',spd:13,r:10},summon:{shape:'charm',spd:6.5,r:30},chain:{shape:'spike',spd:11,r:14,pull:true},dragon:{shape:'dragon',spd:8,r:24},genesis:{shape:'dragon',spd:8.5,r:26},rail:{shape:'rail',spd:16,r:22},ink:{shape:'ink',spd:9,r:26},drum:{shape:'sonic',spd:7,r:28},bloom:{shape:'seed',spd:8,r:24},mirror:{shape:'glass',spd:11,r:18},judgement:{shape:'bell',spd:8,r:26},
 shadow:{shape:'shuriken',spd:12,r:16},magma:{shape:'magma',spd:7.5,r:28},tide:{shape:'tidal',spd:7,r:30,wavy:true},gear:{shape:'gear',spd:11,r:14},fate:{shape:'card',spd:9,r:18},chrono:{shape:'chrono',spd:9,r:26},
 divine:{shape:'divine',spd:9,r:30}}[arch];
if(!cfg)return;G.projectiles.push({owner:f.id,x:f.x+f.facing*52,y:cfg.low?GROUND-16:GROUND-76,vx:f.facing*cfg.spd,vy:0,r:cfg.r,hits:1,dmg:0,chip:30,t:0,dead:false,ex:true,shape:cfg.shape,col:f.pal.fx,col2:f.pal.fx2,char:f.char,wavy:cfg.wavy,homing:cfg.homing,low:cfg.low,superArch:arch});
 AU.sfx(arch==='barrage'?'gun':arch==='dragon'||arch==='genesis'||arch==='divine'?'roar':arch==='field'?'ice':arch==='rail'?'rail':arch==='drum'?'drum':arch==='mirror'?'glass':arch==='judgement'||arch==='chrono'?'bell':arch==='gear'?'clash':arch==='shadow'?'slash':arch==='tide'?'dive':'exfire');}
function spawnSkyStar(f){const opp=G.f[1-f.id],tx=clamp(opp.x+opp.vx*8,90,WORLD-90);
addMark(tx,f.pal.fx,36);addTracer(tx,GROUND-400,tx,GROUND-30,f.pal.fx);AU.sfx('warn');
G.projectiles.push({owner:f.id,x:tx,y:GROUND-400,vx:0,vy:9,r:26,hits:1,dmg:0,chip:30,t:0,dead:false,ex:true,shape:'star',col:f.pal.fx,col2:f.pal.fx2,char:f.char,sky:true,skyHome:true,superArch:'rain'});}
function projMoveV7(p){return {dmg:p.dmg,hs:20+(p.freeze||0),bs:14,push:p.push||(p.pull?-6:4),level:p.low?'low':'mid',special:true,chip:p.chip,hitstop:5,shake:3,sfx:'hitM',freezeFx:p.freeze,pullFx:p.pull,wallSplat:p.wallSplat,knockdown:p.kd,super:!!p.superArch,superArch:p.superArch,markFx:p.mark,rootFx:p.root};}
function updateProjectilesV7(){
for(const p of G.projectiles){if(p.dead)continue;p.t++;if(p.t<0)continue;
if(p.sky){if(p.skyHome){const df=G.f[1-p.owner];p.x+=clamp((df.x-p.x)*.16,-11,11);}
p.vy+=.55;p.y+=p.vy;
if(p.t%2===0)addP({type:'ember',x:p.x+rnd(-7,7),y:p.y-16,vx:rnd(-.4,.4),vy:rnd(-2.4,-.6),life:16,max:16,size:rnd(2,3.6),col:p.t%4?p.col:p.col2});
if(p.y>GROUND-8){p.dead=true;addRing(p.x,GROUND-8,p.col,50);sparks(p.x,GROUND-10,p.col,7,5);continue;}}
else{if(p.diag){p.y+=p.vy;p.x+=p.vx;if(p.y>GROUND-10){p.dead=true;addRing(p.x,GROUND-8,p.col,34);sparks(p.x,GROUND-10,p.col,6,4);continue;}}
else if(p.arc){p.vy+=.14;p.y+=p.vy;if(p.y>GROUND-14){p.dead=true;sparks(p.x,GROUND-10,p.col,5,4);continue;}}
else if(p.fan)p.y+=p.vy;
if(p.wavy)p.y=(p.low?GROUND-14:GROUND-72)+Math.sin(p.t*.18+(p.phase||0))*26;
if(p.homing&&!p.diag){const def=G.f[1-p.owner];const dy=(GROUND+def.y-60)-p.y;p.y+=clamp(dy*.035,-1.4,1.4);}
if(!p.diag)p.x+=p.vx;}
if(p.t%3===0)addP({type:'ember',x:p.x-Math.sign(p.vx||1)*p.r,y:p.y+rnd(-8,8),vx:-Math.sign(p.vx||1)*rnd(.5,1.5),vy:rnd(-.8,.8),life:14,max:14,size:rnd(1.5,3),col:p.col});
if(p.x<-60||p.x>WORLD+60){p.dead=true;continue;}
const def=G.f[1-p.owner],ub=hurtRect(def);
if(ub&&p.x+p.r>ub.x1&&p.x-p.r<ub.x2&&p.y+p.r>ub.y1&&p.y-p.r<ub.y2){if(resolveHit(G.f[p.owner],def,projMove(p),p.x,p.y,true)){p.hits--;if(p.hits<=0)p.dead=true;}}}
for(let i=0;i<G.projectiles.length;i++)for(let j=i+1;j<G.projectiles.length;j++){const a=G.projectiles[i],b=G.projectiles[j];
if(a.dead||b.dead||a.owner===b.owner||a.t<0||b.t<0||a.superArch||b.superArch)continue;
if(Math.abs(a.x-b.x)<a.r+b.r&&Math.abs(a.y-b.y)<a.r+b.r){const mx=(a.x+b.x)/2,my=(a.y+b.y)/2;sparks(mx,my,'#ffffff',9,6);addRing(mx,my,'#9ecfff',40);AU.sfx('clash');
if(a.ex&&!b.ex)b.dead=true;else if(b.ex&&!a.ex)a.dead=true;else{a.dead=true;b.dead=true;}}}
G.projectiles=G.projectiles.filter(p=>!p.dead);}
function drawProjectilesV7(c){for(const p of G.projectiles){if(p.t<0)continue;glowDot(c,p.x,p.y,p.r*2.1,p.col,.75);
c.save();c.translate(p.x,p.y);const dir=Math.sign(p.vx)||1;c.scale(dir,1);
switch(p.shape){
case 'kunai':case 'spike':c.fillStyle=p.col2;c.beginPath();c.moveTo(p.r+6,0);c.lineTo(-p.r,-4);c.lineTo(-p.r+3,0);c.lineTo(-p.r,4);c.closePath();c.fill();
if(p.shape==='spike'){c.strokeStyle=p.col;c.lineWidth=2;c.beginPath();c.moveTo(-p.r,0);c.lineTo(-p.r-16,Math.sin(p.t*.4)*4);c.stroke();}break;
case 'wave':c.strokeStyle=p.col;c.lineWidth=5;c.beginPath();c.arc(-6,0,p.r+4,-1.1,1.1);c.stroke();c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();c.arc(-6,0,p.r,-1,1);c.stroke();break;
case 'greatwave':c.strokeStyle=p.col;c.lineWidth=9;c.beginPath();c.arc(-14,0,p.r+16,-1.25,1.25);c.stroke();c.strokeStyle='#fff';c.lineWidth=4;c.beginPath();c.arc(-14,0,p.r+8,-1.1,1.1);c.stroke();break;
case 'gsword':c.rotate(p.t*.42);c.scale(1.1,1.1);drawGreatsword(c,{metal:p.col2,fx:p.col,fx2:'#fff'},p.t,true,false);break;
case 'icewave':c.fillStyle=p.col2;for(let i=-1;i<=1;i++){c.beginPath();c.moveTo(i*14-8,10);c.lineTo(i*14,-p.r-6);c.lineTo(i*14+8,10);c.closePath();c.fill();}break;
case 'shard':c.fillStyle=p.col2;c.beginPath();c.moveTo(p.r+5,0);c.lineTo(0,-p.r*.7);c.lineTo(-p.r,0);c.lineTo(0,p.r*.7);c.closePath();c.fill();break;
case 'petal':c.rotate(p.t*.2);c.fillStyle=p.col;for(let i=0;i<5;i++){c.rotate(Math.PI*2/5);c.beginPath();c.ellipse(p.r*.6,0,p.r*.6,p.r*.3,0,0,7);c.fill();}break;
case 'axe':c.rotate(p.t*.35);c.strokeStyle='#8a6a4a';c.lineWidth=3;c.beginPath();c.moveTo(-p.r,0);c.lineTo(p.r,0);c.stroke();c.fillStyle=p.col2;c.beginPath();c.arc(p.r,0,p.r*.8,-1.6,1.6);c.closePath();c.fill();break;
case 'bullet':c.fillStyle='#fff';rr(c,-p.r,-2.5,p.r*2,5,2.5);c.fill();c.strokeStyle=p.col;c.lineWidth=2;c.beginPath();c.moveTo(-p.r-14,0);c.lineTo(-p.r,0);c.stroke();break;
case 'rail':{c.fillStyle='#fff';rr(c,-p.r*1.6,-3,p.r*3.2,6,3);c.fill();c.strokeStyle=p.col;c.lineWidth=2.5;c.beginPath();c.moveTo(-p.r*2.4,-5);c.lineTo(p.r*1.4,-5);c.moveTo(-p.r*2.4,5);c.lineTo(p.r*1.4,5);c.stroke();
c.strokeStyle=p.col2;c.lineWidth=1.5;c.globalAlpha=.7;c.beginPath();c.arc(0,0,p.r*.9,0,7);c.stroke();c.globalAlpha=1;break;}
case 'ink':{c.fillStyle=p.col;c.beginPath();c.ellipse(0,0,p.r*1.25,p.r*.8,Math.sin(p.t*.2)*.3,0,7);c.fill();
c.fillStyle=p.col2;c.beginPath();c.arc(p.r*.5,-p.r*.2,p.r*.28,0,7);c.fill();
c.fillStyle=p.col;c.globalAlpha=.6;for(let i=1;i<=3;i++){c.beginPath();c.arc(-p.r*i*.8,Math.sin(p.t*.3+i)*5,p.r*(.5-i*.1),0,7);c.fill();}c.globalAlpha=1;break;}
case 'sonic':{c.strokeStyle=p.col;c.lineWidth=4;for(let i=0;i<3;i++){c.globalAlpha=1-i*.28;c.beginPath();c.arc(-i*9,0,p.r*(1-i*.16),-1.1,1.1);c.stroke();}c.globalAlpha=1;
c.fillStyle=p.col2;c.beginPath();c.arc(0,0,4,0,7);c.fill();break;}
case 'seed':{c.fillStyle=p.col;c.beginPath();c.ellipse(0,0,p.r*.8,p.r*.6,p.t*.1,0,7);c.fill();
c.strokeStyle=p.col2;c.lineWidth=2;for(let i=0;i<3;i++){const a=p.t*.12+i*2.1;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(Math.cos(a)*p.r,Math.sin(a)*p.r,Math.cos(a)*p.r*1.6,Math.sin(a)*p.r*1.2);c.stroke();}break;}
case 'glass':{c.rotate(p.t*.3);c.fillStyle=p.col;c.globalAlpha=.85;c.beginPath();c.moveTo(p.r,0);c.lineTo(0,-p.r*.6);c.lineTo(-p.r*.7,0);c.lineTo(0,p.r*.6);c.closePath();c.fill();c.globalAlpha=1;
c.strokeStyle='#fff';c.lineWidth=1.5;c.beginPath();c.moveTo(-p.r*.4,-2);c.lineTo(p.r*.6,2);c.stroke();break;}
case 'bell':{c.fillStyle=p.col;c.beginPath();c.moveTo(-p.r*.7,p.r*.5);c.quadraticCurveTo(-p.r*.6,-p.r*.8,0,-p.r*.9);c.quadraticCurveTo(p.r*.6,-p.r*.8,p.r*.7,p.r*.5);c.closePath();c.fill();
c.fillStyle=p.col2;c.fillRect(-p.r*.8,p.r*.5,p.r*1.6,3);c.beginPath();c.arc(0,p.r*.75,3,0,7);c.fill();
c.strokeStyle=p.col2;c.lineWidth=2;c.beginPath();c.moveTo(-p.r*.8,0);c.lineTo(-p.r*1.8,Math.sin(p.t*.3)*6);c.stroke();break;}
case 'charm':c.rotate(Math.sin(p.t*.2)*.3);c.fillStyle='#fff8e0';c.fillRect(-6,-p.r,12,p.r*2);c.fillStyle=p.col;c.font='900 11px '+FONT;c.textAlign='center';c.fillText('封',0,4);break;
case 'star':c.rotate(p.t*.25);c.fillStyle=p.col2;c.beginPath();for(let i=0;i<5;i++){const a=i*Math.PI*2/5-Math.PI/2;c.lineTo(Math.cos(a)*p.r,Math.sin(a)*p.r);const a2=a+Math.PI/5;c.lineTo(Math.cos(a2)*p.r*.45,Math.sin(a2)*p.r*.45);}c.closePath();c.fill();break;
case 'dragon':c.fillStyle=p.col;c.beginPath();c.ellipse(0,0,p.r*1.3,p.r*.75,0,0,7);c.fill();c.beginPath();c.moveTo(p.r*1.1,-3);c.lineTo(p.r*1.9,-8);c.lineTo(p.r*1.5,2);c.closePath();c.fill();
c.fillStyle='#fff';c.beginPath();c.arc(p.r*.9,-3,2.4,0,7);c.fill();c.strokeStyle=p.col;c.lineWidth=4;c.beginPath();c.moveTo(-p.r*1.2,0);for(let i=1;i<=4;i++)c.lineTo(-p.r*1.2-i*8,Math.sin(p.t*.35+i)*7);c.stroke();break;
default:c.fillStyle='#fff';c.beginPath();c.arc(0,0,p.r*.55,0,7);c.fill();c.strokeStyle=p.col;c.lineWidth=3;c.beginPath();c.arc(0,0,p.r*(1+Math.sin(p.t*.4)*.12),0,7);c.stroke();
if(p.ex){c.strokeStyle=p.col2;c.beginPath();c.arc(0,0,p.r*1.45,p.t*.2,p.t*.2+4.5);c.stroke();}}
c.restore();}}
