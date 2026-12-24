/* ================= stages ================= */
let skyC,farC,nearC,floorC,vignetteG,CURSTAGE=null,SIGNS=[];
function skyGrad(c,stops){const g=c.createLinearGradient(0,0,0,720);stops.forEach(([p,col])=>g.addColorStop(p,col));c.fillStyle=g;c.fillRect(0,0,1600,720);}
function starField(c,n,ymax,cols){for(let i=0;i<n;i++){c.globalAlpha=rnd(.15,.9);c.fillStyle=pick(cols||['#fff','#9ecfff']);const r=rnd(.7,2.1);c.fillRect(rnd(0,1600),rnd(0,ymax),r,r);}c.globalAlpha=1;}
function orb(c,x,y,r,cols,glow){const g=c.createLinearGradient(0,y-r,0,y+r);cols.forEach(([p,cl])=>g.addColorStop(p,cl));
c.save();c.beginPath();c.arc(x,y,r,0,7);c.clip();c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);c.restore();
if(glow){c.globalCompositeOperation='lighter';const rg=c.createRadialGradient(x,y,r*.4,x,y,r*2.6);rg.addColorStop(0,glow);rg.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=rg;c.fillRect(x-r*2.6,y-r*2.6,r*5.2,r*5.2);c.globalCompositeOperation='source-over';}}
function ridge(c,col,base,hmin,hmax,step,snow){c.fillStyle=col;c.beginPath();c.moveTo(-40,720);let x=-40,y=base-rnd(hmin,hmax);c.lineTo(x,y);
while(x<1660){const nx=x+rnd(step*.6,step*1.4),ny=base-rnd(hmin,hmax);c.lineTo((x+nx)/2,Math.min(y,ny)-rnd(10,40));c.lineTo(nx,ny);x=nx;y=ny;}
c.lineTo(1660,720);c.closePath();c.fill();
if(snow){c.fillStyle=snow;c.globalAlpha=.5;c.fillRect(0,base-6,1600,6);c.globalAlpha=1;}}
function floorBase(fl,c0,c1,c2){const g=fl.createLinearGradient(0,0,0,220);g.addColorStop(0,c0);g.addColorStop(.16,c1);g.addColorStop(1,c2);fl.fillStyle=g;fl.fillRect(0,0,1600,220);}
function floorSheen(fl,col,a){fl.fillStyle=col;fl.globalAlpha=a;fl.fillRect(0,0,1600,2);fl.globalAlpha=1;}
function floorCracks(fl,col,n,alpha){fl.strokeStyle=col;fl.globalAlpha=alpha;fl.lineWidth=1;
for(let i=0;i<n;i++){const yy=rnd(12,200);fl.beginPath();fl.moveTo(rnd(0,1400),yy);fl.lineTo(rnd(0,1600),yy+rnd(-9,9));fl.stroke();}fl.globalAlpha=1;}
function reflStrips(fl,signs){for(const sg of signs){const rg=fl.createLinearGradient(0,0,0,rnd(70,150));rg.addColorStop(0,sg.col+'44');rg.addColorStop(1,sg.col+'00');fl.fillStyle=rg;fl.fillRect(sg.x-sg.w*.7,4,sg.w*1.4,150);}}
const STAGES=[
{name:'霓虹雨夜',en:'NEON RAIN',amb:'rain',tint:'#8b5cff',
paint(S){const s=S.sky.getContext('2d');skyGrad(s,[[0,'#05030f'],[.45,'#1a0b33'],[.78,'#3d1050'],[1,'#2a0c38']]);starField(s,120,380);
const sx=830,sy=330,sr=150;s.save();s.beginPath();s.arc(sx,sy,sr,0,7);s.clip();
const g=s.createLinearGradient(0,sy-sr,0,sy+sr);g.addColorStop(0,'#ffd166');g.addColorStop(.55,'#ff7a1f');g.addColorStop(1,'#ff2d78');
s.fillStyle=g;s.fillRect(sx-sr,sy-sr,sr*2,sr*2);s.fillStyle='#05030f';for(let i=0;i<7;i++)s.fillRect(sx-sr,sy+8+i*20,sr*2,3+i*1.6);s.restore();
s.globalCompositeOperation='lighter';const rg=s.createRadialGradient(sx,sy,sr*.4,sx,sy,sr*2.4);rg.addColorStop(0,'rgba(255,90,60,.28)');rg.addColorStop(1,'rgba(255,45,120,0)');
s.fillStyle=rg;s.fillRect(sx-sr*2.4,sy-sr*2.4,sr*4.8,sr*4.8);s.globalCompositeOperation='source-over';
const f=S.far.getContext('2d');let x=0;
while(x<1600){const bw=rnd(70,150),bh=rnd(180,360);f.fillStyle='#120a26';f.fillRect(x,600-bh,bw,bh);
for(let wy=600-bh+12;wy<586;wy+=16)for(let wx=x+7;wx<x+bw-8;wx+=13)if(Math.random()<.16){f.fillStyle=pick(['rgba(34,230,255,.5)','rgba(255,45,120,.45)','rgba(255,209,102,.5)']);f.fillRect(wx,wy,4,6);}
x+=bw+rnd(4,26);}
const n=S.near.getContext('2d');x=-30;const signTexts=['烈拳','龍','电玩','拉面','酒','霓虹','拳','皇'];let si=0;
while(x<1650){const bw=rnd(120,220),bh=rnd(260,430);n.fillStyle='#1b0f33';n.fillRect(x,600-bh,bw,bh);n.fillStyle='#241546';n.fillRect(x,600-bh,bw,8);
for(let wy=600-bh+20;wy<570;wy+=24)for(let wx=x+10;wx<x+bw-14;wx+=20){n.fillStyle=Math.random()<.22?pick(['rgba(34,230,255,.55)','rgba(255,45,120,.5)','rgba(255,209,102,.55)']):'rgba(10,5,20,.8)';n.fillRect(wx,wy,7,10);}
if(Math.random()<.75&&si<signTexts.length){const txt=signTexts[si++],col=pick(['#ff2d78','#22e6ff','#ffb02e','#8b5cff','#3bff9e']);
const sx2=x+bw-rnd(16,40),sy2=600-bh+rnd(20,60),vert=txt.length>1&&Math.random()<.7;const sw=vert?30:txt.length*22+16,sh=vert?txt.length*26+14:36;
n.fillStyle='rgba(8,4,16,.92)';rr(n,sx2-sw/2,sy2,sw,sh,5);n.fill();n.strokeStyle=col;n.lineWidth=2;n.shadowColor=col;n.shadowBlur=14;rr(n,sx2-sw/2,sy2,sw,sh,5);n.stroke();
n.fillStyle=col;n.font='900 '+(vert?19:17)+'px '+FONT;n.textAlign='center';
if(vert){for(let k=0;k<txt.length;k++)n.fillText(txt[k],sx2,sy2+26+k*26);}else n.fillText(txt,sx2,sy2+25);
n.shadowBlur=0;S.signs.push({x:sx2,y:sy2+sh/2,w:sw,h:sh,col,seed:rnd(0,9),flick:0});}
x+=bw+rnd(10,40);}
for(const lx of[260,760,1260]){n.fillStyle='#0a0518';n.fillRect(lx-3,430,6,170);n.fillRect(lx-22,428,44,7);
n.fillStyle='#ffd166';n.shadowColor='#ffd166';n.shadowBlur=16;n.fillRect(lx-16,435,10,4);n.fillRect(lx+7,435,10,4);n.shadowBlur=0;
S.signs.push({x:lx,y:437,w:44,h:10,col:'#ffd166',seed:rnd(0,9),flick:0});}
const fl=S.floor.getContext('2d');floorBase(fl,'#1a0f2e','#120a22','#08040f');floorSheen(fl,'rgba(34,230,255,.22)',1);reflStrips(fl,S.signs);floorCracks(fl,'rgba(60,40,100,.35)',24);}},
{name:'龙皇神殿',en:'DRAGON SHRINE',amb:'ember',tint:'#ffd166',
paint(S){const s=S.sky.getContext('2d');skyGrad(s,[[0,'#160a06'],[.4,'#3a1608'],[.72,'#7a3a10'],[1,'#3a1a08']]);starField(s,50,300,['#ffe9a8','#fff']);
orb(s,800,300,190,[[0,'#fff2c8'],[.5,'#ffc23f'],[1,'#b0620f']],'rgba(255,180,60,.30)');
s.strokeStyle='rgba(60,20,6,.55)';s.lineWidth=6;for(let i=0;i<5;i++){s.beginPath();s.arc(800,300,60+i*30,0,7);s.stroke();}
s.fillStyle='rgba(70,26,8,.5)';s.font='900 190px '+FONT;s.textAlign='center';s.fillText('龍',800,370);
const f=S.far.getContext('2d');ridge(f,'#2a1206',600,120,240,220);
for(const px of[180,520,1080,1420]){const h=rnd(150,230);f.fillStyle='#1e0d04';f.fillRect(px-40,600-h,80,h);}
const n=S.near.getContext('2d');n.fillStyle='#160a03';n.fillRect(0,560,1600,40);
for(const px of[210,1390]){const g=n.createLinearGradient(px-34,0,px+34,0);g.addColorStop(0,'#6a4210');g.addColorStop(.4,'#d9a520');g.addColorStop(1,'#5a3a0c');
n.fillStyle=g;n.fillRect(px-34,180,68,420);n.fillStyle='#ffe9a8';n.fillRect(px-40,172,80,14);n.fillRect(px-42,592,84,12);
n.strokeStyle='rgba(60,26,4,.75)';n.lineWidth=5;for(let i=0;i<9;i++){const yy=210+i*42;n.beginPath();n.moveTo(px-24,yy);n.quadraticCurveTo(px+26,yy+14,px-18,yy+30);n.stroke();}
S.signs.push({x:px,y:380,w:70,h:400,col:'#ffb02e',seed:rnd(0,9),flick:0});}
n.fillStyle='#8a1a1a';n.fillRect(600,150,400,26);n.fillStyle='#ffd166';n.font='900 30px '+FONT;n.textAlign='center';n.fillText('龍 皇 殿',800,172);
for(let i=0;i<9;i++){const lx=120+i*175,ly=250+Math.sin(i)*16;n.fillStyle='#d8241f';n.beginPath();n.ellipse(lx,ly,15,19,0,0,7);n.fill();n.fillStyle='#ffd166';n.fillRect(lx-15,ly-3,30,4);
S.signs.push({x:lx,y:ly,w:34,h:40,col:'#ff5a1f',seed:rnd(0,9),flick:0});}
const fl=S.floor.getContext('2d');floorBase(fl,'#3a2410','#241608','#0e0803');floorSheen(fl,'rgba(255,209,102,.35)',1);
fl.strokeStyle='rgba(255,209,102,.22)';fl.lineWidth=3;fl.beginPath();fl.ellipse(800,60,300,44,0,0,7);fl.stroke();reflStrips(fl,S.signs);floorCracks(fl,'rgba(120,80,30,.3)',18);}},
{name:'极北雪原',en:'FROZEN NORTH',amb:'snow',tint:'#8fd0ff',
paint(S){const s=S.sky.getContext('2d');skyGrad(s,[[0,'#03060f'],[.4,'#0a1830'],[.75,'#12304f'],[1,'#1c4258']]);starField(s,180,420,['#fff','#bfe8ff']);
s.globalCompositeOperation='lighter';
for(let i=0;i<4;i++){s.fillStyle=['rgba(59,255,158,.16)','rgba(34,230,255,.14)','rgba(139,92,255,.12)','rgba(59,255,158,.1)'][i];s.beginPath();s.moveTo(-50,120+i*40);
for(let x=-50;x<1660;x+=60)s.lineTo(x,120+i*40+Math.sin(x*.006+i)*46);
for(let x=1660;x>-50;x-=60)s.lineTo(x,190+i*44+Math.sin(x*.006+i)*46);s.closePath();s.fill();}
s.globalCompositeOperation='source-over';orb(s,1250,180,74,[[0,'#ffffff'],[.7,'#dff2ff'],[1,'#9ec4e0']],'rgba(180,220,255,.22)');
const f=S.far.getContext('2d');ridge(f,'#16283f',600,200,330,260);ridge(f,'#20374f',600,120,220,180);
const n=S.near.getContext('2d');
for(let i=0;i<22;i++){const x=rnd(-20,1620),h=rnd(120,260),w=h*.34;n.fillStyle='#0d1c2c';
for(let k=0;k<4;k++){const yy=600-h+k*h*.24,ww=w*(.4+k*.22);n.beginPath();n.moveTo(x,yy-h*.16);n.lineTo(x+ww,yy+h*.14);n.lineTo(x-ww,yy+h*.14);n.closePath();n.fill();}
n.fillStyle='rgba(230,245,255,.55)';for(let k=0;k<4;k++){const yy=600-h+k*h*.24,ww=w*(.4+k*.22);n.beginPath();n.moveTo(x,yy-h*.16);n.lineTo(x+ww*.55,yy+h*.02);n.lineTo(x-ww*.55,yy+h*.02);n.closePath();n.fill();}}
for(const cxp of[150,470,1130,1450]){const h=rnd(60,120);n.fillStyle='rgba(160,220,255,.35)';n.beginPath();n.moveTo(cxp,600-h);n.lineTo(cxp+18,600);n.lineTo(cxp-18,600);n.closePath();n.fill();
S.signs.push({x:cxp,y:600-h/2,w:36,h,col:'#8fd0ff',seed:rnd(0,9),flick:0});}
const fl=S.floor.getContext('2d');floorBase(fl,'#d8ecf8','#9fc4dc','#41627e');floorSheen(fl,'rgba(255,255,255,.7)',1);reflStrips(fl,S.signs);}},
{name:'熔岩炼狱',en:'MAGMA PURGATORY',amb:'ash',tint:'#ff5a1f',
paint(S){const s=S.sky.getContext('2d');skyGrad(s,[[0,'#0d0403'],[.35,'#2a0a06'],[.7,'#6a1c08'],[1,'#3a1005']]);
s.globalCompositeOperation='lighter';const rg=s.createRadialGradient(800,560,40,800,560,620);rg.addColorStop(0,'rgba(255,120,30,.35)');rg.addColorStop(1,'rgba(255,60,0,0)');s.fillStyle=rg;s.fillRect(0,0,1600,720);s.globalCompositeOperation='source-over';
for(let i=0;i<16;i++){s.fillStyle='rgba(30,14,10,'+rnd(.2,.5).toFixed(2)+')';s.beginPath();s.ellipse(rnd(0,1600),rnd(60,340),rnd(90,240),rnd(30,70),0,0,7);s.fill();}
const f=S.far.getContext('2d');f.fillStyle='#1a0a06';f.beginPath();f.moveTo(420,600);f.lineTo(700,220);f.lineTo(760,240);f.lineTo(830,210);f.lineTo(1180,600);f.closePath();f.fill();
f.fillStyle='#ff5a1f';f.beginPath();f.moveTo(700,222);f.lineTo(760,242);f.lineTo(830,212);f.lineTo(800,250);f.lineTo(740,262);f.closePath();f.fill();
f.strokeStyle='rgba(255,110,30,.85)';f.lineWidth=5;
for(let i=0;i<4;i++){f.beginPath();f.moveTo(740+i*22,250);let x=740+i*22,y=250;for(let k=0;k<7;k++){x+=rnd(-26,30);y+=48;f.lineTo(x,y);}f.stroke();}
ridge(f,'#140705',600,90,180,150);
const n=S.near.getContext('2d');
for(let i=0;i<16;i++){const x=rnd(-30,1630),w=rnd(28,58),h=rnd(90,300);n.fillStyle='#1c0c07';n.beginPath();n.moveTo(x,600);n.lineTo(x,600-h);n.lineTo(x+w*.5,600-h-rnd(6,20));n.lineTo(x+w,600-h);n.lineTo(x+w,600);n.closePath();n.fill();}
n.fillStyle='#2a1008';n.fillRect(0,566,1600,34);n.globalCompositeOperation='lighter';
for(let i=0;i<26;i++){const x=rnd(0,1600);n.fillStyle='rgba(255,'+Math.floor(rnd(90,170))+',30,.55)';n.fillRect(x,566+rnd(0,26),rnd(20,90),rnd(2,5));}
n.globalCompositeOperation='source-over';S.signs.push({x:766,y:250,w:180,h:80,col:'#ff7a1f',seed:rnd(0,9),flick:0});
const fl=S.floor.getContext('2d');floorBase(fl,'#2a1108','#1a0a05','#0a0403');floorSheen(fl,'rgba(255,120,30,.4)',1);
fl.strokeStyle='rgba(255,110,30,.75)';fl.lineWidth=3;
for(let i=0;i<14;i++){let x=rnd(0,1600),y=rnd(8,200);fl.beginPath();fl.moveTo(x,y);for(let k=0;k<4;k++){x+=rnd(-60,60);y+=rnd(-14,14);fl.lineTo(x,y);}fl.stroke();}
reflStrips(fl,S.signs);}},
{name:'星穹祭坛',en:'ASTRAL ALTAR',amb:'star',tint:'#a87fff',
paint(S){const s=S.sky.getContext('2d');skyGrad(s,[[0,'#04030f'],[.45,'#0d0824'],[.8,'#1a1040'],[1,'#0a0620']]);
s.globalCompositeOperation='lighter';
for(const nb of[[420,260,320,'rgba(139,92,255,.22)'],[1120,330,380,'rgba(34,230,255,.16)'],[800,180,260,'rgba(255,45,120,.14)']]){
const g=s.createRadialGradient(nb[0],nb[1],10,nb[0],nb[1],nb[2]);g.addColorStop(0,nb[3]);g.addColorStop(1,'rgba(0,0,0,0)');s.fillStyle=g;s.fillRect(nb[0]-nb[2],nb[1]-nb[2],nb[2]*2,nb[2]*2);}
s.globalCompositeOperation='source-over';starField(s,320,600,['#fff','#c8a8ff','#9ecfff','#ffe9a8']);
orb(s,1180,220,96,[[0,'#ffe9a8'],[.5,'#c88fff'],[1,'#4a2a8a']],'rgba(160,120,255,.22)');
const f=S.far.getContext('2d');
for(let i=0;i<9;i++){const x=rnd(0,1600),y=rnd(380,520),w=rnd(60,180);f.fillStyle='#150e30';f.beginPath();f.moveTo(x-w/2,y);f.lineTo(x+w/2,y);f.lineTo(x+w*.2,y+rnd(30,70));f.lineTo(x-w*.25,y+rnd(24,60));f.closePath();f.fill();}
const n=S.near.getContext('2d');
for(const px of[180,560,1040,1420]){const h=rnd(150,260);n.fillStyle='#1a1240';n.fillRect(px-22,600-h,44,h);n.fillStyle='#2a1e5c';n.fillRect(px-30,600-h-12,60,14);
n.fillStyle='#c8a8ff';n.font='900 15px '+FONT;n.textAlign='center';n.fillText('星',px,600-h+34);
S.signs.push({x:px,y:600-h/2,w:48,h,col:'#a87fff',seed:rnd(0,9),flick:0});}
const fl=S.floor.getContext('2d');floorBase(fl,'#1c1444','#120c30','#060418');floorSheen(fl,'rgba(200,168,255,.45)',1);
for(let i=0;i<70;i++){fl.fillStyle='rgba(255,255,255,'+rnd(.15,.7).toFixed(2)+')';fl.fillRect(rnd(0,1600),rnd(4,210),1.6,1.6);}
reflStrips(fl,S.signs);}},
{name:'竹林月夜',en:'MOONLIT BAMBOO',amb:'petal',tint:'#7dffd4',
paint(S){const s=S.sky.getContext('2d');skyGrad(s,[[0,'#050a14'],[.4,'#0b1a2a'],[.75,'#12303a'],[1,'#0a1c22']]);starField(s,140,400,['#fff','#d8ffe8']);
orb(s,980,220,120,[[0,'#ffffff'],[.6,'#e8fff4'],[1,'#a8d8c8']],'rgba(180,255,220,.20)');
const f=S.far.getContext('2d');
for(let i=0;i<70;i++){const x=rnd(-20,1620),w=rnd(5,11),h=rnd(300,560);f.fillStyle='rgba(12,32,30,.9)';f.fillRect(x,600-h,w,h);}
const n=S.near.getContext('2d');
for(let i=0;i<26;i++){const x=rnd(-30,1630),w=rnd(12,22),h=rnd(380,640);n.save();n.translate(x,600);n.rotate(rnd(-.05,.05));
const g=n.createLinearGradient(-w/2,0,w/2,0);g.addColorStop(0,'#14382c');g.addColorStop(.45,'#2e6b4a');g.addColorStop(1,'#0e2a20');n.fillStyle=g;n.fillRect(-w/2,-h,w,h);
n.fillStyle='#0a2018';for(let k=1;k<9;k++)n.fillRect(-w/2,-h+k*h/9,w,3);
n.strokeStyle='#2e6b4a';n.lineWidth=2;
for(let k=0;k<5;k++){const yy=-h+k*h/5;for(const sgn of[-1,1]){n.beginPath();n.moveTo(0,yy);n.quadraticCurveTo(sgn*30,yy-14,sgn*54,yy-4);n.stroke();
n.fillStyle='rgba(60,140,90,.75)';for(let q=0;q<3;q++){n.beginPath();n.ellipse(sgn*(24+q*14),yy-8+q*3,12,3.4,sgn*.4,0,7);n.fill();}}}
n.restore();}
for(const lx of[300,1240]){n.fillStyle='#1a2a26';n.fillRect(lx-16,520,32,80);n.fillStyle='#ffe9a8';n.fillRect(lx-12,478,24,16);
S.signs.push({x:lx,y:486,w:40,h:34,col:'#ffd97f',seed:rnd(0,9),flick:0});}
const fl=S.floor.getContext('2d');floorBase(fl,'#1c3028','#132420','#080f0d');floorSheen(fl,'rgba(125,255,212,.25)',1);reflStrips(fl,S.signs);}},
{name:'废墟工厂',en:'RUINED FOUNDRY',amb:'spark',tint:'#ffb02e',
paint(S){const s=S.sky.getContext('2d');skyGrad(s,[[0,'#120c0a'],[.4,'#2a1c14'],[.75,'#4a3018'],[1,'#241810']]);
s.globalCompositeOperation='lighter';const rg=s.createRadialGradient(1150,420,20,1150,420,420);rg.addColorStop(0,'rgba(255,150,40,.22)');rg.addColorStop(1,'rgba(255,120,0,0)');s.fillStyle=rg;s.fillRect(700,60,900,720);s.globalCompositeOperation='source-over';
const f=S.far.getContext('2d');let x=0;
while(x<1600){const bw=rnd(80,170),bh=rnd(150,320);f.fillStyle='#1a120c';f.fillRect(x,600-bh,bw,bh);
if(Math.random()<.55)f.fillRect(x+bw*.5-9,600-bh-rnd(60,140),18,rnd(60,140));
x+=bw+rnd(6,24);}
const n=S.near.getContext('2d');n.fillStyle='#20160f';n.fillRect(0,540,1600,60);
for(let i=0;i<10;i++){const px=rnd(0,1600),py=rnd(200,470),w=rnd(120,300);n.strokeStyle='#3a2a1a';n.lineWidth=rnd(10,20);n.lineCap='round';n.beginPath();n.moveTo(px,py);n.lineTo(px+w,py+rnd(-30,30));n.stroke();}
for(const gx of[240,880,1400]){n.save();n.translate(gx,300);n.strokeStyle='#3a2c1c';n.lineWidth=8;n.beginPath();n.arc(0,0,54,0,7);n.stroke();
for(let k=0;k<10;k++){const a=k*Math.PI/5;n.beginPath();n.moveTo(Math.cos(a)*54,Math.sin(a)*54);n.lineTo(Math.cos(a)*70,Math.sin(a)*70);n.stroke();}n.restore();}
n.fillStyle='#ffb02e';n.globalAlpha=.5;for(let i=0;i<28;i++)n.fillRect(i*60,556,30,8);n.globalAlpha=1;
S.signs.push({x:1150,y:430,w:120,h:60,col:'#ff8a1f',seed:rnd(0,9),flick:0});
const fl=S.floor.getContext('2d');floorBase(fl,'#2e2318','#1e1610','#0c0806');floorSheen(fl,'rgba(255,176,46,.3)',1);
fl.strokeStyle='rgba(90,70,44,.5)';fl.lineWidth=1.5;for(let i=0;i<40;i++){fl.beginPath();fl.moveTo(i*42,0);fl.lineTo(i*42-30,220);fl.stroke();}reflStrips(fl,S.signs);}},
{name:'天台夕阳',en:'ROOFTOP DUSK',amb:'dust',tint:'#ff8ab4',
paint(S){const s=S.sky.getContext('2d');skyGrad(s,[[0,'#2a1440'],[.32,'#7a2a56'],[.6,'#e0603a'],[.82,'#ffb02e'],[1,'#ffd98a']]);
orb(s,760,470,140,[[0,'#fff6d8'],[.5,'#ffd166'],[1,'#ff6a3f']],'rgba(255,150,60,.30)');
for(let i=0;i<9;i++){const y=rnd(120,430),w=rnd(200,520),x=rnd(-100,1500);s.fillStyle='rgba(255,190,150,'+rnd(.1,.28).toFixed(2)+')';s.beginPath();s.ellipse(x,y,w,rnd(8,20),0,0,7);s.fill();}
const f=S.far.getContext('2d');let x=0;
while(x<1600){const bw=rnd(60,140),bh=rnd(120,300);f.fillStyle='rgba(60,28,54,.92)';f.fillRect(x,600-bh,bw,bh);
for(let wy=600-bh+12;wy<586;wy+=16)for(let wx=x+6;wx<x+bw-8;wx+=12)if(Math.random()<.18){f.fillStyle='rgba(255,210,140,.55)';f.fillRect(wx,wy,4,6);}
x+=bw+rnd(4,20);}
const n=S.near.getContext('2d');n.fillStyle='#2a1830';n.fillRect(0,556,1600,44);
n.strokeStyle='rgba(30,16,38,.9)';n.lineWidth=2;for(let i=0;i<64;i++){n.beginPath();n.moveTo(i*26,470);n.lineTo(i*26,556);n.stroke();}
n.beginPath();n.moveTo(0,470);n.lineTo(1600,470);n.stroke();
n.fillStyle='#1c1026';n.fillRect(670,330,180,110);n.fillStyle='#ffb02e';n.globalAlpha=.35;n.fillRect(678,338,164,94);n.globalAlpha=1;
n.fillStyle='#2a1430';n.font='900 40px '+FONT;n.textAlign='center';n.fillText('烈拳',760,398);
S.signs.push({x:760,y:385,w:180,h:110,col:'#ffb02e',seed:rnd(0,9),flick:0});
const fl=S.floor.getContext('2d');floorBase(fl,'#3a2440','#241630','#100a18');floorSheen(fl,'rgba(255,176,46,.35)',1);floorCracks(fl,'rgba(80,50,90,.4)',20);reflStrips(fl,S.signs);}},
{name:'墨海云台',en:'INK SEA TERRACE',amb:'petal',tint:'#e8e4d8',
paint(S){const s=S.sky.getContext('2d');skyGrad(s,[[0,'#f2ece0'],[.42,'#ddd6c6'],[.72,'#b8b2a4'],[1,'#8a8578']]);
s.globalAlpha=.5;for(let i=0;i<5;i++){s.fillStyle='#6a6558';s.beginPath();s.moveTo(-40,430+i*26);
for(let x=-40;x<1680;x+=70)s.lineTo(x,430+i*26-Math.abs(Math.sin(x*.004+i))*rnd(70,150));
s.lineTo(1680,720);s.lineTo(-40,720);s.closePath();s.globalAlpha=.1+i*.05;s.fill();}
s.globalAlpha=1;orb(s,1120,190,86,[[0,'#fff'],[.7,'#f0e8d8'],[1,'#c8bfa8']],'rgba(255,250,235,.35)');
s.fillStyle='rgba(30,28,26,.75)';s.font='900 150px '+FONT;s.textAlign='center';s.fillText('墨',300,260);
s.strokeStyle='rgba(255,59,59,.7)';s.lineWidth=3;s.strokeRect(232,150,136,136);
const f=S.far.getContext('2d');f.globalAlpha=.35;ridge(f,'#4a463c',600,150,300,240);f.globalAlpha=1;
const n=S.near.getContext('2d');
for(let i=0;i<12;i++){const x=rnd(-20,1620),h=rnd(160,340);n.strokeStyle='rgba(28,26,24,.8)';n.lineWidth=rnd(3,7);n.lineCap='round';
n.beginPath();n.moveTo(x,600);n.quadraticCurveTo(x+rnd(-30,30),600-h*.6,x+rnd(-50,50),600-h);n.stroke();
for(let k=0;k<5;k++){n.fillStyle='rgba(40,38,34,.55)';n.beginPath();n.ellipse(x+rnd(-30,30),600-h+rnd(-20,60),rnd(10,26),rnd(4,9),rnd(-.6,.6),0,7);n.fill();}}
n.fillStyle='rgba(24,22,20,.9)';n.fillRect(0,566,1600,34);
for(const lx of[220,640,1060,1460]){n.fillStyle='#ff3b3b';n.globalAlpha=.85;n.beginPath();n.ellipse(lx,300,17,22,0,0,7);n.fill();n.globalAlpha=1;
n.fillStyle='#2a2620';n.fillRect(lx-17,296,34,4);S.signs.push({x:lx,y:300,w:36,h:44,col:'#ff3b3b',seed:rnd(0,9),flick:0});}
const fl=S.floor.getContext('2d');floorBase(fl,'#cfc8b8','#a8a294','#4a463c');floorSheen(fl,'rgba(255,255,255,.6)',1);
fl.strokeStyle='rgba(40,38,34,.35)';fl.lineWidth=2;
for(let i=0;i<16;i++){let x=rnd(0,1600),y=rnd(10,200);fl.beginPath();fl.moveTo(x,y);for(let k=0;k<3;k++){x+=rnd(-90,90);y+=rnd(-12,12);fl.lineTo(x,y);}fl.stroke();}
 reflStrips(fl,S.signs);}},
 /* ================= VER 9.0 全新特效地图 ================= */
 {name:'虚空裂隙',en:'VOID RIFT',amb:'void',fx:'void',tint:'#b48aff',
 paint(S){const s=S.sky.getContext('2d');skyGrad(s,[[0,'#030108'],[.4,'#12062a'],[.75,'#2a0f4a'],[1,'#0c0418']]);starField(s,220,520,['#fff','#c8a8ff','#8ff2ff']);
  const vx=800,vy=300;
  s.globalCompositeOperation='lighter';
  for(let i=0;i<6;i++){const g=s.createRadialGradient(vx,vy,20+i*24,vx,vy,90+i*46);g.addColorStop(0,'rgba(180,138,255,0)');g.addColorStop(.5,'rgba(180,138,255,'+(.10+i*.02).toFixed(3)+')');g.addColorStop(1,'rgba(34,230,255,0)');s.fillStyle=g;s.fillRect(vx-420,vy-420,840,840);}
  s.globalCompositeOperation='source-over';
  s.strokeStyle='rgba(232,220,255,.5)';s.lineWidth=3;for(let i=0;i<5;i++){s.beginPath();s.ellipse(vx,vy,60+i*38,26+i*15,i*.6,0,7);s.stroke();}
  s.fillStyle='#05020c';s.beginPath();s.ellipse(vx,vy,46,20,0,0,7);s.fill();
  s.strokeStyle='rgba(143,242,255,.8)';s.lineWidth=2;s.beginPath();s.ellipse(vx,vy,48,21,0,0,7);s.stroke();
  s.strokeStyle='rgba(200,168,255,.55)';s.lineWidth=2.4;for(let i=0;i<7;i++){let x=rnd(0,1600),y=rnd(40,300);s.beginPath();s.moveTo(x,y);for(let k=0;k<5;k++){x+=rnd(-60,60);y+=rnd(20,70);s.lineTo(x,y);}s.stroke();}
  const f=S.far.getContext('2d');
  for(let i=0;i<9;i++){const x=rnd(0,1600),y=rnd(330,520),w=rnd(70,190),h=rnd(26,60);f.fillStyle='#160a2c';f.beginPath();f.moveTo(x-w/2,y);f.lineTo(x+w/2,y-h*.2);f.lineTo(x+w*.3,y+h);f.lineTo(x-w*.35,y+h*.8);f.closePath();f.fill();f.fillStyle='rgba(180,138,255,.35)';f.fillRect(x-w*.3,y-3,w*.6,3);}
  const n=S.near.getContext('2d');
  for(const px of[140,420,1180,1460]){const h=rnd(170,260);n.fillStyle='#0e0620';n.beginPath();n.moveTo(px-30,600);n.lineTo(px-18,600-h);n.lineTo(px+18,600-h-rnd(10,30));n.lineTo(px+30,600);n.closePath();n.fill();
   n.fillStyle='#8b5cff';n.shadowColor='#b48aff';n.shadowBlur=14;n.fillRect(px-3,600-h+20,6,h-40);n.shadowBlur=0;S.signs.push({x:px,y:600-h/2,w:44,h,col:'#b48aff',seed:rnd(0,9),flick:0});}
  const fl=S.floor.getContext('2d');floorBase(fl,'#1a0d33','#100722','#05020c');floorSheen(fl,'rgba(180,138,255,.4)',1);
  fl.strokeStyle='rgba(143,242,255,.5)';fl.lineWidth=2.4;for(let i=0;i<10;i++){let x=rnd(0,1600),y=rnd(10,190);fl.beginPath();fl.moveTo(x,y);for(let k=0;k<4;k++){x+=rnd(-70,70);y+=rnd(-12,12);fl.lineTo(x,y);}fl.stroke();}
  reflStrips(fl,S.signs);}},
 {name:'血月彼岸',en:'BLOOD MOON',amb:'lily',fx:'blood',tint:'#ff3b3b',
 paint(S){const s=S.sky.getContext('2d');skyGrad(s,[[0,'#0a0206'],[.4,'#2a0612'],[.75,'#5a0e1c'],[1,'#1c0408']]);starField(s,90,360,['#ffd8d8','#ff8a8a']);
  const mx=980,my=250,mr=130;
  s.globalCompositeOperation='lighter';const rg=s.createRadialGradient(mx,my,mr*.6,mx,my,mr*2.6);rg.addColorStop(0,'rgba(255,60,60,.42)');rg.addColorStop(1,'rgba(255,30,30,0)');s.fillStyle=rg;s.fillRect(mx-mr*2.6,my-mr*2.6,mr*5.2,mr*5.2);s.globalCompositeOperation='source-over';
  orb(s,mx,my,mr,[[0,'#ffe0d8'],[.45,'#ff5a4a'],[1,'#a81414']],'rgba(255,60,60,.25)');
  s.fillStyle='rgba(120,10,10,.35)';for(let i=0;i<6;i++){s.beginPath();s.ellipse(mx+rnd(-70,70),my+rnd(-70,70),rnd(14,34),rnd(10,22),rnd(0,3),0,7);s.fill();}
  const f=S.far.getContext('2d');ridge(f,'#1c0508',600,120,240,200);
  for(const tx of[300,800,1300]){const w=150,h=230;f.fillStyle='#140306';f.fillRect(tx-w/2,600-h,12,h);f.fillRect(tx+w/2-12,600-h,12,h);f.fillRect(tx-w/2-26,600-h-14,w+52,14);f.fillRect(tx-w/2-10,600-h+26,w+20,10);}
  const n=S.near.getContext('2d');
  for(let i=0;i<40;i++){const x=rnd(-20,1620),h=rnd(26,60);n.strokeStyle='#2a0a10';n.lineWidth=2;n.beginPath();n.moveTo(x,600);n.quadraticCurveTo(x+rnd(-8,8),600-h*.6,x+rnd(-14,14),600-h);n.stroke();
   n.fillStyle=i%3?'#ff3b3b':'#ff8a8a';for(let p2=0;p2<5;p2++){const a=p2*1.256;n.beginPath();n.ellipse(x+rnd(-14,14)+Math.cos(a)*5,600-h+Math.sin(a)*4,4.6,2,rnd(0,3),0,7);n.fill();}}
  n.fillStyle='#120306';n.fillRect(0,574,1600,26);
  for(const lx of[200,640,1080,1500]){n.fillStyle='#ff5a4a';n.shadowColor='#ff3b3b';n.shadowBlur=16;n.beginPath();n.ellipse(lx,300,14,18,0,0,7);n.fill();n.shadowBlur=0;S.signs.push({x:lx,y:300,w:32,h:38,col:'#ff3b3b',seed:rnd(0,9),flick:0});}
  const fl=S.floor.getContext('2d');floorBase(fl,'#3a0c14','#22060c','#0c0204');floorSheen(fl,'rgba(255,90,74,.4)',1);reflStrips(fl,S.signs);floorCracks(fl,'rgba(120,30,30,.4)',20);}},
 {name:'深海神殿',en:'ABYSSAL SHRINE',amb:'bubble',fx:'abyss',tint:'#3fd0ff',
 paint(S){const s=S.sky.getContext('2d');skyGrad(s,[[0,'#0a3a5a'],[.35,'#062a48'],[.7,'#04182e'],[1,'#020c1a']]);
  s.globalCompositeOperation='lighter';for(let i=0;i<7;i++){const x=rnd(0,1600),w=rnd(60,170);const g=s.createLinearGradient(x,0,x+w*1.6,720);g.addColorStop(0,'rgba(143,242,255,.20)');g.addColorStop(1,'rgba(143,242,255,0)');s.fillStyle=g;s.beginPath();s.moveTo(x,0);s.lineTo(x+w,0);s.lineTo(x+w*1.8+rnd(-60,60),720);s.lineTo(x-w*.4,720);s.closePath();s.fill();}s.globalCompositeOperation='source-over';
  starField(s,60,300,['#d8fbff','#8ff2ff']);
  const f=S.far.getContext('2d');
  for(let i=0;i<8;i++){const x=rnd(0,1600),h=rnd(120,280),w=rnd(40,80);f.fillStyle='#06203a';f.beginPath();f.moveTo(x-w/2,600);f.quadraticCurveTo(x-w*.7,600-h*.5,x-w*.2,600-h);f.quadraticCurveTo(x+w*.5,600-h*.8,x+w/2,600);f.closePath();f.fill();
   f.fillStyle='rgba(255,120,160,.35)';for(let k=0;k<3;k++){f.beginPath();f.ellipse(x+rnd(-w*.3,w*.3),600-h*rnd(.4,.9),rnd(8,18),rnd(5,10),rnd(0,3),0,7);f.fill();}}
  const n=S.near.getContext('2d');
  for(const px of[160,520,1080,1440]){const h=rnd(190,300);const g=n.createLinearGradient(px-26,0,px+26,0);g.addColorStop(0,'#062a48');g.addColorStop(.45,'#1a6a8a');g.addColorStop(1,'#04182e');n.fillStyle=g;n.fillRect(px-26,600-h,52,h);
   n.fillStyle='#8ff2ff';n.globalAlpha=.7;n.fillRect(px-30,600-h-10,60,10);n.fillRect(px-30,590,60,10);n.globalAlpha=1;
   n.fillStyle='#8ffff0';n.shadowColor='#8ff2ff';n.shadowBlur=14;n.beginPath();n.arc(px,600-h+40,9,0,7);n.fill();n.shadowBlur=0;S.signs.push({x:px,y:600-h/2,w:54,h,col:'#3fd0ff',seed:rnd(0,9),flick:0});}
  for(let i=0;i<14;i++){const x=rnd(-10,1610),h=rnd(30,80);n.strokeStyle=i%2?'#ff8ab8':'#3fd0ff';n.lineWidth=3;n.lineCap='round';for(let k=0;k<3;k++){n.beginPath();n.moveTo(x+k*8-8,600);n.quadraticCurveTo(x+k*8-14,600-h*.6,x+k*8-6,600-h-k*4);n.stroke();}}
  n.fillStyle='#04182e';n.fillRect(0,580,1600,20);
  const fl=S.floor.getContext('2d');floorBase(fl,'#0e4a6a','#083048','#020c1a');floorSheen(fl,'rgba(143,242,255,.5)',1);
  fl.strokeStyle='rgba(143,242,255,.3)';fl.lineWidth=2;for(let i=0;i<18;i++){const x=rnd(0,1600),y=rnd(10,190);fl.beginPath();fl.ellipse(x,y,rnd(20,60),rnd(5,12),rnd(0,3),0,7);fl.stroke();}
  reflStrips(fl,S.signs);}},
 {name:'雷云天阙',en:'STORM CITADEL',amb:'storm',fx:'storm',tint:'#8b5cff',
 paint(S){const s=S.sky.getContext('2d');skyGrad(s,[[0,'#06060f'],[.35,'#141432'],[.7,'#2a2a52'],[1,'#141428']]);
  s.globalCompositeOperation='lighter';const rg=s.createRadialGradient(800,120,30,800,120,560);rg.addColorStop(0,'rgba(200,220,255,.30)');rg.addColorStop(1,'rgba(120,140,255,0)');s.fillStyle=rg;s.fillRect(0,0,1600,720);s.globalCompositeOperation='source-over';
  for(let i=0;i<22;i++){s.fillStyle='rgba('+Math.floor(rnd(30,60))+','+Math.floor(rnd(30,56))+','+Math.floor(rnd(60,96))+','+rnd(.35,.8).toFixed(2)+')';s.beginPath();s.ellipse(rnd(0,1600),rnd(20,300),rnd(120,300),rnd(30,70),0,0,7);s.fill();}
  const f=S.far.getContext('2d');ridge(f,'#161630',600,160,300,220);
  for(const px of[240,700,1160,1500]){const h=rnd(200,330);f.fillStyle='#101026';f.beginPath();f.moveTo(px-30,600);f.lineTo(px-16,600-h);f.lineTo(px,600-h-46);f.lineTo(px+16,600-h);f.lineTo(px+30,600);f.closePath();f.fill();
   f.fillStyle='#8b5cff';f.globalAlpha=.6;f.fillRect(px-2,600-h+20,4,h-60);f.globalAlpha=1;}
  const n=S.near.getContext('2d');n.fillStyle='#0c0c1e';n.fillRect(0,566,1600,34);
  for(const px of[120,440,1160,1480]){n.fillStyle='#16163a';n.fillRect(px-22,200,44,400);n.fillStyle='#ffd166';n.shadowColor='#ffd166';n.shadowBlur=16;n.beginPath();n.arc(px,190,13,0,7);n.fill();n.shadowBlur=0;S.signs.push({x:px,y:190,w:30,h:30,col:'#ffd166',seed:rnd(0,9),flick:0});}
  for(let i=0;i<10;i++){const x=rnd(0,1600);n.fillStyle='#16163a';n.fillRect(x,560,40,10);}
  const fl=S.floor.getContext('2d');floorBase(fl,'#2a2a52','#181838','#08081a');floorSheen(fl,'rgba(200,220,255,.5)',1);
  fl.strokeStyle='rgba(255,209,102,.4)';fl.lineWidth=2.4;fl.strokeRect(40,20,1520,170);floorCracks(fl,'rgba(120,130,200,.3)',18);reflStrips(fl,S.signs);}},
 /* ===== VER 11 新增：极光天穹 / 霓虹矩阵（全特效地图） ===== */
 {name:'极光天穹',en:'AURORA SKY',amb:'star',fx:'aurora',tint:'#3bff9e',
 paint(S){const s=S.sky.getContext('2d');skyGrad(s,[[0,'#020814'],[.4,'#06203a'],[.75,'#0a3a5a'],[1,'#062a3a']]);starField(s,260,600,['#fff','#bfffe8','#c8e8ff','#ffe9a8']);
  s.globalCompositeOperation='lighter';
  for(let i=0;i<5;i++){const y0=90+i*46;const g=s.createLinearGradient(0,y0,0,y0+150);g.addColorStop(0,'rgba(60,255,180,0)');g.addColorStop(.4,['rgba(60,255,180,.30)','rgba(90,140,255,.26)','rgba(180,90,255,.22)','rgba(60,255,220,.24)','rgba(120,200,255,.2)'][i]);g.addColorStop(1,'rgba(0,0,0,0)');
   s.fillStyle=g;s.beginPath();s.moveTo(-40,y0);
   for(let x=-40;x<1660;x+=50)s.lineTo(x,y0+Math.sin(x*.006+i*1.7)*44);
   for(let x=1660;x>-40;x-=50)s.lineTo(x,y0+150+Math.sin(x*.006+i*1.7)*44);
   s.closePath();s.fill();}
  s.globalCompositeOperation='source-over';
  orb(s,1120,190,86,[[0,'#ffffff'],[.6,'#dffcff'],[1,'#7ad8e8']],'rgba(160,240,255,.25)');
  const f=S.far.getContext('2d');ridge(f,'#0c2a3c',600,170,300,230);ridge(f,'#123a4e',600,100,210,170);
  const n=S.near.getContext('2d');
  for(const ix of[220,760,1300]){const iy=520;n.fillStyle='#0a1c2a';n.beginPath();n.moveTo(ix-90,iy+14);n.lineTo(ix-60,iy-34);n.lineTo(ix+56,iy-38);n.lineTo(ix+92,iy+10);n.closePath();n.fill();
   n.fillStyle='#12303e';n.fillRect(ix-70,iy-52,140,18);
   n.fillStyle='#3bff9e';n.shadowColor='#3bff9e';n.shadowBlur=16;for(let k=0;k<4;k++)n.fillRect(ix-52+k*30,iy-48,16,5);n.shadowBlur=0;
   n.fillStyle='rgba(60,255,190,.5)';n.fillRect(ix-10,iy+14,20,40);
   S.signs.push({x:ix,y:iy-20,w:150,h:70,col:'#3bff9e',seed:rnd(0,9),flick:0});}
  for(let i=0;i<12;i++){const x=rnd(0,1600),y=rnd(180,420);n.fillStyle='rgba(180,255,235,.16)';n.fillRect(x,y,3,26);}
  const fl=S.floor.getContext('2d');floorBase(fl,'#0e2a38','#081a26','#03080e');floorSheen(fl,'rgba(120,255,220,.45)',1);reflStrips(fl,S.signs);
  fl.strokeStyle='rgba(60,255,200,.25)';fl.lineWidth=2;for(let i=0;i<6;i++){fl.beginPath();fl.ellipse(800,90+i*18,420+i*40,26+i*4,0,0,7);fl.stroke();}
  floorCracks(fl,'rgba(120,255,220,.3)',14);}},
 {name:'霓虹矩阵',en:'NEON MATRIX',amb:'rain',fx:'matrix',tint:'#ff2d78',
 paint(S){const s=S.sky.getContext('2d');skyGrad(s,[[0,'#04020a'],[.45,'#12042a'],[.8,'#2a0846'],[1,'#12062a']]);
  const cx=800,hy=340;s.globalCompositeOperation='lighter';
  for(let i=0;i<14;i++){const y=hy+18+i*i*2.2;s.strokeStyle='rgba(255,45,120,'+(0.42-i*.028).toFixed(2)+')';s.lineWidth=1.6;s.beginPath();s.moveTo(0,y);s.lineTo(1600,y);s.stroke();}
  for(let i=-14;i<=14;i++){s.strokeStyle='rgba(34,230,255,.30)';s.lineWidth=1.4;s.beginPath();s.moveTo(cx+i*26,hy);s.lineTo(cx+i*330,620);s.stroke();}
  s.globalCompositeOperation='source-over';
  orb(s,cx,hy-14,100,[[0,'#fff2c8'],[.45,'#ff2d78'],[1,'#4a0a6a']],'rgba(255,60,140,.32)');
  const f=S.far.getContext('2d');
  for(let i=0;i<16;i++){const bw=rnd(50,120),bh=rnd(110,300),x=i*100+rnd(-20,20);f.fillStyle='#0e0620';f.fillRect(x,600-bh,bw,bh);
   f.fillStyle='rgba(34,230,255,.45)';for(let k=0;k<4;k++)f.fillRect(x+8,600-bh+14+k*22,bw-16,rnd(2,5));}
  const n=S.near.getContext('2d');
  for(const px of[140,1460]){n.fillStyle='#1a0a36';n.fillRect(px-26,120,52,480);n.fillStyle='#ff2d78';n.shadowColor='#ff2d78';n.shadowBlur=20;for(let k=0;k<7;k++)n.fillRect(px-13,150+k*62,26,8);n.shadowBlur=0;
   S.signs.push({x:px,y:340,w:60,h:470,col:'#ff2d78',seed:rnd(0,9),flick:0});}
  for(let i=0;i<4;i++){const x=200+i*310+Math.sin(i)*40,y=150+i*26;n.fillStyle='#22e6ff';n.shadowColor='#22e6ff';n.shadowBlur=14;n.beginPath();n.moveTo(x,y);n.lineTo(x+44,y+8);n.lineTo(x+10,y+16);n.closePath();n.fill();n.shadowBlur=0;}
  const fl=S.floor.getContext('2d');floorBase(fl,'#180a30','#0e0620','#04020a');
  fl.globalCompositeOperation='lighter';
  for(let i=0;i<16;i++){fl.strokeStyle='rgba(255,45,120,.28)';fl.lineWidth=3;fl.beginPath();fl.moveTo(0,20+i*12);fl.lineTo(1600,20+i*12);fl.stroke();}
  for(let i=0;i<24;i++){fl.strokeStyle='rgba(34,230,255,.22)';fl.lineWidth=2;fl.beginPath();fl.moveTo(i*70,0);fl.lineTo(i*70+120,220);fl.stroke();}
  fl.globalCompositeOperation='source-over';reflStrips(fl,S.signs);}}
];
const stageCache=new Map();
function buildStage(i){const d=STAGES[i];const S={def:d,idx:i,signs:[],sky:mkCanvas(1600,720),far:mkCanvas(1600,720),near:mkCanvas(1600,720),floor:mkCanvas(1600,220)};d.paint(S);return S;}
function setStage(i){if(i===undefined||i===null||i<0)i=Math.floor(rnd(STAGES.length));i=clamp(i,0,STAGES.length-1);G.stageIdx=i;AU.trackIdx=i;
if(!stageCache.has(i)){if(stageCache.size>=3)stageCache.delete(stageCache.keys().next().value);stageCache.set(i,buildStage(i));}
CURSTAGE=stageCache.get(i);skyC=CURSTAGE.sky;farC=CURSTAGE.far;nearC=CURSTAGE.near;floorC=CURSTAGE.floor;SIGNS=CURSTAGE.signs;vignetteG=null;initAmb(CURSTAGE.def.amb);}
function initAmb(type){G.amb.length=0;const n=QUAL.level===2?90:QUAL.level===1?56:32;for(let i=0;i<n;i++)G.amb.push(newAmb(type,true));}
function newAmb(type,init){const a={type,x:rnd(-80,WORLD+160),y:rnd(-140,GROUND),ph:rnd(0,9),size:rnd(1,3)};
if(type==='rain'){a.spd=rnd(10,16);a.len=rnd(11,22);a.y=init?rnd(-140,GROUND):rnd(-160,-10);}
else if(type==='snow'){a.spd=rnd(.9,2.2);a.size=rnd(1.4,3.4);a.y=init?rnd(-100,GROUND):rnd(-60,-6);}
else if(type==='ember'){a.spd=rnd(.5,1.5);a.size=rnd(1.2,2.8);a.y=init?rnd(120,GROUND):GROUND+rnd(-6,8);}
else if(type==='ash'){a.spd=rnd(.7,1.8);a.size=rnd(1.2,3);a.y=init?rnd(-100,GROUND):rnd(-60,-6);}
else if(type==='star'){a.spd=rnd(.05,.3);a.size=rnd(.8,2.2);a.y=rnd(0,GROUND);}
else if(type==='petal'){a.spd=rnd(.7,1.7);a.size=rnd(2,4);a.y=init?rnd(-100,GROUND):rnd(-60,-6);}
 else if(type==='spark'){a.spd=rnd(1.4,3.2);a.size=rnd(1,2.4);a.y=init?rnd(300,GROUND):GROUND+rnd(-4,4);}
 else if(type==='void'){a.spd=rnd(.5,1.6);a.size=rnd(1,2.8);a.y=init?rnd(40,GROUND):GROUND+rnd(-6,8);}
 else if(type==='lily'){a.spd=rnd(.5,1.4);a.size=rnd(2,4);a.y=init?rnd(-100,GROUND):rnd(-60,-6);}
 else if(type==='bubble'){a.spd=rnd(.8,2.2);a.size=rnd(2,5);a.y=init?rnd(60,GROUND):GROUND+rnd(-6,8);}
 else if(type==='storm'){a.spd=rnd(13,20);a.len=rnd(14,26);a.y=init?rnd(-140,GROUND):rnd(-160,-10);}
 else{a.spd=rnd(.15,.6);a.size=rnd(1,2.6);a.y=rnd(60,GROUND);}return a;}
function updateAmb(){const type=CURSTAGE?CURSTAGE.def.amb:'rain';const n=QUAL.level===2?90:QUAL.level===1?56:32;
while(G.amb.length<n)G.amb.push(newAmb(type,true));
for(let i=0;i<n&&i<G.amb.length;i++){const a=G.amb[i];a.ph+=.05;
if(type==='rain'){a.y+=a.spd;a.x-=a.spd*.24;if(a.y>GROUND+10){a.y=rnd(-160,-10);a.x=rnd(-80,WORLD+160);}}
else if(type==='snow'||type==='ash'||type==='petal'){a.y+=a.spd;a.x+=Math.sin(a.ph)*.9-.25;if(a.y>GROUND+8){a.y=rnd(-70,-6);a.x=rnd(-80,WORLD+160);}}
else if(type==='ember'||type==='spark'){a.y-=a.spd;a.x+=Math.sin(a.ph*1.4)*.5;if(a.y<80){a.y=GROUND+rnd(-6,8);a.x=rnd(-80,WORLD+160);}}
 else if(type==='star'){a.y-=a.spd;if(a.y<0)a.y=GROUND;}
 else if(type==='void'){a.y-=a.spd;a.x+=Math.sin(a.ph*.8)*.7;if(a.y<40){a.y=GROUND+rnd(-6,8);a.x=rnd(-80,WORLD+160);}}
 else if(type==='lily'){a.y+=a.spd;a.x+=Math.sin(a.ph)*.9-.2;if(a.y>GROUND+8){a.y=rnd(-70,-6);a.x=rnd(-80,WORLD+160);}}
 else if(type==='bubble'){a.y-=a.spd;a.x+=Math.sin(a.ph*.9)*.6;if(a.y<60){a.y=GROUND+rnd(-6,8);a.x=rnd(-80,WORLD+160);}}
 else if(type==='storm'){a.y+=a.spd;a.x-=a.spd*.34;if(a.y>GROUND+10){a.y=rnd(-160,-10);a.x=rnd(-80,WORLD+160);}}
 else{a.y-=a.spd;a.x+=Math.sin(a.ph*.6)*.4;if(a.y<40){a.y=GROUND+rnd(-10,10);a.x=rnd(-80,WORLD+160);}}}}
function drawAmb(c){if(!CURSTAGE)return;const type=CURSTAGE.def.amb;const n=Math.min(G.amb.length,QUAL.level===2?90:QUAL.level===1?56:32);
 if(type==='void'){for(let i=0;i<n;i++){const a=G.amb[i];glowDot(c,a.x,a.y,a.size*2.8,i%3?'#b48aff':'#8ff2ff',.45+.3*Math.sin(a.ph*2));}return;}
 if(type==='lily'){for(let i=0;i<n;i++){const a=G.amb[i];c.globalAlpha=.75;c.fillStyle=i%3?'#ff3b3b':'#ff8a8a';c.save();c.translate(a.x,a.y);c.rotate(a.ph);c.beginPath();c.ellipse(0,0,a.size*1.5,a.size*.5,0,0,7);c.fill();c.restore();}c.globalAlpha=1;return;}
 if(type==='bubble'){c.strokeStyle='rgba(216,251,255,.55)';c.lineWidth=1.2;for(let i=0;i<n;i++){const a=G.amb[i];c.beginPath();c.arc(a.x,a.y,a.size,0,7);c.stroke();c.globalAlpha=.35;c.fillStyle='#d8fbff';c.beginPath();c.arc(a.x-a.size*.3,a.y-a.size*.3,a.size*.28,0,7);c.fill();c.globalAlpha=1;}return;}
 if(type==='storm'){c.strokeStyle='rgba(190,210,255,.28)';c.lineWidth=1.2;c.beginPath();for(let i=0;i<n;i++){const a=G.amb[i];c.moveTo(a.x,a.y);c.lineTo(a.x-a.len*.34,a.y+a.len);}c.stroke();return;}
if(type==='rain'){c.strokeStyle='rgba(150,200,255,.22)';c.lineWidth=1;c.beginPath();for(let i=0;i<n;i++){const a=G.amb[i];c.moveTo(a.x,a.y);c.lineTo(a.x-a.len*.22,a.y+a.len);}c.stroke();return;}
if(type==='snow'){for(let i=0;i<n;i++){const a=G.amb[i];c.globalAlpha=.55+.35*Math.sin(a.ph);c.fillStyle='#eaf6ff';c.beginPath();c.arc(a.x,a.y,a.size,0,7);c.fill();}c.globalAlpha=1;return;}
if(type==='petal'){for(let i=0;i<n;i++){const a=G.amb[i];c.globalAlpha=.7;c.fillStyle=CURSTAGE.idx===8?(i%3?'#2a2620':'#ff3b3b'):(i%3?'#c8ffe0':'#ffd8e8');c.save();c.translate(a.x,a.y);c.rotate(a.ph);c.beginPath();c.ellipse(0,0,a.size*1.6,a.size*.6,0,0,7);c.fill();c.restore();}c.globalAlpha=1;return;}
if(type==='ember'||type==='spark'){const col=type==='spark'?'#ffb02e':(CURSTAGE.def.tint||'#ff9a1f');for(let i=0;i<n;i++){const a=G.amb[i];glowDot(c,a.x,a.y,a.size*2.6,col,.5+.3*Math.sin(a.ph*2));}return;}
if(type==='ash'){for(let i=0;i<n;i++){const a=G.amb[i];if(i%4===0)glowDot(c,a.x,a.y,a.size*2.4,'#ff7a1f',.45);else{c.globalAlpha=.4;c.fillStyle='#6a5a52';c.fillRect(a.x,a.y,a.size,a.size);c.globalAlpha=1;}}return;}
if(type==='star'){for(let i=0;i<n;i++){const a=G.amb[i];c.globalAlpha=.35+.5*Math.abs(Math.sin(a.ph*.7));c.fillStyle=i%5?'#fff':'#ffe9a8';c.fillRect(a.x,a.y,a.size,a.size);}c.globalAlpha=1;return;}
for(let i=0;i<n;i++){const a=G.amb[i];glowDot(c,a.x,a.y,a.size*2.2,'#ffd9a8',.28+.2*Math.sin(a.ph));}}
function drawStageFX(c,now){if(!CURSTAGE)return;const id=CURSTAGE.idx,t=now*.001;c.globalCompositeOperation='lighter';
if(id===0){for(const sg of SIGNS){if(sg.flick>0)sg.flick--;else if(Math.random()<.003)sg.flick=rnd(3,9);if(sg.flick>0)continue;
c.globalAlpha=.05+.045*Math.sin(now*.002+sg.seed);c.fillStyle=sg.col;c.fillRect(sg.x-CURSTAGE.parallax-sg.w*.9,sg.y-sg.h*.8,sg.w*1.8,sg.h*1.6);}c.globalAlpha=1;}
else if(id===1||id===3){c.globalAlpha=.07+.03*Math.sin(t*1.6);const g=c.createLinearGradient(0,300,0,700);g.addColorStop(0,id===1?'rgba(255,209,102,0)':'rgba(255,90,20,0)');g.addColorStop(1,id===1?'rgba(255,180,60,.5)':'rgba(255,140,40,.75)');c.fillStyle=g;c.fillRect(0,300,W,400);c.globalAlpha=1;}
else if(id===2){c.globalAlpha=.05+.03*Math.sin(t*.9);c.fillStyle='#7dffd4';c.beginPath();c.moveTo(0,120+Math.sin(t*.6)*20);
for(let x=0;x<=W;x+=80)c.lineTo(x,120+Math.sin(x*.005+t*.6)*40);for(let x=W;x>=0;x-=80)c.lineTo(x,190+Math.sin(x*.005+t*.6)*40);c.closePath();c.fill();c.globalAlpha=1;}
else if(id===4){c.globalAlpha=.05+.035*Math.sin(t*.8);const g=c.createRadialGradient(W*.62,260,20,W*.62,260,420);g.addColorStop(0,'rgba(168,127,255,.6)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(0,0,W,620);c.globalAlpha=1;}
else if(id===6){if(G.frame%40<3){c.globalAlpha=.25;c.fillStyle='#ffb02e';c.fillRect(rnd(100,W-100),rnd(300,520),rnd(20,60),3);c.globalAlpha=1;}}
else if(id===8){c.globalCompositeOperation='source-over';c.globalAlpha=.06+.03*Math.sin(t*.5);c.fillStyle='#2a2620';c.fillRect(0,0,W,620);c.globalAlpha=1;}
 else if(CURSTAGE.def.fx==='void'){
  for(let i=0;i<4;i++){c.globalAlpha=.10+.06*Math.sin(t*1.3+i);c.strokeStyle=i%2?'#b48aff':'#8ff2ff';c.lineWidth=3;c.beginPath();c.ellipse(W/2,300,70+i*42,30+i*17,i*.6+t*.5*(i%2?1:-1),0,7);c.stroke();}
  for(let i=0;i<12;i++){const x=(i*137+Math.sin(t+i)*30)%W,y=H-((i*89+t*140)%H);c.globalAlpha=.12+.1*Math.sin(t*2+i);c.fillStyle=i%3?'#b48aff':'#8ff2ff';c.fillRect(x,y,2,26);}
  if(G.frame%150<3){c.globalAlpha=.3;c.fillStyle='#e8dcff';c.fillRect(0,0,W,H);}}
 else if(CURSTAGE.def.fx==='blood'){c.globalAlpha=.08+.05*Math.sin(t*1.1);const g=c.createRadialGradient(W*.72,250,60,W*.72,250,420);g.addColorStop(0,'rgba(255,60,60,.7)');g.addColorStop(1,'rgba(255,30,30,0)');c.fillStyle=g;c.fillRect(0,0,W,620);
  for(let i=0;i<3;i++){c.globalAlpha=.07;c.fillStyle='#ff3b3b';c.beginPath();c.moveTo(0,470+i*40+Math.sin(t*.7+i)*14);for(let x=0;x<=W;x+=80)c.lineTo(x,470+i*40+Math.sin(x*.006+t*.7+i)*18);c.lineTo(W,620);c.lineTo(0,620);c.closePath();c.fill();}}
 else if(CURSTAGE.def.fx==='abyss'){for(let i=0;i<5;i++){const x=(i*260+Math.sin(t*.5+i)*60)%(W+200)-100;c.globalAlpha=.07+.04*Math.sin(t*1.2+i*1.7);c.fillStyle='#8ff2ff';c.beginPath();c.moveTo(x,0);c.lineTo(x+70,0);c.lineTo(x+150,620);c.lineTo(x-40,620);c.closePath();c.fill();}
  c.globalAlpha=.10;c.strokeStyle='#d8fbff';c.lineWidth=2;for(let i=0;i<6;i++){const y=560+i*22;c.beginPath();c.moveTo(0,y);for(let x=0;x<=W;x+=60)c.lineTo(x,y+Math.sin(x*.02+t*2+i)*5);c.stroke();}}
 else if(CURSTAGE.def.fx==='storm'){c.globalAlpha=.06+.03*Math.sin(t*1.3);c.fillStyle='#8b9cff';c.fillRect(0,0,W,620);
  if(G.frame%90<4||G.frame%90>86){const nb=G.frame%90<2?2:1;for(let i=0;i<nb;i++){let x=rnd(80,W-80),y=0;c.globalAlpha=.85;c.strokeStyle='#e8f0ff';c.lineWidth=3;c.beginPath();c.moveTo(x,y);while(y<GROUND-120){x+=rnd(-40,40);y+=rnd(40,90);c.lineTo(x,y);}c.stroke();c.globalAlpha=.35;c.lineWidth=9;c.stroke();}
   if(G.frame%90<2){c.globalAlpha=.12;c.fillStyle='#dfe8ff';c.fillRect(0,0,W,H);}}}
 else if(CURSTAGE.def.fx==='aurora'){for(let i=0;i<4;i++){const y=120+i*60+Math.sin(t*1.2+i)*26;c.globalAlpha=.10+.06*Math.sin(t+i);c.fillStyle=i%2?'#3bff9e':'#8fe8ff';c.beginPath();c.moveTo(0,y);for(let x=0;x<=W;x+=60)c.lineTo(x,y+Math.sin(x*.006+t*1.4+i)*36);for(let x=W;x>=0;x-=60)c.lineTo(x,y+70+Math.sin(x*.006+t*1.4+i)*36);c.closePath();c.fill();}c.globalAlpha=1;}
 else if(CURSTAGE.def.fx==='matrix'){c.globalCompositeOperation='source-over';for(let i=0;i<10;i++){const x=(i*137+t*40*(i%2?1:-1)+W*4)%W;c.globalAlpha=.08+.05*Math.sin(t*2+i);c.fillStyle=i%2?'#ff2d78':'#22e6ff';c.fillRect(x,0,3,620);}c.globalAlpha=1;}
 else{c.globalAlpha=.06+.03*Math.sin(t*.9);c.fillStyle=id===5?'#c8ffe0':'#ffb080';c.fillRect(0,0,W,620);c.globalAlpha=1;}
c.globalCompositeOperation='source-over';c.globalAlpha=1;}
function buildBG(){setStage(0);const nc=mkCanvas(128,128),nx=nc.getContext('2d'),im=nx.createImageData(128,128);
for(let i=0;i<im.data.length;i+=4){const v=Math.random()*255;im.data[i]=v;im.data[i+1]=v;im.data[i+2]=v;im.data[i+3]=255;}
nx.putImageData(im,0,0);$('grain').style.backgroundImage='url('+nc.toDataURL()+')';}
function drawBG(c,now){const cx=G.cam.x-WORLD/2;c.drawImage(skyC,-cx*.1-160,0);c.drawImage(farC,-cx*.25-160,0);
const ndx=-cx*.5-160;CURSTAGE.parallax=ndx;c.drawImage(nearC,ndx,0);if(QUAL.level>0)drawStageFX(c,now);}
