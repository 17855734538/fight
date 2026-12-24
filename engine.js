/* engine.js · VER 10.0 · 神格降临
   30 斗士 / 稀有度分级 / 新指令 / 架招 / 连携 / 精防重做 / 4 新模式 / 13 地图 / 对战人物放大 BATTLE_SCALE
   移除 Q E 专用键：防御=按住远离方向，奔跑=双击前方向后按住 */
(function(){'use strict';
/* ================= utils ================= */
const W=1280,H=720,GROUND=600,WORLD=1600,FONT='"Arial Black","Microsoft YaHei",sans-serif';
const BATTLE_SCALE=1.4; /* 对战界面人物放大系数：绘制与判定（受击框 / 攻击框 / 推挤 / 投技距离 / 弹道）同步缩放 */
const $=id=>document.getElementById(id);
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const lerp=(a,b,t)=>a+(b-a)*t;
const rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
const ease=t=>t*t*(3-2*t);
const pick=a=>a[Math.floor(Math.random()*a.length)];
function rr(c,x,y,w,h,r){r=Math.min(r,w/2,h/2);c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
function loadJSON(k,d){try{const v=localStorage.getItem(k);return v?Object.assign({},d,JSON.parse(v)):Object.assign({},d);}catch(e){return Object.assign({},d);}}
function saveJSON(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
function mkCanvas(w,h){const cv=document.createElement('canvas');cv.width=w;cv.height=h;return cv;}
const NC=CHARS.length,ORDER=(typeof ROSTER_ORDER!=='undefined')?ROSTER_ORDER:CHARS.map((c,i)=>i);
const POOL=ORDER.filter(i=>i!==BOSS&&i!==PERFECT&&i!==DIVINE);
/* ================= sprite cache ================= */
const glowCache=new Map(),coilCache=new Map(),haloCache=new Map();
const GSIZES=[8,12,16,24,32,48,64,96,128,192,256];
function qsize(r){for(const s of GSIZES)if(r<=s)return s;return 256;}
function glowSprite(col,size){const k=col+'|'+size;let v=glowCache.get(k);
if(!v){v=mkCanvas(size*2,size*2);const c=v.getContext('2d');const g=c.createRadialGradient(size,size,0,size,size,size);
g.addColorStop(0,'#ffffff');g.addColorStop(.26,col);g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(0,0,size*2,size*2);glowCache.set(k,v);}return v;}
function glowDot(c,x,y,r,col,alpha){const s=qsize(r),img=glowSprite(col,s);c.globalAlpha=alpha===undefined?1:alpha;c.globalCompositeOperation='lighter';c.drawImage(img,x-r,y-r,r*2,r*2);c.globalCompositeOperation='source-over';c.globalAlpha=1;}
function glowEllipse(c,x,y,rx,ry,col,alpha){const s=qsize(Math.max(rx,ry)),img=glowSprite(col,s);c.globalAlpha=alpha;c.globalCompositeOperation='lighter';c.drawImage(img,x-rx,y-ry,rx*2,ry*2);c.globalCompositeOperation='source-over';c.globalAlpha=1;}
function drawCoilFrame(c,ox,oy,phase,col,col2,front){const n=30,pts=[];
for(let i=0;i<n;i++){const a=phase-i*.24;pts.push({x:Math.cos(a)*80*(1-i*.006),y:-72-i*3.4+Math.sin(a)*26,d:Math.sin(a),s:1-i/n*.72});}
c.save();c.translate(ox,oy);c.lineCap='round';c.lineJoin='round';
if(front){c.globalCompositeOperation='lighter';c.shadowColor=col;c.shadowBlur=9;}
for(let i=n-1;i>0;i--){const p=pts[i],q=pts[i-1];if((p.d>=0)!==front)continue;
c.globalAlpha=front?.92:.42;c.strokeStyle=front?col:col2;c.lineWidth=13*p.s;c.beginPath();c.moveTo(p.x,p.y);c.lineTo(q.x,q.y);c.stroke();
if(i%3===0){c.globalAlpha=front?.7:.25;c.fillStyle=col2;c.beginPath();c.moveTo(p.x,p.y-6*p.s);c.lineTo(p.x+3,p.y-13*p.s);c.lineTo(p.x+6*p.s,p.y-5*p.s);c.closePath();c.fill();}}
const h=pts[0],h2=pts[1];
if((h.d>=0)===front){const ang=Math.atan2(h.y-h2.y,h.x-h2.x);c.save();c.translate(h.x,h.y);c.rotate(ang);
c.globalAlpha=front?1:.5;c.fillStyle=col;c.beginPath();c.ellipse(0,0,17,10,0,0,7);c.fill();
c.beginPath();c.moveTo(12,-4);c.lineTo(24,-2);c.lineTo(24,3);c.lineTo(12,5);c.closePath();c.fill();
c.strokeStyle=col2;c.lineWidth=3;c.beginPath();c.moveTo(-4,-8);c.quadraticCurveTo(-14,-20,-2,-26);c.stroke();
c.beginPath();c.moveTo(4,-8);c.quadraticCurveTo(-4,-22,8,-27);c.stroke();
c.lineWidth=1.6;c.globalAlpha=front?.8:.35;c.beginPath();c.moveTo(22,0);c.quadraticCurveTo(34,5,42,3);c.stroke();
c.beginPath();c.moveTo(22,3);c.quadraticCurveTo(32,11,40,12);c.stroke();
c.fillStyle='#fff';c.beginPath();c.arc(8,-3,2.6,0,7);c.fill();
c.fillStyle=col2;for(let i=0;i<4;i++){c.beginPath();c.moveTo(-8-i*3,-6);c.lineTo(-14-i*4,-14-i*2);c.lineTo(-4-i*3,-8);c.closePath();c.fill();}
c.restore();}
c.restore();c.globalAlpha=1;c.globalCompositeOperation='source-over';c.shadowBlur=0;}
function coilSheet(col,col2){const k=col+'|'+col2;let sh=coilCache.get(k);if(sh)return sh;
const N=16,tw=190,th=240,cols=8;const back=mkCanvas(tw*cols,th*2),front=mkCanvas(tw*cols,th*2);
const bc=back.getContext('2d'),fc=front.getContext('2d');
for(let f=0;f<N;f++){const ph=f*(Math.PI*2/N),ox=(f%cols)*tw+95,oy=Math.floor(f/cols)*th+228;drawCoilFrame(bc,ox,oy,ph,col,col2,false);drawCoilFrame(fc,ox,oy,ph,col,col2,true);}
sh={back,front,tw,th,N,cols};if(coilCache.size>=3)coilCache.delete(coilCache.keys().next().value);coilCache.set(k,sh);return sh;}
function drawCoil(c,f,layer,pal,gy){const sh=coilSheet(pal.fx,pal.fx2);const idx=Math.floor(G.frame/8)%sh.N;
const sx=(idx%sh.cols)*sh.tw,sy=Math.floor(idx/sh.cols)*sh.th;const s=f.CH.scale*(f.pscale||1);
c.drawImage(layer==='front'?sh.front:sh.back,sx,sy,sh.tw,sh.th,f.x-95*s,gy+f.y-228*s,sh.tw*s,sh.th*s);}
function haloSprite(pal){const k=pal.fx;let h=haloCache.get(k);if(h)return h;
const ring=mkCanvas(220,220),rc=ring.getContext('2d');rc.translate(110,110);rc.globalCompositeOperation='lighter';
rc.strokeStyle=pal.fx;rc.lineWidth=2;rc.globalAlpha=.75;rc.beginPath();rc.arc(0,0,66,0,7);rc.stroke();rc.beginPath();rc.arc(0,0,42,0,7);rc.stroke();
for(let i=0;i<12;i++){const a=i*Math.PI/6;rc.beginPath();rc.moveTo(Math.cos(a)*60,Math.sin(a)*60);rc.lineTo(Math.cos(a)*72,Math.sin(a)*72);rc.stroke();}
rc.fillStyle=pal.fx2;rc.font='900 13px '+FONT;rc.textAlign='center';rc.textBaseline='middle';
for(let i=0;i<4;i++){const a=i*Math.PI/2;rc.fillText('龍',Math.cos(a)*54,Math.sin(a)*54);}
const pillar=mkCanvas(120,324),pc=pillar.getContext('2d');const pg=pc.createLinearGradient(0,0,0,324);
pg.addColorStop(0,'rgba(0,0,0,0)');pg.addColorStop(.55,pal.fx+'33');pg.addColorStop(1,pal.fx+'66');pc.fillStyle=pg;pc.fillRect(0,0,120,324);
h={ring,pillar};haloCache.set(k,h);return h;}
function drawHalo(c,f,gy){const h=haloSprite(f.pal),s=f.CH.scale*(f.pscale||1),cx=f.x,cy=gy+f.y-64*BATTLE_SCALE;
if(QUAL.level>0){c.globalCompositeOperation='lighter';c.globalAlpha=.4+.14*Math.sin(f.animT*.05);c.drawImage(h.pillar,cx-60*s,cy-250*s,120*s,314*s);c.globalAlpha=1;c.globalCompositeOperation='source-over';}
c.save();c.translate(cx,cy);c.rotate(f.animT*.006);c.scale(s,s);c.globalCompositeOperation='lighter';c.globalAlpha=.55;c.drawImage(h.ring,-110,-110);c.restore();c.globalAlpha=1;c.globalCompositeOperation='source-over';}
/* ================= state ================= */
const STATS=loadJSON('sf7_stats',{wins:0,maxCombo:0,points:0,throws:0,just:0,pjust:0,parry:0,routes:0,used:[],ach:{},tourWins:0,stages:[],bestWave:0,bestTA:0});
if(!isFinite(Number(STATS.points)))STATS.points=0;STATS.points=Math.max(0,Math.round(Number(STATS.points)||0));
const CFG=loadJSON('sf7_cfg',{sound:true,turbo:false,diff:1,mode:'single',qual:-1,p2pad:false,stage:-1,tourSize:8,skins:{},hudSkin:1});
if(CFG.diff>2)CFG.diff=2;if(!CFG.skins||typeof CFG.skins!=='object')CFG.skins={};
const QUAL={level:2,auto:CFG.qual<0,ms:16,hi:0,lo:0};
if(!QUAL.auto)QUAL.level=clamp(CFG.qual,0,2);
const G={screen:'title',demo:true,mode:CFG.mode,diff:CFG.diff,turbo:CFG.turbo,paused:false,guideOpen:false,storyOpen:false,
frame:0,px:1,round:1,wins:[0,0],timer:99,timerF:0,phase:'intro',phaseT:0,hitstop:0,slow:0,shakeT:0,shakeAmp:0,flash:0,flashColor:'#fff',
freeze:null,cinema:null,koWinner:0,f:[],projectiles:[],particles:[],announce:[],amb:[],marks:[],stageIdx:0,stageSel:CFG.stage,
combo:[{n:0,t:0,counter:false,dmg:0},{n:0,t:0,counter:false,dmg:0}],cam:{x:WORLD/2,z:1},matchMaxCombo:0,perfect:false,vsT:0,victoryShown:false,
counters:[0,0],lastHitSuper:[false,false],lastArch:'',teams:null,teamIdx:[0,0],gauntlet:null,bossUnlocked:false,victoryChar:0,
matchWinner:0,pendingRestore:null,watch:null,demoAIs:null,surv:null,ta:null,training:null,chaos:null,
mod:{grav:1,dmg:1,meter:1,just:1,scale:1,speed:1,vamp:0,dregen:1,hp:1,noproj:0,superstart:0,list:[]}};
G.bossUnlocked=!!STATS.ach.gauntlet;G.divineUnlocked=!!STATS.ach.divineunlock;
function justWindow(){return 12*(G.mod.just||1);}
/* ================= audio ================= */
const MUSIC={
title:{bpm:104,kick:[1,0,0,0,0,0,1,0,1,0,0,0,0,0,1,0],snare:[0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,1],hat:[0,1,0,1,0,1,0,1,0,1,0,1,0,1,1,1],cut:760,lg:.05,bg:.22,bass:[49,0,49,0,65.4,0,49,0,58.3,0,58.3,0,49,0,73.4,0],lead:[392,0,466.2,523.3,0,466.2,392,0,349.2,0,392,466.2,0,523.3,466.2,0],chord:[98,123.5,146.8]},
menu:{bpm:96,kick:[1,0,0,0,0,0,0,0,1,0,0,0,0,0,1,0],snare:[0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0],hat:[0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,0],cut:520,lg:.026,bg:.16,bass:[55,0,0,0,82.4,0,0,0,65.4,0,0,0,73.4,0,0,0],lead:[220,0,261.6,0,329.6,0,261.6,0,392,0,329.6,0,261.6,0,220,0],chord:[110,130.8,164.8]},
battle:{bpm:132,kick:[1,0,0,0,0,0,1,0,1,0,0,0,0,0,0,0],snare:[0,0,0,0,1,0,0,0,0,0,1,0,1,0,0,1],hat:[1,0,1,1,1,0,1,0,1,1,1,0,1,0,1,1],cut:900,lg:.05,bg:.24,bass:[55,55,0,55,0,82.4,0,55,65.4,0,65.4,0,73.4,0,49,0],lead:[440,0,523.3,0,659.3,0,523.3,587.3,0,440,0,392,0,523.3,0,0],chord:[110,130.8,164.8]},
tour:{bpm:140,kick:[1,0,0,1,0,0,1,0,1,0,0,0,1,0,0,0],snare:[0,0,0,0,1,0,0,1,0,0,1,0,1,0,1,0],hat:[1,1,1,0,1,1,1,0,1,1,1,0,1,1,1,1],cut:1050,lg:.055,bg:.26,bass:[55,0,55,82.4,0,55,0,65.4,73.4,0,73.4,0,82.4,0,98,0],lead:[440,523.3,659.3,0,587.3,523.3,440,0,392,440,523.3,0,659.3,0,587.3,0],chord:[110,164.8,220]},
boss:{bpm:148,kick:[1,0,0,1,0,1,0,0,1,0,0,1,0,1,0,0],snare:[0,0,0,0,1,0,0,0,0,0,1,0,1,0,1,1],hat:[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],cut:1300,lg:.06,bg:.28,bass:[49,49,58.3,49,73.4,49,65.4,58.3,49,49,58.3,49,82.4,73.4,65.4,58.3],lead:[392,466.2,523.3,0,622.3,523.3,466.2,0,392,0,349.2,392,466.2,0,523.3,0],chord:[98,116.5,146.8]},
final:{bpm:156,kick:[1,0,1,0,0,1,0,1,1,0,1,0,0,1,0,1],snare:[0,0,0,0,1,0,0,1,0,0,1,0,1,1,1,1],hat:[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],cut:1500,lg:.065,bg:.3,bass:[49,49,49,73.4,58.3,58.3,65.4,49,49,49,82.4,73.4,65.4,65.4,58.3,49],lead:[523.3,622.3,698.5,784,698.5,622.3,523.3,0,466.2,523.3,622.3,0,784,0,698.5,622.3],chord:[98,146.8,196]},
 surv:{bpm:144,kick:[1,0,0,1,0,0,1,0,1,0,0,1,0,0,1,0],snare:[0,0,0,0,1,0,0,0,0,0,1,0,1,0,0,1],hat:[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],cut:1200,lg:.058,bg:.27,bass:[55,55,65.4,55,73.4,65.4,58.3,55,49,49,58.3,49,65.4,58.3,55,49],lead:[440,523.3,0,659.3,587.3,0,523.3,440,392,0,440,523.3,0,587.3,523.3,0],chord:[110,146.8,174.6]},
 clash:{bpm:138,kick:[1,0,0,1,0,0,1,0,1,0,0,1,0,0,1,1],snare:[0,0,0,0,1,0,0,1,0,0,1,0,1,0,1,0],hat:[1,0,1,1,1,0,1,1,1,0,1,1,1,0,1,1],cut:1150,lg:.055,bg:.26,bass:[49,0,49,49,0,58.3,0,49,65.4,0,65.4,49,0,58.3,49,0],lead:[392,0,466.2,523.3,0,466.2,392,0,349.2,392,466.2,0,523.3,466.2,0,392],chord:[98,123.5,146.8]},
 blaze:{bpm:152,kick:[1,0,1,0,0,1,0,1,1,0,1,0,0,1,0,1],snare:[0,0,0,1,1,0,0,0,0,0,1,0,1,1,0,1],hat:[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],cut:1350,lg:.06,bg:.29,bass:[55,55,0,55,55,0,65.4,55,49,49,0,49,58.3,58.3,65.4,49],lead:[440,0,587.3,659.3,0,587.3,523.3,0,440,466.2,523.3,0,659.3,0,784,659.3],chord:[110,138.6,164.8]},
 thunder:{bpm:164,kick:[1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,1],snare:[0,0,0,0,1,0,0,1,0,0,0,0,1,0,1,1],hat:[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],cut:1500,lg:.062,bg:.3,bass:[41.2,41.2,41.2,61.7,41.2,41.2,55,41.2,49,49,49,73.4,49,49,65.4,49],lead:[523.3,0,622.3,659.3,0,587.3,523.3,0,466.2,523.3,622.3,0,698.5,0,784,0],chord:[82.4,123.5,164.8]},
 dread:{bpm:126,kick:[1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,1],snare:[0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0],hat:[0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1],cut:700,lg:.04,bg:.24,bass:[36.7,0,36.7,0,43.7,0,36.7,0,32.7,0,32.7,0,38.9,0,49,0],lead:[293.7,0,0,349.2,0,0,392,0,329.6,0,0,392,0,440,0,0],chord:[73.4,87.3,110]},
 victory:{bpm:118,kick:[1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0],snare:[0,0,0,0,1,0,0,0,0,0,0,0,1,0,1,0],hat:[0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,0],cut:1100,lg:.05,bg:.2,bass:[65.4,0,0,0,98,0,0,0,87.3,0,0,0,110,0,0,0],lead:[523.3,659.3,784,0,1046.5,0,784,0,659.3,0,523.3,0,784,0,0,0],chord:[130.8,164.8,196]},
 /* VER 14 新增 BGM：龙的传人（角色主题 / 主菜单可切换） */
 heir:{bpm:108,kick:[1,0,0,0,0,0,1,0,0,0,1,0,0,0,1,0],snare:[0,0,0,0,1,0,0,0,0,0,1,0,1,0,0,0],hat:[0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1],cut:1080,lg:.056,bg:.25,
  bass:[73.4,0,73.4,0,0,110,0,73.4,98,0,98,0,110,0,87.3,0],lead:[587.3,0,659.3,740,0,880,0,740,659.3,0,587.3,659.3,740,0,880,987.8],chord:[146.8,185,220]},
 /* VER 14 新增 BGM：赤龙战歌（许文磊出战 / 觉醒主题战斗曲） */
 dragon:{bpm:152,kick:[1,0,1,0,0,0,1,0,1,0,1,0,0,1,0,1],snare:[0,0,0,0,1,0,0,1,0,0,0,0,1,0,1,1],hat:[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],cut:1450,lg:.062,bg:.29,
  bass:[73.4,73.4,0,73.4,87.3,0,73.4,0,98,98,0,98,110,0,98,87.3],lead:[880,0,1046.5,880,784,0,880,698.5,784,0,880,1046.5,0,1174.7,1046.5,880],chord:[146.8,174.6,220]},
 /* VER 15 新增 BGM：龙皇·苍炎战歌（创世龙皇 许文磊 / dragonclaw 主题） */
 emperor:{bpm:150,kick:[1,0,0,1,0,0,1,0,1,0,0,1,0,0,1,0],snare:[0,0,0,0,1,0,0,1,0,0,0,0,1,0,1,1],hat:[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],cut:1400,lg:.064,bg:.3,
  bass:[49,49,49,73.4,49,58.3,65.4,49,49,49,82.4,73.4,65.4,58.3,49,73.4],lead:[587.3,698.5,784,880,0,784,698.5,587.3,659.3,0,784,880,933.3,880,784,0],chord:[146.8,174.6,220]},
 /* VER 15 新增 BGM：创世天临（真龙剑皇 / greatsword 主题） */
 genesis:{bpm:144,kick:[1,0,0,1,0,0,1,0,1,0,0,1,0,0,1,1],snare:[0,0,0,0,1,0,0,0,0,0,1,0,1,0,1,1],hat:[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],cut:1380,lg:.06,bg:.29,
  bass:[65.4,65.4,0,65.4,87.3,0,65.4,0,98,98,0,98,110,0,87.3,65.4],lead:[523.3,0,659.3,784,0,880,784,659.3,0,698.5,784,0,1046.5,0,880,784],chord:[130.8,164.8,196]},
 /* VER 15 新增 BGM：万象归一（神化·许文磊 / divine 主题） */
 divine:{bpm:158,kick:[1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,1],snare:[0,0,0,1,1,0,0,1,0,0,0,1,1,0,1,1],hat:[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],cut:1550,lg:.066,bg:.31,
  bass:[41.2,82.4,41.2,82.4,55,82.4,55,82.4,49,98,49,98,61.7,98,61.7,98],lead:[659.3,0,830.6,987.8,0,830.6,659.3,0,740,830.6,987.8,0,1318.5,0,987.8,830.6],chord:[164.8,207.7,246.9]},
 /* VER 15 新增 BGM：醉卧龙渊（醉龙 许文磊 / jadedragon 主题，带醉意的摇摆节奏） */
 jade:{bpm:128,kick:[1,0,0,0,0,1,0,0,1,0,0,1,0,0,0,0],snare:[0,0,0,0,1,0,0,0,0,0,0,1,0,0,1,0],hat:[0,1,0,1,0,1,1,0,0,1,0,1,0,1,1,1],cut:1050,lg:.058,bg:.27,
  bass:[55,0,55,65.4,0,73.4,0,55,65.4,0,65.4,73.4,0,55,0,0],lead:[440,0,523.3,587.3,659.3,0,784,0,880,0,784,659.3,587.3,0,523.3,440],chord:[110,146.8,164.8]},
 /* VER 15 新增 BGM：白虎啸风（许乐 / tigerfist 主题） */
 tiger:{bpm:146,kick:[1,0,0,1,0,0,1,0,1,0,0,1,0,1,0,0],snare:[0,0,0,0,1,0,0,1,0,0,1,0,1,0,1,0],hat:[1,0,1,1,1,0,1,1,1,0,1,1,1,0,1,1],cut:1320,lg:.062,bg:.29,
  bass:[41.2,41.2,0,41.2,49,0,41.2,0,55,55,0,55,61.7,0,55,49],lead:[392,466.2,587.3,0,622.3,587.3,466.2,0,523.3,0,587.3,622.3,784,0,622.3,587.3],chord:[82.4,123.5,164.8]},
 /* VER 15 新增 BGM：天穹序曲（主界面可切换的静谧新曲） */
 overture:{bpm:100,kick:[1,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0],snare:[0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0],hat:[0,1,0,1,0,1,0,1,0,1,0,1,0,1,1,1],cut:860,lg:.05,bg:.22,
  bass:[55,0,0,0,73.4,0,0,0,65.4,0,0,0,82.4,0,0,0],lead:[440,0,523.3,659.3,0,587.3,523.3,0,440,0,392,440,0,523.3,587.3,0],chord:[110,138.6,164.8]},
 /* VER 16 新增 BGM：天可汗·万国来朝（天可汗-李世民 / tiance 主题，编钟鼓乐与胡笳齐鸣） */
 tiance:{bpm:142,kick:[1,0,1,0,0,0,1,0,1,0,1,0,0,1,0,1],snare:[0,0,0,0,1,0,0,1,0,0,0,0,1,0,1,1],hat:[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],cut:1400,lg:.062,bg:.3,
  bass:[61.7,61.7,0,61.7,73.4,0,61.7,0,82.4,82.4,0,82.4,92.5,0,82.4,73.4],lead:[616.9,0,739.9,830.6,0,739.9,616.9,0,659.3,739.9,830.6,0,987.8,0,830.6,739.9],chord:[123.5,164.8,207.7]}};
const BATTLE_TRACKS=['battle','clash','blaze','thunder','dread','dragon','emperor','genesis','divine','jade','tiger','tiance'];
const AU={ctx:null,on:CFG.sound,master:null,sfxG:null,musG:null,noiseBuf:null,intensity:'menu',nextNote:0,step:0,energy:0,last:{},
unlock(){if(this.ctx){if(this.ctx.state==='suspended')this.ctx.resume();return;}
try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;const ctx=this.ctx=new AC();
this.master=ctx.createGain();this.master.gain.value=this.on?.85:0;
const comp=ctx.createDynamicsCompressor();comp.threshold.value=-15;comp.knee.value=24;comp.ratio.value=6;comp.attack.value=.003;comp.release.value=.2;
this.master.connect(comp);comp.connect(ctx.destination);
this.sfxG=ctx.createGain();this.sfxG.gain.value=1;this.sfxG.connect(this.master);
this.musG=ctx.createGain();this.musG.gain.value=.24;this.musG.connect(this.master);
const len=Math.floor(ctx.sampleRate*1.2),ir=ctx.createBuffer(2,len,ctx.sampleRate);
for(let ch=0;ch<2;ch++){const d=ir.getChannelData(ch);for(let i=0;i<len;i++){const t=i/len;d[i]=(Math.random()*2-1)*Math.pow(1-t,2.6)*(1-t*.2);}}
this.rev=ctx.createConvolver();this.rev.buffer=ir;this.revG=ctx.createGain();this.revG.gain.value=.3;this.rev.connect(this.revG);this.revG.connect(this.master);
this.send=ctx.createGain();this.send.gain.value=.17;this.sfxG.connect(this.send);this.send.connect(this.rev);
const nl=ctx.sampleRate;this.noiseBuf=ctx.createBuffer(1,nl,ctx.sampleRate);const nd=this.noiseBuf.getChannelData(0);for(let i=0;i<nl;i++)nd[i]=Math.random()*2-1;
this.nextNote=ctx.currentTime+.08;this.step=0;setInterval(()=>this.schedule(),100);}catch(e){}},
setOn(v){this.on=v;CFG.sound=v;saveJSON('sf7_cfg',CFG);if(this.ctx)this.master.gain.setTargetAtTime(v?.85:0,this.ctx.currentTime,.03);updateSoundLabels();},
duck(v){if(this.ctx)this.musG.gain.setTargetAtTime(v?.06:.24,this.ctx.currentTime,.15);},
 setIntensity(n){if(n==='battle')n=BATTLE_TRACKS[(this.trackIdx||0)%BATTLE_TRACKS.length];if(this.intensity===n)return;this.intensity=n;this.step=0;if(this.ctx)this.nextNote=Math.max(this.nextNote,this.ctx.currentTime+.05);},
setEnergy(v){this.energy=clamp(v,0,1);},
tone(f0,f1,dur,type,vol,when){if(!this.ctx||!this.on)return;const t=when||this.ctx.currentTime;const o=this.ctx.createOscillator(),g=this.ctx.createGain();o.type=type;
o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);
g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(this.sfxG);o.start(t);o.stop(t+dur+.02);},
noise(dur,vol,f0,f1,q,when,type){if(!this.ctx||!this.on)return;const t=when||this.ctx.currentTime;const s=this.ctx.createBufferSource();s.buffer=this.noiseBuf;s.loop=true;
const f=this.ctx.createBiquadFilter();f.type=type||'bandpass';f.Q.value=q||1;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(Math.max(40,f1||f0),t+dur);
const g=this.ctx.createGain();g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(f);f.connect(g);g.connect(this.sfxG);s.start(t);s.stop(t+dur+.02);},
thump(f0,f1,dur,vol,when){if(!this.ctx||!this.on)return;const t=when||this.ctx.currentTime;const o=this.ctx.createOscillator(),g=this.ctx.createGain();o.type='sine';
o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(18,f1),t+dur);
g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(this.sfxG);o.start(t);o.stop(t+dur+.02);},
crack(vol,f,when){this.noise(.035,vol,f,f*.5,1.2,when,'highpass');},
sfx(n){if(!this.ctx||!this.on)return;const now=this.ctx.currentTime,prev=this.last[n]||0;if(now-prev<.022)return;this.last[n]=now;const t=now,v=rnd(.94,1.07);
switch(n){
case 'hover':this.tone(880,880,.04,'square',.03);break;
case 'select':this.tone(660,690,.06,'square',.09);break;
case 'confirm':this.tone(520,780,.09,'square',.12);this.tone(780,1040,.1,'square',.09,t+.07);break;
case 'deny':this.tone(220,130,.14,'sawtooth',.1);this.noise(.08,.06,400,180,1);break;
case 'whoosh':this.noise(.1,.1,500,1700,1.5);break;
case 'swingH':this.noise(.17,.15,300,2400,2);this.thump(120,60,.1,.08);break;
case 'jump':this.noise(.09,.06,700,1800,1);this.tone(300,520,.09,'sine',.05);break;
case 'dash':this.noise(.14,.12,400,2400,2);this.thump(150,70,.09,.1);break;
case 'hitL':this.crack(.2,4200*v);this.noise(.06,.2,2200*v,700,1);this.tone(280*v,130,.06,'square',.15);this.thump(150,60,.07,.16);break;
case 'hitM':this.crack(.26,3400*v);this.noise(.1,.28,1500*v,340,1);this.tone(210*v,80,.1,'square',.2);this.thump(130,44,.14,.32);break;
case 'hitH':this.crack(.34,2800*v);this.noise(.19,.36,1100*v,170,1);this.tone(170*v,44,.19,'square',.26);this.thump(115,30,.26,.46);this.noise(.06,.18,4600,2200,3,t+.02);this.tone(760,300,.1,'triangle',.08,t+.01);break;
case 'block':this.tone(880,260,.08,'triangle',.15);this.noise(.07,.13,3200,1200,3);this.tone(1500,900,.05,'square',.06);break;
case 'just':this.tone(1560,2100,.1,'sine',.17);this.tone(2100,2800,.14,'sine',.11,t+.05);this.noise(.1,.13,5200,3000,5);this.thump(180,90,.1,.14);break;
case 'pjust':this.tone(1760,2640,.14,'sine',.2);this.tone(2640,3520,.2,'sine',.13,t+.06);this.noise(.16,.16,6000,3200,6);this.thump(200,80,.16,.2);break;
case 'parry':this.tone(1200,1800,.09,'triangle',.18);this.noise(.09,.16,4200,1800,4);this.thump(240,90,.12,.2);this.tone(900,1400,.12,'sine',.1,t+.05);break;
case 'route':this.tone(880,1320,.1,'square',.12);this.tone(1320,1760,.14,'square',.1,t+.07);break;
case 'beat':this.tone(1500,1500,.03,'sine',.05);break;
case 'crush':this.noise(.28,.32,900,140,1);this.tone(320,55,.32,'sawtooth',.24);this.thump(90,26,.4,.42);break;
case 'counter':this.tone(1250,1250,.07,'sine',.17);this.tone(1680,1680,.11,'sine',.14,t+.06);this.crack(.16,5000);break;
case 'charge':this.noise(.22,.1,300,1500,2);this.tone(150,340,.2,'sawtooth',.08);break;
case 'fire':this.noise(.26,.19,1200,300,1);this.tone(330,90,.26,'sawtooth',.14);this.thump(120,50,.16,.2);break;
case 'exfire':this.noise(.32,.24,1700,240,1);this.tone(430,80,.32,'sawtooth',.17);this.tone(210,58,.34,'square',.1);this.thump(110,34,.3,.34);break;
case 'gun':this.crack(.3,5200);this.noise(.08,.26,3500,500,1);this.tone(950,150,.07,'square',.18);this.thump(150,50,.08,.2);break;
case 'rail':this.tone(1800,420,.22,'sawtooth',.16);this.noise(.2,.2,3600,900,3);this.thump(160,50,.16,.24);break;
case 'ink':this.noise(.22,.16,900,260,1.4);this.tone(420,140,.2,'triangle',.1);break;
case 'drum':this.thump(150,44,.3,.44);this.noise(.12,.2,1400,300,1);break;
case 'vine':this.noise(.18,.14,2200,600,2);this.tone(600,220,.16,'triangle',.09);break;
case 'glass':this.tone(2400,3400,.1,'sine',.12);this.crack(.18,6400);this.tone(3200,1800,.12,'sine',.07,t+.04);break;
case 'bell':this.tone(1320,1320,.4,'sine',.14);this.tone(1980,1980,.32,'sine',.07,t+.02);break;
case 'slash':this.noise(.15,.22,2900,900,3);this.tone(1900,600,.11,'sawtooth',.08);this.crack(.14,6000);break;
case 'ice':this.tone(1900,2700,.13,'sine',.11);this.noise(.15,.16,5200,2400,4);this.tone(2600,3400,.1,'sine',.06,t+.05);break;
case 'clash':this.tone(1000,300,.13,'triangle',.16);this.noise(.11,.16,2600,800,2);this.crack(.2,5200);break;
case 'impact':this.tone(72,44,.32,'sawtooth',.3);this.noise(.22,.28,620,120,1);this.thump(95,26,.4,.5);break;
case 'quake':this.tone(62,26,.5,'sine',.46);this.noise(.4,.3,320,55,1);this.thump(80,22,.55,.55);this.crack(.2,2200);break;
case 'armor':this.tone(520,300,.1,'triangle',.16);this.noise(.08,.14,2300,900,4);break;
case 'grab':this.noise(.1,.16,900,400,1);this.tone(300,180,.1,'square',.1);break;
case 'slam':this.tone(125,33,.32,'sine',.44);this.noise(.24,.34,520,100,1);this.thump(85,24,.42,.5);break;
case 'super':this.tone(100,950,.5,'sawtooth',.2);this.noise(.55,.17,400,3200,1);this.tone(60,48,.55,'sine',.26);this.thump(70,26,.7,.4);break;
case 'roar':this.tone(92,44,.95,'sawtooth',.33);this.tone(142,58,.85,'square',.18,t+.05);this.noise(.9,.22,260,85,1);this.thump(60,22,1.1,.5);break;
case 'swordthrow':this.noise(.3,.22,1200,3800,2);this.tone(520,1500,.26,'sawtooth',.1);break;
case 'meteorfall':this.noise(.42,.2,2400,280,1);this.tone(820,110,.42,'sawtooth',.14);this.thump(90,30,.4,.3);break;
case 'warn':this.tone(1400,1400,.06,'square',.07);this.tone(1400,1400,.06,'square',.07,t+.1);break;
case 'ko':this.tone(170,30,.85,'sine',.5);this.noise(.7,.42,820,70,1);this.tone(120,38,.55,'sawtooth',.2,t+.1);this.thump(70,20,1.2,.6);this.sfx('cheer');break;
case 'cheer':{const s2=this.ctx.createBufferSource();s2.buffer=this.noiseBuf;s2.loop=true;const f=this.ctx.createBiquadFilter();f.type='bandpass';f.frequency.value=1100;f.Q.value=.7;
const g=this.ctx.createGain();g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(.13,t+.25);g.gain.exponentialRampToValueAtTime(.001,t+1.5);
s2.connect(f);f.connect(g);g.connect(this.sfxG);s2.start(t);s2.stop(t+1.6);break;}
case 'burnout':this.tone(420,85,.42,'sawtooth',.18);this.noise(.3,.1,900,200,1);break;
case 'recover':this.tone(400,950,.22,'sine',.12);break;
case 'ready':this.tone(1040,1560,.18,'sine',.12);this.tone(1560,2080,.2,'sine',.08,t+.1);break;
case 'round':this.tone(220,220,.28,'sawtooth',.14);this.tone(330,330,.28,'sawtooth',.11);this.tone(440,440,.3,'sawtooth',.09);this.thump(90,40,.3,.24);break;
case 'fight':this.tone(440,440,.16,'sawtooth',.18);this.tone(660,660,.2,'sawtooth',.14,t+.05);this.tone(880,880,.26,'square',.1,t+.1);this.thump(110,40,.35,.3);break;
case 'tick':this.tone(1100,1100,.05,'square',.07);break;
case 'ach':[784,988,1175,1568].forEach((f,i)=>this.tone(f,f,.18,'sine',.11,t+i*.09));break;
case 'win':[523,659,784,1046].forEach((f,i)=>this.tone(f,f,.22,'square',.12,t+i*.12));this.sfx('cheer');break;
case 'champ':[523,659,784,1046,1318].forEach((f,i)=>{this.tone(f,f,.3,'square',.13,t+i*.13);this.tone(f*2,f*2,.3,'sine',.05,t+i*.13);});this.sfx('cheer');break;
case 'lose':this.tone(330,165,.5,'sawtooth',.14);this.tone(220,110,.6,'sawtooth',.12,t+.25);break;
case 'advance':[659,880,1046].forEach((f,i)=>this.tone(f,f,.16,'triangle',.1,t+i*.08));break;
case 'eliminate':this.tone(300,120,.4,'sawtooth',.14);this.tone(180,70,.5,'sine',.14,t+.12);break;
case 'bracket':this.tone(880,1320,.08,'triangle',.07);break;
case 'dive':this.noise(.2,.16,1800,400,1.4);this.tone(700,180,.2,'sawtooth',.1);break;
case 'pop':this.noise(.15,.09,1500,400,1);this.tone(600,200,.12,'sine',.06);break;
case 'wlgong':this.tone(146.8,73.4,.9,'sine',.3);this.tone(220,110,.75,'triangle',.14,t+.02);this.tone(293.6,146.8,.6,'sine',.08,t+.04);this.noise(.5,.12,900,260,1.2);this.thump(80,26,.8,.4);break;
case 'wlclaw':this.noise(.12,.2,3600,1100,3);this.tone(2300,720,.1,'sawtooth',.07);this.crack(.14,6200);break;}},
mKick(t,g){const o=this.ctx.createOscillator(),gn=this.ctx.createGain();o.type='sine';o.frequency.setValueAtTime(170,t);o.frequency.exponentialRampToValueAtTime(38,t+.1);
gn.gain.setValueAtTime(0,t);gn.gain.linearRampToValueAtTime(g,t+.004);gn.gain.exponentialRampToValueAtTime(.001,t+.16);o.connect(gn);gn.connect(this.musG);o.start(t);o.stop(t+.18);this.mNoise(t,.055,.02,3000,1200,'highpass');},
mNoise(t,g,dur,f0,f1,type,q){const s2=this.ctx.createBufferSource();s2.buffer=this.noiseBuf;s2.loop=true;const f=this.ctx.createBiquadFilter();f.type=type||'bandpass';f.Q.value=q||1;
f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(Math.max(60,f1||f0),t+dur);const gn=this.ctx.createGain();gn.gain.setValueAtTime(g,t);gn.gain.exponentialRampToValueAtTime(.001,t+dur);
s2.connect(f);f.connect(gn);gn.connect(this.musG);s2.start(t);s2.stop(t+dur+.02);},
mBass(t,f,dur,g,cut){const o=this.ctx.createOscillator(),o2=this.ctx.createOscillator(),gn=this.ctx.createGain(),fl=this.ctx.createBiquadFilter();
o.type='sawtooth';o2.type='square';o.frequency.value=f;o2.frequency.value=f*.5;fl.type='lowpass';fl.frequency.setValueAtTime(cut*1.6,t);fl.frequency.exponentialRampToValueAtTime(cut*.6,t+dur);fl.Q.value=6;
gn.gain.setValueAtTime(0,t);gn.gain.linearRampToValueAtTime(g,t+.008);gn.gain.exponentialRampToValueAtTime(.001,t+dur);
o.connect(fl);o2.connect(fl);fl.connect(gn);gn.connect(this.musG);o.start(t);o2.start(t);o.stop(t+dur+.02);o2.stop(t+dur+.02);},
mLead(t,f,dur,g,type){const o=this.ctx.createOscillator(),gn=this.ctx.createGain(),fl=this.ctx.createBiquadFilter();o.type=type||'square';o.frequency.value=f;fl.type='lowpass';fl.frequency.value=3200;
gn.gain.setValueAtTime(0,t);gn.gain.linearRampToValueAtTime(g,t+.01);gn.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(fl);fl.connect(gn);gn.connect(this.musG);o.start(t);o.stop(t+dur+.02);
const o2=this.ctx.createOscillator(),g2=this.ctx.createGain();o2.type='triangle';o2.frequency.value=f*2;g2.gain.setValueAtTime(0,t+.09);g2.gain.linearRampToValueAtTime(g*.34,t+.1);g2.gain.exponentialRampToValueAtTime(.001,t+dur+.12);
o2.connect(g2);g2.connect(this.musG);o2.start(t+.09);o2.stop(t+dur+.14);},
schedule(){if(!this.ctx)return;const M0=this.intensity,P=MUSIC[M0]||MUSIC.menu,stepDur=60/P.bpm/4,e=this.energy,battle=(M0!=='menu'&&M0!=='title'&&M0!=='overture');
if(this.nextNote<this.ctx.currentTime-.4)this.nextNote=this.ctx.currentTime+.05;
while(this.nextNote<this.ctx.currentTime+.3){const s=this.step,t=this.nextNote,i=s%16,bar=Math.floor(s/16);
if(this.on){
if(P.kick[i])this.mKick(t,(battle?.52:.34)*(1+e*.12));
if(P.snare[i]){this.mNoise(t,battle?.2:.11,.13,1900,700,'bandpass',1.1);const o=this.ctx.createOscillator(),g=this.ctx.createGain();o.type='triangle';o.frequency.setValueAtTime(210,t);o.frequency.exponentialRampToValueAtTime(140,t+.08);g.gain.setValueAtTime(battle?.14:.07,t);g.gain.exponentialRampToValueAtTime(.001,t+.1);o.connect(g);g.connect(this.musG);o.start(t);o.stop(t+.12);}
if(P.hat[i])this.mNoise(t,(battle?.07:.04)*(1+e*.5),i%4===2?.1:.032,9000,7000,'highpass');
if(battle&&i===0&&bar%4===0)this.mNoise(t,.13,.7,7000,2200,'highpass');
if(battle&&bar%8===7&&i>=12)this.mNoise(t,.13,.12,900+i*120,300,'bandpass',1.4);
const bf=P.bass[i];if(bf)this.mBass(t,bf,stepDur*(P.bass[(i+1)%16]?1.1:2.1),P.bg*(1+e*.15),P.cut*(1+e*.35));
 if(battle){const lf=P.lead[i];if(lf)this.mLead(t,lf*(bar%4===3?1.5:1),stepDur*1.6,P.lg*(1+e*.7),['boss','final','dread','thunder','clash','dragon','emperor','genesis','divine','jade','tiger','tiance'].includes(M0)?'sawtooth':'square');}
else if(i%4===0&&P.lead[i])this.mLead(t,P.lead[i]*.5,stepDur*3,P.lg,'triangle');
if(i===0&&bar%2===0){P.chord.forEach(fr=>{const o=this.ctx.createOscillator(),g=this.ctx.createGain(),f=this.ctx.createBiquadFilter();o.type='sawtooth';o.frequency.value=fr;o.detune.value=rnd(-9,9);f.type='lowpass';f.frequency.value=battle?900:640;
g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(battle?.055:.05,t+.35);g.gain.linearRampToValueAtTime(.001,t+stepDur*30);o.connect(f);f.connect(g);g.connect(this.musG);o.start(t);o.stop(t+stepDur*32);});}}
this.nextNote+=stepDur;this.step++;}}};
/* ================= input（Q/E 已移除） ================= */
const KEYMAP1={KeyA:'left',KeyD:'right',KeyW:'up',KeyS:'down',KeyJ:'lp',KeyK:'mk',KeyL:'hk',KeyU:'proj',KeyI:'ex',KeyO:'impact',KeyP:'super'};
const ARROWS={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down'};
const KEYMAP2={Digit1:'lp',Digit2:'mk',Digit3:'hk',Digit4:'proj',Digit5:'ex',Digit6:'impact',Digit7:'super',Numpad1:'lp',Numpad2:'mk',Numpad3:'hk'};
const PAD2ROW={Numpad4:'proj',Numpad5:'ex',Numpad6:'impact',Numpad7:'super'};
const PAD2FULL={Numpad8:'up',Numpad4:'left',Numpad5:'down',Numpad6:'right',Numpad7:'proj',Numpad9:'ex',NumpadAdd:'impact',NumpadEnter:'super'};
const BLOCK_KEYS=['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Space','Slash','F11','Tab','NumpadAdd','NumpadEnter','NumpadDecimal'];
const IN={down:new Set(),press:[],kd(c){return this.down.has(c);},clearAll(){this.down.clear();this.press.length=0;},
init(){addEventListener('keydown',e=>{AU.unlock();if(BLOCK_KEYS.includes(e.code))e.preventDefault();
if(e.code==='F11'){if(!e.repeat)toggleFullscreen();return;}
if(!e.repeat){this.press.push(e.code);handleUIKey(e);}this.down.add(e.code);},{passive:false});
addEventListener('keyup',e=>{if(BLOCK_KEYS.includes(e.code))e.preventDefault();this.down.delete(e.code);},{passive:false});
addEventListener('blur',()=>{this.clearAll();autoPause();});
document.addEventListener('visibilitychange',()=>{if(document.hidden){this.clearAll();autoPause();}});
addEventListener('pointerdown',()=>AU.unlock(),{passive:true});
addEventListener('contextmenu',e=>{if(G.screen==='fight')e.preventDefault();});}};
function p2map(){return CFG.p2pad?PAD2FULL:PAD2ROW;}
function buildCtrls(){const solo=G.mode!=='versus';
const c1={left:false,right:false,up:false,down:false,guard:false,run:false,e:{}};
const c2={left:false,right:false,up:false,down:false,guard:false,run:false,e:{}};
const pm=p2map();
for(const code of IN.down){const a=KEYMAP1[code];if(a)c1[a]=true;const ar=ARROWS[code];
if(solo){if(ar)c1[ar]=true;}else{if(ar)c2[ar]=true;const b=KEYMAP2[code];if(b)c2[b]=true;const c=pm[code];if(c)c2[c]=true;}}
for(const code of IN.press){const a=KEYMAP1[code];if(a)c1.e[a]=true;const ar=ARROWS[code];
if(solo){if(ar)c1.e[ar]=true;}else{if(ar)c2.e[ar]=true;const b=KEYMAP2[code];if(b)c2.e[b]=true;const c=pm[code];if(c)c2.e[c]=true;}}
IN.press.length=0;return [c1,c2];}
let lastFsExit=-9999;
function fsElement(){return document.fullscreenElement||document.webkitFullscreenElement||null;}
function toggleFullscreen(){const el=document.documentElement;
try{if(fsElement()){const ex=document.exitFullscreen||document.webkitExitFullscreen;if(ex){const p=ex.call(document);if(p&&p.catch)p.catch(()=>{});}}
else{const rq=el.requestFullscreen||el.webkitRequestFullscreen;if(rq){const p=rq.call(el,{navigationUI:'hide'});if(p&&p.catch)p.catch(()=>{});}else sysToast('此浏览器不支持全屏','请使用浏览器菜单的全屏功能');}}catch(e){}
setTimeout(resize,120);setTimeout(resize,420);}
function onFsChange(){if(!fsElement())lastFsExit=performance.now();const b=$('btnFull');if(b)b.innerHTML=fsElement()?'⛶ 退出全屏 <em>F11</em>':'⛶ 全屏 <em>F11</em>';resize();}
/* ================= poses & moves ================= */
const POSES={
idle:[-52,0,.08,-10,-72,18,-80,-13,0,15,0,0,0],crouch:[-30,0,.22,-8,-52,18,-56,-16,0,18,0,0,0],
jump:[-58,0,.10,-16,-80,20,-88,-10,-22,16,-16,0,0],fall:[-56,0,.02,-14,-84,18,-90,-12,-12,14,-6,0,0],
jab:[-52,0,.30,-14,-72,48,-82,-14,0,18,0,0,0],jabW:[-52,0,.12,-12,-74,6,-78,-13,0,15,0,0,0],
jab2:[-52,0,.34,-16,-70,52,-86,-12,0,18,0,0,0],jab2W:[-52,0,.16,-14,-72,14,-80,-13,0,15,0,0,0],
frontkick:[-56,0,-.12,-18,-84,10,-70,-10,0,50,-58,0,0],frontkickW:[-52,0,.05,-12,-76,14,-78,-12,0,10,-30,0,0],
step:[-54,0,-.06,-18,-80,16,-74,-12,0,46,-40,0,0],stepW:[-50,0,.10,-12,-74,18,-78,-12,0,14,-24,0,0],
roundhouse:[-58,0,-.28,-24,-64,6,-88,-8,0,52,-84,0,0],roundhouseW:[-52,0,-.10,-16,-70,12,-84,-14,0,8,-20,0,0],
cjab:[-30,0,.30,-10,-52,42,-54,-16,0,18,0,0,0],ckick:[-30,0,.18,-10,-54,14,-56,-14,0,44,-8,0,0],ckickW:[-30,0,.24,-8,-52,16,-56,-16,0,12,-14,0,0],
sweep:[-26,0,.35,-16,-40,12,-46,-14,0,52,-4,0,0],sweepW:[-30,0,.30,-12,-46,10,-50,-16,0,10,-8,0,0],
airkick:[-58,0,.25,-18,-86,14,-72,-12,-26,42,-34,0,0],airkickW:[-58,0,.12,-16,-82,16,-80,-10,-24,12,-20,0,0],
hadouken:[-50,0,.24,36,-74,42,-70,-18,0,20,0,0,0],hadoukenW:[-52,0,-.06,-24,-64,-18,-58,-16,0,14,0,0,0],
slash:[-50,0,.34,-18,-68,52,-64,-18,0,24,0,0,0],slashW:[-52,0,-.12,-14,-88,10,-96,-16,0,12,0,0,0],
overhead:[-50,0,.36,-18,-58,46,-30,-18,0,24,0,0,0],overheadW:[-54,0,-.14,-12,-96,14,-112,-16,0,12,0,0,0],
shoot:[-52,0,.14,-12,-74,44,-80,-16,0,16,0,0,0],shootW:[-52,0,.06,-12,-74,20,-78,-14,0,14,0,0,0],
impact:[-50,0,.50,-26,-60,24,-88,-20,0,26,0,0,0],impactW:[-52,0,-.15,-20,-70,-6,-76,-18,0,12,0,0,0],
quake:[-28,0,.42,20,-20,26,-16,-18,0,20,0,0,0],quakeW:[-54,0,-.10,-16,-100,14,-104,-16,0,14,0,0,0],
rise:[-56,0,-.18,-16,-60,20,-116,-12,0,14,-4,0,0],riseW:[-32,0,.30,-14,-40,16,-44,-16,0,18,0,0,0],
reach:[-52,0,.20,30,-78,36,-70,-14,0,18,0,0,0],slam:[-40,0,.45,26,-34,32,-28,-16,0,20,0,0,0],
hitHigh:[-50,0,-.30,-20,-60,8,-66,-16,0,10,0,-4,0],hitLow:[-40,0,-.20,-14,-50,10,-56,-14,0,12,0,-3,0],
hitAir:[-56,0,-.50,-24,-70,0,-84,-16,-14,6,-2,-4,0],block:[-52,0,-.04,-2,-84,14,-72,-14,0,12,0,0,0],
parry:[-50,0,-.10,10,-88,26,-64,-16,0,14,0,0,0],parryW:[-52,0,-.06,-6,-82,10,-76,-14,0,12,0,0,0],
blockCrouch:[-30,0,.10,-2,-60,14,-50,-16,0,18,0,0,0],down:[-10,-7,-1.53,-22,-10,-6,-9,20,-2,36,-4,0,0],
win:[-54,0,-.06,-14,-118,16,-120,-13,0,15,0,0,0],intro:[-52,0,.15,6,-76,14,-78,-13,0,15,0,0,0],
superW:[-36,0,.10,-26,-46,-20,-40,-18,0,16,0,0,0],superRush:[-50,0,.40,-20,-66,56,-80,-20,0,24,0,0,0],
dash:[-48,0,.45,-22,-64,18,-74,-22,0,26,-6,0,0],backdash:[-54,0,-.25,-14,-78,16,-84,-18,-8,10,-4,0,0]};
function lerpPose(a,b,t){const o=[];for(let i=0;i<13;i++)o[i]=a[i]+(b[i]-a[i])*t;return o;}
function breath(p,a){const o=p.slice();o[0]+=a*.5;o[4]+=a;o[6]+=a;return o;}
const MOVES={
lp:{chain:1,startup:4,active:3,recovery:8,total:15,dmg:40,hs:14,bs:9,push:2.5,level:'mid',box:[18,60,-90,-70],pose:'jab',hitstop:5,shake:2,sfx:'hitL'},
lp2:{chain:1.5,startup:4,active:3,recovery:10,total:17,dmg:34,hs:16,bs:10,push:2,level:'mid',box:[18,64,-88,-66],pose:'jab2',hitstop:5,shake:3,sfx:'hitL'},
mk:{chain:2,startup:7,active:4,recovery:12,total:23,dmg:68,hs:18,bs:12,push:4.5,level:'mid',box:[22,74,-72,-44],pose:'frontkick',hitstop:7,shake:4,sfx:'hitM'},
step:{chain:2.5,startup:7,active:4,recovery:14,total:25,dmg:62,hs:20,bs:13,push:5,level:'mid',box:[20,80,-76,-42],pose:'step',lunge:[2,12,8],hitstop:7,shake:4,sfx:'hitM'},
hk:{chain:3,startup:11,active:4,recovery:18,total:33,dmg:104,hs:24,bs:16,push:8,level:'mid',box:[24,80,-98,-60],pose:'roundhouse',hitstop:11,shake:7,sfx:'hitH'},
clp:{chain:1,crouch:true,startup:4,active:3,recovery:8,total:15,dmg:35,hs:13,bs:9,push:2,level:'mid',box:[16,56,-60,-42],pose:'cjab',hitstop:5,shake:2,sfx:'hitL'},
cmk:{chain:2,crouch:true,startup:6,active:4,recovery:11,total:21,dmg:58,hs:17,bs:11,push:4,level:'low',box:[20,66,-20,-2],pose:'ckick',hitstop:7,shake:4,sfx:'hitM'},
chk:{chain:3,crouch:true,startup:9,active:4,recovery:20,total:33,dmg:88,hs:26,bs:14,push:6,level:'low',box:[22,80,-16,0],pose:'sweep',knockdown:true,hitstop:10,shake:6,sfx:'hitH'},
aj:{air:true,chain:0,startup:5,active:8,recovery:40,total:53,dmg:58,hs:18,bs:11,push:3.5,level:'high',box:[14,60,-56,-20],pose:'airkick',hitstop:6,shake:3,sfx:'hitM'},
ak:{air:true,chain:0,startup:7,active:8,recovery:40,total:55,dmg:76,hs:21,bs:13,push:5,level:'high',box:[14,62,-58,-20],pose:'airkick',hitstop:8,shake:5,sfx:'hitM'},
al:{air:true,chain:0,startup:9,active:8,recovery:40,total:57,dmg:94,hs:24,bs:15,push:7,level:'high',box:[14,64,-60,-18],pose:'airkick',hitstop:10,shake:7,sfx:'hitH'},
proj:{chain:4,special:true,startup:14,active:0,recovery:22,total:36,spawn:14,pose:'hadouken'},
ex:{chain:4,special:true,ex:true,cost:200,startup:12,active:0,recovery:20,total:32,spawn:12,pose:'hadouken'},
impact:{special:true,cost:100,chain:3.5,startup:13,active:5,recovery:22,total:40,dmg:112,hs:32,bs:14,push:10,level:'mid',box:[16,68,-94,-46],pose:'impact',armor:[3,24],lunge:[5,24,12],guardcrush:true,knockdown:true,hitstop:12,shake:9,sfx:'hitH'},
parry:{chain:0,cost:50,startup:3,active:0,recovery:24,total:27,pose:'parry',parry:[3,13],riposte:80},
throw:{throw:true,chain:0,startup:5,active:0,recovery:20,total:25,pose:'reach',range:70},
dashlp:{chain:1.5,startup:5,active:4,recovery:12,total:21,dmg:46,hs:17,bs:11,push:3,level:'mid',box:[16,70,-88,-62],pose:'jab2',lunge:[1,12,9],hitstop:6,shake:3,sfx:'hitL'},
dashatk:{chain:3,startup:8,active:5,recovery:19,total:32,dmg:88,hs:22,bs:15,push:9,level:'mid',box:[14,86,-92,-40],pose:'impact',lunge:[1,15,9],hitstop:9,shake:6,sfx:'hitH'},
slide:{chain:2,startup:7,active:5,recovery:16,total:28,dmg:62,hs:19,bs:12,push:6,level:'low',box:[16,80,-26,-2],pose:'sweep',lunge:[1,14,8],hitstop:7,shake:4,sfx:'hitM'},
super:{super:true,special:true,chain:5,startup:14,active:6,recovery:34,total:54,dmg:0,hs:0,bs:16,push:10,level:'mid',box:[10,66,-98,-38],pose:'superRush',lunge:[10,26,11],chip:30}};
const EMPTY={left:false,right:false,up:false,down:false,guard:false,run:false,e:{}};
const MVT=[];
function mvTable(ch){return MVT[ch]||(MVT[ch]=buildMoveTable(ch));}
function buildMoveTable(ch){const C=CHARS[ch],T={};
for(const k in MOVES)T[k]=Object.assign({},MOVES[k]);
const pw=1+(C.stats[0]-3.5)*.055,sp=1-(C.stats[1]-3.5)*.04;
const tune=m=>{if(m.dmg)m.dmg=Math.round(m.dmg*pw);m.startup=Math.max(3,Math.round(m.startup*sp));m.recovery=Math.max(4,Math.round(m.recovery*sp));};
['lp','lp2','mk','step','hk','clp','cmk','chk','aj','ak','al','dashlp','dashatk','slide'].forEach(k=>tune(T[k]));
T.hk.pose=C.heavyPose||'roundhouse';
const w=C.weapon;
 const projPose=(w==='sword'||w==='fan'||w==='claw'||w==='chain'||w==='dragonclaw'||w==='greatsword'||w==='brush'||w==='vine'||w==='mirror'||w==='shadow'||w==='spear'||w==='trident'||w==='scythe'||w==='twinblade'||w==='glaive'||w==='divine'||w==='frostblade'||w==='voidscythe'||w==='zenblade'||w==='windblade'||w==='stinger'||w==='flamedge')?'slash':(w==='gun'||w==='railgun'||w==='cards'||w==='bow'||w==='bomb')?'shoot':(w==='drumstick'||w==='gavel'||w==='shield'||w==='staraxe'||w==='ironfist')?'overhead':'hadouken';
T.proj.pose=projPose;T.ex.pose=(C.ex&&C.ex.shape==='gsword')?'slash':projPose;
const o=C.o,I=T.impact;
I.quakeFx=false;I.spinFx=false;I.rise=null;I.teleport=false;I.meteor=false;I.invuln=0;I.armor=[3,24];I.guardcrush=true;I.knockdown=true;I.lunge=null;I.level='mid';I.kin=o.kind;
if(o.kind==='rush'){I.pose='impact';I.startup=13;I.active=5;I.recovery=22;I.box=[14,70,-96,-44];I.lunge=[5,24,12];I.dmg=o.dmg||112;I.armor=o.armor?[2,26]:[3,22];}
else if(o.kind==='pass'){I.pose='slash';I.startup=10;I.active=13;I.recovery=20;I.box=[0,74,-100,-24];I.lunge=[3,28,13];I.dmg=o.dmg||110;I.armor=[2,18];if(o.low){I.level='low';I.box=[0,76,-40,-2];I.pose='sweep';}}
else if(o.kind==='spin'){I.pose='roundhouse';I.startup=10;I.active=9;I.recovery=22;I.box=[-74,80,-106,-14];I.dmg=o.dmg||115;I.armor=[3,20];I.spinFx=true;}
else if(o.kind==='rise'){I.pose='rise';I.startup=8;I.active=9;I.recovery=26;I.box=[0,54,-128,-28];I.dmg=o.dmg||112;I.armor=null;I.invuln=o.invuln||12;I.rise=-12.5;}
else if(o.kind==='meteor'){I.pose='quake';I.startup=19;I.active=6;I.recovery=26;I.box=[-100,100,-76,0];I.dmg=o.dmg||140;I.armor=null;I.meteor=true;I.invuln=34;}
else if(o.kind==='drush'){I.pose='impact';I.startup=9;I.active=8;I.recovery=20;I.box=[10,78,-104,-34];I.dmg=o.dmg||126;I.armor=[2,26];I.teleport=true;I.invuln=10;I.lunge=[4,22,11];}
else{I.pose='dash';I.startup=8;I.active=7;I.recovery=18;I.box=[10,64,-98,-38];I.dmg=o.dmg||104;I.armor=null;I.teleport=true;I.invuln=8;}
if(o.push)I.push=o.push;
T.cmd={chain:3,startup:12,active:5,recovery:20,dmg:96,hs:26,bs:16,push:9,level:'high',box:[16,84,-104,-46],pose:'overhead',lunge:[4,16,10],hitstop:10,shake:7,sfx:'hitH'};
T.aa={chain:3,startup:6,active:8,recovery:26,dmg:92,hs:28,bs:14,push:6,level:'mid',box:[-8,54,-132,-28],pose:'rise',rise:-11.5,invuln:10,knockdown:true,hitstop:10,shake:7,sfx:'hitH'};
T.lowu={chain:4,special:true,startup:13,active:0,recovery:22,spawn:13,pose:'sweep',lowProj:true};
T.exlow={chain:4,special:true,ex:true,cost:200,startup:12,active:0,recovery:22,spawn:12,pose:'sweep',lowProj:true};
T.quake={chain:4,special:true,cost:150,startup:16,active:6,recovery:26,dmg:104,hs:30,bs:16,push:8,level:'low',box:[-86,92,-42,0],pose:'quake',knockdown:true,quakeFx:true,hitstop:12,shake:11,sfx:'hitH'};
T.airu={air:true,chain:0,special:true,startup:10,active:0,recovery:26,spawn:10,pose:projPose,airProj:true};
T.dive={air:true,chain:0,special:true,cost:100,startup:8,active:16,recovery:16,dmg:88,hs:24,bs:14,push:5,level:'high',box:[8,58,-66,-4],pose:'airkick',dive:true,hitstop:9,shake:6,sfx:'hitH'};
['cmd','aa','quake','dive'].forEach(k=>tune(T[k]));
if(C.stats[0]>=4.5&&!T.cmd.armor)T.cmd.armor=[4,16];
const ov=C.mv||{};for(const k in ov){T[k]=Object.assign(T[k]||{},ov[k]);}
for(const k in T){const m=T[k];m.total=m.startup+(m.active||0)+m.recovery;if(C.sig[k])m.cname=C.sig[k];}
T.throw.range=70+(C.scale-1)*40;return T;}
/* ================= fx ================= */
function pcap(){return QUAL.level===2?300:QUAL.level===1?200:120;}
function addP(p){if(G.particles.length<pcap())G.particles.push(p);}
function sparks(x,y,col,n,pow){const q=QUAL.level===2?1:QUAL.level===1?.7:.45;n=Math.max(3,Math.round(n*q));const heavy=(pow||8)>=9;
for(let i=0;i<n;i++){const a=rnd(Math.PI*2),s=rnd(2,pow||8);addP({type:'spark',x,y,vx:Math.cos(a)*s*1.22,vy:Math.sin(a)*s*1.22-2,life:rnd(12,24),max:24,size:rnd(1.5,3.4),col,grav:.3});}
addP({type:'flash',x,y,life:7,max:7,size:rnd(24,40)*(heavy?1.32:1),col});
if(heavy)addP({type:'flash',x,y,life:5,max:5,size:rnd(12,20),col:'#ffffff'});}
function addRing(x,y,col,size){addP({type:'ring',x,y,life:15,max:15,size:size||50,col});}
function addText(x,y,text,col,size){addP({type:'text',x,y,vy:-1.1,life:52,max:52,text,col,size:size||20});}
function addDust(x,y,n){const q=QUAL.level===2?1:.5;n=Math.max(2,Math.round((n||5)*q));
for(let i=0;i<n;i++)addP({type:'dust',x:x+rnd(-16,16),y:y+rnd(-4,2),vx:rnd(-1.6,1.6),vy:rnd(-1.8,-.3),life:rnd(16,28),max:28,size:rnd(4,9),col:'#6a5a8a'});}
function addTracer(x1,y1,x2,y2,col){addP({type:'tracer',x:x1,y:y1,x2,y2,life:7,max:7,col,size:2.4});}
function mythicSkin(char){return skinIdx(char)>0&&TIER_OF[char]==='mythic';}
/* 无双皮肤专属特效：环绕光球 + 光翼 + 旋转符文字 + 持续光环 */
function addMythicSkinFx(f,fx){const a=f.animT*.055;
 const ox=f.x+Math.cos(a)*46,oy=GROUND+f.y-66+Math.sin(a*1.4)*26;
 addP({type:'pstar',x:ox,y:oy,vx:0,vy:-.5,life:16,max:16,size:3.8,col:f.pal.fx2});
 if(G.frame%11===0)addP({type:'wisp',x:f.x+rnd(-36,36),y:GROUND+f.y-rnd(6,112),vx:rnd(-.3,.3),vy:rnd(-1.9,-.9),life:24,max:24,size:9,col:f.pal.fx});
 if(G.frame%36===0)addRing(f.x,GROUND-4,f.pal.fx,96);
 if(G.frame%64===0){addFlame(f.x+f.facing*10,GROUND-40,f.pal.fx,5,16);addGlyph(f.x,GROUND-210,f.CH.kanji||'★',f.pal.fx2,18,26);}
 if(fx==='gold'&&G.frame%7===0)addP({type:'ember',x:f.x+rnd(-30,30),y:GROUND+f.y-rnd(20,110),vx:rnd(-.4,.4),vy:rnd(-1.8,-.6),life:22,max:22,size:rnd(2,3.4),col:'#fff2c0'});
 if(fx==='thunder'&&G.frame%8===0)addBolt(f.x+rnd(-30,30),GROUND-100,f.x+rnd(-34,34),GROUND-20,f.pal.fx2,1.8,6);
 if(fx==='star'&&G.frame%9===0)addP({type:'pstar',x:f.x+rnd(-44,44),y:GROUND+f.y-rnd(10,120),vx:rnd(-.3,.3),vy:rnd(-1,-.2),life:26,max:26,size:rnd(2.4,4.4),col:'#ffffff'});
}
function drawMythicAura(c,f,gy){const pal=f.pal,t=f.animT;c.save();c.translate(f.x,gy+f.y);c.globalCompositeOperation='lighter';
 const rx=54+Math.sin(t*.08)*4,ry=15;
 c.globalAlpha=.55;c.strokeStyle=pal.fx;c.lineWidth=2.6;c.beginPath();c.ellipse(0,-2,rx,ry,0,0,7);c.stroke();
 c.globalAlpha=.32;c.strokeStyle=pal.fx2;c.lineWidth=1.8;c.beginPath();c.ellipse(0,-2,rx+13,ry+5,0,0,7);c.stroke();
 /* 背后光翼 */
 c.globalAlpha=.36;c.strokeStyle=pal.fx2;c.lineWidth=3;c.lineCap='round';
 for(let sd=-1;sd<=1;sd+=2){c.beginPath();c.moveTo(sd*8,-72);c.quadraticCurveTo(sd*56,-108+Math.sin(t*.1)*6,sd*72,-42+Math.cos(t*.1)*6);c.stroke();c.beginPath();c.moveTo(sd*8,-58);c.quadraticCurveTo(sd*46,-82,sd*58,-30);c.stroke();}
 /* 环绕光球 */
 for(let k=0;k<6;k++){const a=t*.06+k*Math.PI/3;const x=Math.cos(a)*rx,y=-64+Math.sin(a)*ry*2.2;glowDot(c,x,y,9,k%2?pal.fx:pal.fx2,.75);}
 /* 旋转符文 */
 c.globalAlpha=.55;c.fillStyle=pal.fx2;c.font='900 14px '+FONT;c.textAlign='center';
 for(let k=0;k<3;k++){const a=t*.035+k*Math.PI*2/3;c.fillText(f.CH.kanji||'★',Math.cos(a)*rx*1.18,-64+Math.sin(a)*ry*2.6);}
 c.restore();}
function addSkinFx(f,fx){const x=f.x+rnd(-30,30),y=GROUND+f.y-rnd(8,110),fx1=f.pal.fx,fx2=f.pal.fx2;
 if(fx==='flame')addP({type:'flame',x,y,vx:rnd(-.4,.4),vy:rnd(-2.2,-.8),life:18,max:18,size:rnd(4,8),col:rnd()<.4?fx2:fx1});
 else if(fx==='ice')addP({type:'pstar',x,y,vx:rnd(-.4,.4),vy:rnd(-.9,-.3),life:22,max:22,size:rnd(2.2,4.2),col:rnd()<.4?'#ffffff':fx1});
 else if(fx==='thunder'){addBolt(f.x+rnd(-24,24),GROUND+f.y-rnd(20,92),f.x+rnd(-28,28),GROUND+f.y-rnd(10,80),fx1,1.6,6);addP({type:'spark',x,y,vx:rnd(-2,2),vy:rnd(-2,-.4),life:12,max:12,size:rnd(1.2,2.4),col:fx2,grav:.05});}
 else if(fx==='void')addP({type:'wisp',x,y,vx:rnd(-.3,.3),vy:rnd(-1.6,-.7),life:24,max:24,size:rnd(6,9),col:fx1});
 else if(fx==='gold')addP({type:'pstar',x,y,vx:rnd(-.4,.4),vy:rnd(-1.2,-.4),life:26,max:26,size:rnd(2.6,5),col:fx2});
 else if(fx==='blood')addP({type:'flame',x,y,vx:rnd(-.4,.4),vy:rnd(-2.4,-1),life:16,max:16,size:rnd(4,7),col:fx1});
 else if(fx==='star')addP({type:'pstar',x,y,vx:rnd(-.5,.5),vy:rnd(-.9,-.2),life:28,max:28,size:rnd(2.4,4.6),col:rnd()<.5?'#ffffff':fx1});
 else if(fx==='petal')addP({type:'petal',x,y,vx:rnd(-.6,.2),vy:rnd(.2,.8),life:44,max:44,size:rnd(2,3.6),col:fx1});
 else if(fx==='wind')addP({type:'streak',x,y,vx:-f.facing*rnd(2.5,4.5),vy:rnd(-.5,.5),len:16,col:fx1,life:11,max:11});
 else if(fx==='bubble'){addP({type:'ring',x,y,life:20,max:20,size:rnd(10,16),col:fx2});addP({type:'pstar',x,y,vx:rnd(-.3,.3),vy:rnd(-1,-.4),life:24,max:24,size:rnd(2,3.4),col:fx1});}
 else if(fx==='ink')addP({type:'dust',x,y,vx:rnd(-1,1),vy:rnd(-1.4,-.4),life:20,max:20,size:rnd(4,8),col:'#16161e'});
 else addP({type:'pstar',x,y,vx:rnd(-.3,.3),vy:rnd(-1,-.3),life:22,max:22,size:3,col:fx1});}
function addPillar(x,col,w){addP({type:'pillar',x,y:GROUND,life:20,max:20,col,size:w||26});}
function addWisp(x,y,vx,vy,col){addP({type:'wisp',x,y,vx,vy,life:24,max:24,col,size:9});}
function addMeteor(x,y,col){addP({type:'meteor',x,y,vx:rnd(-1,1),vy:30,life:12,max:12,col,size:10});}
function addMark(x,col,dur){G.marks.push({x,col,t:0,dur:dur||30});}
function addInk(x,y,col,n){for(let i=0;i<(n||8);i++)addP({type:'dust',x:x+rnd(-24,24),y:y+rnd(-24,24),vx:rnd(-3,3),vy:rnd(-3,1),life:rnd(18,32),max:32,size:rnd(5,13),col});}
function addFirework(x,y){const col=pick(['#ff2d78','#22e6ff','#ffd166','#3bff9e','#8b5cff','#ff5a1f']);
for(let i=0;i<(QUAL.level===2?24:12);i++){const a=rnd(Math.PI*2),s=rnd(1.5,6.5);addP({type:'spark',x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:rnd(24,46),max:46,size:rnd(1.5,3),col,grav:.12});}
addRing(x,y,col,70);AU.sfx('pop');}
function shake(a){G.shakeAmp=Math.max(G.shakeAmp,a);G.shakeT=Math.max(G.shakeT,13);}
function pushAnnounce(text,sub,color,size,dur){if(G.demo)return;G.announce.push({text,sub,color,size,dur,t:0});}
function updateFx(){
for(let i=G.particles.length-1;i>=0;i--){const p=G.particles[i];p.life--;
if(p.type==='spark'||p.type==='dust'){p.x+=p.vx;p.y+=p.vy;p.vy+=(p.grav||0);p.vx*=.96;}
 else if(p.type==='ember'||p.type==='petal'){p.x+=p.vx+Math.sin(p.life*.1)*.4;p.y+=p.vy;}
 else if(p.type==='soccer'){p.x+=p.vx;p.y+=p.vy;p.vy+=(p.grav===undefined?.1:p.grav);p.vx*=.985;p.rot=(p.rot||0)+(p.vr||0);}
else if(p.type==='text')p.y+=p.vy;
else if(p.type==='wisp'){p.x+=p.vx;p.y+=p.vy+Math.sin(p.life*.3)*.6;}
else if(p.type==='meteor'){p.x+=p.vx;p.y+=p.vy;}
else if(p.type==='shard'||p.type==='leaf'){p.x+=p.vx+(p.type==='leaf'?Math.sin(p.life*.14)*.5:0);p.y+=p.vy;p.vy+=(p.grav===undefined?.1:p.grav);p.vx*=.985;p.rot=(p.rot||0)+(p.vr||0);}
else if(p.type==='flame'){p.x+=p.vx+Math.sin(p.life*.3)*.3;p.y+=p.vy;p.vy*=.94;p.vx*=.95;}
else if(p.type==='smoke'){p.x+=p.vx;p.y+=p.vy;p.vy*=.97;p.vx*=.97;}
else if(p.type==='glyph'){p.y+=p.vy;p.vy*=.955;}
else if(p.type==='streak'){p.x+=p.vx;p.y+=p.vy;p.vx*=.93;p.vy*=.93;}
else if(p.type==='pstar'){p.x+=p.vx;p.y+=p.vy;p.vx*=.93;p.vy*=.93;}
if(p.life<=0)G.particles.splice(i,1);}
for(let i=G.marks.length-1;i>=0;i--){const m=G.marks[i];m.t++;if(m.t>=m.dur)G.marks.splice(i,1);}
updateAmb();
const amb=QUAL.level===2?7:QUAL.level===1?11:16;
if(G.frame%amb===0){const x=rnd(60,WORLD-60);addP({type:'ember',x,y:GROUND+rnd(-6,4),vx:rnd(-.3,.3),vy:rnd(-1.2,-.5),life:rnd(60,120),max:120,size:rnd(1,2.4),col:Math.random()<.5?'#ff9a1f':'#22e6ff'});}
 for(const f of G.f){
 if(G.frame%10===0&&f.state!=='ko'&&f.state!=='down')kitAmbient(f);
 /* ---- VER 9.0 新机制逐帧 ---- */
 if(f.echo){f.echo.t--;if(f.echo.t<=0){const e=f.echo;f.echo=null;
  emitProj(f,{x:e.x+e.facing*44,y:e.air?(GROUND-70):(e.low?GROUND-14:GROUND-72),vx:e.facing*9.5,vy:e.air?4.2:0,diag:e.air,r:11,hits:1,dmg:e.dmg,chip:Math.round(e.dmg*.14),shape:e.shape,col:f.pal.fx,col2:f.pal.fx2,kit:'shadow',child:true,life:60,low:e.low,phase:1,t:0});
  addRing(e.x,GROUND-60,f.pal.fx,40);if(!G.demo)addText(e.x,GROUND-150,'残影',f.pal.fx2,14);}}
 if(f.PS.tide&&G.phase==='fight'){f.tideT=(f.tideT||0)-1;if(f.tideT<=0){f.tide=f.tide==='flood'?'ebb':'flood';f.tideT=360;
  if(!G.demo)addText(f.x,GROUND-180,f.tide==='flood'?'涨潮':'退潮',f.tide==='flood'?'#3fd0ff':'#8ff2ff',20);addRing(f.x,GROUND-60,f.pal.fx,80);}}
 if(f.turret&&G.phase==='fight'){const T=f.turret;T.t--;T.cd--;if(T.cd<=0){T.cd=45;const d=G.f[1-f.id],dir=d.x>=T.x?1:-1;
  emitProj(f,{x:T.x+dir*16,y:GROUND-52,vx:dir*8.5,vy:0,r:9,hits:1,dmg:14,chip:2,shape:'gear',kit:'threads',child:true,life:70,phase:0,t:0});
  addP({type:'flash',x:T.x+dir*16,y:GROUND-52,life:5,max:5,size:14,col:f.pal.fx2});}if(T.t<=0)f.turret=null;}
 if(f.burnT>0&&G.phase==='fight'){f.burnT--;if(f.burnT%30===0){const att=G.f[1-f.id];
  addP({type:'flame',x:f.x+rnd(-14,14),y:GROUND+f.y-rnd(20,80),vx:rnd(-.4,.4),vy:rnd(-1.8,-.6),life:16,max:16,size:rnd(5,9),col:'#ff7a1f'});
  damage(att,f,4+3*(f.burnN||1),{combo:false,noMeterAtt:true});}if(f.burnT===0)f.burnN=0;}
 if(f.PS.chrono&&G.frame%20===0){f.hpLog=f.hpLog||[];f.hpLog.push(f.hp);if(f.hpLog.length>10)f.hpLog.shift();}
 /* ---- VER 10 新机制逐帧 ---- */
 if(f.counterT>0){f.counterT--;if(f.counterT===1&&G.phase==='fight'){const d=G.f[1-f.id];
  if(Math.abs(d.x-f.x)<130*BATTLE_SCALE&&d.y>-40&&d.invuln<=0&&d.state!=='ko'){
   addRing(f.x+f.facing*40,GROUND-70,f.pal.fx,70);addGlyph(d.x,GROUND-160,'盾反',f.pal.fx2,24,22);AU.sfx('clash');
   resolveHit(f,d,{dmg:58,hs:20,bs:14,push:11,level:'mid',special:true,chip:20,hitstop:6,shake:6,sfx:'clash',noElem:true},d.x-f.facing*20,GROUND-70,false);
   f.gainMeter(12);}}}
 if(f.bombs&&f.bombs.length&&G.phase==='fight'){for(let i=f.bombs.length-1;i>=0;i--){const b=f.bombs[i];b.t--;
  if(b.t<=0){const d=G.f[1-f.id];addRing(b.x,GROUND-24,f.pal.fx,96);addFlame(b.x,GROUND-30,f.pal.fx,10,26);addPillar(b.x,f.pal.fx,44);shake(8);AU.sfx('fire');
   if(Math.abs(d.x-b.x)<120*BATTLE_SCALE&&d.y>-70&&d.invuln<=0&&d.state!=='ko')resolveHit(f,d,{dmg:52,hs:22,bs:14,push:9,level:'mid',special:true,chip:18,hitstop:5,shake:6,sfx:'fire',knockdown:true,noElem:true},d.x,GROUND-50,false);
   f.bombs.splice(i,1);}}}
 if(f.PS.shura){const low=f.hp<=f.maxHp*.5;if(low!==!!f.shura){f.shura=low;
  if(low){addRing(f.x,GROUND-70,f.pal.fx,120);addGlyph(f.x,GROUND-190,'修罗形态',f.pal.fx2,26,30);G.flash=Math.max(G.flash,.2);G.flashColor=f.pal.fx;AU.sfx('roar');}}
  if(f.shura&&G.frame%6===0)addP({type:'flame',x:f.x+rnd(-22,22),y:GROUND+f.y-rnd(10,120),vx:rnd(-.4,.4),vy:rnd(-2.4,-.8),life:16,max:16,size:rnd(5,10),col:f.pal.fx});}
 if(f.PS.form&&G.phase==='fight'&&G.frame%14===0){const k=f.form==='kun';
  addP({type:k?'wisp':'streak',x:f.x+rnd(-30,30),y:GROUND+f.y-rnd(10,110),vx:k?0:-f.facing*rnd(2,4),vy:k?rnd(-1.6,-.6):rnd(-.4,.4),len:14,col:k?f.pal.fx2:f.pal.fx,size:6,life:18,max:18});}
 if(f.mountT>0){f.mountT--;if(G.frame%8===0)addDust(f.x-f.facing*20,GROUND,2);if(f.mountT===0&&!G.demo)addText(f.x,GROUND-190,'白虎回山','#ffe9a8',18);}
 if(f.poisonT>0&&G.phase==='fight'){f.poisonT--;if(f.poisonT%30===0&&f.hp>1){const att=G.f[1-f.id];damage(att,f,5+3*(f.poisonN||1),{combo:false,noMeterAtt:true});addP({type:'dust',x:f.x+rnd(-14,14),y:GROUND+f.y-rnd(40,90),vx:rnd(-.6,.6),vy:rnd(-1.4,-.4),life:18,max:18,size:rnd(3,6),col:'#b0ff4d'});}if(f.poisonT===0)f.poisonN=0;}
 if(f.PS.divine&&G.phase==='fight'){const tier=divTier(f),tt=G.frame*.05;
  if(G.frame%16===0)addP({type:'pstar',x:f.x+rnd(-46,46),y:GROUND+f.y-rnd(6,130),vx:rnd(-.3,.3),vy:rnd(-1,-.3),life:26,max:26,size:rnd(3,6),col:tier>0?f.pal.fx:f.pal.fx2});
  if(tier>=1&&G.frame%40===0)addArc(f.x,GROUND+f.y-64,60+tier*8,tt,tt+3.2,f.pal.fx,2.5,14);
  if(tier>=3){const d=G.f[1-f.id];if(G.frame%20===0)d.meter=Math.max(0,d.meter-2);if(G.frame%30===0)f.hp=Math.min(f.maxHp,f.hp+3);
   if(G.frame%50===0)addRing(f.x,GROUND-8,f.pal.fx2,150);}
  if(f.divPunish>0){f.divPunish--;if(f.divPunish===0){const d=G.f[1-f.id];
   for(let i=0;i<3;i++){addPillar(d.x+(i-1)*44,f.pal.fx,64);addRing(d.x,GROUND-70-i*30,f.pal.fx2,96+i*30);}
   addGlyph(d.x,GROUND-210,'三连神罚',f.pal.fx2,30,34);shake(12);G.flash=Math.max(G.flash,.35);G.flashColor=f.pal.fx;AU.sfx('slam');
   if(d.invuln<=0&&d.state!=='ko'&&Math.abs(d.x-f.x)<360*BATTLE_SCALE)resolveHit(f,d,{dmg:150,hs:30,bs:20,push:12,level:'mid',special:true,chip:30,hitstop:10,shake:10,sfx:'hitH',knockdown:true,noElem:true},d.x,GROUND-70,false);}}}
if(f.meter>=100&&G.frame%12===0&&f.state!=='ko')addP({type:'ember',x:f.x+rnd(-24,24),y:GROUND+f.y-rnd(0,90),vx:0,vy:rnd(-1.8,-.8),life:24,max:24,size:rnd(1.5,3),col:f.pal.aura});
if(f.CH.aura==='petal'&&G.frame%18===0)addP({type:'petal',x:f.x+rnd(-30,30),y:GROUND+f.y-rnd(20,100),vx:rnd(-.6,.2),vy:rnd(.2,.7),life:46,max:46,size:rnd(2,3.5),col:f.pal.fx});
const _sk=SKINS[f.char]&&SKINS[f.char][skinIdx(f.char)-1];if(_sk&&_sk.fx&&G.phase==='fight'){const _my=mythicSkin(f.char);if(G.frame%(_my?3:9)===0)addSkinFx(f,_sk.fx);if(_my)addMythicSkinFx(f,_sk.fx);}
/* ---- C.Ronaldo：Siuuu 信仰之跃（延迟 1 秒）与隐藏奥义 ---- */
if(G.phase==='fight'&&!G.cinema&&!G.freeze){
 if(f.crSiu>0){f.crSiu--;if(G.frame%6===0)addP({type:'pstar',x:f.x+rnd(-30,30),y:GROUND-rnd(10,60),vx:rnd(-.4,.4),vy:rnd(-1.6,-.6),life:20,max:20,size:3,col:f.pal.fx2});
  if(f.crSiu===0){const _op=G.f[1-f.id];f.siu={t:0};f.vx=0;f.invuln=Math.max(f.invuln||0,80);f.facing=_op.x>=f.x?1:-1;f.spinRot=0;setFakePose(f,'siu');AU.sfx('roar');addRing(f.x,GROUND-10,f.pal.fx2,170);addDust(f.x,GROUND,10);}}
 if(f.siu)cr7SiuStep(f);
 if(f.cr7Ult||(G.cr7Ult&&G.cr7Ult.f===f))cr7UltStep(f);
}
/* ---- 龙的传人-许文磊：龙魂 / 真龙觉醒 / 龙腾追击 / 地脉龙涌 ---- */
if(f.CH.weapon==='dragonheir'&&typeof wlUpdateFighter==='function')wlUpdateFighter(f);
 if(typeof myUpdateFighter==='function')myUpdateFighter(f);
 if(f.CH.galLook&&typeof galUpdateFighter==='function')galUpdateFighter(f);
if(f.ink>=5&&G.frame%6===0)addP({type:'dust',x:f.x+rnd(-20,20),y:GROUND+f.y-rnd(30,100),vx:rnd(-.6,.6),vy:rnd(-1,-.2),life:22,max:22,size:rnd(3,7),col:f.pal.fx});
if(f.rootT>0&&G.frame%7===0)addP({type:'petal',x:f.x+rnd(-16,16),y:GROUND-rnd(0,40),vx:rnd(-.3,.3),vy:rnd(-.8,-.2),life:26,max:26,size:rnd(2,4),col:'#3bff9e'});
if(f.CH.perfect&&QUAL.level>0){if(G.frame%9===0)addP({type:'ember',x:f.x+rnd(-55,55),y:GROUND+f.y-rnd(0,20),vx:rnd(-.2,.2),vy:rnd(-2.2,-1),life:36,max:36,size:rnd(1.5,3),col:'#ffd166'});
if(G.frame%130===0&&f.state!=='ko')addRing(f.x,GROUND-70,f.pal.fx,110);}}
for(let i=G.announce.length-1;i>=0;i--){const a=G.announce[i];a.t++;if(a.t>=a.dur)G.announce.splice(i,1);}
if(typeof wlUpdateFx==='function')wlUpdateFx();
if(G.shakeT>0){G.shakeT--;G.shakeAmp*=.86;}
if(G.flash>0)G.flash-=.045;
if(G.slow>0)G.slow--;}
function drawParticlesV7(c){
for(const p of G.particles){const a=clamp(p.life/p.max,0,1);
if(p.type==='spark'){c.globalAlpha=a;c.strokeStyle=p.col;c.lineWidth=p.size;c.lineCap='round';c.beginPath();c.moveTo(p.x,p.y);c.lineTo(p.x-p.vx*2.2,p.y-p.vy*2.2);c.stroke();c.globalAlpha=1;}
else if(p.type==='flash')glowDot(c,p.x,p.y,p.size,p.col,a*.85);
else if(p.type==='ring'){c.globalAlpha=a;c.strokeStyle=p.col;c.lineWidth=3*a+1;c.beginPath();c.arc(p.x,p.y,p.size*(1-a)+8,0,7);c.stroke();c.globalAlpha=1;}
else if(p.type==='dust'){c.globalAlpha=a*.4;c.fillStyle=p.col;c.beginPath();c.arc(p.x,p.y,p.size*(1.4-a),0,7);c.fill();c.globalAlpha=1;}
else if(p.type==='ember')glowDot(c,p.x,p.y,p.size*2.4,p.col,a*.6);
else if(p.type==='petal'){c.globalAlpha=a*.8;c.fillStyle=p.col;c.save();c.translate(p.x,p.y);c.rotate(p.life*.1);c.beginPath();c.ellipse(0,0,p.size,p.size*.5,0,0,7);c.fill();c.restore();c.globalAlpha=1;}
else if(p.type==='tracer'){c.globalAlpha=a;c.globalCompositeOperation='lighter';c.strokeStyle=p.col;c.lineWidth=p.size*a+1;c.beginPath();c.moveTo(p.x,p.y);c.lineTo(p.x2,p.y2);c.stroke();c.globalCompositeOperation='source-over';c.globalAlpha=1;}
else if(p.type==='pillar'){const h=170*(1-a*.4),w=p.size*(.6+a*.6);c.globalAlpha=a*.7;c.globalCompositeOperation='lighter';c.fillStyle=p.col;c.fillRect(p.x-w/2,p.y-h,w,h);c.fillStyle='#fff';c.fillRect(p.x-w*.18,p.y-h,w*.36,h);c.globalCompositeOperation='source-over';c.globalAlpha=1;}
else if(p.type==='wisp'){glowDot(c,p.x,p.y,p.size*2,p.col,a*.85);c.globalAlpha=a*.7;c.strokeStyle=p.col;c.lineWidth=3;c.beginPath();c.moveTo(p.x,p.y);c.lineTo(p.x-p.vx*3,p.y-p.vy*3+Math.sin(p.life*.4)*4);c.stroke();c.globalAlpha=1;}
else if(p.type==='meteor'){glowDot(c,p.x,p.y,20,p.col,a);c.globalAlpha=a;c.fillStyle='#fff';c.save();c.translate(p.x,p.y);c.rotate(p.life*.3);c.beginPath();
for(let i=0;i<5;i++){const an=i*Math.PI*2/5-Math.PI/2;c.lineTo(Math.cos(an)*p.size,Math.sin(an)*p.size);const an2=an+Math.PI/5;c.lineTo(Math.cos(an2)*p.size*.45,Math.sin(an2)*p.size*.45);}
c.closePath();c.fill();c.restore();c.globalAlpha=1;}
else if(p.type==='text'){c.globalAlpha=Math.min(1,a*1.6);c.font='900 '+p.size+'px '+FONT;c.textAlign='center';c.fillStyle=p.col;c.shadowColor=p.col;c.shadowBlur=10;c.fillText(p.text,p.x,p.y);c.shadowBlur=0;c.globalAlpha=1;}}
c.globalAlpha=1;}
function drawMarks(c){for(const m of G.marks){const p=m.t/m.dur,a=.35+.4*Math.sin(m.t*.5);c.globalAlpha=a;c.strokeStyle=m.col;c.lineWidth=3;
c.beginPath();c.ellipse(m.x,GROUND+4,44*(1-p*.3),11*(1-p*.3),0,0,7);c.stroke();c.globalAlpha=a*.5;c.beginPath();c.ellipse(m.x,GROUND+4,20,5,0,0,7);c.stroke();c.globalAlpha=1;}}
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
/* ================= fighter ================= */
function skinIdx(char){return (CFG.skins&&CFG.skins[char])||0;}
function mixHex(a,b,t){try{const pa=parseInt(a.slice(1),16),pb=parseInt(b.slice(1),16);const r=Math.round(((pa>>16)&255)*(1-t)+((pb>>16)&255)*t),g=Math.round(((pa>>8)&255)*(1-t)+((pb>>8)&255)*t),bl=Math.round((pa&255)*(1-t)+(pb&255)*t);return '#'+((1<<24)+(r<<16)+(g<<8)+bl).toString(16).slice(1);}catch(e){return b||a;}}
function skinPal(base,char,idx){if(idx===undefined)idx=skinIdx(char);const list=SKINS[char];const s=list&&list[idx-1];if(!s)return base;
 const o=Object.assign({},base);for(const k in s.pal)o[k]=s.pal[k];
 /* 换色彻底：发色、服装底色、裤子、手套、靴子、金属件全部参与换色 */
 const fx=s.pal.fx||base.fx,vest=s.pal.vest||base.vest,vest2=s.pal.vest2||base.vest2,trim=s.pal.trim||base.trim;
 if(!s.pal.hair)o.hair=mixHex(base.hair,fx,.64);
 if(!s.pal.suit)o.suit=mixHex(base.suit,vest2,.56);
 if(!s.pal.leg)o.leg=mixHex(base.leg,vest2,.5);
 if(!s.pal.head)o.head=mixHex(base.head,vest2,.45);
 if(!s.pal.glove)o.glove=mixHex(base.glove,vest,.58);
 if(!s.pal.boot)o.boot=mixHex(base.boot,vest2,.48);
 if(!s.pal.metal)o.metal=mixHex(trim,'#ffffff',.42);
 if(!s.pal.aura)o.aura=fx;
 return o;}
const SKIN_FEAT_POOL={flame:{id:'flame',name:'烈焰余烬',desc:'命中附加轻微灼烧'},thunder:{id:'thunder',name:'静电充能',desc:'命中额外 +3 奥义'},ice:{id:'ice',name:'霜寒气息',desc:'命中使对手轻度冰缓减速'},wind:{id:'wind',name:'疾风步',desc:'移动与奔跑速度 +5%'},void:{id:'void',name:'暗影汲取',desc:'命中偷取对手 3 点斗气'},gold:{id:'gold',name:'黄金开场',desc:'每回合开局额外 +22 奥义'},petal:{id:'petal',name:'花舞疗愈',desc:'命中回复自身 3 点体力'},star:{id:'star',name:'星辉护佑',desc:'受到的伤害 -4%'},bubble:{id:'bubble',name:'潮汐共鸣',desc:'斗气回复速度 +20%'},blood:{id:'blood',name:'嗜血印记',desc:'命中吸血 4%'},ink:{id:'ink',name:'墨染之笔',desc:'命中使对手墨染减速'}};
const SKIN_FEAT_CACHE=new Map();
function skinFeat(char,idx){if(idx===undefined)idx=skinIdx(char);const key=char+':'+idx;if(SKIN_FEAT_CACHE.has(key))return SKIN_FEAT_CACHE.get(key);
 if(!idx){const v={id:'none',name:'原皮',desc:''};SKIN_FEAT_CACHE.set(key,v);return v;}
 const list=SKINS[char],s=list&&list[idx-1],fx=s&&s.fx;
 const custom=(typeof GAL_SKIN_FEATS!=='undefined')?GAL_SKIN_FEATS[key]:null;
 const base=custom?Object.assign({},SKIN_FEAT_POOL[custom.id]||{name:custom.name,desc:custom.desc},custom):(SKIN_FEAT_POOL[fx]||{id:'pulse',name:'奥义共鸣',desc:'命中额外 +2 奥义'});
 const v=Object.assign({tag:base.name},base);SKIN_FEAT_CACHE.set(key,v);return v;}
function skinOnHit(att,def,m,isProj){if(!att||!def||m.noElem)return;const id=att.skinFeatId;if(!id||id==='none')return;
 if(id==='flame'){def.burnT=Math.max(def.burnT||0,90);if(!def.burnN)def.burnN=1;}
 else if(id==='thunder')att.gainMeter(3);
 else if(id==='ice')def.chillT=Math.max(def.chillT||0,60);
 else if(id==='void'){def.drive=Math.max(0,def.drive-3);att.drive=Math.min(600,att.drive+3);}
 else if(id==='petal')att.hp=Math.min(att.maxHp,att.hp+3);
 else if(id==='blood')att.hp=Math.min(att.maxHp,att.hp+Math.max(1,Math.round((m.dmg||30)*.04)));
 else if(id==='ink')def.inkT=Math.max(def.inkT||0,90);
 else if(id==='pulse')att.gainMeter(2);}
function getPal(char,isP2){const same=G.f.length===2&&G.f[0].char===G.f[1].char;return skinPal((same&&isP2)?CHARS[char].alt:CHARS[char].pal,char);}
class Fighter{
constructor(id,char,x,ai){this.id=id;this.char=char;this.CH=CHARS[char];this.MV=mvTable(char);this.PS=CHARS[char].passive||{};
this.maxHp=this.CH.hp;this.pal=getPal(char,id===1);this.ai=ai||null;this.meter=0;this.meterLock=0;this.dmgBonus=1;this.pscale=1;this.resetRound(x);}
resetRound(x){this.x=x;this.y=0;this.vx=0;this.vy=0;this.facing=x<WORLD/2?1:-1;
this.maxHp=Math.round(this.CH.hp*(G.mod.hp||1));this.hp=this.maxHp;this.ghostHp=this.maxHp;this.ghostDelay=0;this.drive=600;this.burnout=false;
this.state='intro';this.stateT=0;this.animT=rnd(0,99);this.move=null;this.moveKey='';this.moveT=0;this.hitDone=false;this.connected=false;
this.stun=0;this.stunType='';this.hitLevel='mid';this.blockLow=false;this.invuln=0;this.flashT=0;this.buf=null;this.bufT=0;
this.airUsed=false;this.airDashed=false;this.airDashes=0;this.downPending=false;this.ctrl=EMPTY;this.lastTap={d:0,t:-99};
this.runT=0;this.dashHold=0;this.guarding=false;this.prevGuard=false;this.guardFlash=0;this.justCount=0;this.frozen=0;
this.guardTap=-999;this.justCool=0;this.meterLock=0;this.route=[];this.onBeat=false;
 this.ink=0;this.mirror=this.PS.mirror?3:0;this.mirrorT=0;this.rootT=0;this.rootN=0;this.verdict=0;this.magT=0;this.chillT=0;this.inkT=0;
 this.echo=null;this.turret=null;this.tide='flood';this.tideT=240;this.roll=0;this.sand=0;this.rewound=false;this.timeStopT=0;this.burnT=0;this.burnN=0;this.hpLog=[];
 this.arrowN=0;this.fullMoon=false;this.counterT=0;this.bombs=[];this.shura=false;this.form='kun';this.divine=0;this.divSeq=[];this.divPunish=0;this.divAegis=true;
 this.tSig=0;this.chillN=0;this.zen=0;this.starN=0;this.starArmor=false;
 this.wineLv=0;this.tigerN=0;this.charge=0;this.poisonT=0;this.poisonN=0;this.bulwark=0;this.bulwarkN=0;this.chargeShot=false;this.crSiu=0;this.siu=null;this.spinRot=0;this.mountT=0;
 this.wlSoul=0;this.wlAwake=0;this.wlUStage=0;this.wlUT=-999;this.wlFollow=0;this.wlOArmed=false;this.wlU1Hit=0;this.wlU2Hit=0;this.wlGeysers=null;this.wlOStage=0;this.wlStanceT=-999;
 {const _sf=skinFeat(this.char);this.skinFeatId=_sf.id;this.skinSpd=_sf.id==='wind'?1.05:1;}
 if(this.CH.galLook&&typeof galResetFighter==='function')galResetFighter(this);
 if(this.skinFeatId==='gold')this.meter=Math.min(100,this.meter+22);
 this.pscale=(G.mod.scale||1)*BATTLE_SCALE;}
gainDrive(n){if(!this.burnout)this.drive=Math.min(600,this.drive+n);}
gainMeter(n){n*=(this.PS.meterMul||1)*(G.mod.meter||1);if(this.meterLock>0)n*=.3;const was=this.meter;this.meter=Math.min(100,this.meter+n);
if(was<100&&this.meter>=100){AU.sfx('ready');if(!G.demo&&!G.watch)addText(this.x,GROUND-150,'奥义 READY!',this.pal.fx,17);}}
 runSpeed(){return Math.max(6.4,(this.CH.walk||3.5)*1.95)*(G.mod.speed||1)*(this.chillT>0?.66:1)*(this.inkT>0?.72:1)*(this.PS.tide&&this.tide==='ebb'?1.25:1)*(this.PS.form&&this.form==='peng'?1.2:1)*(this.mountT>0?1.3:1)*(this.wlAwake>0?1.1:1)*(this.wineForm?1.15:1)*(this.skinSpd||1);}
airDashMax(){return this.CH.agile?2:1;}
tap(d){if(this.lastTap.d===d&&G.frame-this.lastTap.t<=16){
if(this.y===0&&!this.move&&this.stun<=0&&this.rootT<=0&&this.state!=='dash'&&this.state!=='backdash'){this.tryDash(d===this.facing?1:-1,true);this.lastTap={d:0,t:-99};return;}
if(this.y<0&&d===this.facing&&this.stun<=0&&this.airDashes<this.airDashMax()){this.airDashes++;this.airDashed=true;this.vx=this.facing*(this.CH.agile?13.2:11.4);this.vy=-1.5;
this.move=null;this.state='jump';this.airUsed=false;AU.sfx('dash');sparks(this.x,GROUND+this.y-50,this.pal.fx,8,5);addRing(this.x,GROUND+this.y-50,this.pal.fx,36);
addTracer(this.x-this.facing*46,GROUND+this.y-50,this.x,GROUND+this.y-50,this.pal.fx);this.lastTap={d:0,t:-99};return;}}
this.lastTap={d,t:G.frame};}
tryDash(dir,fromTap){const sp=this.CH.dash||11;
if(dir===1){this.state='dash';this.stateT=18;this.vx=this.facing*sp;this.dashHold=fromTap?1:0;addTracer(this.x-this.facing*54,GROUND-56,this.x,GROUND-56,this.pal.fx);}
 else{this.state='backdash';this.stateT=18;this.vx=-this.facing*(sp*.8);this.invuln=12+(this.PS.tide&&this.tide==='ebb'?10:0);this.dashHold=0;}
AU.sfx('dash');addDust(this.x,GROUND,4);}
startRun(){if(this.state==='run')return;this.state='run';this.runT=0;this.vx=this.facing*this.runSpeed();AU.sfx('dash');addDust(this.x,GROUND,5);}
pickAttack(ctrl,opp){const e=ctrl.e,g=this.y===0;
const fwd=(ctrl.right&&this.facing===1)||(ctrl.left&&this.facing===-1);
const back=(ctrl.left&&this.facing===1)||(ctrl.right&&this.facing===-1);
if(!g){if(e.impact&&!this.burnout&&this.drive>=(this.MV.dive.cost||100))return 'dive';if(e.proj)return 'airu';if(this.airUsed)return null;return e.lp?'aj':e.mk?'ak':e.hk?'al':null;}
if(this.state==='dash'||this.state==='run'){if(e.hk)return 'dashatk';if(e.mk&&ctrl.down)return 'slide';if(e.mk)return 'step';if(e.lp)return 'dashlp';}
if(e.super&&ctrl.down&&this.CH.weapon==='dragonheir'&&typeof wlPickHiddenUlt==='function'){const _wh=wlPickHiddenUlt(this);if(_wh)return _wh;}
if(e.super)return 'super';
if(this.CH.weapon==='dragonheir'&&typeof wlPickAttack==='function'){const _wk=wlPickAttack(this,ctrl,opp);if(_wk)return _wk;}
{const _kt=kitOf(this);if(_kt&&_kt.pickAttack){const _kp=_kt.pickAttack(this,ctrl,opp);if(_kp)return _kp;}}
if(e.impact&&ctrl.down&&this.CH.weapon==='football'&&this.meter>=100&&this.y===0&&!this.burnout&&this.state!=='ko')return 'cr7ult';
if(e.impact)return ctrl.down?'quake':'impact';
if(e.ex)return ctrl.down?'exlow':'ex';
if(e.proj)return ctrl.down?'lowu':'proj';
const down=ctrl.down;
if(e.hk)return down?'chk':fwd?'cmd':back?'aa':'hk';
if(e.mk)return down?'cmk':fwd?'step':back?'parry':'mk';
if(e.lp){if(!down&&fwd&&opp.y===0&&opp.stun<=0&&opp.invuln<=0&&!['down','getup','ko','thrown'].includes(opp.state)&&Math.abs(opp.x-this.x)<(this.MV.throw.range+14)*BATTLE_SCALE)return 'throw';return down?'clp':'lp';}
return null;}
cancelPick(ctrl){const e=ctrl.e,d=ctrl.down;
const fwd=(ctrl.right&&this.facing===1)||(ctrl.left&&this.facing===-1);
const back=(ctrl.left&&this.facing===1)||(ctrl.right&&this.facing===-1);
 if(e.super&&d&&this.CH.weapon==='dragonheir'&&typeof wlPickHiddenUlt==='function'){const _wh=wlPickHiddenUlt(this);if(_wh)return _wh;}if(e.super)return 'super';if(this.CH.weapon==='dragonheir'&&typeof wlCancelPick==='function'){const _wk=wlCancelPick(this,ctrl);if(_wk)return _wk;}{const _kt=kitOf(this);if(_kt&&_kt.pickAttack){const _kp=_kt.pickAttack(this,ctrl);if(_kp)return _kp;}}if(e.impact&&d&&this.CH.weapon==='football'&&this.meter>=100&&!this.burnout)return 'cr7ult';if(e.ex)return d?'exlow':'ex';if(e.proj)return d?'lowu':'proj';if(e.impact)return d?'quake':'impact';
if(e.hk)return d?'chk':fwd?'cmd':back?'aa':'hk';
if(e.mk)return d?'cmk':fwd?'step':'mk';
if(e.lp)return (this.moveKey==='lp'&&!d)?'lp2':(d?'clp':'lp');
return null;}
startMove(k){const m=this.MV[k];if(!m)return;
if(k==='super'){if(this.meter<100||this.y<0||this.meterLock>0)return;this.meter=0;this.meterLock=540;this.move=null;this.state='super';this.vx=0;
this._routeReady=this.route.length>=3;if(this._routeReady&&!G.demo){addText(this.x,GROUND-186,'连携奥义!','#ffd166',18);AU.sfx('route');}
startSuperFreeze(this);
const S=this.CH.sup;if(S.unblockable){this._supUnblock=true;this._supReach=S.reach||300;}else{this._supUnblock=false;this._supReach=0;}
if(S.freezeDur&&G.freeze&&G.freeze.f===this)G.freeze.dur=S.freezeDur;return;}
if(m.spawn){if(G.mod.noproj){AU.sfx('deny');if(!G.demo)addText(this.x,GROUND-150,'本回合禁弹','#ff8a8a',14);return;}
if(G.projectiles.some(p=>p.owner===this.id&&!p.dead&&p.t>=0&&!p.superArch))return;}
if(m.cost){if(this.burnout||this.drive<m.cost){AU.sfx('deny');return;}this.drive-=m.cost;if(this.drive<=0){this.drive=0;this.burnout=true;if(!G.demo)addText(this.x,GROUND-140,'BURNOUT!','#ff3b3b',22);AU.sfx('burnout');}}
const wasDash=this.state==='dash',wasRun=this.state==='run';
this.move=Object.assign({},m);this.moveKey=k;this.moveT=0;this.hitDone=false;this.connected=false;this.state='attack';this.buf=null;this.dashHold=0;
/* 连携终结 */
if((m.special||m.super)&&this.route.length>=3){this.move.routeBonus=true;this.move.dmgMul=(this.move.dmgMul||1)*1.3;
if(!G.demo){addText(this.x,GROUND-176,(this.CH.sig.route||'连携终结')+' ×1.3',this.pal.fx2,15);AU.sfx('route');sparks(this.x,GROUND-70,this.pal.fx2,10,7);}
if(humanSide(this.id)){STATS.routes++;saveJSON('sf7_stats',STATS);if(STATS.routes>=50)unlockAch('route50');}
this.route=[];}
/* 墨韵·泼墨 */
if(this.PS.ink&&this.ink>=5&&(m.special||k==='impact')){this.ink=0;this.move.dmgMul=(this.move.dmgMul||1)*1.45;this.move.ink=true;
if(this.move.box)this.move.box=this.move.box.map(v=>Math.round(v*1.4));
if(!G.demo)addText(this.x,GROUND-190,'泼墨!','#ff3b3b',20);AU.sfx('ink');addInk(this.x,GROUND-70,this.pal.fx,10);}
/* 节拍 */
this.onBeat=false;
if(this.PS.beat){const ph=G.frame%30;if(ph<=6||ph>=24){this.onBeat=true;this.move.dmgMul=(this.move.dmgMul||1)*1.25;this.move.hs=(this.move.hs||14)+6;this.gainDrive(15);
if(!G.demo){addText(this.x,GROUND-166,'ON BEAT','#ffb02e',15);AU.sfx('beat');addRing(this.x,GROUND-60,'#ffb02e',40);}}}
if(!this.move.lunge&&!this.move.air)this.vx=wasRun?this.facing*this.runSpeed()*.8:wasDash?this.facing*(this.CH.dash||11)*.72:0;
if((wasRun||wasDash)&&(k==='dashatk'||k==='slide'||k==='dashlp'))addDust(this.x,GROUND,6);
if(this.move.air)this.airUsed=true;
if(this.move.invuln)this.invuln=Math.max(this.invuln,this.move.invuln);
if(k==='impact'){AU.sfx('charge');
if(this.move.teleport){const opp=G.f[1-this.id];sparks(this.x,GROUND-60,this.pal.fx,7,5);this.x=clamp(opp.x-Math.sign(opp.x-this.x||1)*74,70,WORLD-70);this.facing=opp.x>this.x?1:-1;sparks(this.x,GROUND-60,this.pal.fx,7,5);this.vx=this.facing*11;AU.sfx('dash');}
if(this.move.meteor)AU.sfx('meteorfall');if(this.move.spinFx)AU.sfx(this.CH.weapon==='drumstick'?'drum':'swingH');}
else if(k==='parry'){AU.sfx('charge');addRing(this.x,GROUND-60,this.pal.trim,34);}
else if(k==='hk'||k==='al'||k==='cmd')AU.sfx(this.CH.weapon==='sword'||this.CH.weapon==='greatsword'||this.CH.weapon==='mirror'?'slash':'swingH');
else if(k==='aa'){AU.sfx('swingH');sparks(this.x,GROUND-40,this.pal.fx,7,6);}
else if(k==='quake')AU.sfx('charge');
else if(k==='dive'){AU.sfx('dash');addTracer(this.x,GROUND+this.y-60,this.x+this.facing*40,GROUND+this.y-20,this.pal.fx);}
else if(!m.spawn)AU.sfx('whoosh');
if(m.cname&&!G.demo&&this.id===0)addText(this.x,GROUND-172,m.cname,this.pal.fx2,14);
this.move.beatCast=!!this.onBeat;kitOnStart(this,k,this.move);}
physics(){if(this.y<0||this.vy<0){this.vy+=this.CH.grav*(G.mod.grav||1);this.y+=this.vy;if(this.y>=0){this.y=0;this.vy=0;this.land();}}this.x=clamp(this.x+this.vx,70,WORLD-70);}
land(){this.airDashed=false;this.airDashes=0;this.runT=0;
if(this.state==='ko'){this.vx*=.4;addDust(this.x,GROUND,7);return;}
if(this.move&&this.move.meteor){this.moveT=this.move.startup;this.vx=0;this.airUsed=false;shake(15);AU.sfx('quake');AU.sfx('slam');addRing(this.x,GROUND-8,this.pal.fx,130);addRing(this.x,GROUND-8,'#fff',70);addPillar(this.x,this.pal.fx,60);addDust(this.x,GROUND,12);sparks(this.x,GROUND-20,this.pal.fx,16,10);return;}
if(this.downPending){this.downPending=false;this.state='down';this.stateT=48;this.stun=0;this.move=null;addDust(this.x,GROUND,6);AU.sfx('slam');shake(4);return;}
if(this.move&&this.move.dive){this.move=null;this.state='land';this.stateT=10;addDust(this.x,GROUND,6);AU.sfx('slam');shake(4);addRing(this.x,GROUND-6,this.pal.fx,54);return;}
if(this.move&&this.move.air){this.move=null;this.state='land';this.stateT=5;addDust(this.x,GROUND,3);return;}
if(this.move&&this.move.rise){this.move=null;this.state='land';this.stateT=12;addDust(this.x,GROUND,4);return;}
if(this.state==='jump'){this.state='idle';addDust(this.x,GROUND,3);}this.airUsed=false;}
moveStep(ctrl,opp){const m=this.move;this.moveT++;
if(m.meteor){if(this.moveT===2){this.vy=-19;this.y=-.01;this.invuln=Math.max(this.invuln,30);addDust(this.x,GROUND,5);}
if(this.moveT===18){this.x=clamp(opp.x,90,WORLD-90);this.y=-300;this.vy=26;this.vx=0;addMark(this.x,this.pal.fx,14);addTracer(this.x,GROUND-320,this.x,GROUND-60,this.pal.fx);AU.sfx('meteorfall');}
if(this.moveT>18&&this.y<0)this.moveT=18;}
if(m.lunge){const[a,b,s]=m.lunge;this.vx=(this.moveT>=a&&this.moveT<=b)?this.facing*s:this.vx*.8;}
else if(!m.air)this.vx*=.8;
if(m.spawn&&this.moveT===m.spawn)spawnProjectile(this,m);
if(m.quakeFx&&this.moveT===m.startup){shake(11);AU.sfx('quake');addRing(this.x,GROUND-6,this.pal.fx,120);addRing(this.x,GROUND-6,'#fff',60);addPillar(this.x-this.facing*30,this.pal.fx,44);addPillar(this.x+this.facing*46,this.pal.fx2,30);addDust(this.x,GROUND,12);sparks(this.x,GROUND-14,this.pal.fx,14,9);}
if(m.dive&&this.moveT===m.startup){this.vy=11.5;this.vx=this.facing*9.6;addTracer(this.x-this.facing*30,GROUND+this.y-70,this.x,GROUND+this.y-30,this.pal.fx);}
if(m.spinFx&&this.moveT===m.startup){addRing(this.x,GROUND-60,this.pal.fx,80);AU.sfx('swingH');}
if(m.rise&&this.moveT===m.startup){this.vy=m.rise;this.y=-.01;AU.sfx('swingH');sparks(this.x,GROUND-40,this.pal.fx,9,7);}
if(m.throw&&this.moveT===m.startup)tryThrow(this,opp);
kitOnTick(this,m);
const target=this.cancelPick(ctrl);
 if(target){const tm=this.MV[target];const _wlOk=(this.CH.weapon==='dragonheir'&&typeof wlChainOk==='function')?wlChainOk(this,target,m,ctrl):false;if(_wlOk||((this.connected||m.freeCancel)&&m.chain&&tm.chain>m.chain&&!m.air&&!m.throw)){this.startMove(target);return;}else if(!this.buf){this.buf=target;this.bufT=10;}}
if(this.move&&this.moveT>=m.total){if(m.special&&!this.connected)this.gainMeter(2);this.move=null;this.state='idle';if(this.buf&&this.bufT>0){const b=this.buf;this.buf=null;this.startMove(b);}}}
update(ctrl,opp){this.ctrl=ctrl;this.animT++;
if(this.flashT>0)this.flashT--;if(this.invuln>0)this.invuln--;if(this.frozen>0)this.frozen--;if(this.guardFlash>0)this.guardFlash--;
if(this.meterLock>0)this.meterLock--;if(this.justCool>0)this.justCool--;if(this.rootT>0)this.rootT--;if(this.magT>0)this.magT--;if(this.chillT>0)this.chillT--;if(this.inkT>0)this.inkT--;
if(this.PS.mirror){this.mirrorT++;if(this.mirrorT>=240&&this.mirror<3){this.mirror++;this.mirrorT=0;if(!G.demo)addText(this.x,GROUND-150,'镜 +1','#9ff2ff',13);}}
if(this.bufT>0)this.bufT--;else this.buf=null;
if(this.ghostDelay>0)this.ghostDelay--;else if(this.ghostHp>this.hp)this.ghostHp=Math.max(this.hp,this.ghostHp-3.2);
if(G.training&&G.training.autoHeal&&this.stun<=0&&G.phase==='fight'&&this.hp<this.maxHp&&G.frame%4===0){this.hp=Math.min(this.maxHp,this.hp+4);this.ghostHp=this.hp;}
const back=(ctrl.left&&this.facing===1)||(ctrl.right&&this.facing===-1);
const guarding=back||!!ctrl.guard;
/* ★ 精防判定：只在「从非防御 → 防御」且自身自由时记录一次轻点 */
if(guarding&&!this.prevGuard&&this.stun<=0&&!this.move&&this.state!=='dash'&&this.state!=='backdash')this.guardTap=G.frame;
this.prevGuard=guarding;this.guarding=guarding;
if(guarding)this.blockLow=!!ctrl.down;
 if(this.state==='ko'||this.state==='win'||this.state==='intro'){this.physics();return;}
 if(this.timeStopT>0){this.timeStopT--;this.move=null;this.buf=null;this.vx=0;this.state='idle';return;}
if(!this.burnout)this.drive=Math.min(600,this.drive+(this.PS.dregen||.26)*(G.mod.dregen||1)*(this.skinFeatId==='bubble'?1.2:1));
else{this.drive=Math.min(600,this.drive+.7*(G.mod.dregen||1));if(this.drive>=600){this.burnout=false;AU.sfx('recover');if(!G.demo)addText(this.x,GROUND-140,'斗气回复','#22e6ff',16);}}
if(G.training&&this.id===0){if(G.training.infDrive){this.drive=600;this.burnout=false;}if(G.training.infMeter&&this.meterLock<=0)this.meter=100;}
if(this.state==='down'){this.stateT--;this.physics();if(this.stateT<=0){this.state='getup';this.stateT=18;this.invuln=26;}return;}
if(this.state==='getup'){this.stateT--;if(this.stateT<=0)this.state='idle';return;}
if(this.state==='land'){this.stateT--;if(this.stateT<=0)this.state='idle';return;}
if(this.stun>0){this.stun--;this.vx*=.86;this.physics();if(this.stun<=0&&this.y===0&&!this.downPending)this.state='idle';return;}
const rooted=this.rootT>0;
if(this.state==='dash'||this.state==='backdash'){this.stateT--;
if(this.stateT<15){const atk=this.pickAttack(ctrl,opp);if(atk){this.startMove(atk);this.physics();return;}}
if(this.state==='dash'&&ctrl.e.up&&!rooted){this.vy=this.CH.jump;this.vx=this.facing*7.6;this.state='jump';this.airUsed=false;this.airDashed=false;this.airDashes=0;AU.sfx('jump');this.physics();return;}
if(this.stateT<=0){const fwdHeld=this.facing===1?ctrl.right:ctrl.left;
if(this.state==='dash'&&this.dashHold&&(fwdHeld||ctrl.run)&&!ctrl.down&&!rooted){this.startRun();}else{this.state='idle';this.vx*=.4;}}
this.physics();return;}
if(this.state==='run'){this.runT++;
const fwdHeld=(this.facing===1?ctrl.right:ctrl.left)||ctrl.run;
const atk=this.pickAttack(ctrl,opp);if(atk){this.startMove(atk);this.physics();return;}
if(ctrl.e.up&&!rooted){this.vy=this.CH.jump;this.vx=this.facing*7.8;this.state='jump';this.airUsed=false;this.airDashed=false;this.airDashes=0;AU.sfx('jump');this.physics();return;}
if(!fwdHeld||ctrl.down||back||rooted){this.state='idle';this.vx*=.45;}
else{this.vx=this.facing*this.runSpeed();
if(this.runT%4===0){addDust(this.x-this.facing*10,GROUND,2);addP({type:'ember',x:this.x-this.facing*18,y:GROUND-rnd(20,90),vx:-this.facing*1.4,vy:rnd(-.6,.2),life:12,max:12,size:rnd(1.6,3),col:this.pal.fx});}
if(this.runT%9===0)addTracer(this.x-this.facing*60,GROUND-58,this.x-this.facing*10,GROUND-58,this.pal.fx);}
this.physics();return;}
if(this.move){this.moveStep(ctrl,opp);this.physics();return;}
this.route.length=0;
if(this.y===0&&opp.x!==this.x)this.facing=opp.x>this.x?1:-1;
const e=ctrl.e,dir=(ctrl.right?1:0)-(ctrl.left?1:0),g=this.y===0;
if(e.left)this.tap(-1);if(e.right)this.tap(1);
if(this.state==='dash'||this.state==='backdash'||this.state==='run'){this.physics();return;}
if(g&&ctrl.run&&!ctrl.down&&!back&&!this.move&&!rooted)this.startRun();
if(this.state==='run'){this.physics();return;}
const atk=this.pickAttack(ctrl,opp);if(atk)this.startMove(atk);
if(!this.move){
if(e.up&&g&&!rooted){this.vy=this.CH.jump;this.vx=dir*5.4;this.state='jump';this.airUsed=false;this.airDashed=false;this.airDashes=0;AU.sfx('jump');}
else if(ctrl.down&&g){this.state=guarding?'guard':'crouch';this.blockLow=true;this.vx=0;}
 else if(dir&&g){this.vx=dir*this.CH.walk*(G.mod.speed||1)*(rooted?.45:1)*(dir===-this.facing?(guarding?.7:.82):1)*(this.chillT>0?.62:1)*(this.inkT>0?.7:1)*(this.PS.tide&&this.tide==='ebb'?1.25:1)*(this.PS.form&&this.form==='peng'?1.2:1)*(this.mountT>0?1.3:1)*(this.wlAwake>0?1.1:1)*(this.wineForm?1.15:1)*(this.skinSpd||1);this.state=(guarding&&dir===-this.facing)?'guard':'walk';}
else if(g){this.state=guarding?'guard':'idle';this.vx*=.7;}
else if(this.airDashed)this.vx*=.94;}
this.physics();}}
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
/* ---------- 角色专属特技 KIT ---------- */
const KIT={
 fist:{trait:'【炎爆】波动拳命中引发炎爆范围伤害；烈焰震地留下火柱；升龙拳附带火焰追打。',
  projDeco(p,f,m,spec,ex){p.explode={ratio:ex?.3:.45,r:ex?78:88,push:8};},
  onStart(f,k,m){if(k==='impact'&&m.kin==='rush')addFlame(f.x,GROUND-50,f.pal.fx,8,14);if(k==='quake')addRing(f.x,GROUND-10,f.pal.fx,100);},
  onHit(att,def,m,px,py,isProj){if(m.noElem)return;
   if(!isProj&&att.moveKey==='aa'&&att.move===m){addPillar(def.x,att.pal.fx,38);addFlame(def.x,GROUND-60,att.pal.fx,7,18);}
   if(!isProj&&att.moveKey==='quake')for(const dx of[-56,0,56])addPillar(def.x+dx,att.pal.fx,24);
   if(!isProj&&m.kin==='rush'){addRing(def.x,GROUND-40,att.pal.fx,74);addFlame(def.x,GROUND-60,att.pal.fx,10,22);}
  },
  ambient(f){if(G.frame%9===0)addP({type:'ember',x:f.x+rnd(-26,26),y:GROUND+f.y-rnd(10,90),vx:rnd(-.3,.3),vy:rnd(-1.8,-.6),life:28,max:28,size:rnd(1.5,3),col:'#ff9a1f'});}
 },
 claw:{trait:'【雷遁】苦无命中引来落雷追斩并麻痹；影闪瞬移后追加雷光；空中可二段冲刺。',
  projDeco(p,f,m,spec,ex){p.chainZap={ratio:ex?.13:.22,dmgBase:p.dmg};},
  onStart(f,k,m){if(k==='proj'||k==='ex'||k==='lowu'||k==='exlow')addBolt(f.x+f.facing*30,GROUND-72,f.x+f.facing*74,GROUND-72,f.pal.fx,2,6);if(k==='dashlp'||k==='dashatk')addTracer(f.x-f.facing*60,GROUND-56,f.x,GROUND-56,f.pal.fx);},
  onHit(att,def,m,px,py,isProj){if(m.noElem)return;
   if(isProj&&m.chainZap){const tx=def.x,ty=GROUND+def.y-70;
    addBolt(tx-22,GROUND-320,tx,ty,att.pal.fx,4,10);addBolt(tx+rnd(-16,16),GROUND-280,tx,ty,att.pal.fx2,2.5,9);addRing(tx,ty,att.pal.fx,52);AU.sfx('just');shake(4);
    resolveHit(att,def,{dmg:Math.max(3,Math.round(m.chainZap.dmgBase*m.chainZap.ratio)),hs:22,bs:10,push:2,level:'mid',special:true,chip:6,hitstop:3,shake:3,sfx:'hitM',noElem:true},def.x-att.facing*10,ty,true);}
   if(!isProj&&m.kin==='teleport'){addBolt(def.x+rnd(-40,40),GROUND-260,def.x,GROUND-70,att.pal.fx,4,9);addTracer(att.x-att.facing*70,GROUND-58,att.x,GROUND-58,att.pal.fx);}
   if(!isProj&&att.moveKey==='aa')addBolt(px,py,px+rnd(-30,30),py-rnd(50,90),att.pal.fx,3,8);
  },
  ambient(f){if(G.frame%11===0)addBolt(f.x+rnd(-22,22),GROUND+f.y-rnd(20,86),f.x+rnd(-26,26),GROUND+f.y-rnd(10,74),f.pal.fx,1.4,5);}
 },
 sword:{trait:'【苍风】剑气贯穿并吞噬对方飞行道具；燕返贯闪命中后追加交叉风刃，击退极强。',
  projDeco(p,f,m,spec,ex){p.pierceProj=true;if(!ex&&!m.lowProj&&!p.low){p.growOnPierce=.1;}},
  onBlock(att,def,m,isProj){if(isProj){def.vx*=1.4;addStreak(def.x,GROUND-64,-Math.sign(def.x-att.x)*7,rnd(-1,1),26,att.pal.fx);}},
  onHit(att,def,m,px,py,isProj){if(m.noElem)return;
   if(isProj){addArc(px+18,py,52,-1.4,.6,att.pal.fx,9,13);addArc(px+8,py,40,-1.1,.9,'#fff',4,11);addStreak(px,py,att.facing*9,rnd(-2,2),28,att.pal.fx);}
   if(!isProj&&m.kin==='pass'){const tx=def.x;
    addArc(tx,GROUND-64,66,-1.5,.7,'#fff',7,14);addArc(tx,GROUND-64,54,.7,2.6,att.pal.fx,9,14);addRing(tx,GROUND-64,att.pal.fx,64);
    resolveHit(att,def,{dmg:Math.max(3,Math.round(att.CH.o.dmg*.24)),hs:14,bs:12,push:11,level:'mid',special:true,chip:8,hitstop:4,shake:5,sfx:'slash',noElem:true},def.x-att.facing*12,GROUND-70,false);}
  },
  ambient(f){if(G.frame%8===0)addP({type:'streak',x:f.x+rnd(-40,40),y:GROUND+f.y-rnd(10,100),vx:rnd(-3,-1)*f.facing,vy:rnd(-.6,.6),len:rnd(14,24),col:f.pal.fx,life:14,max:14});}
 },
 ice:{trait:'【极寒】冰棱与滑斩让对手冻结，并留下冰面持续「冰缓」减速；控场之王。',
  projDeco(p,f,m,spec,ex){p.chill=150;},
  onHit(att,def,m,px,py,isProj){if(m.noElem)return;
   if(isProj&&m.chill){def.chillT=Math.max(def.chillT||0,m.chill);addShard(px,py,att.pal.fx2,6,5,[att.pal.fx2,att.pal.fx,'#fff']);if(Math.random()<.6)G.marks.push({x:def.x,col:att.pal.fx,kind:'ice',t:0,dur:90});}
   if(!isProj&&m.kin==='pass'){def.frozen=Math.max(def.frozen||0,30);addPillar(def.x,att.pal.fx,34);addShock(def.x,GROUND-8,90,att.pal.fx2,16);AU.sfx('ice');}
  },
  ambient(f){if(G.frame%7===0)addP({type:'shard',x:f.x+rnd(-34,34),y:GROUND+f.y-rnd(20,100),vx:rnd(-.5,.5),vy:rnd(.2,.8),rot:rnd(0,6),vr:.05,grav:.01,life:36,max:36,size:rnd(2.5,4),col:f.pal.fx2});}
 },
 fan:{trait:'【花舞】樱吹雪飞行后分裂成三枚花瓣；花蝶乱舞命中后绽开追踪花蝶，EX 命中溅射花瓣。',
  projDeco(p,f,m,spec,ex){if(!ex&&!m.airProj&&!m.lowProj)p.split={at:26,n:3,ratio:.52,homing:true,shape:'petal',spdMul:.8};else if(ex)p.onHitSplit={n:2,ratio:1.4};},
  onHit(att,def,m,px,py,isProj){if(m.noElem)return;
   if(isProj&&m.onHitSplit&&m.proj&&!m.proj.didHitSplit){m.proj.didHitSplit=true;const n=m.onHitSplit.n;
    for(let i=0;i<n;i++)emitProj(att,{x:px,y:py-8,vx:0,vy:0,r:10,dmg:Math.max(3,Math.round((m.dmg||20)*.5)),shape:'petal',homing:true,hspd:6.2,spd:6.2,kit:'fan',t:-i*3,child:true,life:50,noSplit:true});}
   if(!isProj&&m.kin==='teleport'&&!m.didButterfly){m.didButterfly=true;
    for(let i=0;i<4;i++)emitProj(att,{x:def.x-att.facing*36,y:GROUND-64-i*16,vx:0,vy:0,r:13,dmg:Math.max(3,Math.round(att.CH.o.dmg*.12)),shape:'petal',homing:true,hspd:5.6+i*.4,spd:5.6+i*.4,kit:'fan',t:-8-i*4,child:true,life:76,noSplit:true});
    addGlyph(def.x,GROUND-144,'樱',att.pal.fx2,30);}
  },
  onStart(f,k,m){if(k==='proj'||k==='ex'||k==='lowu'||k==='exlow')for(let i=0;i<4;i++)addP({type:'petal',x:f.x+f.facing*40,y:GROUND-70,vx:f.facing*rnd(1,3),vy:rnd(-1.4,.6),life:22,max:22,size:rnd(2.5,4.5),col:f.pal.fx2});},
  ambient(f){if(G.frame%5===0)addP({type:'petal',x:f.x+rnd(-60,60),y:GROUND+f.y-rnd(10,120),vx:rnd(-.9,.1),vy:rnd(.3,.9),life:44,max:44,size:rnd(2,3.8),col:f.pal.fx});}
 },
 hammer:{trait:'【崩山】裂地飞斧落地引发地裂震波；崩山冲撞全程霸体，命中后震裂地面追加伤害。',
  projDeco(p,f,m,spec,ex){if(m.lowProj)p.explode={ratio:.34,r:84,push:7};else p.landQuake={ratio:ex?.36:.5,r:118,push:10};},
  onBlock(att,def,m,isProj){if(m.guardcrush||m.kin==='rush'){def.drive=Math.max(0,def.drive-18);}},
  onHit(att,def,m,px,py,isProj){if(m.noElem)return;
   if(!isProj&&m.kin==='rush'&&att.move){
    addShock(def.x,GROUND-8,120,att.pal.fx,20);addDust(def.x,GROUND,12);addShard(def.x,GROUND-20,'#c9a878',10,8);shake(10);G.flash=Math.max(G.flash,.16);G.flashColor=att.pal.fx;
    if(!m.quakeAdded){m.quakeAdded=true;resolveHit(att,def,{dmg:Math.max(4,Math.round(att.CH.o.dmg*.22)),hs:16,bs:14,push:8,level:'mid',special:true,chip:16,hitstop:6,shake:8,sfx:'quake',knockdown:true,noElem:true},def.x-att.facing*12,GROUND-24,false);}
   }
   if(!isProj&&(att.moveKey==='quake'||att.moveKey==='cmd'||att.moveKey==='hk')){addShard(px,py,'#c9a878',6,6);addDust(px,GROUND,5);}
  },
  ambient(f){if(G.frame%16===0)addDust(f.x,GROUND,1);}
 },
 gun:{trait:'【枪斗】穿甲弹贯穿飞行道具并削减对手斗气；影鸦突袭瞬移后零距离补射两枪。',
  projDeco(p,f,m,spec,ex){p.pierceProj=true;p.drainDrive=ex?22:46;},
  onBlock(att,def,m,isProj){if(isProj&&m.drainDrive){def.drive=Math.max(0,def.drive-m.drainDrive*.7);sparks(def.x,GROUND-70,att.pal.fx2,6,4);if(!G.demo)addText(def.x,GROUND-150,'破气','#b48aff',14);}},
  onHit(att,def,m,px,py,isProj){if(m.noElem)return;
   if(isProj&&m.drainDrive){def.drive=Math.max(0,def.drive-m.drainDrive);sparks(def.x,GROUND-70,att.pal.fx2,6,4);if(!G.demo)addText(def.x,GROUND-160,'破气 -'+m.drainDrive,'#b48aff',14);}
   if(!isProj&&m.kin==='teleport'&&!m.gunFin){m.gunFin=true;const ox=def.x-att.facing*58;
    for(let i=0;i<2;i++){addTracer(ox,GROUND-66-i*10,def.x,GROUND-62,att.pal.fx2);addSmoke(ox,GROUND-66-i*10,2,'#5a4a7a');addP({type:'flash',x:ox,y:GROUND-66-i*10,life:6,max:6,size:22,col:att.pal.fx2});
     resolveHit(att,def,{dmg:Math.max(3,Math.round(att.CH.o.dmg*.12)),hs:12,bs:10,push:2,level:'mid',special:true,chip:6,hitstop:2,shake:3,sfx:'gun',noElem:true},def.x-att.facing*12,GROUND-62,true);}
    AU.sfx('gun');}
  },
  onStart(f,k,m){if(k==='proj'||k==='ex'||k==='lowu'||k==='exlow'||k==='airu'){addP({type:'flash',x:f.x+f.facing*52,y:GROUND-72,life:6,max:6,size:22,col:f.pal.fx2});addSmoke(f.x+f.facing*50,GROUND-74,2,'#5a4a7a');}},
  ambient(f){if(G.frame%14===0)addP({type:'smoke',x:f.x-f.facing*14,y:GROUND-30,vx:rnd(-.3,.3),vy:rnd(-.7,-.2),life:26,max:26,size:rnd(5,9),col:'#3a2b5c'});}
 },
 talisman:{trait:'【灵符】镇灵符自动追踪并爆出圣光镇魂；圣光升腾命中后召唤双符追击；下段符可封路。',
  projDeco(p,f,m,spec,ex){p.homing=true;p.hspd=Math.abs(p.vx)||7;p.explode={ratio:.26,r:72};p.life=170;},
  onHit(att,def,m,px,py,isProj){if(m.noElem)return;
   if(isProj){def.stun+=6;addGlyph(px,py-30,'封',att.pal.fx2,24,22);}
   if(!isProj&&m.kin==='rise'&&!m.talFollow){m.talFollow=true;
    for(let i=0;i<2;i++)emitProj(att,{x:att.x,y:GROUND-86-i*20,vx:0,vy:0,r:12,hits:1,dmg:Math.max(3,Math.round(att.CH.o.dmg*.26)),shape:'charm',homing:true,hspd:6.8,spd:6.8,kit:'talisman',t:-16-i*6,ex:false,child:true,life:80,phase:i*2});}
   if(!isProj&&m.kin==='drush')addPillar(def.x,att.pal.fx2,44);
  },
  onStart(f,k,m){if(k==='impact'&&m.kin==='rise'){addPillar(f.x,f.pal.fx2,40);addRing(f.x,GROUND-60,f.pal.fx2,70);}},
  ambient(f){if(G.frame%12===0)addP({type:'petal',x:f.x+rnd(-26,26),y:GROUND+f.y-rnd(30,100),vx:rnd(-.3,.3),vy:rnd(-.5,-.1),life:38,max:38,size:rnd(3,5),col:'#fff2c8'});}
 },
 chain:{trait:'【锁魂】钩爪命中把对手拉到面前并追加锁链回拉；狂焰回旋命中后甩出两道锁魂焰。',
  projDeco(p,f,m,spec,ex){p.reel=true;},
  onHit(att,def,m,px,py,isProj){if(m.noElem)return;
   if(isProj){addTracer(att.x+att.facing*40,GROUND-62,px,py,att.pal.metal);addTracer(att.x+att.facing*40,GROUND-62,px,py,att.pal.fx);
    const dir=att.x<def.x?1:-1;def.vx=-dir*11;att.gainDrive(12);sparks(px,py,att.pal.fx,8,6);}
   if(!isProj&&m.kin==='spin'&&!m.chainFlare){m.chainFlare=true;
    for(let i=0;i<2;i++)emitProj(att,{x:att.x,y:GROUND-(i?88:54),vx:att.facing*(7.5+i*.8),vy:0,r:13,hits:1,dmg:Math.max(3,Math.round(att.CH.o.dmg*.19)),shape:'spike',kit:'chain',ex:false,child:true,phase:i*2.4,t:-i*4});
    addRing(att.x,GROUND-60,att.pal.fx,86);addFlame(att.x,GROUND-60,att.pal.fx,8,20);}
   if(!isProj&&(att.moveKey==='cmd'||att.moveKey==='aa'))addTracer(att.x+att.facing*20,GROUND-64,px,py,att.pal.fx);
  },
  onStart(f,k,m){if(k==='impact'&&m.kin==='spin')addFlame(f.x,GROUND-56,f.pal.fx,7,18);},
  ambient(f){if(G.frame%7===0)addP({type:'flame',x:f.x+rnd(-14,14),y:GROUND+f.y-rnd(30,90),vx:rnd(-.3,.3),vy:rnd(-1.6,-.6),life:18,max:18,size:rnd(4,8),col:'#ff5a2f'});}
 },
 orbstaff:{trait:'【星辉】双星坠落与星屑爆发命中后溅射追踪星屑；奥义银河倾泻三连巨星坠击。',
  projDeco(p,f,m,spec,ex){p.starBurst=true;},
  onHit(att,def,m,px,py,isProj){if(m.noElem)return;
   if(isProj&&m.starBurst&&m.proj&&!m.proj.didStar){m.proj.didStar=true;addStarBurst(px,py,att.pal.fx2,6,6);
    const n=m.proj.ex?1:2;for(let i=0;i<n;i++)emitProj(att,{x:px,y:py-10,vx:0,vy:0,r:10,hits:1,dmg:Math.max(3,Math.round((m.dmg||20)*.3)),shape:'star',homing:true,hspd:6.4,spd:6.4,kit:'orbstaff',t:-10-i*5,ex:false,child:true,life:56,phase:rnd(0,6)});}
   if(!isProj&&m.kin==='rise'&&!m.starFollow){m.starFollow=true;
    for(let i=0;i<3;i++)emitProj(att,{x:def.x+rnd(-30,30),y:GROUND-140,vx:0,vy:0,r:11,hits:1,dmg:Math.max(3,Math.round(att.CH.o.dmg*.2)),shape:'star',homing:true,hspd:6.8,spd:6.8,kit:'orbstaff',t:-14-i*5,ex:false,child:true,life:70,phase:i*2});}
  },
  onStart(f,k,m){if(k==='impact'&&m.kin==='rise'){addStarBurst(f.x,GROUND-80,f.pal.fx2,10,8);addRing(f.x,GROUND-60,f.pal.fx,90);}},
  ambient(f){if(G.frame%8===0)addP({type:'pstar',x:f.x+rnd(-40,40),y:GROUND+f.y-rnd(20,110),vx:rnd(-.2,.2),vy:rnd(-.6,-.1),life:30,max:30,size:rnd(3,6),col:f.pal.fx2});}
 },
 dragonclaw:{trait:'【龙皇】龙息·苍炎贯穿弹道并爆裂；龙影突袭瞬身霸体，命中后追加龙爪横扫。',
  projDeco(p,f,m,spec,ex){p.pierceProj=true;p.explode={ratio:ex?.26:.38,r:ex?96:104,push:10};},
  onHit(att,def,m,px,py,isProj){if(m.noElem)return;
   if(isProj){addGlyph(px,py-34,'龍',att.pal.fx2,26,22);addFlame(px,py,att.pal.fx,8,18);}
   if(!isProj&&m.kin==='drush'&&!m.tailSweep){m.tailSweep=true;addArc(def.x,GROUND-64,74,.5,2.8,att.pal.fx,12,14);addArc(def.x,GROUND-64,58,.5,2.8,'#fff',5,12);addFlame(def.x,GROUND-50,att.pal.fx,8,22);
    resolveHit(att,def,{dmg:Math.max(4,Math.round(att.CH.o.dmg*.26)),hs:20,bs:14,push:12,level:'mid',special:true,chip:18,hitstop:5,shake:8,sfx:'hitH',noElem:true},def.x-att.facing*14,GROUND-64,false);}
  },
  onStart(f,k,m){if(k==='impact'){addFlame(f.x,GROUND-56,f.pal.fx,8,16);addRing(f.x,GROUND-56,f.pal.fx2,64);}},
  ambient(f){if(G.frame%9===0)addP({type:'flame',x:f.x+rnd(-20,20),y:GROUND+f.y-rnd(20,90),vx:rnd(-.3,.3),vy:rnd(-1.6,-.6),life:20,max:20,size:rnd(4,8),col:'#ffc23f'});}
 },
 greatsword:{trait:'【真龙】大剑气巨型贯穿并爆裂；天坠龙皇爆命中追加龙皇震；真龙剑掷出附带壁咚。',
  projDeco(p,f,m,spec,ex){p.pierceProj=true;p.explode={ratio:ex?.2:.42,r:ex?110:134,push:12};},
  onHit(att,def,m,px,py,isProj){if(m.noElem)return;
   if(isProj){addGlyph(px,py-38,'皇',att.pal.fx2,30,24);addRing(px,py,att.pal.fx2,90);addFlame(px,py,att.pal.fx,10,24);}
   if(!isProj&&m.meteor&&!m.meteorFin){m.meteorFin=true;
    addShock(def.x,GROUND-8,150,att.pal.fx,22);addPillar(def.x,att.pal.fx,72);addPillar(def.x,att.pal.fx2,40);addGlyph(def.x,GROUND-180,'皇',att.pal.fx2,44,30);shake(12);
    resolveHit(att,def,{dmg:Math.max(4,Math.round(att.CH.o.dmg*.2)),hs:18,bs:14,push:9,level:'mid',special:true,chip:20,hitstop:6,shake:8,sfx:'quake',noElem:true},def.x-att.facing*14,GROUND-40,false);}
  },
  onStart(f,k,m){if(k==='impact'&&m.meteor)addGlyph(f.x,GROUND-170,'皇',f.pal.fx2,40,30);},
  ambient(f){if(G.frame%6===0)addP({type:'pstar',x:f.x+rnd(-46,46),y:GROUND+f.y-rnd(10,120),vx:rnd(-.3,.3),vy:rnd(-1.2,-.4),life:30,max:30,size:rnd(3,6),col:'#ffe9a8'});}
 },
 brush:{trait:'【墨韵】墨龙点睛命中泼墨：额外叠 2 层墨韵并让对手「墨染」减速；笔走龙蛇命中叠墨并炸开墨花。',
  projDeco(p,f,m,spec,ex){p.inkApp=ex?1:2;p.chillInk=ex?80:130;},
  onHit(att,def,m,px,py,isProj){if(m.noElem)return;
   if(isProj){att.ink=Math.min(5,att.ink+(m.inkApp||1));def.inkT=Math.max(def.inkT||0,m.chillInk||100);addInk(px,py,'#16161e',7);addInk(px,py,att.pal.fx2,2);if(!G.demo&&(m.inkApp||0)>=2)addText(def.x,GROUND-164,'墨染 +'+m.inkApp,'#f4f0e4',15);}
   if(!isProj&&m.kin==='pass'){att.ink=Math.min(5,att.ink+1);addInk(def.x,GROUND-66,'#16161e',10);addRing(def.x,GROUND-66,att.pal.fx2,60);}
  },
  onStart(f,k,m){if(k==='impact'&&m.kin==='pass')addInk(f.x+f.facing*30,GROUND-64,'#16161e',6);},
  ambient(f){if(G.frame%9===0)addP({type:'dust',x:f.x+rnd(-26,26),y:GROUND+f.y-rnd(10,100),vx:rnd(-.3,.3),vy:rnd(-.9,-.2),life:26,max:26,size:rnd(2,5),col:'#1c1c26'});}
 },
 railgun:{trait:'【极性】磁轨弹贯穿弹道并标记磁极；斥极冲撞对被标记者双倍击退并壁咚，EX 将其吸到面前。',
  projDeco(p,f,m,spec,ex){p.pierceProj=true;p.magPull=ex;},
  onHit(att,def,m,px,py,isProj){if(m.noElem)return;
   if(isProj){for(let i=0;i<2;i++)addBolt(px,py,px+rnd(-34,34),py+rnd(-30,30),i?att.pal.fx2:att.pal.fx,2.5,7);def.magT=Math.max(def.magT||0,360);}
   if(!isProj&&m.kin==='rush'){addRing(def.x,GROUND-60,att.pal.fx,96);addRing(def.x,GROUND-60,att.pal.fx2,56);for(let i=0;i<4;i++)addBolt(def.x,GROUND-60,def.x+rnd(-70,70),GROUND-rnd(20,120),i%2?att.pal.fx:att.pal.fx2,3,9);}
  },
  onStart(f,k,m){if(k==='impact')for(let i=0;i<2;i++)addBolt(f.x,f.y-64,f.x+rnd(-40,40),f.y-rnd(30,90),f.pal.fx,2.2,6);},
  ambient(f){if(G.frame%9===0)addBolt(f.x+rnd(-24,24),f.y-72,f.x+rnd(-26,26),f.y-64,f.pal.fx,1.6,5);}
 },
 drumstick:{trait:'【节拍】踩在 120BPM 拍点上发出的鼓震波更大更快更痛；回旋鼓击命中后追加一次震鼓。',
  projDeco(p,f,m,spec,ex){if(m.beatCast){p.r*=1.35;p.dmg=Math.round(p.dmg*1.2);p.vx*=1.18;p.beatBig=true;}},
  onHit(att,def,m,px,py,isProj){if(m.noElem)return;
   if(isProj){addShock(px,py,84,att.pal.fx,18);addShock(px,py,52,att.pal.fx2,15);if(m.proj&&m.proj.beatBig)addGlyph(px,py-36,'鼓',att.pal.fx2,30,24);}
   if(!isProj&&m.kin==='spin'&&!m.drumFin){m.drumFin=true;addShock(def.x,GROUND-8,120,att.pal.fx,20);addRing(def.x,GROUND-60,att.pal.fx2,70);
    resolveHit(att,def,{dmg:Math.max(4,Math.round(att.CH.o.dmg*.24)),hs:18,bs:14,push:9,level:'mid',special:true,chip:14,hitstop:5,shake:8,sfx:'drum',noElem:true},def.x-att.facing*14,GROUND-60,false);}
   if(!isProj&&(att.moveKey==='cmd'||att.moveKey==='quake'))addShock(px,GROUND-8,90,att.pal.fx,16);
  },
  onStart(f,k,m){if(k==='proj'||k==='ex'||k==='lowu'||k==='exlow'){addRing(f.x,GROUND-60,f.pal.fx2,f.onBeat?64:40);if(f.onBeat)addGlyph(f.x,GROUND-150,'ON BEAT',f.pal.fx2,18,22);}},
  ambient(f){if(G.frame%30===0)addRing(f.x,GROUND-6,f.pal.fx,46);}
 },
 vine:{trait:'【缠绕】所有藤系命中都会叠加缠绕层（含升腾）；满 3 层禁足 90 帧；种子落地生根。',
  projDeco(p,f,m,spec,ex){p.plantOnEnd=true;if(m.lowProj||p.low)p.explode={ratio:.24,r:72,low:true,ratioLow:1};},
  onHit(att,def,m,px,py,isProj){if(m.noElem)return;
   if(isProj)addLeaf(px,py,att.pal.fx,6);
   if(!isProj&&m.kin==='rise'){def.rootN=Math.min(3,(def.rootN||0)+2);addLeaf(def.x,GROUND-30,att.pal.fx,8);addPillar(def.x,att.pal.fx,30);
    if(def.rootN>=3){def.rootN=0;def.rootT=90;if(!G.demo)addText(def.x,GROUND-166,'缠绕·禁足!','#3bff9e',18);AU.sfx('vine');sparks(def.x,GROUND-30,'#3bff9e',12,6);}}
  },
  onStart(f,k,m){if(k==='impact'&&m.kin==='rise')addLeaf(f.x,GROUND-20,f.pal.fx,8);},
  ambient(f){if(G.frame%10===0)addP({type:'leaf',x:f.x+rnd(-34,34),y:GROUND+f.y-rnd(10,110),vx:rnd(-.5,.5),vy:rnd(.2,.8),rot:rnd(0,6),vr:.08,grav:.01,life:40,max:40,size:rnd(3,5.5),col:f.pal.fx});}
 },
 mirror:{trait:'【镜盾】镜刃命中回收 1 面镜（可再挡一次致命伤）；幻影镜袭命中后留下镜像分身追击。',
  projDeco(p,f,m,spec,ex){if(!ex&&!p.air&&!m.lowProj)p.recoverMirror=true;else if(ex)p.split={at:14,n:2,ratio:.36,homing:true,shape:'glass',spdMul:.85};},
  onHit(att,def,m,px,py,isProj){if(m.noElem)return;
   if(isProj&&m.recoverMirror&&m.proj&&!m.proj.didMirror){m.proj.didMirror=true;if(att.mirror<3){att.mirror++;if(!G.demo)addText(att.x,GROUND-150,'镜 +1','#9ff2ff',14);}addShard(px,py,att.pal.fx2,5,5,[att.pal.fx2,'#fff',att.pal.fx]);}
   if(!isProj&&m.kin==='teleport'&&!m.mirrorFin){m.mirrorFin=true;
    addRing(def.x,GROUND-64,att.pal.fx,72);addRing(def.x,GROUND-64,att.pal.fx2,40);addArc(def.x,GROUND-64,64,.5,2.7,att.pal.fx2,9,13);
    resolveHit(att,def,{dmg:Math.max(4,Math.round(att.CH.o.dmg*.28)),hs:16,bs:12,push:8,level:'mid',special:true,chip:12,hitstop:4,shake:6,sfx:'glass',noElem:true},def.x-att.facing*14,GROUND-64,false);}
  },
  onStart(f,k,m){if(k==='impact')addRing(f.x,GROUND-60,f.pal.fx2,50);},
  ambient(f){if(f.mirror>0&&G.frame%22===0)addShard(f.x+rnd(-40,40),GROUND+f.y-rnd(40,120),f.pal.fx2,1,2,[f.pal.fx2,'#fff']);}
 },
 gavel:{trait:'【罪印】锁魂铃命中直接烙上 1 层罪印并拉近；枷锁冲锋命中时按罪印层数追加审判伤害并清零。',
  projDeco(p,f,m,spec,ex){p.verdictApp=1;},
  onHit(att,def,m,px,py,isProj){if(m.noElem)return;
   if(isProj&&m.verdictApp){def.verdict=Math.min(3,(def.verdict||0)+m.verdictApp);addGlyph(def.x,GROUND-150,'罪印 '+def.verdict+'/3','#ff3b3b',18,24);addRing(def.x,GROUND-70,'#ff3b3b',56);}
   if(!isProj&&m.kin==='rush'){const v=def.verdict||0;addGlyph(def.x,GROUND-168,'判',att.pal.fx2,30,24);addShock(def.x,GROUND-8,110,att.pal.fx,18);
    if(v>0&&!m.verdictAdded){m.verdictAdded=true;resolveHit(att,def,{dmg:Math.max(3,Math.round(att.CH.o.dmg*.08*v)),hs:18,bs:14,push:10,level:'mid',special:true,chip:16,hitstop:6,shake:9,sfx:'bell',knockdown:true,noElem:true},def.x-att.facing*14,GROUND-40,false);def.verdict=0;}}
  },
  onBlock(att,def,m,isProj){if(isProj&&m.verdictApp)sparks(def.x,GROUND-70,'#ff3b3b',8,5);},
  ambient(f){if(G.frame%12===0)addP({type:'glyph',x:f.x+rnd(-34,34),y:GROUND+f.y-rnd(50,110),text:'罪',col:f.pal.fx2,size:12,life:30,max:30,vy:-.25});}
  },
  /* ================= VER 9.0 六位新斗士专属特技 ================= */
  shadow:{trait:'【残影】武技 / EX / 下段武技会在原地留下残影，26 帧后残影再放一次同样招式（55% 伤害）；影遁·瞬斩命中后残影追加影刃。',
   onStart(f,k,m){
    if(k==='proj'||k==='ex'||k==='lowu'||k==='exlow'||k==='airu'){const C=f.CH,spec=(k==='ex'||k==='exlow')?C.ex:C.u;
     f.echo={t:26,x:f.x,y:f.y,facing:f.facing,dmg:Math.max(4,Math.round((spec.dmg||40)*.55)),shape:spec.shape||C.u.shape,low:k==='lowu'||k==='exlow',air:k==='airu'};
     addP({type:'ghost',x:f.x,y:GROUND+f.y,facing:f.facing,life:26,max:26,col:f.pal.fx,size:1});}
    else if(k==='impact'){f.echo={t:26,x:f.x,y:0,facing:f.facing,dmg:Math.max(4,Math.round(f.CH.o.dmg*.3)),shape:'shuriken',low:false,air:false};
     addP({type:'ghost',x:f.x,y:GROUND,facing:f.facing,life:26,max:26,col:f.pal.fx,size:1});
     addRing(f.x,GROUND-60,f.pal.fx,60);for(let i=0;i<3;i++)addBolt(f.x,GROUND-60,f.x+rnd(-40,40),GROUND-rnd(20,110),f.pal.fx,2,6);}
   },
   onHit(att,def,m,px,py,isProj){if(m.noElem)return;
    if(!isProj&&m.kin==='teleport'&&!m.shadowFin){m.shadowFin=true;
     addArc(def.x,GROUND-64,60,.4,2.7,att.pal.fx,9,13);addArc(def.x,GROUND-64,46,.4,2.7,'#fff',4,11);
     resolveHit(att,def,{dmg:Math.max(3,Math.round(att.CH.o.dmg*.2)),hs:16,bs:12,push:8,level:'mid',special:true,chip:12,hitstop:4,shake:6,sfx:'slash',noElem:true},def.x-att.facing*14,GROUND-64,false);
     emitProj(att,{x:def.x-att.facing*40,y:GROUND-70,vx:att.facing*7,vy:0,r:10,hits:1,dmg:Math.max(3,Math.round(att.CH.o.dmg*.1)),shape:'shuriken',kit:'shadow',child:true,life:40,phase:1});}
   },
   ambient(f){if(G.frame%10===0)addP({type:'streak',x:f.x+rnd(-36,36),y:GROUND+f.y-rnd(10,100),vx:-f.facing*rnd(2,4),vy:rnd(-.5,.5),len:16,col:f.pal.fx,life:12,max:12});}
  },
  spear:{trait:'【灼烧】任何命中都会给对手叠灼烧（最多 3 层），每 30 帧无视防御掉血；熔枪·贯穿命中时引爆全部灼烧层，每层追加 14 伤害。',
   projDeco(p,f,m,spec,ex){p.burnApp=1;},
   onHit(att,def,m,px,py,isProj){if(m.noElem)return;
    def.burnN=Math.min(3,(def.burnN||0)+1);def.burnT=180;
    addP({type:'flame',x:def.x+rnd(-14,14),y:GROUND+def.y-rnd(30,90),vx:rnd(-.4,.4),vy:rnd(-1.6,-.6),life:18,max:18,size:rnd(5,9),col:att.pal.fx});
    if(!isProj&&m.kin==='rush'&&!m.burnBoom){const n=def.burnN||0;if(n>0){m.burnBoom=true;def.burnN=0;def.burnT=0;
     addPillar(def.x,att.pal.fx,46);addFlame(def.x,GROUND-50,att.pal.fx,10,24);addGlyph(def.x,GROUND-150,'爆燃 ×'+n,att.pal.fx2,22,24);shake(8);
     resolveHit(att,def,{dmg:14*n,hs:20,bs:14,push:9,level:'mid',special:true,chip:16,hitstop:6,shake:8,sfx:'fire',noElem:true},def.x-att.facing*14,GROUND-50,false);}}
    if(!isProj&&(att.moveKey==='quake'||att.moveKey==='cmd'))addShard(px,py,'#ff9a3f',5,6,[att.pal.fx,att.pal.fx2]);
   },
   onStart(f,k,m){if(k==='impact'){addFlame(f.x,GROUND-50,f.pal.fx,8,16);addRing(f.x,GROUND-50,f.pal.fx,70);}},
   ambient(f){if(G.frame%9===0)addP({type:'flame',x:f.x+rnd(-16,16),y:GROUND+f.y-rnd(20,90),vx:rnd(-.3,.3),vy:rnd(-1.6,-.6),life:18,max:18,size:rnd(4,8),col:f.pal.fx});}
  },
  trident:{trait:'【潮汐】每 6 秒切换涨潮 / 退潮。涨潮：伤害 +20%、弹道体积 +30%；退潮：移速 +25%、后撤步无敌 +10 帧，命中回复体力。',
   onHit(att,def,m,px,py,isProj){if(m.noElem)return;
    if(att.tide==='flood'){addRing(px,py,att.pal.fx,44);resolveHit(att,def,{dmg:Math.max(2,Math.round((m.dmg||40)*.2)),hs:14,bs:10,push:3,level:m.level||'mid',special:true,chip:8,hitstop:3,shake:4,sfx:'hitL',noElem:true},px,py,isProj);}
    else{att.hp=Math.min(att.maxHp,att.hp+6);addP({type:'wisp',x:att.x+rnd(-20,20),y:GROUND+att.y-rnd(30,90),vx:0,vy:-1.4,life:20,max:20,col:att.pal.fx2,size:7});}
    if(!isProj&&m.kin==='rise'&&!m.tideFin){m.tideFin=true;addPillar(def.x,att.pal.fx,40);addRing(def.x,GROUND-60,att.pal.fx2,80);}
   },
   onStart(f,k,m){if(k==='impact'){addRing(f.x,GROUND-24,f.pal.fx,80);addRing(f.x,GROUND-24,f.pal.fx2,44);for(let i=0;i<4;i++)addStreak(f.x,GROUND-40,rnd(-6,6),rnd(-8,-3),24,f.pal.fx);}},
   ambient(f){if(G.frame%11===0)addP({type:'streak',x:f.x+rnd(-36,36),y:GROUND+f.y-rnd(8,60),vx:rnd(-1,1),vy:rnd(1.5,3),len:14,col:f.pal.fx,life:14,max:14});}
  },
  threads:{trait:'【机关兽】施放武技 / EX 时在原地留下一台机关兽（8 秒），每 45 帧自动向对手发射齿轮镖；场上最多 1 台。',
   onStart(f,k,m){if(k==='proj'||k==='ex'||k==='lowu'||k==='exlow'||k==='airu'){
     f.turret={x:clamp(f.x-f.facing*14,80,WORLD-80),t:480,cd:45,dir:f.facing};
     addRing(f.turret.x,GROUND-20,f.pal.fx,50);sparks(f.turret.x,GROUND-20,f.pal.fx2,6,4);if(!G.demo)addText(f.turret.x,GROUND-120,'机关兽',f.pal.fx,14);}},
   onHit(att,def,m,px,py,isProj){if(m.noElem)return;
    if(!isProj&&m.kin==='pass'&&!m.threadFin){m.threadFin=true;addBolt(att.x,GROUND-64,def.x,GROUND-64,att.pal.fx,2.5,9);addBolt(def.x,GROUND-64,att.x,GROUND-64,att.pal.fx2,1.6,9);
     resolveHit(att,def,{dmg:Math.max(3,Math.round(att.CH.o.dmg*.18)),hs:16,bs:12,push:6,level:'mid',special:true,chip:10,hitstop:4,shake:5,sfx:'clash',noElem:true},def.x-att.facing*12,GROUND-64,false);}
   },
   ambient(f){if(f.turret&&G.frame%16===0)addP({type:'spark',x:f.turret.x+rnd(-8,8),y:GROUND-40,vx:rnd(-1.5,1.5),vy:rnd(-2.5,-.5),life:12,max:12,size:1.4,col:f.pal.fx2,grav:.1});}
  },
  cards:{trait:'【命运骰】武技 / EX / 爆发前掷骰：1 点伤害 -40%，2~5 点递增，6 点「天胡」伤害 +70% 并追加 2 张追踪牌。',
   onStart(f,k,m){
    if(k==='proj'||k==='ex'||k==='lowu'||k==='exlow'||k==='airu'||k==='impact'){
     const r=1+Math.floor(rnd(6));f.roll=r;const mul=[0,.6,.8,1,1.15,1.3,1.7][r];
     if(m){m.dmgMul=(m.dmgMul||1)*mul;m.jackpot=r===6;}
     if(!G.demo){addText(f.x,GROUND-176,'🎲 '+r,r===6?'#ffd166':r===1?'#ff5a5a':'#f4f0ff',r===6?26:18);}
     addRing(f.x,GROUND-70,r===6?'#ffd166':f.pal.fx,r===6?70:40);if(r===6){AU.sfx('win');addStarBurst(f.x,GROUND-70,'#ffd166',10,8);}else if(r===1)AU.sfx('deny');
    }},
   onHit(att,def,m,px,py,isProj){if(m.noElem)return;
    if(m.jackpot&&!m.jackHit){m.jackHit=true;addGlyph(px,py-30,'天胡',att.pal.fx2,26,24);
     for(let i=0;i<2;i++)emitProj(att,{x:px,y:py-8,vx:0,vy:0,r:10,hits:1,dmg:Math.max(3,Math.round((m.dmg||20)*.4)),shape:'card',homing:true,hspd:6.6+i*.5,spd:6.6+i*.5,kit:'cards',t:-4-i*5,child:true,life:56,phase:i*2});}
    if(!isProj&&m.kin==='teleport'&&!m.cardFin){m.cardFin=true;for(let i=0;i<3;i++)addP({type:'glyph',x:def.x+rnd(-30,30),y:GROUND-rnd(100,150),text:['A','K','Q'][i],col:att.pal.fx2,size:18,life:24,max:24,vy:-.6});}
   },
   ambient(f){if(G.frame%14===0)addP({type:'glyph',x:f.x+rnd(-40,40),y:GROUND+f.y-rnd(40,110),text:pick(['♠','♥','♣','♦']),col:f.pal.fx2,size:11,life:28,max:28,vy:-.3});}
  },
  scythe:{trait:'【时之砂】命中与受伤积攒时之砂，满 100 时「刹那·时停斩」令对手时停 70 帧；被动「回溯」每回合一次：体力跌破 35% 时时间倒流，回到 3 秒前体力并获得 40 帧无敌。',
   projDeco(p,f,m,spec,ex){p.sandApp=ex?6:9;},
   onStart(f,k,m){
    if(k==='impact'){
     if((f.sand||0)>=100){f.sand=0;const d=G.f[1-f.id];d.timeStopT=70;d.move=null;d.buf=null;d.vx=0;
      addGlyph(d.x,GROUND-170,'時停',f.pal.fx2,34,30);addArc(d.x,GROUND-64,70,0,6.28,f.pal.fx,4,24);addRing(d.x,GROUND-64,f.pal.fx2,90);G.flash=Math.max(G.flash,.2);G.flashColor=f.pal.fx;AU.sfx('bell');if(!G.demo)addText(f.x,GROUND-190,'时之砂 · 发动!',f.pal.fx,18);}
     else{addRing(f.x,GROUND-60,f.pal.fx,64);addArc(f.x,GROUND-60,50,0,6.28,f.pal.fx2,3,14);}
    }},
   onHit(att,def,m,px,py,isProj){if(m.noElem)return;
    att.sand=Math.min(100,(att.sand||0)+(isProj?(m.sandApp||8):10));
    if(!isProj&&m.kin==='pass'&&!m.chronoFin){m.chronoFin=true;addArc(def.x,GROUND-64,66,-1.5,1.2,att.pal.fx,9,14);addArc(def.x,GROUND-64,52,1.3,4.2,att.pal.fx2,6,14);addGlyph(def.x,GROUND-150,'時',att.pal.fx2,30,24);
     resolveHit(att,def,{dmg:Math.max(4,Math.round(att.CH.o.dmg*.22)),hs:18,bs:14,push:10,level:'mid',special:true,chip:16,hitstop:5,shake:7,sfx:'bell',noElem:true},def.x-att.facing*14,GROUND-64,false);}
   },
   ambient(f){if(G.frame%12===0)addP({type:'pstar',x:f.x+rnd(-44,44),y:GROUND+f.y-rnd(10,120),vx:rnd(-.3,.3),vy:rnd(-.8,-.2),life:30,max:30,size:rnd(3,6),col:f.pal.fx2});if((f.sand||0)>=100&&G.frame%20===0)addArc(f.x,GROUND-64,46,0,6.28,f.pal.fx,2,12);}
  },
  /* ================= VER 10 六位新斗士专属特技 ================= */
  bow:{trait:'【满月箭】每射出第 3 支箭化为「满月箭」：体积 +40%、伤害 +25%，贯穿对手并在命中处爆裂。',
   onStart(f,k,m){if(k==='proj'||k==='ex'||k==='lowu'||k==='exlow'||k==='airu'){f.arrowN=(f.arrowN||0)+1;f.fullMoon=f.arrowN>=3;
    if(f.fullMoon){f.arrowN=0;if(!G.demo)addText(f.x,GROUND-180,'满月箭','#ffe07a',18);addRing(f.x,GROUND-70,'#ffe07a',70);}}},
   projDeco(p,f,m,spec,ex){if(f.fullMoon){p.fullMoon=true;p.r=Math.round(p.r*1.4);p.hits=2;p.dmg=Math.round(p.dmg*1.25);}},
   onHit(att,def,m,px,py,isProj){if(isProj&&m.proj&&m.proj.fullMoon&&!m.proj.fmoonBoom){m.proj.fmoonBoom=true;
    addRing(px,py,att.pal.fx,70);addStarBurst(px,py,att.pal.fx2,8,6);shake(5);
    resolveHit(att,def,{dmg:Math.max(4,Math.round((m.dmg||30)*.35)),hs:14,bs:10,push:6,level:'mid',special:true,chip:10,hitstop:3,shake:4,sfx:'hitM',noElem:true},px,py,false);}},
   ambient(f){if(G.frame%14===0)addP({type:'pstar',x:f.x+rnd(-30,30),y:GROUND+f.y-rnd(20,120),vx:rnd(-.3,.3),vy:rnd(-.7,-.2),life:22,max:22,size:rnd(2.5,4.5),col:f.pal.fx2});}
  },
  shield:{trait:'【盾反】任何防御成功（普防 / 精准防御 / 架招）后 40 帧内自动盾击反击并回复斗气。',
   onDefBlock(def,att,m,isProj){def.counterT=40;addRing(def.x,GROUND-70,def.pal.fx,60);},
   onHit(att,def,m,px,py,isProj){if(m.noElem)return;if(!isProj&&m.kin==='rush'&&!m.shieldBoom){m.shieldBoom=true;addShock(def.x,GROUND-8,90,att.pal.fx,16);addGlyph(def.x,GROUND-150,'崩',att.pal.fx2,26,24);}},
   ambient(f){if(G.frame%18===0)addP({type:'spark',x:f.x+rnd(-26,26),y:GROUND+f.y-rnd(20,110),vx:rnd(-1,1),vy:rnd(-1.4,-.4),life:12,max:12,size:rnd(1.2,2.2),col:f.pal.fx,grav:.05});}
  },
  bomb:{trait:'【延时炸弹】武技 / EX 会在原地留下延时炸弹（3 秒后爆炸），最多 3 颗；命中对手会提前引爆最近的炸弹。',
   onStart(f,k,m){if(k==='proj'||k==='ex'||k==='lowu'||k==='exlow'||k==='airu'){f.bombs=f.bombs||[];if(f.bombs.length>=3)f.bombs.shift();
    const bx=clamp(f.x+f.facing*34,60,WORLD-60);f.bombs.push({x:bx,t:180});addRing(bx,GROUND-10,f.pal.fx,40);}},
   onHit(att,def,m,px,py,isProj){if(att.bombs&&att.bombs.length){const b=att.bombs[att.bombs.length-1];b.t=Math.min(b.t,8);}},
   ambient(f){if(f.bombs&&f.bombs.length&&G.frame%10===0)addP({type:'spark',x:f.bombs[0].x+rnd(-6,6),y:GROUND-24,vx:rnd(-1.5,1.5),vy:rnd(-2.4,-.6),life:10,max:10,size:1.4,col:f.pal.fx2,grav:.1});}
  },
  twinblade:{trait:'【杀意】连击越高伤害越高（最高 +50%）；每 8 连击追加一道「修罗斩」；体力低于 50% 进入修罗形态：伤害再 +15% 并燃起血焰。',
   onStart(f,k,m){const n=(G.combo[f.id]&&G.combo[f.id].n)||0;f.dmgBonus=1+Math.min(.5,n*.03)+(f.shura?.15:0);},
   onHit(att,def,m,px,py,isProj){if(m.noElem)return;const n=(G.combo[att.id]&&G.combo[att.id].n)||0;
    if(n>0&&n%8===0&&!m.shuraCut){m.shuraCut=true;addArc(def.x,GROUND-64,70,-1.2,2.2,att.pal.fx,9,12);addGlyph(def.x,GROUND-170,'修罗斩',att.pal.fx2,24,24);shake(6);
     resolveHit(att,def,{dmg:Math.max(6,Math.round((m.dmg||40)*.4)),hs:18,bs:14,push:8,level:'mid',special:true,chip:14,hitstop:5,shake:6,sfx:'slash',noElem:true},def.x-att.facing*14,GROUND-64,false);}
    if(att.shura)addP({type:'flame',x:def.x+rnd(-14,14),y:GROUND+def.y-rnd(30,90),vx:rnd(-.4,.4),vy:rnd(-1.8,-.6),life:16,max:16,size:rnd(5,9),col:att.pal.fx});},
   ambient(f){if(G.frame%12===0)addP({type:'streak',x:f.x+rnd(-30,30),y:GROUND+f.y-rnd(10,110),vx:-f.facing*rnd(2,4),vy:rnd(-.4,.4),len:14,col:f.pal.fx,life:10,max:10});}
  },
  glaive:{trait:'【化形】斗气爆发在「鲲 / 鹏」间切换。鲲：受伤 -20%、命中吸血 12%；鹏：移速 +20%、弹道追踪。',
   onStart(f,k,m){if(k==='impact'){f.form=f.form==='kun'?'peng':'kun';const k2=f.form==='kun';
    addRing(f.x,GROUND-60,f.pal.fx,100);addRing(f.x,GROUND-60,f.pal.fx2,60);addGlyph(f.x,GROUND-190,k2?'化鲲':'化鹏',f.pal.fx2,28,30);AU.sfx(k2?'slam':'dash');
    if(!G.demo)addText(f.x,GROUND-150,k2?'鲲 · 沉渊':'鹏 · 扶摇',f.pal.fx,16);}},
   projDeco(p,f,m,spec,ex){if(f.form==='peng'){p.homing=true;}},
   onHit(att,def,m,px,py,isProj){if(m.noElem)return;
    if(att.form==='kun'){att.hp=Math.min(att.maxHp,att.hp+Math.max(2,Math.round((m.dmg||40)*.12)));addP({type:'wisp',x:att.x+rnd(-20,20),y:GROUND+att.y-rnd(30,90),vx:0,vy:-1.4,life:20,max:20,col:att.pal.fx2,size:7});}
    else addStreak(px,py,rnd(-4,4),rnd(-4,4),22,att.pal.fx2);},
   ambient(f){}
  },
  divine:{trait:'【神威】命中与受伤积攒神威（0~300），分三段：① 光翼：每段伤害 +6%；② 神技连携：指令技→升龙→震地 依次使用触发「创世·三连神罚」；③ 神域：对手斗气流失、自身回复。被动「神佑」每回合一次免死并震退对手。',
   onStart(f,k,m){const tier=divTier(f);f.dmgBonus=1+tier*.06;
    if(k==='cmd'||k==='aa'||k==='quake'){const s=f.divSeq=f.divSeq||[];s.push(k);if(s.length>3)s.shift();
     if(tier>=2&&s.length===3&&s[0]==='cmd'&&s[1]==='aa'&&s[2]==='quake'){s.length=0;f.divPunish=22;if(!G.demo)addText(f.x,GROUND-200,'神技连携!','#ffd166',20);}}},
   onHit(att,def,m,px,py,isProj){if(m.noElem)return;
    const before=divTier(att);att.divine=Math.min(300,(att.divine||0)+8);const after=divTier(att);
    if(after>before){addRing(att.x,GROUND-70,'#ffd166',130);addPillar(att.x,'#8ff2ff',60);addGlyph(att.x,GROUND-200,'神威·'+['一','二','三'][after-1]+'段',att.pal.fx2,28,32);G.flash=Math.max(G.flash,.25);G.flashColor='#ffd166';AU.sfx('bell');}
    if(!isProj&&m.kin==='meteor'&&!m.divMeteor){m.divMeteor=true;addPillar(def.x,'#ffd166',60);addRing(def.x,GROUND-8,'#8ff2ff',120);}},
   ambient(f){}
  },
  /* ================= VER 11 六位新斗士专属特技 ================= */
  thunderfist:{trait:'【雷印】命中叠加雷印（最多 4 层），满 4 层引落天雷：追加 22% 伤害并短暂麻痹对手。',
   onHit(att,def,m,px,py,isProj){if(m.noElem)return;
    const st=att.tSig=(att.tSig||0)+1;
    if(st>=4){att.tSig=0;const tx=def.x,ty=GROUND+def.y-70;
     addBolt(tx+rnd(-20,20),GROUND-330,tx,ty,att.pal.fx,4.5,11);addBolt(tx+rnd(-30,30),GROUND-280,tx,ty,att.pal.fx2,2.5,9);addRing(tx,ty,att.pal.fx,64);AU.sfx('just');shake(5);
     def.stun=Math.max(def.stun||0,18);def.stunType='hit';
     resolveHit(att,def,{dmg:Math.max(4,Math.round(att.CH.o.dmg*.22)),hs:20,bs:12,push:4,level:'mid',special:true,chip:12,hitstop:4,shake:5,sfx:'hitM',noElem:true},def.x-att.facing*12,ty,true);}
   },
   ambient(f){if(G.frame%13===0)addBolt(f.x+rnd(-20,20),GROUND+f.y-rnd(16,84),f.x+rnd(-24,24),GROUND+f.y-rnd(8,70),f.pal.fx,1.3,5);}
  },
  frostblade:{trait:'【寒霜】命中叠加寒霜并令对手减速；叠满 5 层瞬间冻结（定身 + 硬直）。',
   onHit(att,def,m,px,py,isProj){if(m.noElem)return;
    def.chillT=Math.max(def.chillT||0,110);addShard(px,py,att.pal.fx2,5,5,[att.pal.fx2,att.pal.fx,'#fff']);
    const n=def.chillN=(def.chillN||0)+1;
    if(n>=5){def.chillN=0;att.gainMeter(14);def.frozen=Math.max(def.frozen||0,46);def.stun=Math.max(def.stun||0,26);def.stunType='hit';def.move=null;def.vx=0;
     addPillar(def.x,att.pal.fx,34);addShock(def.x,GROUND-8,90,att.pal.fx2,16);AU.sfx('ice');if(!G.demo)addText(def.x,GROUND-170,'冻结!','#bfe8ff',20);}
   },
   ambient(f){if(G.frame%16===0)addP({type:'pstar',x:f.x+rnd(-28,28),y:GROUND+f.y-rnd(20,110),vx:rnd(-.3,.3),vy:rnd(-.8,-.2),life:20,max:20,size:rnd(2,4),col:f.pal.fx2});}
  },
  emberclaw:{trait:'【灼羽】命中点燃对手（灼烧持续伤害）；斗气爆发命中会引爆灼烧层数造成额外爆炸。',
   onHit(att,def,m,px,py,isProj){if(m.noElem)return;
    def.burnN=Math.min(3,(def.burnN||0)+1);def.burnT=180;addFlame(px,py,att.pal.fx,6,16);
    if(!isProj&&att.moveKey==='impact'&&!m.crowBoom){m.crowBoom=true;const n=def.burnN||0;def.burnN=0;def.burnT=0;addRing(def.x,GROUND-40,att.pal.fx,90);addFlame(def.x,GROUND-50,att.pal.fx,14,30);AU.sfx('exfire');shake(7);
     if(n>0)resolveHit(att,def,{dmg:26*n,hs:24,bs:15,push:9,level:'mid',special:true,chip:18,hitstop:6,shake:7,sfx:'fire',knockdown:true,noElem:true},def.x-att.facing*12,GROUND-50,false);}
   },
   ambient(f){if(G.frame%12===0)addP({type:'flame',x:f.x+rnd(-22,22),y:GROUND+f.y-rnd(10,90),vx:rnd(-.3,.3),vy:rnd(-1.8,-.6),life:18,max:18,size:rnd(4,8),col:f.pal.fx});}
  },
  staraxe:{trait:'【星甲】命中 4 次凝成星甲：下一次受伤 -35% 并震退对手；星环斩附带范围震荡。',
   onStart(f,k,m){if(k==='impact'&&m.kin==='spin'){addRing(f.x,GROUND-50,f.pal.fx,110);addPillar(f.x,f.pal.fx2,40);}},
   onHit(att,def,m,px,py,isProj){if(m.noElem)return;
    if(!att.starArmor){att.starN=(att.starN||0)+1;if(att.starN>=4){att.starN=0;att.starArmor=true;addRing(att.x,GROUND-60,att.pal.fx,80);addGlyph(att.x,GROUND-180,'星甲','#ffe9a8',22,24);}}
    addShock(px,py,74,att.pal.fx,14);
   },
   ambient(f){if(G.frame%15===0)addP({type:'pstar',x:f.x+rnd(-30,30),y:GROUND+f.y-rnd(20,110),vx:rnd(-.4,.4),vy:rnd(-1.2,-.4),life:22,max:22,size:rnd(2.5,5),col:f.pal.fx});}
  },
  voidscythe:{trait:'【幽冥】命中吸取对手 18 点斗气转为自身斗气；对手斗气越低，幽冥伤害越高（最高 +30%）。',
   onStart(f,k,m){const op=G.f[1-f.id];f.dmgBonus=1+Math.min(.3,1-clamp((op&&op.drive||0)/600,0,1));},
   onHit(att,def,m,px,py,isProj){if(m.noElem)return;
    const steal=Math.min(18,def.drive||0);def.drive=Math.max(0,(def.drive||0)-steal);att.drive=Math.min(600,(att.drive||0)+steal);
    addP({type:'wisp',x:def.x+rnd(-16,16),y:GROUND+def.y-rnd(40,90),vx:(att.x-def.x)*.03,vy:-1.2,life:20,max:20,size:7,col:att.pal.fx2});
   },
   ambient(f){if(G.frame%14===0)addP({type:'wisp',x:f.x+rnd(-28,28),y:GROUND+f.y-rnd(10,80),vx:0,vy:-1.3,life:22,max:22,size:7,col:f.pal.fx});}
  },
  zenblade:{trait:'【剑意】连续命中积累剑意（每层 +4% 伤害，最高 +20%）；被击中时消耗 1 层剑意自动反斩。',
   onStart(f,k,m){f.dmgBonus=1+Math.min(.2,(f.zen||0)*.04);},
   onHit(att,def,m,px,py,isProj){if(m.noElem)return;
    att.zen=Math.min(5,(att.zen||0)+1);addArc(px,py,44,-1.2,1.2,att.pal.fx,7,11);
    if(!isProj&&m.kin==='pass'&&!m.zenFin){m.zenFin=true;addArc(def.x,GROUND-64,70,-1.4,1.4,att.pal.fx2,6,13);addGlyph(def.x,GROUND-160,'剑意',att.pal.fx2,22,22);}
   },
   ambient(f){if(G.frame%13===0)addP({type:'streak',x:f.x+rnd(-30,30),y:GROUND+f.y-rnd(10,110),vx:-f.facing*rnd(2,4),vy:rnd(-.4,.4),len:14,col:f.pal.fx,life:10,max:10});}
  },
  /* ================= VER 12 六位新斗士专属特技 ================= */
  jadedragon:{trait:'【酒意·一酒即醉】后+K「饮酒」叠酒意（最多 3 层）：① 一酒即达旧版三酒之境——伤害 +55%、减伤 14%、命中回气、奥义进化「三气大招·龙腾爆爆回」，并解锁点尘·醉龙（破防击飞 + 龙炎爆裂 + 弹道灼烧）；② 两酒解锁全新技能「醉龙·吞江」（前+O：碧龙气劲贯穿爆裂）；③ 三酒觉醒「真龙帝形态」：伤害再 +15%、减伤再 +10%、移速 +15%、每 3 秒回复 2% 体力，命中追加龙炎爪并额外回气。饮酒自带霸体、震退近身对手并回复 40 斗气。',
   pickAttack(f,ctrl,opp){const e=ctrl.e,lv=f.wineLv||0;
    if(lv>=2&&e.impact&&!ctrl.down&&!f.burnout&&(f.drive||0)>=((f.MV.wineO&&f.MV.wineO.cost)||100)){
     const fwd=(ctrl.right&&f.facing===1)||(ctrl.left&&ctrl.facing===-1);if(fwd)return 'wineO';}
    return null;},
   onStart(f,k,m){
    if(k==='parry'&&(f.wineLv||0)<3){f.wineLv=(f.wineLv||0)+1;const lv=f.wineLv;
     addRing(f.x,GROUND-70,f.pal.fx,70+lv*16);addGlyph(f.x,GROUND-186,'酒 '+lv+'/3',f.pal.fx2,24+lv*2,26);addFlame(f.x,GROUND-60,f.pal.fx,7+lv*3,16+lv*3);AU.sfx('pop');
     f.drive=Math.min(600,f.drive+40);f.invuln=Math.max(f.invuln||0,16+lv*4);
     const d=G.f[1-f.id];if(d&&d.state!=='ko'&&Math.abs(d.x-f.x)<125*BATTLE_SCALE&&d.invuln<=0){d.vx=f.facing*(9+lv*2);d.stun=Math.max(d.stun||0,10+lv*2);d.stunType='hit';d.state='hit';addRing(d.x,GROUND-60,f.pal.fx2,50);}
     if(lv===1){addPillar(f.x,f.pal.fx2,50);addStarBurst(f.x,GROUND-70,f.pal.fx2,8,7);G.flash=Math.max(G.flash,.2);G.flashColor=f.pal.fx;AU.sfx('bell');if(!G.demo)addText(f.x,GROUND-208,'一酒·醉境全开! 奥义进化','#ffd166',18);}
     if(lv===2){addPillar(f.x,f.pal.fx2,58);addGlyph(f.x,GROUND-232,'两酒·吞江解锁',f.pal.fx2,26,38);G.flash=Math.max(G.flash,.24);G.flashColor=f.pal.fx;AU.sfx('roar');if(!G.demo)addText(f.x,GROUND-208,'新技能：前+O「醉龙·吞江」','#3bff9e',20);}
     if(lv>=3){f.wineForm=true;f.wineFormT=90;addPillar(f.x,f.pal.fx2,74);addPillar(f.x,f.pal.fx,46);addStarBurst(f.x,GROUND-70,'#ffffff',14,9);G.flash=Math.max(G.flash,.32);G.flashColor=f.pal.fx2;shake(8);AU.sfx('roar');addGlyph(f.x,GROUND-238,'真龙帝形态',f.pal.fx2,32,40);if(!G.demo)addText(f.x,GROUND-210,'三酒·真龙帝形态觉醒!','#ffd166',22);}
    }
    if(k==='wineO'){AU.sfx('roar');addRing(f.x,GROUND-64,f.pal.fx,92);addPillar(f.x,f.pal.fx,40);addGlyph(f.x,GROUND-210,'醉龙·吞江',f.pal.fx2,26,28);}
    const lv=f.wineLv||0;if(lv>=3)f.wineForm=true;
    f.dmgBonus=lv<=0?1:1.55+(f.wineForm?.15:0);},
   onTick(f,m){
    if(f.moveKey==='wineO'&&f.moveT===m.startup){
     const sx=f.x+f.facing*40*BATTLE_SCALE,sy=GROUND-66*BATTLE_SCALE;
     emitProj(f,{x:sx,y:sy,vx:f.facing*10.5,vy:0,r:26,dmg:88,chip:16,push:12,kd:true,hits:1,shape:'dragon',ex:true,kit:'jadedragon',life:46,t:0,explode:{ratio:.34,r:92,push:10},col:f.pal.fx,col2:f.pal.fx2});
     addRing(sx,sy,f.pal.fx2,86);addPillar(f.x,f.pal.fx,44);shake(6);AU.sfx('exfire');}
   },
   onHit(att,def,m,px,py,isProj){if(m.noElem)return;const lv=att.wineLv||0,form=!!att.wineForm;
    if(lv>=1&&!isProj&&att.moveKey==='lp2'&&!m.wineFist){m.wineFist=true;addFlame(px,py,att.pal.fx,3,10);}
    if(lv>=1&&!m.wineBoom){m.wineBoom=true;addFlame(px,py,att.pal.fx,5+lv*3,14+lv*3);addGlyph(px,py-34,'龍',att.pal.fx2,22+lv*2,18);addRing(px,py,att.pal.fx,52+lv*10);shake(3+lv);
     if(form)addPillar(def.x,att.pal.fx2,38);
     resolveHit(att,def,{dmg:Math.max(4,Math.round((m.dmg||40)*(form?.5:.36))),hs:18,bs:12,push:5+(form?5:3),level:'mid',special:true,chip:10,hitstop:3,shake:4,sfx:'fire',noElem:true,noWineBurst:true},px,py,isProj);
     if(!isProj&&att.moveKey==='cmd'){def.stun=Math.max(def.stun||0,14+lv*5);def.stunType='hit';def.vx=att.facing*(7+lv);AU.sfx('slam');addPillar(def.x,att.pal.fx,32);}}
    if(lv>=1&&isProj&&m.proj&&!m.proj.wineBurn){m.proj.wineBurn=true;def.burnT=Math.max(def.burnT||0,120);def.burnN=Math.min(3,(def.burnN||0)+1);}
    if(lv>=1){att.meter=Math.min(100,att.meter+2+(form?1:0));addP({type:'flame',x:px+rnd(-10,10),y:py+rnd(-10,10),vx:rnd(-1,1),vy:rnd(-2,-.6),life:16,max:16,size:7,col:att.pal.fx});}
    if(form){def.burnT=Math.max(def.burnT||0,100);def.burnN=Math.min(3,(def.burnN||0)+1);addRing(def.x,GROUND-60,att.pal.fx2,60);def.armorBroken=(def.armorBroken||0)+1;}
   },
   ambient(f){const lv=f.wineLv||0,form=!!f.wineForm;
    if(G.frame%10===0)addP({type:'flame',x:f.x+rnd(-24,24),y:GROUND+f.y-rnd(10,100),vx:rnd(-.3,.3),vy:rnd(-1.8,-.6),life:18,max:18,size:rnd(4,8),col:lv>=1?'#ffd166':f.pal.fx});
    if(form){
     if(G.frame%6===0)addP({type:'pstar',x:f.x+rnd(-36,36),y:GROUND+f.y-rnd(10,130),vx:rnd(-.4,.4),vy:rnd(-1.4,-.5),life:24,max:24,size:rnd(2.4,4.6),col:G.frame%12?f.pal.fx2:f.pal.fx});
     if(G.frame%30===0&&G.phase==='fight'&&f.hp>0&&f.hp<f.maxHp){f.hp=Math.min(f.maxHp,f.hp+Math.max(4,Math.round(f.maxHp*.02)));f.ghostHp=Math.max(f.ghostHp||0,f.hp);addRing(f.x,GROUND-64,f.pal.fx2,52);addP({type:'pstar',x:f.x,y:GROUND-70,vx:0,vy:-1.6,life:20,max:20,size:4,col:'#8dffb8'});}
    }
   }
  },
  tigerfist:{trait:'【骑虎·白虎】白虎坐骑随行：命中积攒虎意（骑乘时翻倍），满 3 层召白虎扑杀；斗气爆发「骑虎」骑乘白虎 300 帧：移速 +30%、受伤 -20%、普攻附带虎裂流血并增伤 12%。',
   onStart(f,k,m){if(k==='impact'){f.mountT=300;f.tigerN=0;const d=G.f[1-f.id];
     addRing(f.x,GROUND-60,f.pal.fx,170);addShock(f.x,GROUND-8,170,f.pal.fx2,20);addPillar(f.x,f.pal.fx,56);addGlyph(f.x,GROUND-200,'骑虎!',f.pal.fx2,30,30);addStarBurst(f.x,GROUND-60,'#ffffff',12,9);shake(10);AU.sfx('roar');
     if(d&&d.state!=='ko'&&Math.abs(d.x-f.x)<210*BATTLE_SCALE&&d.invuln<=0){d.stun=Math.max(d.stun||0,32);d.stunType='hit';d.state='hit';d.vx=f.facing*6;}}
    f.dmgBonus=1.12+(f.mountT>0?.12:0);},
   onHit(att,def,m,px,py,isProj){if(m.noElem)return;
    att.dmgBonus=1.12+(att.mountT>0?.12:0);
    if(att.tigerN===undefined)att.tigerN=0;if(!m.tigerClaw){att.tigerN+=(att.mountT>0?2:1);
     if(att.tigerN>=3){att.tigerN=0;m.tigerClaw=true;
      addGlyph(def.x,GROUND-190,'白虎扑',att.pal.fx2,26,26);addRing(def.x,GROUND-60,att.pal.fx,120);addPillar(def.x,att.pal.fx2,50);shake(8);AU.sfx('roar');
      resolveHit(att,def,{dmg:Math.max(10,Math.round(att.CH.o.dmg*.34)),hs:26,bs:16,push:13,level:'mid',special:true,chip:16,hitstop:6,shake:8,sfx:'hitH',knockdown:true,noElem:true},def.x-att.facing*10,GROUND-60,false);}}
    if(att.mountT>0){def.burnN=Math.min(3,(def.burnN||0)+1);def.burnT=120;addFlame(px,py,att.pal.fx,4,12);}
   },
   ambient(f){if(G.frame%14===0)addP({type:'pstar',x:f.x+rnd(-30,30),y:GROUND+f.y-rnd(10,110),vx:rnd(-.3,.3),vy:rnd(-1.2,-.3),life:22,max:22,size:rnd(2.4,4.6),col:f.pal.fx});}
  },
  windblade:{trait:'【蓄气】斗气爆发后进入蓄气态：下一发武技/EX 巨大化（+40% 伤害、贯穿并爆裂）。',
   onStart(f,k,m){if(k==='impact'){f.charge=1;addRing(f.x,GROUND-60,f.pal.fx,90);addGlyph(f.x,GROUND-180,'蓄气','#7dffd4',22,24);}if((k==='proj'||k==='ex'||k==='lowu'||k==='exlow')&&f.charge){f.chargeShot=true;f.charge=0;}},
   projDeco(p,f,m,spec,ex){if(f.chargeShot){f.chargeShot=false;p.pierceProj=true;p.r=Math.round(p.r*1.5);p.dmg=Math.round(p.dmg*1.4);p.explode={ratio:.3,r:86,push:8};}},
   onHit(att,def,m,px,py,isProj){if(m.noElem)return;if(isProj&&m.proj&&m.proj.pierceProj&&!m.proj.windBoom){m.proj.windBoom=true;addRing(px,py,att.pal.fx,70);addShock(px,py,80,att.pal.fx2,14);}},
   ambient(f){if(G.frame%12===0)addP({type:'streak',x:f.x+rnd(-26,26),y:GROUND+f.y-rnd(10,100),vx:-f.facing*rnd(2,4),vy:rnd(-.5,.5),len:14,col:f.pal.fx,life:10,max:10});}
  },
  stinger:{trait:'【蜂毒】命中注入蜂毒（持续伤害并减速）；叠满 3 层引爆毒刺造成额外伤害。',
   onHit(att,def,m,px,py,isProj){if(m.noElem)return;
    def.poisonN=Math.min(3,(def.poisonN||0)+1);def.poisonT=180;def.chillT=Math.max(def.chillT||0,60);addP({type:'spark',x:px,y:py,vx:rnd(-2,2),vy:rnd(-2,1),life:14,max:14,size:1.6,col:'#b0ff4d',grav:.1});
    if(def.poisonN>=3&&!m.poisonBoom){m.poisonBoom=true;const n=def.poisonN;def.poisonN=0;def.poisonT=0;addRing(def.x,GROUND-50,'#b0ff4d',96);addFlame(def.x,GROUND-50,'#b0ff4d',10,26);AU.sfx('glass');
     resolveHit(att,def,{dmg:22*n,hs:20,bs:14,push:8,level:'mid',special:true,chip:14,hitstop:4,shake:5,sfx:'hitM',noElem:true},def.x-att.facing*10,GROUND-50,false);}}
   ,
   ambient(f){if(G.frame%14===0)addP({type:'spark',x:f.x+rnd(-22,22),y:GROUND+f.y-rnd(20,90),vx:rnd(-1,1),vy:rnd(-1.4,-.4),life:12,max:12,size:1.4,col:'#b0ff4d',grav:.05});}
  },
  flamedge:{trait:'【炎狱】命中叠加炎狱印记（灼烧，每层提高灼烧伤害）；斗气爆发命中引燃全部层数。',
   onHit(att,def,m,px,py,isProj){if(m.noElem)return;
    def.burnN=Math.min(3,(def.burnN||0)+1);def.burnT=200;addFlame(px,py,att.pal.fx,6,16);
    if(!isProj&&att.moveKey==='impact'&&!m.blazeBoom){m.blazeBoom=true;const n=def.burnN||0;def.burnN=0;def.burnT=0;addPillar(def.x,att.pal.fx,50);addFlame(def.x,GROUND-50,att.pal.fx,16,34);addRing(def.x,GROUND-40,att.pal.fx2,110);AU.sfx('exfire');shake(8);
     if(n>0)resolveHit(att,def,{dmg:24*n,hs:24,bs:15,push:10,level:'mid',special:true,chip:18,hitstop:6,shake:7,sfx:'fire',knockdown:true,noElem:true},def.x-att.facing*12,GROUND-50,false);}}
   ,
   ambient(f){if(G.frame%11===0)addP({type:'flame',x:f.x+rnd(-24,24),y:GROUND+f.y-rnd(10,96),vx:rnd(-.3,.3),vy:rnd(-2,-.7),life:18,max:18,size:rnd(4,8),col:f.pal.fx});}
  },
  ironfist:{trait:'【磐石】每承受 2 次攻击获得 1 层磐石（最多 3 层）：每层减伤 8%，叠满 3 层时下一次受击震退对手并回复体力。',
   onStart(f,k,m){if(k==='impact'&&m.kin==='rush'){addRing(f.x,GROUND-50,f.pal.fx,100);addShock(f.x,GROUND-8,90,f.pal.fx2,16);}},
   onHit(att,def,m,px,py,isProj){if(m.noElem)return;addShock(px,py,70,att.pal.fx,10);},
   ambient(f){if(G.frame%15===0)addP({type:'pstar',x:f.x+rnd(-28,28),y:GROUND+f.y-rnd(10,100),vx:rnd(-.3,.3),vy:rnd(-.8,-.2),life:24,max:24,size:rnd(2.4,4.4),col:f.pal.fx2});}
  }
 };
function divTier(f){const v=f.divine||0;return v>=300?3:v>=200?2:v>=100?1:0;}
/* —— CR7 专属进球爆发：草皮冲击波 + 金绿双环 + 旋转小足球星屑 —— */
function cr7BallBurst(x,y,col,col2,heavy,label){
 const big=heavy?1:.64;
 addShock(x,Math.min(GROUND-8,y+46),118*big,col,19);
 addRing(x,y,col,98*big);addRing(x,y,col2,66*big);addRing(x,y,'#ffffff',34*big);
 addArc(x,y,58*big,-1.6,.85,col2,heavy?9:5.5,14);
 addArc(x,y,48*big,1.15,4.2,col,heavy?6:4,13);
 const n=heavy?10:5;
 for(let i=0;i<n;i++){const a=rnd(Math.PI*2),s=rnd(2.2,heavy?8:5.2);
  addP({type:'soccer',x:x+rnd(-8,8),y:y+rnd(-8,8),vx:Math.cos(a)*s,vy:Math.sin(a)*s-rnd(1,4),grav:.18,rot:rnd(0,6),vr:rnd(-.24,.24),life:rnd(24,38),max:38,size:rnd(3,heavy?6.2:4.8),col:col2});}
 addStarBurst(x,y,col2,heavy?10:5,heavy?8:5);
 sparks(x,y,col,heavy?16:8,heavy?10:6);
 if(label)addGlyph(x,y-34,'GOAL!',col2,heavy?28:20,heavy?32:24);
}
KIT.football={trait:'【球王】u C字弧线球 / i 暴力头球 / o Siuuu 信仰之跃 / p 天外飞仙；斗气满时 下+O 发动隐藏奥义「世界进球先生」。',
 projDeco(p,f,m,spec,ex){if(spec.shape==='soccer'){p.explode={ratio:ex?.45:.3,r:ex?88:76,push:8};p.cr7Trail=[];}},
 onStart(f,k,m){
  const fx=f.pal.fx,fx2=f.pal.fx2;
  if(k==='proj'||k==='lowu'){AU.sfx('swing');addRing(f.x+f.facing*24,GROUND-6,fx2,48);addDust(f.x+f.facing*18,GROUND,3);
   for(let i=0;i<4;i++)addP({type:'pstar',x:f.x+f.facing*rnd(18,48),y:GROUND-rnd(8,50),vx:f.facing*rnd(2,5),vy:rnd(-2,-.2),life:16,max:16,size:rnd(2,4),col:fx2});}
  if(k==='ex'){sparks(f.x,GROUND-96,fx,12,8);AU.sfx('dash');addRing(f.x,GROUND-70,fx2,72);addArc(f.x,GROUND-92,56,-1.4,.85,fx2,7,15);addShock(f.x,GROUND-8,96,fx,16);
   for(let i=0;i<3;i++)addStreak(f.x+f.facing*20,GROUND-108+i*8,f.facing*rnd(3,6),rnd(-2,0),22,i?fx:fx2);}
  if(k==='impact'){f.crSiu=66;f.invuln=Math.max(f.invuln||0,44);f.vx=0;if(G.phase==='fight'){addRing(f.x,GROUND-10,fx,130);addRing(f.x,GROUND-10,fx2,84);addGlyph(f.x,GROUND-214,'SIUUU!',fx2,26,44);AU.sfx('charge');
   for(let i=0;i<8;i++){const a=i*Math.PI/4;addP({type:'pstar',x:f.x+Math.cos(a)*24,y:GROUND-8+Math.sin(a)*4,vx:Math.cos(a)*1.5,vy:rnd(-2.4,-.8),life:28,max:28,size:rnd(2.2,4),col:i%2?fx:fx2});}}}
  if(k==='cr7ult'){startCr7Ult(f);}
 },
 onTick(f,m){
  if(f.moveT!==m.startup)return;const fx=f.pal.fx,fx2=f.pal.fx2;
  if(m.pose==='header'){addRing(f.x+f.facing*62,GROUND-96,fx2,72);addArc(f.x+f.facing*54,GROUND-94,58,-1.2,.65,fx2,8,15);addArc(f.x+f.facing*54,GROUND-94,48,-1.05,.5,'#ffffff',3.5,13);addStarBurst(f.x+f.facing*66,GROUND-98,fx2,7,6);}
  else if(m.pose==='bicycle'){addRing(f.x+f.facing*22,GROUND-66,fx2,86);addArc(f.x,GROUND-58,76,-2.5,.35,fx2,9,17);addStarBurst(f.x+f.facing*36,GROUND-56,fx,7,6);}
  else if(m.pose==='flyingkick'||m.pose==='dashatk'){for(let i=0;i<5;i++)addStreak(f.x-f.facing*rnd(10,50),GROUND-rnd(30,106),-f.facing*rnd(4,8),rnd(-1,1),28,i%2?fx:fx2);addRing(f.x+f.facing*30,GROUND-65,fx2,58);}
 },
 onHit(att,def,m,px,py,isProj){
  if(m.noElem)return;const fx=att.pal.fx,fx2=att.pal.fx2;
  if(isProj&&m.projShape==='soccer')return;
  if(m.pose==='header'){cr7BallBurst(px,py,fx,fx2,true,false);}
  else if(m.pose==='bicycle'){addRing(px,py,fx2,62);addArc(px,py,50,-1.7,.9,fx2,9,15);addStarBurst(px,py,fx,8,7);}
  else if(m.pose==='flyingkick'||m.pose==='dashatk'){addRing(px,py,fx2,58);addArc(px,py,48,-1.5,.8,fx2,7,13);for(let i=0;i<4;i++)addStreak(px,py,rnd(-7,7),rnd(-6,2),24,i%2?fx:fx2);}
  else if(m.special||m.super){cr7BallBurst(px,py,fx,fx2,true,true);}
  else{addRing(px,py,fx2,34);addArc(px,py,32,-1.4,.8,fx2,5,11);}
 },
 ambient(f){
  const fx=f.pal.fx,fx2=f.pal.fx2,spd=Math.abs(f.vx||0);
  if(f.state==='run'||f.state==='dash'||spd>8){
   addP({type:'streak',x:f.x-f.facing*rnd(12,34),y:GROUND+rnd(-18,-92),vx:-f.facing*rnd(3,6),vy:rnd(-.5,.5),len:20,col:G.frame%2?fx:fx2,life:11,max:11});
   if(Math.random()<.7)addP({type:'pstar',x:f.x-f.facing*24,y:GROUND+rnd(-12,-85),vx:-f.facing*rnd(.4,1.4),vy:rnd(-1,.2),life:18,max:18,size:rnd(2,3.8),col:fx2});
  }
  if(f.meter>=100){addP({type:'pstar',x:f.x+rnd(-38,38),y:GROUND+f.y-rnd(10,110),vx:rnd(-.35,.35),vy:rnd(-1.2,-.4),life:24,max:24,size:rnd(2.4,4.6),col:fx2});
   if(G.frame%20===0)addP({type:'ember',x:f.x+rnd(-26,26),y:GROUND+f.y-rnd(14,95),vx:rnd(-.4,.4),vy:rnd(-1.8,-.5),life:24,max:24,size:rnd(1.6,3),col:fx});}
  else if(G.frame%20===0&&(f.state==='idle'||f.state==='walk'||f.state==='intro'))
   addP({type:'pstar',x:f.x+rnd(-28,28),y:GROUND+f.y-rnd(12,104),vx:rnd(-.3,.3),vy:rnd(-.9,-.25),life:26,max:26,size:rnd(1.8,3.4),col:fx2});
  if(G.frame%10===0)addP({type:'ember',x:f.x-f.facing*24+rnd(-5,5),y:GROUND-8,vx:rnd(-.25,.25),vy:rnd(-.8,-.3),life:16,max:16,size:rnd(1.5,2.6),col:fx2});
 }
};
/* ================= 龙的传人-许文磊：龙魂·真龙觉醒 专属系统 ================= */
function wlNextU(f){const age=G.frame-(f.wlUT===undefined?-999:f.wlUT);const st=f.wlUStage||0;
 if(st===1&&age<=50)return 'u2';if(st===2&&age<=50)return 'u3';return 'u1';}
function wlPickAttack(f,ctrl,opp){const e=ctrl.e;
 if(e.proj){if(ctrl.down&&f.y===0)return 'lowu';return wlNextU(f);}
 return null;}
/* 隐藏绝技「中华之龙」：下+P（需满奥义；发动时燃尽所有资源） */
function wlPickHiddenUlt(f){if(!f||!f.CH||f.CH.weapon!=='dragonheir')return null;if((f.meter||0)<100||f.meterLock>0||f.y!==0||f.state==='ko')return null;if(f.moveKey==='wlext')return null;return 'wlext';}
/* —— 龙脉连携：技能取消表（连贯性/组合性核心）——
   任意技能出手后（startup 起）即可取消衔接其他技能；付费技需斗气足够 */
const WL_CANCEL_TO_EX=['u1','u2','u3','lowu','i2','exlow','impact','quake'];
const WL_CANCEL_TO_IO=['u1','u2','u3','lowu','ex','i2','exlow','impact','quake'];
const WL_CANCEL_TO_U=['u3','lowu','i2','exlow','impact','quake','ex','u2'];
function wlCanPay(f,k){const m=f.MV[k];if(!m)return false;const c=m.cost||0;return !f.burnout&&(f.drive||0)>=c;}
function wlCancelPick(f,ctrl){const e=ctrl.e,dn=ctrl.down,mk=f.moveKey,mt=f.moveT||0;
 if(mk==='ex'&&e.ex)return null;
 if(e.proj){if(mk==='u1'&&!dn)return 'u2';if(mk==='u2'&&!dn)return 'u3';return dn?'lowu':'u1';}
 if(e.ex)return dn?'exlow':'ex';
 if(e.impact){if(f.y<0)return 'o2';return dn?'quake':'impact';}
 return null;}
function wlChainOk(f,target,m,ctrl){
 if(!m||!f.CH||f.CH.weapon!=='dragonheir'||target===f.moveKey)return false;
 if(target==='wlext')return true;
 const mk=f.moveKey,mt=f.moveT||0,st=m.startup||0,aw=(f.wlAwake||0)>0;
 if(target==='ex'||target==='exlow'){
  if(!wlCanPay(f,target)||mt<Math.max(2,st))return false;
  return WL_CANCEL_TO_EX.indexOf(mk)>=0;}
 if(target==='impact'||target==='quake'){
  if(!wlCanPay(f,target)||mt<Math.max(2,st+1))return false;
  return WL_CANCEL_TO_IO.indexOf(mk)>=0;}
 if(target==='i2')return mk==='ex'&&mt>=5;
 if(target==='u2')return mk==='u1'&&mt>=st+1;
 if(target==='u3')return mk==='u2'&&mt>=st+1;
 if(target==='lowu'){
  if(mt<Math.max(2,st+2)||mk==='lowu')return false;
  if(mk==='ex'&&mt<10)return false;
  return ['u1','u2','u3','ex','i2','exlow','impact','quake'].indexOf(mk)>=0;}
 if(target==='u1'){
  if(mk==='u1'||mt<Math.max(2,st+2))return false;
  if(mk==='ex'&&mt<10)return false;
  return WL_CANCEL_TO_U.indexOf(mk)>=0;}
 if(target==='o2')return f.y<0&&['airu','impact'].indexOf(mk)>=0;
 return false;}
/* —— 拳波吸血：U/I/O 命中回复造成伤害的 50% —— */
function wlHealOnHit(f,ratio){
 if(!f||!f.CH||f.CH.weapon!=='dragonheir'||f.state==='ko'||f.hp<=0)return 0;
 const dealt=f._lastDealt||0;if(dealt<=0)return 0;
 const heal=Math.max(1,Math.round(dealt*(ratio||.5)));const b=f.hp;f.hp=Math.min(f.maxHp,f.hp+heal);if(f.ghostHp<f.hp)f.ghostHp=f.hp;
 const got=f.hp-b;
 if(got>0){
  const fx0=f.pal.fx;
  addRing(f.x,GROUND-66,fx0,46);addRing(f.x,GROUND-70,'#8dffb8',30);
  for(let i=0;i<3;i++)addP({type:'pstar',x:f.x+rnd(-18,18),y:GROUND+f.y-rnd(40,96),vx:rnd(-.3,.3),vy:rnd(-1.8,-.8),life:18,max:18,size:rnd(2,3.6),col:'#8dffb8'});
  if(!G.demo&&G.frame-(f._wlHealT||-999)>14){f._wlHealT=G.frame;addText(f.x,GROUND-168,'+'+got,'#8dffb8',15);}
 }
 return got;}
/* —— 奥义终幕奖励：回复 18% 体力 + 真龙觉醒延长 —— */
function wlSuperReward(f){
 if(!f||!f.CH||f.CH.weapon!=='dragonheir'||f.state==='ko')return;
 const fx=f.pal.fx2,fx0=f.pal.fx;
 if((f.wlAwake||0)>0)f.wlAwake=Math.max(f.wlAwake,420);else wlAwaken(f);
 f.wlAwake=Math.max(f.wlAwake||0,420);f.dmgBonus=1.15;f.wlSoul=Math.max(f.wlSoul||0,100*(f.wlAwake/600));
 const b=f.hp,heal=Math.round(f.maxHp*.18);f.hp=Math.min(f.maxHp,f.hp+heal);if(f.ghostHp<f.hp)f.ghostHp=f.hp;
 addRing(f.x,GROUND-70,fx0,150);addRing(f.x,GROUND-70,fx,104);addPillar(f.x,fx,64);
 if(f.hp>b&&!G.demo)addText(f.x,GROUND-212,'龙归·+'+Math.round(f.hp-b),'#8dffb8',18);
}
function wlAwaken(f){
 if(f.wlAwake>0)return;
 f.wlAwake=600;f.wlSoul=100;f.invuln=Math.max(f.invuln||0,36);f.flashT=8;f.dmgBonus=1.15;
 const fx=f.pal.fx2,fx0=f.pal.fx;
 G.flash=Math.max(G.flash,.5);G.flashColor=fx;shake(13);AU.sfx('roar');AU.sfx('wlgong');
 addRing(f.x,GROUND-70,fx0,220);addRing(f.x,GROUND-70,fx,164);addRing(f.x,GROUND-70,'#fff',88);addPillar(f.x,fx,76);addShock(f.x,GROUND-8,210,fx0,22);
 addGlyph(f.x,GROUND-240,'真龙觉醒',fx,34,54);
 if(typeof wlAddFx==='function')wlAddFx({type:'dragon',x:f.x,y:GROUND-126,len:250,scale:1.22,phase:0,col:fx,col2:fx0,life:74,max:74,amp:1.05,alpha:.95});
 const d=G.f[1-f.id];
 if(d&&d.state!=='ko'&&d.invuln<=0&&Math.abs(d.x-f.x)<210*BATTLE_SCALE){d.vx=f.facing*9;d.stun=Math.max(d.stun||0,20);d.stunType='hit';d.state='hit';d.hitLevel='mid';}
 if(humanSide(f.id)&&!G.demo)unlockAch('wlwake');
 if(!G.demo)addText(f.x,GROUND-196,'龙魂满 · 真龙觉醒!',fx,21);
}
function wlGainSoul(f,amt){
 if(!f||!f.CH||f.CH.weapon!=='dragonheir'||G.phase!=='fight'||f.state==='ko')return;
 if(f.wlAwake>0)return;
 f.wlSoul=Math.min(100,(f.wlSoul||0)+amt);
 if(f.wlSoul>=100)wlAwaken(f);
}
function wlGeyserFx(x,col,col2,big){
 addShock(x,GROUND-8,big?98:80,col,16);addPillar(x,col2,big?56:42);addRing(x,GROUND-10,col,big?84:66);
 addFlame(x,GROUND-36,col,big?10:7,18);sparks(x,GROUND-24,col2,big?12:8,8);shake(4);AU.sfx('fire');
}
function wlUpdateFighter(f){
 if(!f.CH||f.CH.weapon!=='dragonheir')return;
 const fx=f.pal.fx2,fx0=f.pal.fx;
 if(G.phase==='fight'&&f.state!=='ko'){
  if(f.wlAwake>0){
   f.wlAwake--;f.wlSoul=Math.max(0,100*(f.wlAwake/600));f.dmgBonus=1.15;
   if(G.frame%3===0)addP({type:'pstar',x:f.x+rnd(-36,36),y:GROUND+f.y-rnd(10,120),vx:rnd(-.5,.5),vy:rnd(-1.6,-.5),life:22,max:22,size:rnd(2.4,4.6),col:G.frame%6?fx:fx0});
   if(G.frame%12===0)addP({type:'flame',x:f.x+rnd(-24,24),y:GROUND+f.y-rnd(10,100),vx:rnd(-.4,.4),vy:rnd(-2.2,-.8),life:18,max:18,size:rnd(5,9),col:fx});
   if(f.wlAwake===0){f.dmgBonus=1;if(!G.demo)addText(f.x,GROUND-180,'龙魂归息',fx,18);addRing(f.x,GROUND-60,fx0,92);}
  }else if(G.frame%5===0){f.wlSoul=Math.min(100,(f.wlSoul||0)+.45);if(f.wlSoul>=100)wlAwaken(f);}
  /* 龙腾·踏云命中后的自动追击：龙腾·天坠（蓄势 10 帧后，在腾空收招瞬间接坠击） */
  if(f.wlFollow>0)f.wlFollow--;
  if(f.wlOArmed&&f.wlFollow<=0){
   if(f.y<0&&!f.move&&f.stun<=0&&f.state!=='ko'&&f.state!=='down'){
    const opp=G.f[1-f.id];if(opp&&opp.x!==f.x)f.facing=opp.x>f.x?1:-1;
    f.wlOArmed=false;if(f.startMove){try{f.startMove('o2');}catch(e){f.wlOArmed=false;}}
   }else if((f.y>=0&&!f.move)||f.state==='ko'||f.state==='down'||f.state==='hit'){f.wlOArmed=false;}
  }
  /* 隐藏绝技·中华之龙： summoned 中华金龙在屏幕上方，每 0.5 秒冲落一次，持续 3 秒 */
  if(f.moveKey==='wlext'&&f.move){
   const mt=f.moveT||0,opp2=G.f[1-f.id];
   if(f.wlHiddenNext===undefined)f.wlHiddenNext=30;
   const canStrike=!G.hitstop&&!G.freeze&&!G.cinema&&f.wlHiddenN<6;
   if(canStrike&&mt>=f.wlHiddenNext&&f.wlHiddenNext<=186&&mt<=186){
    f.wlHiddenNext+=30;
    const tx=opp2?clamp(opp2.x,70,WORLD-70):f.x+f.facing*110;
    if(typeof wlAddFx==='function')wlAddFx({type:'dragonDrop',x:tx,y:GROUND-112,fromY:430,life:28,max:28,phase:0,dir:1,len:330,scale:1.52,col:fx,col2:fx0,alpha:.95,groundY:GROUND-40});
    if(typeof wlAddFx==='function')wlAddFx({type:'dragon',x:tx-f.facing*30,y:GROUND-132,len:250,scale:1.05,phase:mt*.08,spin:.13,dir:f.facing,col:fx,col2:fx0,life:24,max:24,amp:1.0,alpha:.72});
    addRing(tx,GROUND-70,fx,150);addPillar(tx,fx,72);addShock(tx,GROUND-8,210,fx,22);addGlyph(tx,GROUND-236,'龍',fx,30,24);shake(12);G.flash=Math.max(G.flash,.26);G.flashColor=fx;AU.sfx('meteorfall');
    f.wlHiddenN=(f.wlHiddenN||0)+1;const last=f.wlHiddenN>=6;
    if(opp2&&opp2.state!=='ko'&&opp2.invuln<=0)resolveHit(f,opp2,{dmg:last?240:150,hs:last?34:26,bs:18,push:last?15:5,level:'mid',special:true,chip:0,hitstop:last?14:7,shake:12,sfx:'hitH',knockdown:last,unblockable:true,noElem:true},tx,GROUND-74,false);
   }
   if(mt>=f.move.total-1&&!f.wlHiddenEnd){f.wlHiddenEnd=true;addRing(f.x,GROUND-60,fx,110);}
  }
  /* 地脉龙涌（↓+I 延迟爆发） */
  if(f.wlGeysers&&f.wlGeysers.length){
   for(let i=f.wlGeysers.length-1;i>=0;i--){const g=f.wlGeysers[i];g.t--;
    if(g.t<=0){f.wlGeysers.splice(i,1);wlGeyserFx(g.x,fx0,fx,g.big);
     const opp=G.f[1-f.id];
     if(opp&&opp.state!=='ko'&&opp.invuln<=0&&Math.abs(opp.x-g.x)<58*BATTLE_SCALE&&opp.y>-90)resolveHit(f,opp,{dmg:g.dmg,hs:24,bs:14,push:5,level:'low',special:true,chip:12,hitstop:5,shake:5,sfx:'fire',knockdown:g.kd,noElem:true},opp.x,GROUND-40,false);}}}
 }
}
KIT.dragonheir={
 trait:'【龙·龙魂觉醒】命中与受击积攒龙魂，满 100 自动进入「真龙觉醒」10 秒：伤害 +15%、减伤 10%、移速 +10%，U 游龙三式 / I 龙鳞瞬影 / O 龙腾踏云 全面强化并追加金龙追击；U/I/O 拳波命中回复造成伤害的 50% 体力。龙脉连携：各技能出手后均可取消衔接其他技能。U 游龙三式（探爪→摆尾→出海）；I 龙鳞·瞬影（延迟 0.5 秒自敌人背后闪出突袭，前 30 帧不可打断）；↓+I 龙鳞·崩地（地涌延迟爆发）；O 龙腾·踏云命中自动追击龙腾·天坠；↓+U 潜龙·扫渊；↓+O 龙腾·四海。奥义 8 段终结并觉醒回血。隐藏绝技：下+P「中华之龙」——燃尽全部资源召唤中华金龙于屏幕上方，每 0.5 秒俯冲轰击敌人一次，持续 3 秒，伤害巨大且不可防御。',
 onStart(f,k,m){
  f.dmgBonus=(f.wlAwake>0?1.15:1);
  const fx=f.pal.fx2,fx0=f.pal.fx;
  /* 龙脉连携计数：短时间内连续取消衔接，每层连携回复龙魂并提示 */
  if(k!=='super'){
   const linked=!!(f.wlLastChain&&G.frame-f.wlLastChain<=48);
   f.wlChainN=linked?(f.wlChainN||1)+1:1;f.wlLastChain=G.frame;
   if(linked&&f.wlChainN>=2&&['u1','u2','u3','lowu','ex','i2','exlow','impact','o2','quake','airu'].indexOf(k)>=0){
    if((f.wlAwake||0)<=0)wlGainSoul(f,1.2);
    if(!G.demo)addGlyph(f.x+f.facing*8,GROUND-234,'连携 ×'+f.wlChainN,fx,16,12);
    addRing(f.x+f.facing*14,GROUND-66,fx,38);
   }
  }
  if(k==='u1'){f.wlUStage=1;f.wlUT=G.frame;}
  else if(k==='u2'){f.wlUStage=2;f.wlUT=G.frame;}
  else if(k==='u3'){f.wlUStage=0;f.wlUT=-999;
   if(f.wlU1Hit&&f.wlU2Hit&&G.frame-f.wlU1Hit<170&&G.frame-f.wlU2Hit<120&&humanSide(f.id)&&!G.demo)unlockAch('wlcombo');
   f.wlU1Hit=0;f.wlU2Hit=0;}
  if(k==='u1'||k==='u2'||k==='u3'){AU.sfx('whoosh');addRing(f.x+f.facing*20,GROUND-66,fx,f.wlAwake>0?62:46);}
  else if(k==='ex'){f.wlStanceT=-999;f.wlBlinkX=f.x;AU.sfx('dash');addGlyph(f.x,GROUND-198,'龙鳞·瞬影',fx,22,24);addRing(f.x,GROUND-62,fx,54);
   for(let i=0;i<6;i++)addP({type:'pstar',x:f.x+rnd(-16,16),y:GROUND-rnd(30,96),vx:rnd(-1,1),vy:rnd(-1.6,-.2),life:16,max:16,size:rnd(2,3.6),col:fx});}
  else if(k==='wlext'){/* 隐藏绝技·中华之龙：燃尽所有资源（奥义 / 斗气 / 龙魂 / 觉醒） */
   f.meter=0;f.meterLock=540;f.drive=0;f.burnout=true;f.wlSoul=0;f.wlAwake=0;f.dmgBonus=1;f.wlFollow=0;f.wlOArmed=false;f.wlUStage=0;f.wlUT=-999;f.wlGeysers=null;f.wlHiddenN=0;f.wlHiddenEnd=false;f.wlHiddenNext=30;f.wlHiddenT=0;
   f.invuln=Math.max(f.invuln||0,190);G.flash=Math.max(G.flash,.55);G.flashColor=fx;shake(14);AU.sfx('roar');AU.sfx('wlgong');
   addPillar(f.x,fx,80);addRing(f.x,GROUND-70,fx0,190);addRing(f.x,GROUND-70,fx,140);addGlyph(f.x,GROUND-236,'中华之龙',fx,40,52);if(!G.demo)addText(f.x,GROUND-198,'隐藏绝技·资源全燃!','#ffd166',20);}
  else if(k==='i2'){AU.sfx('dash');sparks(f.x+f.facing*20,GROUND-64,fx,9,6);addTracer(f.x-f.facing*40,GROUND-64,f.x+f.facing*30,GROUND-64,fx);}
  else if(k==='impact'){f.wlOStage=1;f.wlFollow=0;AU.sfx('dash');addRing(f.x,GROUND-8,fx0,86);addDust(f.x,GROUND,7);}
  else if(k==='o2'){AU.sfx('swingH');addArc(f.x,GROUND+f.y-64,52,-2.0,.2,fx,7,14);}
  else if(k==='quake'){AU.sfx('charge');}
  else if(k==='lowu'){AU.sfx('dive');addDust(f.x,GROUND,6);addArc(f.x,GROUND-20,54,.2,2.4,fx,6,13);}
  else if(k==='exlow'){AU.sfx('charge');}
 },
 onTick(f,m){
  const fx=f.pal.fx2,fx0=f.pal.fx,aw=f.wlAwake>0;
  if(m.pose==='wlU1'&&f.moveT===m.startup){addArc(f.x+f.facing*46,GROUND-78,42,-1.2,.5,fx,6,13);sparks(f.x+f.facing*52,GROUND-78,fx,5,5);}
  else if(m.pose==='wlU2'&&f.moveT===m.startup){addArc(f.x+f.facing*20,GROUND-64,66,-2.0,.4,fx,8,15);}
  else if(m.pose==='wlPalm'&&f.moveT===m.startup){
   const sx=f.x+f.facing*54*BATTLE_SCALE,sy=GROUND-70*BATTLE_SCALE;
   emitProj(f,{x:sx,y:sy,vx:f.facing*(aw?13.2:11.2),vy:0,r:aw?30:24,dmg:aw?92:80,chip:aw?18:14,push:aw?12:10,kd:aw?true:false,hits:1,shape:'dragonpalm',life:aw?34:26,awakeBig:aw,kit:'dragonheir',t:0});
   if(aw)emitProj(f,{x:sx,y:sy-24*BATTLE_SCALE,vx:f.facing*11.6,vy:-.8,r:21,dmg:60,chip:11,push:8,kd:false,hits:1,shape:'dragonpalm',life:28,kit:'dragonheir',t:-3});
   addRing(sx,sy,fx,70);addArc(sx,sy,48,-1.2,.6,'#fff6d8',4,12);sparks(sx,sy,fx,9,7);AU.sfx(aw?'exfire':'fire');
   if(aw)wlAddFx({type:'dragon',x:f.x+f.facing*60,y:GROUND-84,len:150,scale:.72,phase:0,dir:f.facing,col:fx,col2:fx0,life:22,max:22,amp:.6,alpha:.8});
  }
  else if(m.pose==='wlEx'&&f.moveT===m.startup){const opp=G.f[1-f.id];
   if(opp&&opp.state!=='ko'){const sd=Math.sign(opp.x-f.x)||f.facing,oldX=f.x;f.x=clamp(opp.x+sd*54*BATTLE_SCALE,74,WORLD-74);f.facing=-sd;f.vx=0;m.pose='wlU2';m.wlBlinkFinish=true;
    addTracer(oldX,GROUND-64,f.x,GROUND-64,fx0);addRing(oldX,GROUND-62,fx0,66);addRing(f.x,GROUND-64,fx,80);addPillar(f.x,fx0,42);sparks(f.x,GROUND-70,fx,10,7);AU.sfx('dash');if(!G.demo&&f.id===0)addText(f.x,GROUND-192,'背后!','#ffd166',16);}
   else{addRing(f.x+f.facing*8,GROUND-66,fx,58);}}
  else if(m.pose==='wlRiseKick'&&f.moveT===m.startup){addRing(f.x,GROUND-8,fx,96);addArc(f.x+f.facing*20,GROUND-60,58,-2.3,-.2,fx,8,15);addPillar(f.x,fx0,38);shake(4);if(aw)addGlyph(f.x,GROUND-212,'龙腾',fx,24,24);}
  else if(m.pose==='wlDiveKick'&&f.moveT===m.startup){addArc(f.x,GROUND+f.y-60,50,.2,2.2,fx,7,13);for(let i=0;i<3;i++)if(f.y<0)addStreak(f.x-f.facing*rnd(10,40),GROUND+f.y-rnd(20,90),f.facing*rnd(2,5),rnd(4,8),24,i%2?fx:fx0);}
  else if(m.pose==='wlLowSweep'&&f.moveT===m.startup){addArc(f.x+f.facing*30,GROUND-22,58,.15,2.5,fx,6,14);addDust(f.x+f.facing*30,GROUND,6);}
  else if(m.pose==='wlGroundSlam'&&f.moveT===m.startup){
   addShock(f.x+f.facing*20,GROUND-8,120,fx0,18);addDust(f.x,GROUND,12);shake(8);AU.sfx('slam');
   const n=aw?5:3;f.wlGeysers=[];for(let i=0;i<n;i++){const gx=clamp(f.x+f.facing*(62+i*56)*BATTLE_SCALE,60,WORLD-60);f.wlGeysers.push({x:gx,t:8+i*6,dmg:aw?64:54,big:aw,kd:i===n-1});}
   addGlyph(f.x+f.facing*30,GROUND-170,'崩地',fx,22,22);
  }
  else if(m.pose==='wlCommand'&&f.moveT===m.startup){
   const tx=clamp(f.x+f.facing*118*BATTLE_SCALE,90,WORLD-90);
   addMark(tx,fx,22);AU.sfx('roar');AU.sfx('meteorfall');shake(7);addGlyph(f.x+f.facing*30,GROUND-216,'龙腾·四海',fx,24,34);
   if(typeof wlAddFx==='function')wlAddFx({type:'dragonDrop',x:tx,y:GROUND-104,fromY:340,life:24,max:24,phase:0,dir:1,len:aw?300:260,scale:aw?1.45:1.28,col:fx,col2:fx0,alpha:.95,groundY:GROUND-40});
  }
 },
 onHit(att,def,m,px,py,isProj){
  if(m.noElem)return;
  const fx=att.pal.fx2,fx0=att.pal.fx,aw=att.wlAwake>0;
  if(!att.wlAwake)wlGainSoul(att,(isProj?5:(m.special?9:5.5)));
  if(m.pose==='wlU1')att.wlU1Hit=G.frame;else if(m.pose==='wlU2')att.wlU2Hit=G.frame;
  if(isProj&&m.projShape==='dragonpalm'){addRing(px,py,fx,66);addArc(px,py,52,-1.5,.8,fx0,7,14);addStarBurst(px,py,fx,7,6);addGlyph(px,py-34,'龍',fx,22,18);}
  else if(m.pose==='wlU2'||m.pose==='wlHighKick'){addArc(px,py,58,-1.7,.9,fx,8,14);addRing(px,py,fx0,52);addStarBurst(px,py,fx,6,6);}
  else if(m.pose==='wlU1'||m.pose==='wlPalm'||m.pose==='wlRiseKick'||m.pose==='wlDiveKick'||m.pose==='wlLowSweep'||m.pose==='wlShoulder'||m.pose==='wlElbow'){addArc(px,py,46,-1.4,.8,fx0,6,12);addRing(px,py,fx,40);}
  if(m.pose==='wlCommand'||m.pose==='wlGroundSlam'){addShock(px,GROUND-8,160,fx0,20);addPillar(px,fx,56);addGlyph(def.x,GROUND-206,'龍',fx,30,26);shake(8);}
  /* 龙腾·踏云命中 → 自动追击印记 */
  if(!isProj&&m.pose==='wlRiseKick'&&!m.wlFollowSet){m.wlFollowSet=true;att.wlFollow=10;att.wlOArmed=true;addGlyph(def.x,GROUND-206,'踏云',fx,24,24);addPillar(att.x,fx0,40);if(def.hp>0&&aw)def.vy=Math.min(def.vy||-5.5,-8.8);}
  /* 真龙觉醒：特殊技命中追加金龙追击 */
  if(aw&&!m.wlFollowHit&&(m.special||m.super)){
   m.wlFollowHit=true;addGlyph(def.x,GROUND-176,'真龙追击',fx,20,20);addRing(def.x,GROUND-64,fx,78);addArc(def.x,GROUND-64,56,-1.6,.8,fx0,7,14);AU.sfx('wlclaw');
   if(def.hp>0)resolveHit(att,def,{dmg:Math.round(18+(m.dmg||40)*.16),hs:20,bs:12,push:4,level:m.level||'mid',special:true,chip:8,hitstop:3,shake:4,sfx:'hitM',knockdown:false,noElem:true},px,py,isProj);
  }
 },
 onDefBlock(def,att,m,isProj){
  if(!def||!def.CH||def.CH.weapon!=='dragonheir')return;
  const fx=def.pal.fx2,fx0=def.pal.fx,wasStance=(G.frame-(def.wlStanceT||-999))<8;
  if(wasStance){addRing(def.x,GROUND-64,fx,110);addRing(def.x,GROUND-64,fx0,74);addPillar(def.x,fx0,44);addGlyph(def.x,GROUND-196,'龙鳞·反震',fx,26,28);sparks(def.x,GROUND-64,fx,14,9);G.flash=Math.max(G.flash,.16);G.flashColor=fx;AU.sfx('wlgong');wlGainSoul(def,14);wlHealOnHit(def,.2);}
  else wlGainSoul(def,7);
 },
 ambient(f){
  const fx=f.pal.fx2,fx0=f.pal.fx;
  if(f.state==='win'){if(G.frame%9===0)addP({type:'pstar',x:f.x+rnd(-60,60),y:GROUND-rnd(10,150),vx:rnd(-.5,.5),vy:rnd(-1.6,-.4),life:26,max:26,size:rnd(2.6,5),col:G.frame%18?fx:fx0});return;}
  if(f.wlAwake>0){if(G.frame%8===0)addP({type:'ember',x:f.x+rnd(-34,34),y:GROUND+f.y-rnd(10,110),vx:rnd(-.4,.4),vy:rnd(-2,-.6),life:22,max:22,size:rnd(2,3.6),col:fx});}
  else if(G.frame%16===0)addP({type:'pstar',x:f.x+rnd(-28,28),y:GROUND+f.y-rnd(10,104),vx:rnd(-.3,.3),vy:rnd(-.9,-.25),life:24,max:24,size:rnd(1.8,3.2),col:fx});
 }
};
/* 天可汗专属特技（由 engine.kitOf 通过 CH.tiance 识别并优先返回） */
const TIANCE_KIT={
 trait:'【天可汗·玄甲军令】命中与格挡积攒玄甲军令（最多 4 层）：每层伤害 +4%、减伤 +2%；满 4 层时下一记技能/EX 触发「玄甲军冲锋」——重骑冲阵造成 118 点不可防御伤害、破防击飞并回复 12% 体力。奥义「天可汗·万国来朝」在长安天幕下 9 段终结。',
 onStart(f,k,m){
  const n=f.tianceN||0;
  const sp=(k==='proj'||k==='ex'||k==='lowu'||k==='exlow'||k==='airu'||k==='cmd'||k==='o'||k==='impact'||k==='quake');
  if(sp&&(f.tianceCharge||n>=4)){f.tianceCharge=true;f.tianceN=0;addPillar(f.x,f.pal.fx2,64);addGlyph(f.x,GROUND-226,'玄甲军·冲锋',f.pal.fx2,28,34);addRing(f.x,GROUND-64,f.pal.fx,150);addShock(f.x,GROUND-8,190,f.pal.fx2,20);shake(10);G.flash=Math.max(G.flash,.25);G.flashColor=f.pal.fx2;AU.sfx('roar');
   for(let i=0;i<8;i++)addP({type:'streak',x:f.x+f.facing*rnd(-30,10),y:GROUND-rnd(18,92),vx:f.facing*rnd(6,11),vy:rnd(-1.2,.4),len:30,col:i%2?f.pal.fx:f.pal.fx2,life:16,max:16});}
  f.dmgBonus=1+(f.tianceN||0)*.04+(f.tianceCharge?.06:0);
 },
 onTick(f,m){
  /* 玄甲冲锋：技能出手后数帧，铁骑自阵中冲出撞击对手 */
  if(f.tianceCharge&&!f.tianceRushing&&m.special&&!m.noElem&&f.moveT===(m.startup||6)+2){
   f.tianceCharge=false;f.tianceRushing=true;m.tianceRushShot=true;
   const d=G.f[1-f.id];
   addTracer(f.x-f.facing*30,GROUND-56,f.x+f.facing*60,GROUND-56,f.pal.fx2);
   addPillar(f.x+f.facing*30,f.pal.fx2,50);
   if(d&&d.state!=='ko'&&d.invuln<=0&&Math.abs(d.x-f.x)<360*BATTLE_SCALE)f.tianceRush={x:d.x,t:2};
  }
  if(f.tianceRush){
   const R=f.tianceRush;R.t--;
   if(R.t===1){addTracer(f.x,GROUND-56,R.x,GROUND-56,f.pal.fx2);addRing(R.x,GROUND-62,f.pal.fx,110);}
   if(R.t<=0){
    const d=G.f[1-f.id],rx=R.x;f.tianceRush=null;f.tianceRushing=false;
    addPillar(rx,f.pal.fx2,60);addShock(rx,GROUND-8,175,f.pal.fx2,20);addGlyph(rx,GROUND-232,'玄甲冲锋',f.pal.fx2,28,30);shake(12);G.flash=Math.max(G.flash,.24);G.flashColor=f.pal.fx2;AU.sfx('hitH');
    if(d&&d.state!=='ko'&&d.invuln<=0&&Math.abs(d.x-rx)<130*BATTLE_SCALE){resolveHit(f,d,{dmg:118,hs:30,bs:20,push:15,level:'mid',special:true,chip:0,hitstop:12,shake:10,sfx:'hitH',knockdown:true,unblockable:true,noElem:true},d.x,GROUND-66,false);f.tianceRushFlag=true;if(f.id===0&&!G.demo)unlockAch('tiancecharge');}
    const hb=Math.round(f.maxHp*.12);f.hp=Math.min(f.maxHp,f.hp+hb);f.ghostHp=Math.max(f.ghostHp||0,f.hp);if(!G.demo)addText(f.x,GROUND-196,'+'+hb,'#8dffb8',18);addRing(f.x,GROUND-64,f.pal.fx2,80);
    f.dmgBonus=1+(f.tianceN||0)*.04;
   }
  }
 },
 onHit(att,def,m,px,py,isProj){
  if(m.noElem)return;
  if(!m.tianceStamped){
   m.tianceStamped=true;
   att.tianceN=Math.min(4,(att.tianceN||0)+1);att.dmgBonus=1+att.tianceN*.04+(att.tianceCharge?.06:0);
   addP({type:'pstar',x:px,y:py,vx:rnd(-.8,.8),vy:rnd(-1.6,-.4),life:18,max:18,size:rnd(2.4,4),col:att.pal.fx2});
   addRing(px,py,att.pal.fx,34);
   if(att.tianceN>=4&&!G.demo&&att.id===0)addText(att.x,GROUND-206,'玄甲军令·满!','#ffd166',16);
  }
 },
 onDefBlock(def,att,m,isProj){if(!def||!def.CH||!def.CH.tiance)return;const old=def.tianceN||0;def.tianceN=Math.min(4,old+1);def.dmgBonus=1+def.tianceN*.04+(def.tianceCharge?.06:0);if(def.tianceN>old)addRing(def.x,GROUND-64,def.pal.fx2,44);},
 ambient(f){
  if(G.frame%12===0)addP({type:'pstar',x:f.x+rnd(-30,30),y:GROUND+f.y-rnd(10,110),vx:rnd(-.3,.3),vy:rnd(-1.3,-.4),life:22,max:22,size:rnd(2.2,4),col:G.frame%24?f.pal.fx2:f.pal.fx});
  if((f.tianceN||0)>=4&&G.frame%16===0)addP({type:'ember',x:f.x+rnd(-24,24),y:GROUND-10,vx:0,vy:rnd(-2.4,-1),life:18,max:18,size:2.6,col:'#ffd166'});
 }
};

function kitOf(f){if(f&&f.CH&&f.CH.tiance&&typeof TIANCE_KIT!=='undefined')return TIANCE_KIT;if(typeof galKitOf==='function'){const gk=galKitOf(f);if(gk)return gk;}return KIT[f.CH.weapon]||KIT.fist;}
function kitAmbient(f){const k=kitOf(f);if(k.ambient)k.ambient(f);}
function kitOnStart(f,key,m){const k=kitOf(f);if(k.onStart)k.onStart(f,key,m);}
function kitOnTick(f,m){const k=kitOf(f);if(k.onTick)k.onTick(f,m);}
function kitOnHit(att,def,m,px,py,isProj,counter){const k=kitOf(att);if(k.onHit)k.onHit(att,def,m,px,py,isProj,counter);if(!m.noElem)skinOnHit(att,def,m,isProj);}
function kitOnBlock(att,def,m,isProj){const k=kitOf(att);if(k.onBlock)k.onBlock(att,def,m,isProj);const kd=kitOf(def);if(kd.onDefBlock)kd.onDefBlock(def,att,m,isProj);}
function decorateProj(f,p,m,spec,ex,airP){const k=kitOf(f);if(k.projDeco)k.projDeco(p,f,m,spec,ex,airP);}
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
/* ================= AI ================= */
class AI{
constructor(f,diff,boost){this.f=f;this.D=Object.assign({},DIFFS[clamp(diff,0,2)]);if(boost){this.D.interval=12;this.D.aggr=.75;}
this.cool=20+rnd(20);this.pending=[];this.holdDir=0;this.holdDown=false;this.blockT=0;this.blockLow=false;this.seen=null;this.chained=null;this.release=0;}
ctrl(opp){const f=this.f,inp={left:false,right:false,up:false,down:false,guard:false,run:false,e:{}};
const dx=opp.x-f.x,d=Math.abs(dx),dir=dx>=0?1:-1,om=opp.move;
const projIn=G.projectiles.some(p=>p.owner===opp.id&&!p.dead&&p.t>=0&&Math.abs(p.x-f.x)<250&&Math.sign(f.x-p.x)===Math.sign(p.vx||1));
let threat=null,low=false,dur=0;
if(om&&!om.throw&&om.box&&f.y===0&&d<320){threat=om;low=om.level==='low';dur=om.total+6;}
else if(projIn){threat='proj';dur=26;}
if(threat&&this.seen!==threat){this.seen=threat;
if(d<130&&f.drive>=50&&rnd()<this.D.parry){inp.e.mk=true;inp[dir>0?'left':'right']=true;return inp;}
if(rnd()<this.D.block){this.blockT=dur;this.blockLow=low;this.release=0;}
else if(threat==='proj'&&rnd()<.3){inp.e.up=true;inp[dir>0?'right':'left']=true;return inp;}}
if(!om&&!projIn)this.seen=null;
if(this.blockT>0){this.blockT--;if(this.D.block>.85&&this.blockT%9===0&&this.blockT>4)this.release=2;
if(this.release>0){this.release--;return inp;}inp[dir>0?'left':'right']=true;if(this.blockLow)inp.down=true;return inp;}
if(opp.y<-36&&d<190&&f.y===0&&!f.move&&f.stun<=0&&rnd()<this.D.aa*.15){inp.e.hk=true;return inp;}
if(this.pending.length&&this.pending[0].t<=G.frame){const a=this.pending.shift();
if(a.tap){const k=dir>0?'right':'left';inp[k]=true;inp.e[k]=true;return inp;}
inp.e[a.k]=true;if(a.fwd||a.k==='up')inp[dir>0?'right':'left']=true;if(a.back)inp[dir>0?'left':'right']=true;return inp;}
 if(f.move&&f.connected&&f.move.chain&&f.move.chain<4&&this.chained!==f.move){this.chained=f.move;
 if(rnd()<this.D.chain){const ch=f.move.chain;
 const next=ch===1?'lp2':ch===1.5?'mk':ch===2?(rnd()<.4?'step':'hk'):ch===2.5?'hk':(ch===3&&f.drive>=100&&rnd()<.5?'impact':(f.meter>=100&&f.meterLock<=0&&rnd()<.5?'super':(f.drive>=200&&rnd()<.4&&f.CH.weapon!=='dragonheir'?'ex':'proj')));
 this.pending.push({k:next,t:G.frame+3});}}
/* 龙的传人 AI：游龙三式命中后继续连按 U 变招 */
if(f.CH.weapon==='dragonheir'&&f.move&&f.connected&&this.chained!==f.move&&(f.moveKey==='u1'||f.moveKey==='u2')){
 this.chained=f.move;if(rnd()<this.D.chain){this.pending.push({k:'proj',t:G.frame+3});}}
if(!f.move)this.chained=null;
if(this.D.read&&opp.move&&opp.moveT>=((opp.move.startup||0)+(opp.move.active||0))&&d<190&&!f.move&&f.stun<=0&&f.y===0&&this.cool>1){this.cool=1;}
if(--this.cool<=0){this.cool=this.D.interval+rnd(12);this.decide(d,dir,opp);}
if(this.holdDir===1){inp[dir>0?'right':'left']=true;if(d>230&&f.y===0&&!f.move&&f.rootT<=0)inp.run=true;}
else if(this.holdDir===-1)inp[dir>0?'left':'right']=true;
if(this.holdDown)inp.down=true;return inp;}
decide(d,dir,opp){const f=this.f,D=this.D;this.holdDown=false;this.holdDir=0;const r=rnd();
if(f.burnout){this.holdDir=-1;this.holdDown=rnd()<.4;return;}
if(f.meter>=100&&f.meterLock<=0&&d<300&&rnd()<D.super){this.pending.push({k:'super',t:G.frame+2});return;}
/* 龙的传人 AI：近中距离偶发 ↓+O 龙腾·四海（天降神龙） */
if(f.CH.weapon==='dragonheir'&&f.drive>=150&&d<250&&rnd()<D.impact*.4){this.holdDown=true;this.pending.push({k:'impact',t:G.frame+2});return;}
const noProj=!G.projectiles.some(p=>p.owner===f.id&&!p.dead);
if(d>460){if(f.drive>=100&&rnd()<D.impact){this.pending.push({k:'impact',t:G.frame+2});this.holdDir=1;}
else if(noProj&&r<D.special)this.pending.push({k:(f.drive>=200&&rnd()<D.ex&&f.CH.weapon!=='dragonheir')?'ex':'proj',t:G.frame+2});
else if(r<D.special+.35){this.pending.push({tap:1,t:G.frame+1},{tap:1,t:G.frame+5});this.holdDir=1;}
else this.holdDir=1;}
else if(d>210){if(f.drive>=100&&r<D.impact){this.pending.push({k:'impact',t:G.frame+2});this.holdDir=1;}
else if(r<.5)this.holdDir=1;else if(r<.63){this.pending.push({k:'up',t:G.frame+1});this.holdDir=1;}
else if(r<.78&&noProj)this.pending.push({k:'proj',t:G.frame+2});
else{this.pending.push({tap:1,t:G.frame+1},{tap:1,t:G.frame+5});this.holdDir=1;}}
else if(d>95){if(r<D.aggr){this.holdDir=1;if(rnd()<.5)this.pending.push({k:rnd()<.5?'mk':'hk',t:G.frame+4,fwd:rnd()<.4});}
else if(f.drive>=100&&rnd()<D.impact)this.pending.push({k:'impact',t:G.frame+2});
else{this.holdDir=-1;this.holdDown=rnd()<.3;}}
else{if(r<D.throw)this.pending.push({k:'lp',fwd:1,t:G.frame+2});
else if(r<D.throw+D.chain)this.pending.push({k:'lp',t:G.frame+2});
else if(r<.85){this.holdDir=-1;this.holdDown=rnd()<.5;}
else this.pending.push({k:'hk',t:G.frame+2});}}}
function dummyCtrl(f,opp){const t=G.training;const inp={left:false,right:false,up:false,down:false,guard:false,run:false,e:{}};
if(!t)return inp;
if(t.dummy==='ai')return f.ai?f.ai.ctrl(opp):inp;
const dx=opp.x-f.x,dir=dx>=0?1:-1;
if(t.dummy==='block'){inp[dir>0?'left':'right']=true;inp.guard=true;if(opp.move&&opp.move.level==='low')inp.down=true;}
else if(t.dummy==='jump'){if(G.frame%46===0)inp.e.up=true;}
else if(t.dummy==='counter'){if(f.stun<=0&&!f.move&&G.frame%34===0)inp.e.lp=true;}
else if(t.dummy==='crouch'){inp.down=true;}
return inp;}
/* ================= combat ================= */
function hurtRect(f){if(['down','getup','ko'].includes(f.state)||f.invuln>0)return null;
const cr=f.state==='crouch'||(f.state==='guard'&&f.blockLow)||(f.move&&f.move.crouch)||(f.stun>0&&f.stunType==='block'&&f.blockLow);
const k=BATTLE_SCALE;
if(f.y<0)return {x1:f.x-20*k,y1:GROUND+f.y-92*k,x2:f.x+20*k,y2:GROUND+f.y-10*k};
const h=(cr?64:104)*k;return {x1:f.x-20*k,y1:GROUND-h,x2:f.x+20*k,y2:GROUND};}
function hitRect(f,m){const b=m.box,k=BATTLE_SCALE;const x1=f.facing===1?f.x+b[0]*k:f.x-b[1]*k,x2=f.facing===1?f.x+b[1]*k:f.x-b[0]*k;return {x1,y1:GROUND+f.y+b[2]*k,x2,y2:GROUND+f.y+b[3]*k};}
function overlap(a,b){return a.x1<b.x2&&a.x2>b.x1&&a.y1<b.y2&&a.y2>b.y1;}
function humanSide(id){return !G.demo&&!G.watch&&(G.mode==='versus'||id===0);}
function damage(att,def,amt,opts){opts=opts||{};
amt=Math.max(1,Math.round(amt*((def.PS&&def.PS.defMul)||1)*(G.mod.dmg||1)*(att.dmgBonus||1)));
if(def.PS&&def.PS.form&&def.form==='kun')amt=Math.max(1,Math.round(amt*.8));
if(def.mountT>0)amt=Math.max(1,Math.round(amt*.8));
if(def.PS&&def.PS.wine){const wl=def.wineLv||0;if(wl>0)amt=Math.max(1,Math.round(amt*(1-.14-(def.wineForm?.1:0))));}
if(def.PS&&def.PS.tiance)amt=Math.max(1,Math.round(amt*(1-.02*(def.tianceN||0)-(def.tianceCharge?.04:0))));
 if(def.wlAwake>0)amt=Math.max(1,Math.round(amt*.9));
 if(def.skinFeatId==='star')amt=Math.max(1,Math.round(amt*.96));
 /* VER17 朔望潮汐：涨潮增益全部伤害；退潮获得 6% 减伤 */
 if(att&&att.PS&&att.PS.tide&&att.tide==='flood')amt=Math.max(1,Math.round(amt*1.2));
 if(def.PS&&def.PS.tide&&def.tide==='ebb')amt=Math.max(1,Math.round(amt*.94));
/* 磐石：每层减伤 8%，叠满 3 层时下一次受击震退对手并回复体力 */
if(def.PS&&def.PS.bulwark){const bw=def.bulwark||0;if(bw>0)amt=Math.max(1,Math.round(amt*(1-bw*.08)));
 def.bulwarkN=(def.bulwarkN||0)+1;if(def.bulwarkN>=2&&(def.bulwark||0)<3){def.bulwarkN=0;def.bulwark=(def.bulwark||0)+1;addRing(def.x,GROUND-70,def.pal.fx,70);}
 if((def.bulwark||0)>=3&&def.hp-amt>0){def.bulwark=0;def.bulwarkN=0;def.hp=Math.min(def.maxHp,def.hp+Math.round(def.maxHp*.07));addPillar(def.x,def.pal.fx,50);addShock(def.x,GROUND-10,110,def.pal.fx2,16);shake(6);AU.sfx('slam');const a3=G.f[1-def.id];if(a3&&a3.state!=='ko'){a3.vx=-a3.facing*13;a3.stun=Math.max(a3.stun||0,24);a3.stunType='hit';a3.state='hit';}}}
/* 星甲：下一次受伤 -35% 并震退对手 */
if(def.starArmor){def.starArmor=false;amt=Math.max(1,Math.round(amt*.65));addRing(def.x,GROUND-70,'#ffe9a8',90);addShock(def.x,GROUND-10,100,def.pal.fx,16);AU.sfx('armor');
 if(G.f[1-def.id]&&G.f[1-def.id].state!=='ko')G.f[1-def.id].vx=-G.f[1-def.id].facing*12;}
const hp0=def.hp;
def.hp=Math.max(0,def.hp-amt);def.ghostDelay=28;
if(att)att._lastDealt=Math.max(0,hp0-def.hp);
if(def.CH&&def.CH.weapon==='dragonheir'&&G.phase==='fight'&&def.hp>0&&!opts.noMeterAtt)wlGainSoul(def,Math.min(8,3+amt*.06));
/* 剑意反斩：被击中时消耗 1 层剑意自动反击 */
if(def.PS&&def.PS.zen&&(def.zen||0)>0&&def.hp>0&&!opts.noZen&&att&&att.state!=='ko'){def.zen--;addArc(def.x,GROUND-64,80,-1.5,1.5,def.pal.fx,8,14);addGlyph(def.x,GROUND-186,'反斩',def.pal.fx2,22,24);AU.sfx('slash');
 def.stun=0;def.state='idle';def.move=null;def.invuln=Math.max(def.invuln||0,12);
 damage(def,att,42,{combo:false,noZen:true,noMeterAtt:true});
 att.vx=-Math.sign((att.x-def.x)||def.facing)*7;att.stun=Math.max(att.stun||0,22);att.stunType='hit';att.state='hit';}
/* 无双级·神化：神威积累 + 神佑免死 */
if(def.PS&&def.PS.divine){def.divine=Math.min(300,(def.divine||0)+4);
 if(def.hp<=0&&def.divAegis){def.divAegis=false;def.hp=1;def.ghostHp=1;def.invuln=Math.max(def.invuln||0,60);
  addRing(def.x,GROUND-70,'#ffd166',170);addPillar(def.x,'#8ff2ff',74);addGlyph(def.x,GROUND-210,'神佑',def.pal.fx2,32,36);shake(14);G.flash=Math.max(G.flash,.4);G.flashColor='#ffd166';AU.sfx('bell');
  const a2=G.f[1-def.id];if(a2&&a2.state!=='ko'){a2.vx=-a2.facing*14;a2.stun=Math.max(a2.stun||0,30);a2.stunType='hit';a2.state='hit';}}}
 /* 传说级·时渊：回溯（每回合一次） */
 if(def.PS&&def.PS.chrono){
  if(!def.rewound&&def.hp<=def.maxHp*.35&&G.phase==='fight'){
   const old=(def.hpLog&&def.hpLog.length)?def.hpLog[0]:def.maxHp;
   def.hp=Math.max(def.hp,Math.min(def.maxHp,Math.max(old,Math.round(def.maxHp*.35))));def.rewound=true;def.invuln=Math.max(def.invuln||0,40);def.ghostHp=def.hp;def.ghostDelay=60;
   addGlyph(def.x,GROUND-170,'時',def.pal.fx2,40,34);addRing(def.x,GROUND-64,def.pal.fx,120);addRing(def.x,GROUND-64,'#fff',70);addArc(def.x,GROUND-64,84,0,6.28,def.pal.fx,5,26);G.flash=Math.max(G.flash,.3);G.flashColor=def.pal.fx;shake(9);AU.sfx('bell');
   if(!G.demo)addText(def.x,GROUND-196,'回溯!',def.pal.fx2,26);}
  def.sand=Math.min(100,(def.sand||0)+4);}
if(G.mod.vamp&&att.hp>0)att.hp=Math.min(att.maxHp,att.hp+Math.round(amt*G.mod.vamp));
if(!opts.noMeterAtt)att.gainMeter(amt*.17);def.gainMeter(amt*(opts.superHit?.08:.12));att.gainDrive(18);def.gainDrive(12);
if(opts.combo!==false){const cb=G.combo[att.id];const inCombo=(def.stun>0&&def.stunType==='hit')||(def.y<0&&def.downPending);
cb.n=inCombo?cb.n+1:1;if(!inCombo)cb.dmg=0;cb.dmg+=amt;cb.counter=inCombo?(cb.counter||!!opts.counter):!!opts.counter;cb.t=70;
if(humanSide(att.id)){G.matchMaxCombo=Math.max(G.matchMaxCombo,cb.n);if(cb.n>=10)unlockAch('combo10');if(cb.n>=15)unlockAch('combo15');}}
if(opts.superFin&&att.CH.sup&&att.CH.sup.onHit&&hp0>def.hp)att.CH.sup.onHit(att,def,opts);
if(def.hp<=0&&G.phase==='fight'){G.lastHitSuper[att.id]=!!opts.superFin;G.lastArch=opts.arch||'';startKO(att,def);}}
function resolveHit(att,def,m,px,py,isProj){
if(def.invuln>0||['down','getup','ko'].includes(def.state))return false;
const dir=px<def.x?1:-1;
/* ★ 新机制：架招 PARRY */
if(def.move&&def.move.parry&&def.moveT>=def.move.parry[0]&&def.moveT<=def.move.parry[1]&&!m.super&&!m.throw){
const rip=def.move.riposte||80;
def.move=null;def.state='idle';def.moveT=0;def.invuln=14;def.gainDrive(40);def.gainMeter(12);
att.move=null;att.buf=null;att.stun=34;att.stunType='hit';att.state='hit';att.hitLevel='mid';att.vx=-dir*6;att.route.length=0;
damage(def,att,rip,{combo:false});
sparks(px,py,'#ffd166',16,9);addRing(px,py,'#ffd166',56);addRing(px,py,'#fff',30);
G.hitstop=Math.max(G.hitstop,12);shake(7);AU.sfx('parry');
 if(!G.demo){addText(def.x,GROUND-150,'PARRY!','#ffd166',24);
 if(humanSide(def.id)){STATS.parry++;saveJSON('sf7_stats',STATS);if(STATS.parry>=20)unlockAch('parry20');}}
 kitOnBlock(att,def,m,isProj);
 return true;}
/* 霸体 */
if(def.move&&def.move.armor&&def.moveT>=def.move.armor[0]&&def.moveT<=def.move.armor[1]&&!m.super){
def.hp=Math.max(0,def.hp-Math.round((m.dmg||40)*.5));def.ghostDelay=28;def.flashT=9;sparks(px,py,'#cfd6ff',8,5);AU.sfx('armor');
if(def.hp<=0&&G.phase==='fight')startKO(att,def);return true;}
const ctrl=def.ctrl||EMPTY;
const away=isProj?(dir===1?ctrl.left:ctrl.right):(att.x>def.x?ctrl.left:ctrl.right);
const guardHeld=!!ctrl.guard||away;const crouchB=guardHeld&&ctrl.down,standB=guardHeld&&!ctrl.down;
const airborne=def.y<0;const inHitStun=def.stun>0&&def.stunType==='hit';
/* ★ 精防重做 */
const baseOk=!m.unblockable&&guardHeld&&!def.move&&!inHitStun&&def.state!=='dash';
const tapAge=G.frame-def.guardTap;
const timingOk=!airborne&&def.justCool<=0&&tapAge>=0&&tapAge<=justWindow();
const heightOk=airborne?m.level!=='low':(m.level==='low'?crouchB:m.level==='high'?standB:true);
const just=baseOk&&timingOk;
const canBlock=baseOk&&(heightOk||just);
if(canBlock){
let chip=m.chip!==undefined?m.chip:(m.special?Math.round((m.dmg||0)*.12):0);
if(airborne)chip=Math.round(chip*1.15);if(def.burnout)chip=Math.max(chip,Math.round((m.dmg||40)*.12));if(just)chip=0;
if(chip>0)damage(att,def,chip,{combo:false});
const perfect=just&&tapAge<=4;
def.stun=just?Math.max(3,(m.bs||12)-(perfect?10:7)):(m.bs||12);if(airborne)def.stun=Math.max(4,def.stun-4);
def.stunType='block';def.blockLow=!!ctrl.down;def.state='block';def.guardFlash=just?18:9;
def.vx=dir*(m.push||3)*(just?.25:airborne?.45:.7);
if(!airborne&&(def.x<=72||def.x>=WORLD-72))att.vx=-dir*(m.push||3)*.5;
if(!just){const cost=m.guardcrush?34:m.super?24:m.special?14:6;def.drive=Math.max(0,def.drive-cost);
if(def.drive<=0&&!def.burnout){def.burnout=true;AU.sfx('burnout');if(!G.demo)addText(def.x,GROUND-140,'BURNOUT!','#ff3b3b',22);}}
if(att.PS.verdict){def.verdict=Math.min(3,(def.verdict||0)+1);if(!G.demo&&def.verdict===3)addText(def.x,GROUND-160,'罪印 ×3','#ff3b3b',15);}
if(just){
def.guardTap=-999;def.justCool=perfect?12:18;             /* 消费轻点，杜绝连蹭 */
sparks(px,py,perfect?'#fff':'#ffd166',perfect?18:13,perfect?11:8);
addRing(px,py,'#ffd166',perfect?70:46);addRing(px,py,'#fff',perfect?40:24);
AU.sfx(perfect?'pjust':'just');
def.gainMeter(perfect?15:8);def.gainDrive(perfect?45:25);def.justCount++;
if(def.PS.mirror)def.mirror=Math.min(3,def.mirror+1);
att.vx=-dir*(perfect?8:5.5);G.hitstop=Math.max(G.hitstop,perfect?12:7);
if(perfect){att.stun=Math.max(att.stun,20);att.stunType='block';att.state='block';att.move=null;}
if(!G.demo){addText(def.x,GROUND-136,perfect?'PERFECT JUST':'JUST GUARD',perfect?'#fff':'#ffd166',perfect?24:20);
if(humanSide(def.id)){STATS.just++;if(perfect)STATS.pjust++;saveJSON('sf7_stats',STATS);
if(STATS.just>=10)unlockAch('just10');if(STATS.pjust>=5)unlockAch('pjust5');}}}
else{sparks(px,py,'#7fd0ff',7,4);addRing(px,py,'#22e6ff',26);AU.sfx('block');def.gainDrive(10);att.gainDrive(10);att.gainMeter(2);def.gainMeter(2);
if(!G.demo&&(m.super||m.special))addText(def.x,GROUND-128,'GUARD','#7fd0ff',15);}
att.connected=true;
const forceCrush=att.PS.verdict&&def.verdict>=3;
if(m.guardcrush&&!just&&(def.burnout||def.drive<100||forceCrush)){def.stun=44;def.stunType='crush';def.state='hit';def.hitLevel='mid';def.drive=0;def.burnout=true;def.verdict=0;
if(!G.demo)addText(def.x,GROUND-130,'破防!','#ff2d78',22);AU.sfx('crush');shake(6);}
if(m.super){att.hitDone=true;att.vx=-dir*4;if(att.move)att.moveT=Math.max(att.moveT,att.move.startup+att.move.active);
if(!G.demo)addText(att.x,GROUND-150,'奥义被防!','#3bff9e',18);}
kitOnBlock(att,def,m,isProj);
return true;}
if(m.super){att.hitDone=true;att.vx=0;startSuperCinema(att,def,m.superArch);return true;}
/* 镜盾 */
let mirrored=false;
if(def.PS.mirror&&def.mirror>0&&!m.super){def.mirror--;mirrored=true;
m=Object.assign({},m,{dmgMul:(m.dmgMul||1)*.3,knockdown:false});}
const counter=!!(def.move&&def.moveT<def.move.startup+(def.move.active||0));
const cb=G.combo[att.id];const inCombo=(def.stun>0&&def.stunType==='hit')||(def.y<0&&def.downPending);
const n=inCombo?cb.n+1:1,scale=Math.max(.3,1-.08*(n-1));
const dmg=Math.round((m.dmg||40)*scale*(counter?1.2:1)*((att.PS&&att.PS.dmgMul)||1)*(m.dmgMul||1));
def.move=null;def.buf=null;def.stunType='hit';def.route.length=0;damage(att,def,dmg,{counter});
/* ★ 龙的传人：U/I/O 拳波命中回复造成伤害的 50% */
if(att&&att.CH&&att.CH.weapon==='dragonheir'&&(isProj||m.special||m.super)&&typeof wlHealOnHit==='function')wlHealOnHit(att,.5);
def.stun=(m.hs||14)+(counter?5:0);def.state='hit';def.hitLevel=m.level;
let push=(m.push||3);
if(att.PS.polarity&&def.magT>0&&att.moveKey==='impact')push*=2;
def.vx=dir*push*def.CH.weight;
/* 命中回馈：机制层 */
if(att.PS.ink)att.ink=Math.min(5,att.ink+1);
if(m.markFx||att.PS.polarity&&att.moveKey==='proj'){def.magT=360;if(!G.demo)addText(def.x,GROUND-158,'磁极标记','#ff2d78',14);}
const rootAdd=m.rootFx||(att.PS.root&&(att.moveKey==='proj'||att.moveKey==='ex'||att.moveKey==='impact')?1:0);
if(rootAdd){def.rootN=Math.min(3,(def.rootN||0)+rootAdd);
if(def.rootN>=3){def.rootN=0;def.rootT=90;if(!G.demo)addText(def.x,GROUND-166,'缠绕·禁足!','#3bff9e',18);AU.sfx('vine');sparks(def.x,GROUND-30,'#3bff9e',12,6);}}
if((m.wallSplat||(att.PS.polarity&&def.magT>0&&att.moveKey==='impact'))&&(def.x<140||def.x>WORLD-140)){def.stun+=16;def.vx=dir*14;if(!G.demo)addText(def.x,GROUND-150,'WALL SPLAT!','#ffd166',20);shake(7);sparks(px,py,'#ffd166',10,8);}
if(m.freezeFx){def.frozen=m.freezeFx;def.flashT=6;sparks(px,py,'#bfe8ff',8,5);AU.sfx('ice');}
if(m.dive&&!isProj){att.vy=-9.6;att.y=Math.min(att.y,-1);att.move=null;att.state='jump';att.airUsed=false;att.airDashes=0;addRing(att.x,GROUND+att.y-20,att.pal.fx,40);}
if(m.pullFx){def.vx=-dir*9;if(!G.demo)addText(def.x,GROUND-120,'拉近!','#ff6a3f',15);}
if(m.knockdown||def.y<0){def.vy=m.knockdown?-5.5:-6.5;def.downPending=true;if(def.y===0)def.y=-.01;}
if(mirrored){def.stun=8;def.downPending=false;def.vy=0;def.y=0;
def.x=clamp(att.x+dir*72,70,WORLD-70);def.facing=att.x>def.x?1:-1;def.invuln=26;
sparks(def.x,GROUND-60,'#9ff2ff',14,8);addRing(def.x,GROUND-60,'#9ff2ff',54);AU.sfx('glass');
if(!G.demo)addText(def.x,GROUND-150,'镜碎!','#9ff2ff',20);}
G.hitstop=Math.max(G.hitstop,m.hitstop||6);shake(m.shake||3);
sparks(px,py,att.pal.fx,m.dmg>=90?16:10,m.dmg>=90?10:6);
if(m.dmg>=90){addRing(px,py,att.pal.fx,46);addRing(px,py,'#fff',26);}
if(!m.noElem)hitBurst(att,def,m,px,py,m.dmg>=90,isProj);
AU.sfx(m.sfx||'hitM');if(m.guardcrush)AU.sfx('impact');att.connected=true;
if(!m.special&&!m.super&&!m.throw&&m.chain>=1&&m.chain<=3){if(att.route[att.route.length-1]!==m.chain)att.route.push(m.chain);}
if(counter){if(!G.demo){addText(def.x,GROUND-140,'COUNTER!','#ffd166',22);
if(humanSide(att.id)){G.counters[att.id]++;if(G.counters[att.id]>=5)unlockAch('counter5');}}
AU.sfx('counter');sparks(px,py,'#ffd166',8,7);}
if(!m.noElem)kitOnHit(att,def,m,px,py,isProj,counter);
return true;}
function meleeHits(){for(const f of G.f){const m=f.move;if(!m||!m.box||f.hitDone)continue;
if(f.moveT<=m.startup||f.moveT>m.startup+(m.active||0))continue;
const opp=G.f[1-f.id],ub=hurtRect(opp);if(!ub)continue;const hb=hitRect(f,m);
if(overlap(hb,ub)){const cx=(Math.max(hb.x1,ub.x1)+Math.min(hb.x2,ub.x2))/2,cy=(Math.max(hb.y1,ub.y1)+Math.min(hb.y2,ub.y2))/2;
if(resolveHit(f,opp,m,cx,cy,false))f.hitDone=true;}}}
function pushCollision(){const [a,b]=G.f;if(a.y!==0||b.y!==0)return;
if(['down','ko','getup'].includes(a.state)||['down','ko','getup'].includes(b.state))return;
 const dx=b.x-a.x,MIN=44*BATTLE_SCALE;if(Math.abs(dx)<MIN){const ov=MIN-Math.abs(dx),dir=dx>=0?1:-1;
 a.x=clamp(a.x-dir*ov/2,70,WORLD-70);b.x=clamp(b.x+dir*ov/2,70,WORLD-70);
 if(Math.abs(b.x-a.x)<MIN){if(a.x<=70)b.x=clamp(a.x+MIN,70,WORLD-70);else if(a.x>=WORLD-70)b.x=clamp(a.x-MIN,70,WORLD-70);
 else if(b.x<=70)a.x=clamp(b.x+MIN,70,WORLD-70);else if(b.x>=WORLD-70)a.x=clamp(b.x-MIN,70,WORLD-70);}}}
function tryThrow(att,def){
 if(def.y===0&&def.stun<=0&&def.invuln<=0&&!['down','getup','ko','thrown'].includes(def.state)&&Math.abs(def.x-att.x)<(att.MV.throw.range+16)*BATTLE_SCALE){
const vd=!!(att.PS.verdict&&def.verdict>=3);
G.cinema={type:'throw',att,def,t:0,dur:46,dir:att.facing,broken:false,dmg:Math.round(118*(vd?1.6:1)),inp:null,unbreakable:vd};
if(vd){def.verdict=0;if(!G.demo)addText(att.x,GROUND-186,'判决·不可解!','#ff3b3b',20);}
att.state='throw';att.move=null;att.moveT=0;att.vx=0;att.hitDone=true;att.connected=true;att.dashHold=0;
def.state='thrown';def.move=null;def.buf=null;def.stun=0;def.stunType='';def.vx=0;def.vy=0;def.downPending=false;
G.hitstop=5;AU.sfx('grab');sparks(att.x+att.facing*40,GROUND-72,'#ffffff',7,4);
if(!G.demo){addText(att.x,GROUND-158,'THROW','#ffd166',18);
if(humanSide(att.id)){STATS.throws++;saveJSON('sf7_stats',STATS);if(STATS.throws>=10)unlockAch('throw10');}}}
else{AU.sfx('whoosh');if(!G.demo)addText(att.x,GROUND-150,'投技落空','#7d6ba3',14);}}
function throwCinemaStep(c){const a=c.att,d=c.def,t=c.t;a.facing=c.dir;a.y=0;a.vy=0;a.vx=0;
if(c.broken){if(t>=16){a.state='idle';a.move=null;d.state='idle';d.move=null;G.cinema=null;}return;}
if(t<=9){d.x=clamp(lerp(d.x,a.x+c.dir*48,.45),70,WORLD-70);d.y=0;
const dc=(c.inp&&c.inp[d.id])||null;const brk=!c.unbreakable&&((dc&&dc.e&&dc.e.lp)||(d.ai&&rnd()<d.ai.D.throw*.3));
if(brk){c.broken=true;a.stun=18;a.stunType='hit';a.state='hit';a.hitLevel='mid';d.stun=18;d.stunType='hit';d.state='hit';d.hitLevel='mid';
a.vx=-c.dir*7;d.vx=c.dir*7;a.y=0;d.y=0;const mx=(a.x+d.x)/2;sparks(mx,GROUND-70,'#22e6ff',13,7);addRing(mx,GROUND-70,'#22e6ff',56);
AU.sfx('clash');shake(5);if(!G.demo)addText(d.x,GROUND-152,'解投 BREAK!','#22e6ff',20);return;}}
else if(t<26){d.y=-Math.min(142,(t-9)*9);d.x=clamp(a.x+c.dir*30,70,WORLD-70);}
else if(t===26){d.y=0;d.x=clamp(a.x+c.dir*54,70,WORLD-70);const dmg=Math.round(c.dmg*clamp(d.CH.weight||1,.7,1.15));
damage(a,d,dmg,{combo:false,arch:'throw'});d.stun=0;d.stunType='';d.vy=0;d.vx=0;d.downPending=false;if(d.hp>0)d.state='thrown';
shake(12);G.flash=.26;G.flashColor='#ffffff';G.hitstop=8;addDust(d.x,GROUND,12);addRing(d.x,GROUND-8,a.pal.fx,92);addPillar(d.x,a.pal.fx,40);
sparks(d.x,GROUND-20,a.pal.fx,14,9);AU.sfx('slam');AU.sfx('hitH');if(!G.demo)addText(d.x,GROUND-118,String(dmg),'#ffd166',24);}
else{d.y=0;}
if(t>=c.dur){a.state='idle';a.move=null;a.moveT=0;if(d.state!=='ko'){d.state='down';d.stateT=42;d.stun=0;d.move=null;d.y=0;d.vy=0;d.downPending=false;}G.cinema=null;}}
function startSuperFreeze(f){G.freeze={f,t:0,dur:58};G.projectiles.length=0;G.flash=.45;G.flashColor=f.pal.fx;AU.sfx(f.CH.boss?'roar':'super');}
function deliverSuper(f){const arch=f.CH.sup.arch,opp=G.f[1-f.id];const base=Object.assign({},f.MV.super);
f.moveKey='super';f.hitDone=false;f.connected=false;f.state='attack';f.moveT=0;const side=f.x<opp.x?-1:1;
if(arch==='rush'){f.move=base;f.move.pose='superRush';f.invuln=10;}
else if(arch==='grab'){f.move=base;f.move.pose='reach';f.move.startup=16;f.move.active=8;f.move.recovery=40;f.move.total=64;f.move.lunge=[14,26,9];f.move.box=[6,58,-96,-40];f.move.chip=38;f.move.bs=22;f.invuln=10;}
else if(arch==='blitz'){sparks(f.x,GROUND-60,f.pal.fx,9,6);f.x=clamp(opp.x+side*132,70,WORLD-70);f.facing=opp.x>f.x?1:-1;sparks(f.x,GROUND-60,f.pal.fx,9,6);
f.move=base;f.move.pose='slash';f.move.startup=14;f.move.active=6;f.move.recovery=34;f.move.total=54;f.move.lunge=[12,24,10];f.move.box=[10,76,-100,-32];f.invuln=10;AU.sfx('dash');}
else if(arch==='aerial'){f.move=base;f.move.pose='rise';f.move.startup=13;f.move.active=9;f.move.recovery=32;f.move.total=54;f.move.lunge=null;f.move.box=[0,58,-130,-20];f.move.rise=-13;f.invuln=10;}
else if(arch==='genesis'){spawnSuperProj(f,'genesis');sparks(f.x,GROUND-60,f.pal.fx,11,7);f.x=clamp(opp.x+side*150,70,WORLD-70);f.facing=opp.x>f.x?1:-1;
sparks(f.x,GROUND-60,f.pal.fx,11,7);addRing(f.x,GROUND-60,f.pal.fx,60);f.move=base;f.move.pose='overhead';f.move.startup=18;f.move.active=8;f.move.recovery=36;f.move.total=62;f.move.lunge=[16,30,12];f.move.box=[10,86,-112,-16];f.invuln=12;AU.sfx('dash');}
else if(arch==='ink'){f.move=base;f.move.pose='slash';f.move.startup=14;f.move.active=9;f.move.recovery=32;f.move.total=55;f.move.lunge=[10,24,10];f.move.box=[0,88,-116,-20];f.invuln=10;}
else if(arch==='rail'){f.move=base;f.move.pose='shoot';f.move.startup=20;f.move.active=7;f.move.recovery=34;f.move.total=61;f.move.lunge=null;f.move.box=[10,330,-98,-52];f.invuln=12;AU.sfx('charge');}
else if(arch==='drum'){f.move=base;f.move.pose='quake';f.move.startup=14;f.move.active=9;f.move.recovery=32;f.move.total=55;f.move.lunge=null;f.move.box=[-90,116,-104,-8];f.invuln=12;}
else if(arch==='bloom'){f.move=base;f.move.pose='hadouken';f.move.startup=14;f.move.active=9;f.move.recovery=32;f.move.total=55;f.move.lunge=null;f.move.box=[-40,96,-124,-8];f.invuln=10;}
else if(arch==='mirror'){sparks(f.x,GROUND-60,f.pal.fx,10,7);f.x=clamp(opp.x+side*118,70,WORLD-70);f.facing=opp.x>f.x?1:-1;
f.move=base;f.move.pose='slash';f.move.startup=12;f.move.active=8;f.move.recovery=32;f.move.total=52;f.move.lunge=[10,22,11];f.move.box=[8,80,-108,-26];f.invuln=12;AU.sfx('glass');}
 else if(arch==='judgement'){f.move=base;f.move.pose='overhead';f.move.startup=18;f.move.active=8;f.move.recovery=34;f.move.total=60;f.move.lunge=[14,26,9];f.move.box=[0,94,-118,-8];f.invuln=12;AU.sfx('bell');}
 else if(arch==='shadow'){sparks(f.x,GROUND-60,f.pal.fx,10,7);f.x=clamp(opp.x+side*124,70,WORLD-70);f.facing=opp.x>f.x?1:-1;
  sparks(f.x,GROUND-60,f.pal.fx,10,7);f.move=base;f.move.pose='slash';f.move.startup=12;f.move.active=8;f.move.recovery=32;f.move.total=52;f.move.lunge=[10,22,11];f.move.box=[8,78,-104,-28];f.invuln=12;AU.sfx('dash');}
 else if(arch==='magma'){f.move=base;f.move.pose='quake';f.move.startup=15;f.move.active=9;f.move.recovery=32;f.move.total=56;f.move.lunge=null;f.move.box=[-96,116,-120,-6];f.invuln=12;AU.sfx('charge');}
 else if(arch==='chrono'){f.move=base;f.move.pose='slash';f.move.startup=14;f.move.active=8;f.move.recovery=34;f.move.total=56;f.move.lunge=[8,22,12];f.move.box=[0,86,-116,-14];f.invuln=12;AU.sfx('bell');}
 else if(arch==='divine'){spawnSuperProj(f,'divine');sparks(f.x,GROUND-60,f.pal.fx,12,8);f.x=clamp(opp.x+side*150,70,WORLD-70);f.facing=opp.x>f.x?1:-1;
  addRing(f.x,GROUND-60,f.pal.fx,90);addRing(f.x,GROUND-60,f.pal.fx2,60);f.move=base;f.move.pose='overhead';f.move.startup=18;f.move.active=8;f.move.recovery=36;f.move.total=62;f.move.lunge=[16,30,12];f.move.box=[10,90,-116,-14];f.invuln=14;AU.sfx('roar');}
 else if(arch==='cr7'){const S=f.CH.sup;sparks(f.x,GROUND-60,f.pal.fx,12,8);addRing(f.x,GROUND-60,f.pal.fx2,100);addGlyph(f.x,GROUND-210,'SIUUU!',f.pal.fx2,26,40);
  f.move={pose:'kick',startup:10,active:10,recovery:26,total:46,dmg:Math.round(S.dmg*1.5),hs:30,bs:16,push:8,level:'mid',box:[12,86,-200,-8],lunge:[2,20,18],chain:0,special:true,super:true,superArch:'cr7',knockdown:false,hitstop:10,shake:8,sfx:'hitH'};f.moveT=10;f.invuln=12;}
 else if(arch==='wenlei'){const S=f.CH.sup;sparks(f.x,GROUND-60,f.pal.fx,12,8);addRing(f.x,GROUND-60,f.pal.fx2,110);addGlyph(f.x,GROUND-222,'龙腾四海',f.pal.fx2,26,40);
  f.x=clamp(opp.x+side*128,70,WORLD-70);f.facing=opp.x>f.x?1:-1;sparks(f.x,GROUND-60,f.pal.fx,12,8);addRing(f.x,GROUND-60,f.pal.fx,70);
  f.move={pose:'wlSuperF',startup:8,active:10,recovery:26,total:44,dmg:Math.round(S.dmg*1.3),hs:30,bs:16,push:9,level:'mid',box:[8,92,-158,-8],lunge:[2,18,14],chain:0,special:true,super:true,superArch:'wenlei',knockdown:false,hitstop:10,shake:8,sfx:'hitH'};f.moveT=8;f.invuln=24;AU.sfx('dash');}
 else{if(arch==='rain')spawnSkyStar(f);else spawnSuperProj(f,arch);
f.move={pose:arch==='barrage'?'shoot':arch==='rain'?'rise':'hadouken',startup:14,active:0,recovery:34,total:48,box:null,chain:0,special:true};f.moveT=14;f.invuln=8;}
f.move.superArch=arch;
const S=f.CH.sup;if(S.box&&f.move.box)f.move.box=S.box.slice();}
function setFakePose(a,pose){a.move={pose,startup:1,active:60,recovery:1,total:62,box:null,chain:0};a.moveT=3;a.state='attack';}
function startSuperCinema(att,def,arch){
if(G.cinema)return;
arch=arch||att.CH.sup.arch;
const S=att.CH.sup,gap=S.gap||7;
const times=(S.hitTimes&&S.hitTimes.length)?S.hitTimes.slice():[];
if(!times.length)for(let i=0;i<S.hits;i++)times.push(8+i*gap);
const fin=times[times.length-1]+8;
G.cinema={type:'super',arch,att,def,t:0,times,fin,dur:S.cinemaDur||fin+16,S,dir:att.x<def.x?1:-1,routeMul:att._routeReady?1.25:1};
 if(arch==='blitz'&&att.CH.weapon==='jadedragon'&&(att.wineLv||0)>=1){const c=G.cinema;c.wineEvo=true;c.times=[];for(let i=0;i<16;i++)c.times.push(6+i*3);c.fin=c.times[15]+8;c.dur=Math.max(c.dur||0,c.fin+16);c.times=c.times.map(v=>v);}
att._routeReady=false;
def.state='hit';def.stun=99;def.stunType='hit';def.hitLevel='mid';
def.move=null;def.vx=0;def.vy=0;def.downPending=false;def.route.length=0;
if(arch!=='aerial'&&arch!=='rain'&&arch!=='bloom')def.y=0;
G.flash=.32;G.flashColor=att.pal.fx;
if(arch==='genesis'||arch==='dragon')AU.sfx('roar');}
function segIndex(c){let k=0;for(const tm of c.times)if(c.t>=tm)k++;return k;}
function cinemaStep(){const c=G.cinema;if(!c)return;
if(G.phase!=='fight'){c.att.move=null;c.att.state='idle';c.att.y=0;c.att.vy=0;G.cinema=null;return;}
c.t++;if(c.type==='throw'){throwCinemaStep(c);return;}
if(!c.times||!c.S){G.cinema=null;c.att.move=null;c.att.state='idle';return;}
const a=c.att,d=c.def,t=c.t,S=c.S,arch=c.arch,seg=segIndex(c);d.stun=99;
cinemaFlair(c);
switch(arch){
case 'rush':d.x=clamp(a.x+a.facing*54,70,WORLD-70);d.y=0;break;
case 'blitz':{const off=[[-64,0],[64,0],[0,-110],[-52,-40]],o=off[seg%4];a.x=clamp(d.x+o[0],70,WORLD-70);a.y=o[1];a.facing=d.x>=a.x?1:-1;setFakePose(a,seg%2?'slash':'roundhouse');break;}
case 'aerial':{if(t<8){d.y=-t*12;a.y=d.y+8;a.x=clamp(d.x-c.dir*52,70,WORLD-70);}else if(t<c.fin){d.y=Math.max(-150,d.y-2);a.y=d.y;a.x=clamp(d.x+(seg%2?56:-56),70,WORLD-70);setFakePose(a,'slash');}a.facing=d.x>=a.x?1:-1;break;}
case 'field':d.frozen=99;a.x=lerp(a.x,clamp(d.x-c.dir*66,70,WORLD-70),.08);a.y=0;setFakePose(a,'hadouken');break;
case 'storm':a.y=0;setFakePose(a,'slash');break;
case 'grab':{if(t<8){d.x=lerp(d.x,a.x+a.facing*44,.35);d.y=0;}else if(t<c.fin){const lift=Math.min(96,(t-8)*9);a.y=-lift*.55;d.y=-lift-26;d.x=a.x+a.facing*10;setFakePose(a,'reach');}break;}
case 'barrage':a.y=0;setFakePose(a,'shoot');a.facing=d.x>=a.x?1:-1;break;
case 'summon':a.y=0;setFakePose(a,'hadouken');a.facing=d.x>=a.x?1:-1;break;
case 'chain':{if(t<6)d.x=lerp(d.x,a.x+a.facing*50,.4);d.y=0;setFakePose(a,'roundhouse');break;}
case 'rain':{a.y=-46;setFakePose(a,'fall');d.x=clamp(d.x,90,WORLD-90);d.y=0;d.vy=0;d.vx=0;a.facing=d.x>=a.x?1:-1;break;}
case 'dragon':a.x=lerp(a.x,clamp(d.x-c.dir*62,70,WORLD-70),.1);a.y=0;setFakePose(a,t>c.fin-10?'rise':'hadouken');a.facing=d.x>=a.x?1:-1;break;
case 'genesis':{if(t<c.fin-6){const off=[[72,0],[-72,0],[0,-132]],o=off[seg%3];a.x=clamp(d.x+o[0],70,WORLD-70);a.y=o[1];a.facing=d.x>=a.x?1:-1;setFakePose(a,'overhead');}
else{a.x=lerp(a.x,d.x,.3);a.y=lerp(a.y,-60,.25);setFakePose(a,'overhead');}break;}
case 'ink':{a.y=-24;setFakePose(a,'slash');a.facing=d.x>=a.x?1:-1;d.y=0;d.vx=0;
if(t%3===0)addInk(d.x+rnd(-70,70),GROUND-rnd(20,150),t%2?a.pal.fx:'#1a1a22',2);break;}
case 'rail':{a.y=0;setFakePose(a,'shoot');a.facing=d.x>=a.x?1:-1;
d.x=clamp(d.x+c.dir*2.2,90,WORLD-90);d.y=0;
if(t%2===0)addTracer(a.x+a.facing*40,GROUND-76,d.x,GROUND-76,t%4?a.pal.fx:a.pal.fx2);break;}
case 'drum':{a.y=0;setFakePose(a,'quake');d.y=0;d.vx=0;a.facing=d.x>=a.x?1:-1;break;}
case 'bloom':{a.y=0;setFakePose(a,'hadouken');a.facing=d.x>=a.x?1:-1;
d.y=-Math.min(96,t*3);d.vx=0;
if(t%3===0)addP({type:'petal',x:d.x+rnd(-40,40),y:GROUND+d.y-rnd(0,80),vx:rnd(-.6,.6),vy:rnd(-1.2,-.2),life:26,max:26,size:rnd(2,4),col:a.pal.fx});break;}
case 'mirror':{const off=[[-70,0],[70,0],[0,-116],[-56,-52],[56,-52]],o=off[seg%5];
a.x=clamp(d.x+o[0],70,WORLD-70);a.y=o[1];a.facing=d.x>=a.x?1:-1;setFakePose(a,'slash');d.y=0;
if(t%4===0)addRing(d.x,GROUND-70,a.pal.fx2,60);break;}
 case 'judgement':{a.y=-70;setFakePose(a,'overhead');a.facing=d.x>=a.x?1:-1;d.y=0;d.vx=0;
 if(t%3===0)addTracer(d.x+rnd(-40,40),GROUND-330,d.x+rnd(-20,20),GROUND-40,a.pal.fx2);break;}
 case 'shadow':{const off=[[-66,0],[66,0],[0,-112],[-52,-44],[52,-44],[-40,0]],o=off[seg%6];a.x=clamp(d.x+o[0],70,WORLD-70);a.y=o[1];a.facing=d.x>=a.x?1:-1;setFakePose(a,'slash');d.y=0;break;}
 case 'magma':{a.y=0;setFakePose(a,'quake');d.y=0;d.vx=0;a.facing=d.x>=a.x?1:-1;if(t%4===0)addPillar(d.x+rnd(-70,70),t%8?a.pal.fx:a.pal.fx2,rnd(20,34));break;}
 case 'tide':{a.y=0;setFakePose(a,'hadouken');a.facing=d.x>=a.x?1:-1;d.y=0;d.vx=0;if(t%3===0)addStreak(d.x+rnd(-60,60),GROUND-rnd(20,140),rnd(-2,2),rnd(3,6),24,a.pal.fx);break;}
 case 'gear':{a.y=0;setFakePose(a,'shoot');a.facing=d.x>=a.x?1:-1;if(t%2===0)addTracer(a.x+a.facing*40,GROUND-rnd(50,110),d.x+rnd(-20,20),GROUND-rnd(40,100),t%4?a.pal.fx:a.pal.fx2);break;}
 case 'fate':{a.y=-30;setFakePose(a,'hadouken');a.facing=d.x>=a.x?1:-1;d.y=0;d.vx=0;if(t%4===0)addP({type:'glyph',x:d.x+rnd(-70,70),y:GROUND-rnd(100,180),text:String(1+Math.floor(rnd(6))),col:a.pal.fx2,size:18,life:22,max:22,vy:-.4});break;}
  case 'chrono':{const off=[[-74,0],[74,0],[0,-128],[-56,-56],[56,-56]],o=off[seg%5];a.x=clamp(d.x+o[0],70,WORLD-70);a.y=o[1];a.facing=d.x>=a.x?1:-1;setFakePose(a,'overhead');d.y=0;if(t%3===0)addArc(d.x,GROUND-64,60+t%30,t*.2,t*.2+4.6,a.pal.fx,3,12);break;}
  case 'divine':{const off=[[78,0],[-78,0],[0,-136],[60,-60],[-60,-60]],o=off[seg%5];a.x=clamp(d.x+o[0],70,WORLD-70);a.y=o[1];a.facing=d.x>=a.x?1:-1;setFakePose(a,'overhead');d.y=0;
   if(t%4===0)addPillar(d.x+rnd(-60,60),t%8?a.pal.fx:a.pal.fx2,rnd(30,50));
   if(t%6===0)addArc(d.x,GROUND-64,70+(t%30),t*.2,t*.2+4.4,a.pal.fx2,3,12);break;}
  case 'cr7':{if(c.balls){for(const b of c.balls)b.t++;c.balls=c.balls.filter(b=>b.t<b.dur+3);}
   a.facing=d.x>=a.x?1:-1;
   const _cr7shoot=(dur,big)=>{c.ballN=(c.ballN||0)+1;c.balls=c.balls||[];c.balls.push({x0:a.x+a.facing*46,y0:GROUND+a.y-62,x1:d.x,y1:GROUND+d.y-64,arc:26,bend:(c.ballN%2?1:-1)*(big?22:13),spin:c.ballN*1.7,dur,t:0,big:!!big,col:a.pal.fx2});AU.sfx('swing');if(!big)addArc(a.x+a.facing*30,GROUND+a.y-70,34,-1.4,.4,c.ballN%2?a.pal.fx2:a.pal.fx,3.6,10);};
   if(t<20){d.y=0;d.vx=0;a.y=0;setFakePose(a,t<8?'kick':t<14?'flyingkick':'kick');if(t===4||t===10||t===16)_cr7shoot(8,false);}
   else if(t<c.fin-8){d.y=-122;d.vx=0;d.vy=0;a.y=-106;a.x=clamp(d.x-c.dir*112,70,WORLD-70);setFakePose(a,(t>>2)%2?'kick':'flyingkick');if(t%4===0)_cr7shoot(4,false);}
   else{d.y=-96;d.vx=0;d.vy=0;a.y=-106;a.x=lerp(a.x,clamp(d.x-c.dir*48,70,WORLD-70),.35);setFakePose(a,'flyingkick');if(t===c.fin-8)_cr7shoot(9,true);}
   if(t===20){addRing(d.x,GROUND-110,a.pal.fx2,112);addShock(d.x,GROUND-8,126,a.pal.fx,18);for(let i=0;i<6;i++)addStreak(d.x,GROUND-112,rnd(-6,6),rnd(-8,-2),26,i%2?a.pal.fx:a.pal.fx2);}
    if(t===c.fin-8){G.flash=Math.max(G.flash,.24);G.flashColor=a.pal.fx2;addRing(d.x,GROUND-102,a.pal.fx2,150);addRing(d.x,GROUND-102,a.pal.fx,98);}
    break;}
   case 'wenlei':{a.facing=d.x>=a.x?1:-1;d.vx=0;
    if(t<12){d.y=0;a.y=0;a.x=lerp(a.x,clamp(d.x-c.dir*84,70,WORLD-70),.25);setFakePose(a,'wlSuperW');}
    else if(t<c.fin-8){const off=[[64,0],[-64,0],[0,-108],[58,-50],[-58,-50],[46,0],[0,-146],[-46,-38]],o=off[seg%8];a.x=clamp(d.x+o[0],70,WORLD-70);a.y=t<40?o[1]:-Math.min(116,(t-40)*4.8);a.facing=d.x>=a.x?1:-1;d.y=0;setFakePose(a,seg%2?'wlU1':(seg%3===0?'wlPalm':'wlU2'));
      if((t===20||t===Math.floor((c.fin-12)/2)+8)&&typeof wlAddFx==='function')wlAddFx({type:'dragon',x:clamp(a.x+a.facing*90,60,WORLD-60),y:GROUND-96,len:230,scale:.98,phase:t*.05,spin:.14,dir:a.facing,col:a.pal.fx2,col2:a.pal.fx,life:26,max:26,amp:.9,alpha:.66});
     if(t%3===0)addP({type:'pstar',x:a.x+a.facing*rnd(-30,40),y:GROUND+a.y-rnd(10,120),vx:rnd(-.6,.6),vy:rnd(-1.6,-.4),life:20,max:20,size:rnd(2.6,4.8),col:t%2?a.pal.fx2:a.pal.fx});
     if(t%6===0)addArc(a.x,GROUND+a.y-68,54,t*.2,t*.2+3.6,t%12?a.pal.fx2:a.pal.fx,3.2,12);}
    else{d.y=-Math.min(132,(t-(c.fin-8))*12);d.vy=0;a.y=d.y-8;a.x=lerp(a.x,clamp(d.x-c.dir*72,70,WORLD-70),.32);setFakePose(a,'wlSuperF');}
     if(t===14||t===c.fin-12){addRing(d.x,GROUND-70,a.pal.fx2,130);addShock(d.x,GROUND-8,150,a.pal.fx,18);G.flash=Math.max(G.flash,.16);G.flashColor=a.pal.fx2;}
    break;}}
 const k=c.times.indexOf(t);
if(k>=0){const sc=Math.max(.55,1-.05*k)*(c.routeMul||1);
damage(a,d,Math.round(S.dmg*sc),{combo:true,superFin:true,arch,noMeterAtt:true,superHit:true});
const hx=d.x,hy=GROUND+d.y-76;sparks(hx,hy,k%2?a.pal.fx2:a.pal.fx,12,8);addRing(hx,hy,a.pal.fx,40);shake(6);AU.sfx('hitH');d.animT+=6;
if(S.freeze)d.frozen=S.freeze;
if(arch==='blitz'||arch==='genesis'||arch==='mirror')addTracer(a.x,GROUND+a.y-70,hx,hy,a.pal.fx);
if(arch==='genesis')addPillar(hx,a.pal.fx,28);
if(arch==='field'){addPillar(hx,'#bfe8ff',40);AU.sfx('ice');}
if(arch==='storm')for(let i=0;i<5;i++)addP({type:'petal',x:hx+rnd(-50,50),y:hy+rnd(-50,50),vx:rnd(-1,1),vy:rnd(-1,1),life:22,max:22,size:3,col:a.pal.fx});
if(arch==='barrage'){const ox=k%2?d.x-c.dir*170:a.x+a.facing*30,oy=k%2?GROUND-170:GROUND-80;addTracer(ox,oy,hx,hy,a.pal.fx);AU.sfx('gun');}
if(arch==='summon')addWisp(a.x+a.facing*40,GROUND-40-k*16,c.dir*34,0,a.pal.fx);
if(arch==='chain')addRing(a.x,GROUND-60,a.pal.fx,70);
if(arch==='rain'){addMeteor(hx+rnd(-16,16),GROUND-300,a.pal.fx);addRing(hx,GROUND-10,a.pal.fx,50);}
if(arch==='rush'&&k>=S.hits-2)addPillar(hx,a.pal.fx,36);
if(arch==='ink'){addInk(hx,hy,'#1a1a22',7);addRing(hx,hy,'#ff3b3b',52);AU.sfx('ink');}
if(arch==='rail'){addTracer(a.x,GROUND-76,hx+c.dir*200,GROUND-76,a.pal.fx2);addPillar(hx,a.pal.fx,26);AU.sfx('rail');}
if(arch==='drum'){addRing(a.x,GROUND-60,a.pal.fx,90+k*14);addRing(a.x,GROUND-60,'#fff',40);AU.sfx('drum');shake(8);}
if(arch==='bloom'){addPillar(hx,'#3bff9e',34);AU.sfx('vine');for(let i=0;i<6;i++)addP({type:'petal',x:hx+rnd(-60,60),y:hy+rnd(-40,40),vx:rnd(-1.4,1.4),vy:rnd(-1.6,.4),life:26,max:26,size:3.4,col:a.pal.fx});}
if(arch==='mirror'){addRing(hx,hy,a.pal.fx2,54);AU.sfx('glass');}
 if(arch==='judgement'){addPillar(hx,a.pal.fx2,44);addRing(hx,GROUND-10,a.pal.fx,80);AU.sfx('bell');shake(9);}
 if(arch==='shadow')addTracer(a.x,GROUND+a.y-70,hx,hy,a.pal.fx);
 if(arch==='magma'){addPillar(hx,a.pal.fx,34);addFlame(hx,hy,a.pal.fx,6,18);AU.sfx('fire');}
 if(arch==='tide'){addRing(hx,GROUND-10,a.pal.fx,70);for(let i=0;i<4;i++)addStreak(hx,hy,rnd(-6,6),rnd(-6,-2),24,a.pal.fx2);}
 if(arch==='gear'){addTracer(a.x+a.facing*40,GROUND-70,hx,hy,a.pal.fx);addShard(hx,hy,a.pal.fx2,4,5,[a.pal.fx,a.pal.fx2,'#fff']);}
 if(arch==='fate'){addStarBurst(hx,hy,a.pal.fx,6,6);addGlyph(hx,hy-30,String(1+Math.floor(rnd(6))),a.pal.fx2,22,20);}
  if(arch==='chrono'){addArc(hx,hy,50,0,6.28,a.pal.fx,4,16);addTracer(a.x,GROUND+a.y-70,hx,hy,a.pal.fx2);}
  if(arch==='divine'){addArc(hx,hy,60,0,6.28,a.pal.fx2,4,16);addPillar(hx,a.pal.fx,40);addStarBurst(hx,hy,a.pal.fx,8,7);}
    if(arch==='cr7'){addRing(hx,hy,a.pal.fx2,54);addRing(hx,hy,a.pal.fx,34);addArc(hx,hy,42+ (k%3)*7,-1.5,.75,k%2?a.pal.fx2:a.pal.fx,5,12);addStarBurst(hx,hy,k%2?'#ffffff':a.pal.fx2,4,5);}
    if(c.wineEvo){addFlame(hx,hy,k%2?a.pal.fx:a.pal.fx2,5,14);addRing(hx,hy,k%2?a.pal.fx2:a.pal.fx,40+(k%3)*8);if(k%4===0)addGlyph(hx,hy-30,'爆',a.pal.fx2,22,16);}
    if(arch==='wenlei'){addRing(hx,hy,a.pal.fx2,60+k*6);addArc(hx,hy,50+(k%3)*8,-1.6,.85,k%2?a.pal.fx2:a.pal.fx,6,13);addStarBurst(hx,hy,k%2?'#ffffff':a.pal.fx2,5,6);if(k%2===0)addPillar(hx,k===S.hits-1?a.pal.fx2:a.pal.fx,k===S.hits-1?48:24);if(k===3)addGlyph(hx,hy-30,'龍',a.pal.fx2,26,18);if(k===S.hits-1){addGlyph(hx,hy-58,'真龙·四海',a.pal.fx2,30,24);shake(10);G.flash=Math.max(G.flash,.3);G.flashColor=a.pal.fx2;}}}
if(t===c.fin){d.stun=40;d.state='hit';
if(S.noLaunch){d.vy=0;d.vx=0;d.y=0;d.downPending=false;}
else{d.vy=-11;d.vx=(d.x>=a.x?1:-1)*7;d.downPending=true;d.y=Math.min(d.y,-.01);}
a.y=0;a.vy=0;shake(14);G.flash=.4;G.flashColor=a.pal.fx;addRing(d.x,GROUND-80,'#fff',90);AU.sfx(arch==='genesis'||arch==='dragon'?'roar':'slam');
if(arch==='genesis'){for(let i=0;i<3;i++)addRing(d.x,GROUND-80-i*26,a.pal.fx,110+i*30);addPillar(d.x,a.pal.fx,70);G.flash=.55;shake(17);}
if(arch==='grab'||arch==='aerial'||arch==='judgement'){addRing(d.x,GROUND-6,a.pal.fx,130);addDust(d.x,GROUND,12);addPillar(d.x,a.pal.fx,50);AU.sfx('quake');}
if(arch==='dragon')for(let i=0;i<3;i++)addRing(d.x,GROUND-80-i*30,a.pal.fx,110+i*30);
if(arch==='drum'){for(let i=0;i<4;i++)addRing(a.x,GROUND-60,a.pal.fx,120+i*40);AU.sfx('drum');}
 if(arch==='ink')addInk(d.x,GROUND-70,'#1a1a22',14);
 if(arch==='magma'){for(let i=0;i<3;i++)addPillar(d.x+i*44-44,a.pal.fx,44);addFlame(d.x,GROUND-40,a.pal.fx,12,40);G.flash=Math.max(G.flash,.3);}
 if(arch==='chrono'){addArc(d.x,GROUND-80,90,0,6.28,a.pal.fx,5,26);addGlyph(d.x,GROUND-190,'時',a.pal.fx2,46,34);}
 if(arch==='tide'){for(let i=0;i<5;i++)addStreak(d.x+rnd(-60,60),GROUND-rnd(10,120),rnd(-4,4),rnd(-8,-3),28,a.pal.fx);}
 if(arch==='shadow'){for(let i=0;i<4;i++)addBolt(d.x+rnd(-40,40),GROUND-rnd(20,160),d.x+rnd(-10,10),GROUND-70,a.pal.fx,2.4,9);}
  if(arch==='cr7'){addPillar(d.x,a.pal.fx,64);addRing(d.x,GROUND-90,a.pal.fx2,130);addRing(d.x,GROUND-90,a.pal.fx,96);addRing(d.x,GROUND-90,'#ffffff',54);addShock(d.x,GROUND-8,170,a.pal.fx2,20);cr7BallBurst(d.x,GROUND-92,a.pal.fx,a.pal.fx2,true,false);addGlyph(d.x,GROUND-214,'SIUUU!',a.pal.fx2,34,42);shake(10);G.flash=Math.max(G.flash,.35);G.flashColor=a.pal.fx2;}
 if(c.wineEvo){const hb=Math.round(a.maxHp*.15);a.hp=Math.min(a.maxHp,a.hp+hb);a.ghostHp=Math.max(a.ghostHp||0,a.hp);for(let i=0;i<3;i++){addPillar(d.x+(i-1)*46,i%2?a.pal.fx:a.pal.fx2,56);addRing(d.x,GROUND-80-i*24,a.pal.fx2,108+i*26);}addGlyph(d.x,GROUND-232,'龙腾爆爆回',a.pal.fx2,32,42);addGlyph(a.x,GROUND-196,'+'+hb,'#8dffb8',22,20);G.flash=Math.max(G.flash,.42);G.flashColor=a.pal.fx2;shake(14);}
 if(arch==='wenlei'){addPillar(d.x,a.pal.fx2,84);addPillar(d.x-58,a.pal.fx,54);addPillar(d.x+58,a.pal.fx,54);for(let i=0;i<4;i++)addRing(d.x,GROUND-86-i*26,i%2?a.pal.fx:a.pal.fx2,116+i*32);addRing(d.x,GROUND-86,'#ffffff',72);addShock(d.x,GROUND-8,230,a.pal.fx2,24);addGlyph(d.x,GROUND-228,'龙腾四海',a.pal.fx2,38,48);
   if(typeof wlAddFx==='function'){wlAddFx({type:'dragon',x:d.x,y:GROUND-122,len:340,scale:1.46,phase:0,col:a.pal.fx2,col2:a.pal.fx,life:52,max:52,amp:1.12,alpha:.95});wlAddFx({type:'dragon',x:d.x+d.dir*40,y:GROUND-150,len:250,scale:1.05,phase:2.6,dir:-a.facing,col:a.pal.fx,col2:a.pal.fx2,life:40,max:40,amp:.9,alpha:.66});}
   shake(16);G.flash=Math.max(G.flash,.6);G.flashColor=a.pal.fx2;
   if(typeof wlSuperReward==='function')wlSuperReward(a);}}
if(c.S&&c.S.onTick)c.S.onTick(a,d,c);
if(t>=c.dur){a.move=null;a.state='idle';a.moveT=0;a.y=0;a.vy=0;G.cinema=null;}}
/* ================= rounds / modes ================= */
function startKO(winner,loser){if(G.phase!=='fight')return;G.phase='ko';G.phaseT=0;G.slow=48;G.koWinner=winner.id;
loser.state='ko';loser.move=null;loser.stun=0;loser.downPending=false;loser.vy=-8.5;loser.vx=(loser.x<winner.x?-1:1)*6.5;loser.y=Math.min(loser.y,-1);
AU.sfx('ko');shake(16);G.flash=.55;G.flashColor='#fff';pushAnnounce('K.O.','','#ff2d78',150,110);}
function timeoutRound(){const [a,b]=G.f,ra=a.hp/a.maxHp,rb=b.hp/b.maxHp;
if(Math.abs(ra-rb)<.001){pushAnnounce('DRAW','平局','#b9a8d6',80,90);G.phase='draw';G.phaseT=0;AU.sfx('round');}
else{const winner=ra>rb?a:b,loser=ra>rb?b:a;pushAnnounce('TIME UP','时间到','#e8f6ff',80,90);G.phase='ko';G.phaseT=0;G.koWinner=winner.id;
loser.state='ko';loser.move=null;loser.stun=0;loser.vx=0;AU.sfx('ko');}}
function makeFighter(id,char,x,diffOverride){const f=new Fighter(id,char,x,null);
if(G.watch)f.ai=new AI(f,TOUR.diff);
else if(id===1&&G.mode!=='versus'){let d=diffOverride!==undefined?diffOverride:G.diff;
if(G.gauntlet)d=clamp(Math.floor(G.gauntlet.stage/(GAUNTLET.length-1)*2.999),0,2);
if(G.surv)d=clamp(Math.floor((G.surv.wave-1)/5),0,2);
if(G.ta)d=clamp(Math.floor(G.ta.kills/7),0,2);
f.ai=new AI(f,d);}
else if(id===1&&G.mode==='versus'&&G.training)f.ai=new AI(f,2);
return f;}
function rollChaos(){const list=[];const pool=CHAOS_MODS.slice();
for(let i=0;i<2&&pool.length;i++){const m=pool.splice(Math.floor(rnd(pool.length)),1)[0];list.push(m);}
G.mod={grav:1,dmg:1,meter:1,just:1,scale:1,speed:1,vamp:0,dregen:1,hp:1,noproj:0,superstart:0,list};
list.forEach(m=>{for(const k in m.set)G.mod[k]=m.set[k];});}
function clearMod(){G.mod={grav:1,dmg:1,meter:1,just:1,scale:1,speed:1,vamp:0,dregen:1,hp:1,noproj:0,superstart:0,list:[]};}
function advanceOpponent(nc,diff,hpMul,dmgMul,heal){
const p=G.f[0],ratio=p.hp/p.maxHp,m=p.meter;
clearModIfNeeded();
p.resetRound(WORLD/2-230);p.meter=m;p.hp=Math.min(p.maxHp,Math.round(p.maxHp*clamp(ratio+heal,.15,1)));p.ghostHp=p.hp;
const nf=makeFighter(1,nc,WORLD/2+230,diff);nf.maxHp=Math.round(nf.maxHp*hpMul);nf.hp=nf.maxHp;nf.ghostHp=nf.hp;nf.dmgBonus=dmgMul;
G.f[1]=nf;p.pal=getPal(p.char,false);nf.pal=getPal(nc,true);
G.wins=[0,0];G.round=1;G.phase='intro';G.phaseT=0;G.timer=99;G.timerF=0;G.projectiles.length=0;G.cinema=null;G.freeze=null;G.marks.length=0;
G.combo.forEach(c=>{c.n=0;c.t=0;c.counter=false;c.dmg=0;});}
function clearModIfNeeded(){if(G.mode!=='chaos')clearMod();}
function isTeamBattle(){return !!G.teams&&(G.mode==='team'||G.mode==='kof'||G.mode==='tourteam');}
/* 3v3 每小局 BO1：败方换下一位队员；胜方保留当前体力与斗气（小回 10%） */
function advanceTeamPair(wId){const loseTeam=1-wId;G.teamIdx[loseTeam]++;G.wins=[0,0];
 if(G.teamIdx[loseTeam]>=3){G.phase='matchend';G.phaseT=0;G.matchWinner=wId;return;}
 pushAnnounce('NEXT FIGHTER',(wId===0?'我方':'对手')+'出战下一位','#e8f6ff',46,80);G.round++;
 const nc=G.teams[loseTeam][G.teamIdx[loseTeam]];
 const keepHp=G.f[wId].hp,keepM=G.f[wId].meter;
 G.f[loseTeam]=makeFighter(loseTeam,nc,loseTeam===0?WORLD/2-230:WORLD/2+230);G.f[loseTeam].pal=getPal(nc,true);
 const wf=G.f[wId];wf.resetRound(wId===0?WORLD/2-230:WORLD/2+230);wf.meter=keepM;
 wf.hp=Math.max(1,Math.min(wf.maxHp,Math.round(keepHp+wf.maxHp*.1)));wf.ghostHp=wf.hp;
 G.phase='intro';G.phaseT=0;G.timer=99;G.timerF=0;G.projectiles.length=0;G.cinema=null;G.freeze=null;G.marks.length=0;
 G.combo.forEach(cc=>{cc.n=0;cc.t=0;cc.counter=false;cc.dmg=0;});AU.sfx('round');}
function tallyRound(){
if(G.f&&G.f[0]&&G.f[0].tianceRushFlag){unlockAch('tiancecharge');G.f[0].tianceRushFlag=false;}
/* 修行道场：不计胜负，自动重置 */
if(G.training){G.phase='intro';G.phaseT=0;resetTraining();return;}
/* 无尽生存 */
if(G.surv){const s=G.surv;
if(G.koWinner===0){s.wave++;s.score+=100+s.wave*20;s.hpRatio=G.f[0].hp/G.f[0].maxHp;
const elite=s.wave%5===0;const nc=elite?(G.bossUnlocked?(s.wave%10===0?PERFECT:BOSS):pick(POOL)):pick(POOL);
pushAnnounce('WAVE '+s.wave,elite?'精英来袭':'下一波','#22e6ff',60,70);AU.sfx('advance');
advanceOpponent(nc,undefined,1+(s.wave-1)*.05,1+(s.wave-1)*.03,Math.min(.55,.33+s.wave*.015));
if(elite)AU.setIntensity('boss');}
else{G.phase='matchend';G.phaseT=0;G.matchWinner=1;}
return;}
/* 限时速攻 */
if(G.ta){const t=G.ta;
if(G.koWinner===0){t.kills++;t.score+=120+t.kills*15;t.t=Math.min(t.t+20*60,150*60);
pushAnnounce('+20s','击败 '+t.kills,'#3bff9e',54,54);AU.sfx('advance');
advanceOpponent(pick(POOL),undefined,1+t.kills*.03,1+t.kills*.02,.3);}
else{t.t=Math.max(0,t.t-10*60);pushAnnounce('-10s','被击败','#ff3b3b',54,54);
advanceOpponent(pick(POOL),undefined,1+t.kills*.03,1+t.kills*.02,.5);}
return;}
G.wins[G.koWinner]++;const wId=G.koWinner,humanWon=G.mode==='versus'||wId===0;
 if(!G.demo&&!G.watch&&humanWon){if(G.perfect)unlockAch('perfect');
if(G.lastHitSuper[wId]){unlockAch('superfin');if(G.lastArch==='genesis')unlockAch('genesisfin');if(G.lastArch==='wenlei')unlockAch('wlsuper');if(G.lastArch==='judgement'&&G.f[wId]&&G.f[wId].CH&&G.f[wId].tiance)unlockAch('tiancesuper');}
if(G.f[wId].burnout)unlockAch('burnwin');}
 if(G.demo){if(G.wins[wId]>=2)demoReset();else{G.round++;resetRound();}return;}
 /* 连战闯关：单局定胜负 */
 if(G.gauntlet&&!G.watch){G.phase='matchend';G.phaseT=0;G.matchWinner=wId;return;}
/* 3v3：每小局 BO1 定胜负 */
if(isTeamBattle()&&!G.watch){advanceTeamPair(wId);return;}
if(G.wins[wId]>=2){G.phase='matchend';G.phaseT=0;G.matchWinner=wId;}
else{G.round++;resetRound();}}
function resetRound(){G.cr7Ult=null;G.phase='intro';G.phaseT=0;G.timer=99;G.timerF=0;G.hitstop=0;G.slow=0;G.freeze=null;G.cinema=null;G.projectiles.length=0;G.marks.length=0;
G.combo.forEach(c=>{c.n=0;c.t=0;c.counter=false;c.dmg=0;});
if(G.mode==='chaos'&&!G.demo)rollChaos();else if(G.mode!=='chaos')clearMod();
const m0=G.f[0].meter,m1=G.f[1].meter;G.f[0].resetRound(WORLD/2-230);G.f[1].resetRound(WORLD/2+230);
G.f[0].meter=G.mod.superstart?100:m0;G.f[1].meter=G.mod.superstart?100:m1;G.f.forEach(f=>{if(f.skinFeatId==='gold')f.meter=Math.min(100,f.meter+22);if(mythicSkin(f.char)){addPillar(f.x,f.pal.fx,56);addRing(f.x,GROUND-60,f.pal.fx,130);addRing(f.x,GROUND-60,f.pal.fx2,92);}});
G.f[0].pal=getPal(G.f[0].char,false);G.f[1].pal=getPal(G.f[1].char,true);
if(G.surv){const s=G.surv;G.f[1].maxHp=Math.round(G.f[1].maxHp*(1+(s.wave-1)*.05));G.f[1].hp=G.f[1].maxHp;G.f[1].ghostHp=G.f[1].maxHp;G.f[1].dmgBonus=1+(s.wave-1)*.03;}
const final=G.wins[0]===1&&G.wins[1]===1;
if(G.mod.list.length){pushAnnounce('突变 MUTATION',G.mod.list.map(m=>m.ic+m.name).join(' · '),'#ff2d78',48,90);}
else pushAnnounce(final?'FINAL ROUND':'ROUND '+G.round,final?'决胜局':'','#e8f6ff',64,70);
AU.sfx('round');}
function resetTraining(){const t=G.training;if(!t)return;
G.f[0].resetRound(WORLD/2-230);G.f[1].resetRound(WORLD/2+230);
G.f[0].state='idle';G.f[1].state='idle';G.f[0].meter=t.infMeter?100:0;G.f[1].meter=0;
G.projectiles.length=0;G.cinema=null;G.freeze=null;G.marks.length=0;G.phase='fight';G.phaseT=0;
G.combo.forEach(c=>{c.n=0;c.t=0;c.counter=false;c.dmg=0;});}
function startMatch(c0,c1,opts){opts=opts||{};G.demo=false;G.paused=false;G.guideOpen=false;
if(!opts.keepTour)TOUR.on=false;
if(!opts.keepSurv)G.surv=null;if(!opts.keepTA)G.ta=null;if(!opts.keepTraining)G.training=null;
setStage(opts.stage!==undefined?opts.stage:(G.stageSel>=0?G.stageSel:Math.floor(rnd(STAGES.length))));
if(!G.watch&&!STATS.stages.includes(G.stageIdx)){STATS.stages.push(G.stageIdx);saveJSON('sf7_stats',STATS);if(STATS.stages.length>=STAGES.length)unlockAch('explorer');}
$('scrPause').classList.remove('active');$('scrGuide').classList.remove('active');
G.wins=[0,0];G.round=1;G.matchMaxCombo=0;G.perfect=false;G.victoryShown=false;G.counters=[0,0];G.lastHitSuper=[false,false];G.lastArch='';G.matchWinner=0;
if(!opts.keepGauntlet)G.gauntlet=null;if(!opts.keepTeams)G.teams=null;if(!opts.keepKof||G.mode!=='kof')G.kof=null;
if(G.mode!=='kof')G.kofRestart=false;CFG.mode=G.mode;saveJSON('sf7_cfg',CFG);
clearMod();
G.f=[makeFighter(0,c0,WORLD/2-230),makeFighter(1,c1,WORLD/2+230)];
G.f[0].pal=getPal(c0,false);G.f[1].pal=getPal(c1,true);
/* 宗师难度：对手体力 +8%、伤害 +10%（最高档专属强化） */
if(G.mode!=='versus'&&!G.watch&&!G.training&&!G.gauntlet&&!G.surv&&!G.ta){const e=G.f[1];if(G.diff===1){e.maxHp=Math.round(e.maxHp*1.04);e.hp=e.maxHp;e.ghostHp=e.maxHp;e.dmgBonus=(e.dmgBonus||1)*1.05;}else if(G.diff>=2){e.maxHp=Math.round(e.maxHp*1.15);e.hp=e.maxHp;e.ghostHp=e.maxHp;e.dmgBonus=(e.dmgBonus||1)*1.18;}}
G.particles.length=0;G.announce.length=0;G.marks.length=0;
if(!G.watch&&G.mode!=='versus'&&!STATS.used.includes(c0)){STATS.used.push(c0);saveJSON('sf7_stats',STATS);
 if(STATS.used.length>=NC)unlockAch('allchars');
 if(NEWCHARS.every(i=>STATS.used.includes(i)))unlockAch('newblood');
 if(V9CHARS.every(i=>STATS.used.includes(i)))unlockAch('sixnew');
 if(V10CHARS.every(i=>STATS.used.includes(i)))unlockAch('v10six');
 if(V11CHARS.every(i=>STATS.used.includes(i)))unlockAch('v11six');}
$('vsName0').textContent=CHARS[c0].name;$('vsName1').textContent=CHARS[c1].name;
$('vsStyle0').textContent=CHARS[c0].style;$('vsStyle1').textContent=CHARS[c1].style;
let info;
if(G.watch){const m=G.watch.m;info='👁 观战 · '+tourRoundName(G.watch.r)+' · '+tourName(m.a)+' vs '+tourName(m.b);}
else{const modeName={single:'单人挑战',versus:'双人对战',team:'3v3 组队赛',gauntlet:'连战闯关',tournament:'锦标赛',survival:'无尽生存',timeattack:'限时速攻',training:'修行道场',chaos:'乱数乱斗'}[G.mode]||'对战';
info=(G.mode==='versus'?'双人对战':DIFFS[G.diff].name+' · '+modeName);
if(G.mode==='tournament'&&TOUR.on)info='锦标赛 '+TOUR.size+' 人 · '+tourRoundName(TOUR.round)+(opts.tourOpp?' · 对手 '+opts.tourOpp.nick:'');
if(G.surv)info='无尽生存 · 第 '+G.surv.wave+' 波';
if(G.ta)info='限时速攻 · 90 秒 · 击败 +20s';
if(G.training)info='修行道场 · 无限练习';
if(G.mode==='chaos')info='乱数乱斗 · 每回合随机突变';
info+=' · '+STAGES[G.stageIdx].name;
if(G.gauntlet)info='第 '+(G.gauntlet.stage+1)+' / '+GAUNTLET.length+' 关'+(c1===PERFECT?' · 完全体降临':c1===BOSS?' · 创世神降临':'');
if(G.teams)info+=' · P1['+(G.teamIdx[0]+1)+'/3] vs P2['+(G.teamIdx[1]+1)+'/3]';}
$('vsInfo').textContent=info+(G.turbo?' · TURBO':'');
{const vst=$('vsStory');if(vst){if(G.kof&&G.mode==='kof'){const ch=kofStory();vst.innerHTML='<b>'+ch.title+' · '+ch.teamName+'</b><p>'+ch.before+'</p>';vst.classList.remove('hidden');}else{vst.textContent='';vst.classList.add('hidden');}}}
G.vsT=140;setScreen('vs');AU.sfx('confirm');
const _wlM=!!((CHARS[c0]&&CHARS[c0].weapon==='dragonheir')||(CHARS[c1]&&CHARS[c1].weapon==='dragonheir'));
const _MYTRACK={dragonclaw:'emperor',greatsword:'genesis',divine:'divine',jadedragon:'jade',tigerfist:'tiger'};
const _myTk2=_wlM?'dragon':(_MYTRACK[CHARS[c0]&&CHARS[c0].weapon]||_MYTRACK[CHARS[c1]&&CHARS[c1].weapon]||((CHARS[c0]&&CHARS[c0].tiance)||(CHARS[c1]&&CHARS[c1].tiance)?'tiance':''));
const _myTk=_myTk2;
if(G.watch)AU.setIntensity(_myTk||((c0===BOSS||c0===PERFECT||c1===BOSS||c1===PERFECT)?'boss':'battle'));
else AU.setIntensity(G.mode==='training'?'menu':(_myTk||(G.mode==='tournament'?(TOUR.size>>TOUR.round===2?'final':'tour'):G.mode==='survival'?'surv':(c1===BOSS||c1===PERFECT?'boss':'battle'))));
AU.duck(false);}
function beginFight(){setScreen('fight');resetRound();
 /* VER 12：无双角色专属入场动作 */
 for(const f of G.f){const en=f.CH.entrance;if(!en)continue;
  if(en==='wine'){for(let i=0;i<3;i++)addRing(f.x,GROUND-70-i*22,f.pal.fx,70+i*26);addGlyph(f.x,GROUND-236,'酒',f.pal.fx2,56,44);addFlame(f.x,GROUND-60,f.pal.fx,14,26);addPillar(f.x,f.pal.fx2,50);}
  else if(en==='tiger'){for(let i=0;i<4;i++)addRing(f.x,GROUND-60-i*20,f.pal.fx,90+i*30);addGlyph(f.x,GROUND-236,'虎',f.pal.fx2,62,46);addShock(f.x,GROUND-8,150,f.pal.fx,20);addPillar(f.x,f.pal.fx,60);}
  else if(en==='dragon'){for(let i=0;i<3;i++)addRing(f.x,GROUND-66-i*24,f.pal.fx,84+i*30);addGlyph(f.x,GROUND-240,'龍',f.pal.fx2,66,48);addPillar(f.x,f.pal.fx,58);addShock(f.x,GROUND-8,150,f.pal.fx,20);
   if(typeof wlAddFx==='function')wlAddFx({type:'dragon',x:f.x,y:GROUND-120,len:260,scale:1.12,phase:0,col:f.pal.fx2,col2:f.pal.fx,life:74,max:74,amp:1,alpha:.95});}
  pushAnnounce(f.CH.name,en==='wine'?'中国之龙 · 醉意入场':en==='tiger'?'中国之虎 · 白虎随行':'龙的传人 · 赤龙出渊',f.pal.fx2,40,110);}
 if(G.f.some(f=>f.CH.entrance)){G.flash=Math.max(G.flash,.22);G.flashColor=G.f[0].CH.entrance==='tiger'?'#ffb02e':'#ffd166';shake(7);AU.sfx('roar');}
if(G.training){resetTraining();pushAnnounce('修行道场','TRAINING · 随时重置','#22e6ff',48,80);}
if(G.gauntlet&&G.f[1].char===PERFECT)pushAnnounce('完全体 · 许文磊','王冠之下，真龙苏醒','#ffd166',44,110);
else if(G.gauntlet&&G.f[1].char===BOSS)pushAnnounce('创世神 · 许文磊','以凡人之拳，叩问神明','#ffd166',44,110);}
function showVictory(){if(G.victoryShown)return;G.victoryShown=true;
$('vExtraWrap').classList.add('hidden');
if(G.watch){const m=G.watch.m;m.sa=G.wins[0];m.sb=G.wins[1];m.w=G.matchWinner===0?m.a:m.b;m.done=true;
TOUR.log.push('<b>'+tourName(m.a)+'</b> '+m.sa+' : '+m.sb+' <b>'+tourName(m.b)+'</b>');if(TOUR.log.length>6)TOUR.log.shift();
const wn=tourName(m.w);G.watch=null;AU.sfx('bracket');
sysToast('👁 观战战报 · '+wn+' 晋级',tourName(m.a)+' '+m.sa+' : '+m.sb+' '+tourName(m.b),'#22e6ff');
tourSettle();setScreen('bracket');return;}
const wId=G.matchWinner!==undefined?G.matchWinner:G.koWinner;
const winner=G.f[wId],humanWon=G.mode==='versus'||wId===0;
const base=G.mode==='versus'?60:[50,100,260][G.diff];
let pts=humanWon?base:10;
if(humanWon&&G.perfect)pts+=30;if(humanWon)pts+=Math.min(30,G.matchMaxCombo*3);if(G.gauntlet&&humanWon)pts+=25;
const vt=$('vTitle');
/* ---- 无尽生存结算 ---- */
if(G.surv){const s=G.surv,cleared=s.wave-1;
STATS.bestWave=Math.max(STATS.bestWave||0,cleared);pts=cleared*25+Math.round(s.score/10);
STATS.points+=pts;STATS.maxCombo=Math.max(STATS.maxCombo,G.matchMaxCombo);saveJSON('sf7_stats',STATS);
if(cleared>=10)unlockAch('wave10');if(cleared>=20)unlockAch('wave20');
vt.textContent='生存终结';vt.className='v-title '+(cleared>=10?'win':'lose');
$('vSub').textContent='坚持 '+cleared+' 波 · 历史最佳 '+STATS.bestWave+' 波';
$('vName').innerHTML=G.f[0].CH.name+' <span>'+G.f[0].CH.en+'</span>';
$('vCombo').textContent=G.matchMaxCombo;$('vPts').textContent='+'+pts;$('vWins').textContent=STATS.wins;
$('vExtraWrap').classList.remove('hidden');$('vExtraLabel').textContent='生存波数';$('vExtra').textContent=cleared;
$('btnRematch').innerHTML='再战生存 ↻ <small>ENTER</small>';$('btnChange').textContent='更换斗士';
G.victoryChar=G.f[0].char;setScreen('victory');AU.setIntensity('menu');AU.sfx(cleared>=10?'win':'lose');return;}
/* ---- 限时速攻结算 ---- */
if(G.ta){const t=G.ta;
STATS.bestTA=Math.max(STATS.bestTA||0,t.kills);pts=t.kills*30+Math.round(t.score/12);
STATS.points+=pts;STATS.maxCombo=Math.max(STATS.maxCombo,G.matchMaxCombo);saveJSON('sf7_stats',STATS);
if(t.kills>=15)unlockAch('ta15');
vt.textContent='时间到';vt.className='v-title '+(t.kills>=10?'win':'lose');
$('vSub').textContent='击败 '+t.kills+' 人 · 历史最佳 '+STATS.bestTA+' 人';
$('vName').innerHTML=G.f[0].CH.name+' <span>'+G.f[0].CH.en+'</span>';
$('vCombo').textContent=G.matchMaxCombo;$('vPts').textContent='+'+pts;$('vWins').textContent=STATS.wins;
$('vExtraWrap').classList.remove('hidden');$('vExtraLabel').textContent='速攻击败';$('vExtra').textContent=t.kills;
$('btnRematch').innerHTML='再战速攻 ↻ <small>ENTER</small>';$('btnChange').textContent='更换斗士';
G.victoryChar=G.f[0].char;setScreen('victory');AU.setIntensity('menu');AU.sfx(t.kills>=10?'win':'lose');return;}
STATS.points+=pts;
if(humanWon){STATS.wins++;unlockAch('first');if(STATS.wins>=20)unlockAch('wins20');
if(humanWon&&skinIdx(winner.char)>0)unlockAch('skinwin');
if(G.diff>=2&&G.mode!=='versus')unlockAch('godhand');
if(G.f[1-wId].char===BOSS||G.f[1-wId].char===PERFECT)unlockAch('slayer');
 if(winner.char===PERFECT)unlockAch('trueking');if(winner.char===LEGEND)unlockAch('legendwin');if(G.mode==='team')unlockAch('teamwin');
 if(winner.CH&&winner.CH.weapon==='dragonheir')unlockAch('wlwin');if(winner.CH&&winner.CH.tiance){unlockAch('tiancewin');if(winner.tianceRushFlag)unlockAch('tiancecharge');}
 if(G.mode==='chaos')unlockAch('chaoswin');
 const loser=G.f[1-wId];
 if(winner.char===PERFECT&&loser&&loser.char===BOSS&&!G.divineUnlocked){unlockAch('divineunlock');sysToast('🔱 神格觉醒','无双级 · 神化·许文磊 已解锁','#ffd166');}
 if(TIER_OF[winner.char]==='epic')unlockAch('epicwin');
 if(winner.char===DIVINE)unlockAch('divinewin');}
if(STATS.points>=3000)unlockAch('points3000');
STATS.maxCombo=Math.max(STATS.maxCombo,G.matchMaxCombo);saveJSON('sf7_stats',STATS);
if((G.mode==='tournament'||G.mode==='tourteam')&&TOUR.on){
const sc=wId===0?[G.wins[0],G.wins[1]]:[G.wins[1],G.wins[0]];tourRecordPlayer(humanWon,sc);
if(TOUR.type==='team'){TOUR.carry={idx:Math.min(G.teamIdx[0],2),hp:clamp(G.f[0].hp/Math.max(1,G.f[0].maxHp),.15,1),meter:G.f[0].meter};TOUR.pTeam=G.teams[0].slice();}
if(TOUR.type==='swiss'){
 const rec=swissRecord(TOUR.pIdx);let bonus=humanWon?40:0;
 if(humanWon){pts+=bonus;STATS.points+=bonus;saveJSON('sf7_stats',STATS);}
 else{STATS.points+=pts;saveJSON('sf7_stats',STATS);}
 if(rec.w>=3){vt.textContent='晋级淘汰赛 QUALIFIED';vt.className='v-title win';
  $('vSub').textContent='瑞士轮 '+rec.w+' 胜 '+rec.l+' 负 · 晋级 16 强单败淘汰赛';
  $('btnRematch').innerHTML='继续赛程 ▶ <small>ENTER</small>';$('btnChange').textContent='查看赛程';AU.sfx('advance');}
 else if(rec.l>=3){vt.textContent='瑞士轮止步';vt.className='v-title lose';
  $('vSub').textContent='瑞士轮 '+rec.w+' 胜 '+rec.l+' 负 · 三次落败淘汰 · 仍可观战余下赛程';
  $('btnRematch').innerHTML='查看赛程 ▶ <small>ENTER</small>';$('btnChange').textContent='再来一届';AU.sfx('eliminate');}
 else{vt.textContent='瑞士轮 第 '+(TOUR.round+1)+' 轮 '+(humanWon?'胜':'负');vt.className='v-title '+(humanWon?'win':'lose');
  $('vSub').textContent='当前战绩 '+rec.w+' 胜 '+rec.l+' 负 · 三胜晋级 / 三负淘汰';
  $('btnRematch').innerHTML='继续赛程 ▶ <small>ENTER</small>';$('btnChange').textContent='查看积分榜';AU.sfx(humanWon?'advance':'lose');}
 $('vName').innerHTML=winner.CH.name+' <span>'+winner.CH.en+'</span>';$('vCombo').textContent=G.matchMaxCombo;$('vPts').textContent='+'+(pts+(humanWon?bonus:0));$('vWins').textContent=STATS.wins;
 G.victoryChar=winner.char;setScreen('victory');AU.setIntensity('menu');return;}
const last=TOUR.round>=TOUR.rounds.length-1;let bonus=0;
if(humanWon){bonus=40;
if(last){bonus+=200;if(TOUR.diff>=2)bonus=Math.round(bonus*1.5);TOUR.champ=TOUR.pIdx;TOUR.over=true;tourChampionRewards();G.celebrate=true;
vt.textContent='冠军 CHAMPION';vt.className='v-title champ';
$('vSub').textContent=TOUR.size+' 人锦标赛 · '+DIFFS[TOUR.diff].name+(TOUR.flawless?' · 全程无失局':'');
$('btnRematch').innerHTML='再来一届 ↻ <small>ENTER</small>';$('btnChange').textContent='查看赛程';
STATS.points+=bonus;saveJSON('sf7_stats',STATS);
$('vName').innerHTML=winner.CH.name+' <span>'+winner.CH.en+'</span>';
$('vCombo').textContent=G.matchMaxCombo;$('vPts').textContent='+'+(pts+bonus);$('vWins').textContent=STATS.wins;
G.victoryChar=winner.char;setScreen('victory');AU.setIntensity('victory');AU.sfx('champ');
{const sv=$('scrVictory');if(sv&&G.celebrate)sv.classList.add('champ');}
for(let i=0;i<12;i++)setTimeout(()=>addFirework(rnd(200,WORLD-200),rnd(90,340)),i*130);return;}
STATS.points+=bonus;saveJSON('sf7_stats',STATS);
vt.textContent='晋级 ADVANCE';vt.className='v-title win';
$('vSub').textContent='下一轮：'+tourRoundName(TOUR.round+1)+' · 额外 +40 积分';
$('btnRematch').innerHTML='继续赛程 ▶ <small>ENTER</small>';$('btnChange').textContent='查看赛程';AU.sfx('advance');}
else{vt.textContent='淘汰 ELIMINATED';vt.className='v-title lose';
$('vSub').textContent='止步 '+tourRoundName(TOUR.round)+' · 仍可观看余下赛程';
$('btnRematch').innerHTML='查看赛程 ▶ <small>ENTER</small>';$('btnChange').textContent='再来一届';AU.sfx('eliminate');}
$('vName').innerHTML=winner.CH.name+' <span>'+winner.CH.en+'</span>';
$('vCombo').textContent=G.matchMaxCombo;$('vPts').textContent='+'+(pts+bonus);$('vWins').textContent=STATS.wins;
G.victoryChar=winner.char;setScreen('victory');AU.setIntensity('menu');return;}
$('vSub').textContent='';$('btnChange').textContent='更换斗士';
if(G.mode==='kof'&&G.kof){const k=G.kof;
 if(G.matchWinner===0){k.stage++;
  if(k.stage>=k.teams.length){unlockAch('kofclear');G.celebrate=true;vt.textContent='拳皇之路 · 通关!';vt.className='v-title champ';$('vSub').innerHTML='击败全部 '+k.teams.length+' 支队伍 · 最终 BOSS 队已倒下<br><span class="kof-after">'+KOF_STORY[KOF_STORY.length-1].after+'</span>';$('btnRematch').innerHTML='再战拳皇之路 ↻ <small>ENTER</small>';G.kof=null;G.kofRestart=true;}
  else{const nx=k.teams[k.stage],doneCh=KOF_STORY[k.stage-1],nextCh=KOF_STORY[k.stage];k.next=nx;vt.textContent=doneCh.title+' · 突破';vt.className='v-title win';$('vSub').innerHTML='<span class="kof-after">'+doneCh.after+'</span><br><b>'+nextCh.title+'</b> · 下一队「'+nextCh.teamName+'」：'+nx.map(c=>CHARS[c].name).join(' / ');$('btnRematch').innerHTML='进入下一幕 ▶ <small>ENTER</small>';}}
 else{vt.textContent='拳皇之路 止步';vt.className='v-title lose';$('vSub').innerHTML='倒在 <b>'+kofStory().title+'</b>（'+kofStory().teamName+'）<br><span class="kof-after">'+kofStory().before+'</span>';$('btnRematch').innerHTML='重新挑战 ↻ <small>ENTER</small>';G.kof=null;G.kofRestart=true;}
 $('vName').innerHTML=winner.CH.name+' <span>'+winner.CH.en+'</span>';$('vCombo').textContent=G.matchMaxCombo;$('vPts').textContent='+'+pts;$('vWins').textContent=STATS.wins;
 G.victoryChar=winner.char;setScreen('victory');AU.setIntensity(G.kof?'tour':'menu');AU.sfx(humanWon?'win':'lose');
 {const sv=$('scrVictory');if(sv&&G.celebrate)sv.classList.add('champ');}
 return;}
if(G.gauntlet&&humanWon){G.gauntlet.stage++;
if(G.gauntlet.stage>=GAUNTLET.length){unlockAch('gauntlet');G.bossUnlocked=true;G.gauntlet=null;
vt.textContent='通关 CLEAR!';vt.className='v-title win';$('btnRematch').innerHTML='再战一场 <small>ENTER</small>';}
else{const nc=GAUNTLET[G.gauntlet.stage];vt.textContent='第 '+G.gauntlet.stage+' 关 突破';vt.className='v-title win';
$('btnRematch').innerHTML='下一关 ▶ <small>ENTER</small>';G.gauntlet.next=nc;G.gauntlet.hero=G.f[0].char;}}
else{$('btnRematch').innerHTML='再战一场 <small>ENTER</small>';
if(G.mode==='versus'){vt.textContent=(wId===0?'P1':'P2')+' 胜利';vt.className='v-title '+(wId===0?'p1':'p2');}
else{vt.textContent=humanWon?'胜利 VICTORY':'败北 DEFEAT';vt.className='v-title '+(humanWon?'win':'lose');}}
$('vName').innerHTML=winner.CH.name+' <span>'+winner.CH.en+' · '+winner.CH.style+'</span>';
$('vCombo').textContent=G.matchMaxCombo;$('vPts').textContent='+'+pts;$('vWins').textContent=STATS.wins;
G.victoryChar=winner.char;setScreen('victory');AU.setIntensity('menu');AU.sfx(humanWon?'win':'lose');}
function victoryPrimary(){
if(G.mode==='kof'&&G.kof&&G.kof.next!==undefined){nextKof();return;}
if(G.mode==='kof'&&G.kofRestart){G.kofRestart=false;startKof();return;}
if((G.mode==='tournament'||G.mode==='tourteam')&&TOUR.on){if(TOUR.over){if(TOUR.champ===TOUR.pIdx&&TOUR.type!=='swiss'&&TOUR.type!=='team'&&TOUR.type!=='major')buildTour(TOUR.size,TOUR.pChar);setScreen('bracket');return;}tourSettle();setScreen('bracket');return;}
if(G.gauntlet&&G.gauntlet.next!==undefined){nextGauntlet();return;}
if(G.surv){startSurvival(G.f[0].char);return;}
if(G.ta){startTimeAttack(G.f[0].char);return;}
if(G.training){resetTraining();setScreen('fight');return;}
startMatch(G.f[0].char,G.f[1].char,{keepTeams:!!G.teams});}
function victorySecondary(){
if((G.mode==='tournament'||G.mode==='tourteam')&&TOUR.on){if(TOUR.type==='team'){if(TOUR.over)buildTourTeam(TOUR.pTeam);setScreen('bracket');return;}
 if(!TOUR.over&&TOUR.pAlive){setScreen('bracket');return;}if(TOUR.over&&TOUR.champ===TOUR.pIdx){setScreen('bracket');return;}buildTour(TOUR.size,TOUR.pChar);setScreen('bracket');return;}
G.kof=null;G.kofRestart=false;G.teams=null;SEL.l1=SEL.l2=false;SEL.active=1;SEL.step=2;setScreen('select');}
function nextGauntlet(){const g=G.gauntlet;if(!g||g.next===undefined)return;
 const hero=g.hero,next=g.next,stage=g.stage;
 /* 状态不继承：每一关都从满体力、零斗气重新开始 */
 startMatch(hero,next,{keepGauntlet:true});G.gauntlet={stage,next,hero};}
function startSurvival(ch){G.mode='survival';G.surv={wave:1,score:0,hpRatio:1};G.ta=null;G.training=null;
startMatch(ch,pick(POOL),{keepSurv:true});}
function startTimeAttack(ch){G.mode='timeattack';G.ta={t:90*60,kills:0,score:0};G.surv=null;G.training=null;
startMatch(ch,pick(POOL),{keepTA:true});}
function startTraining(ch){G.mode='training';G.training={dummy:'stand',infDrive:true,infMeter:false,autoHeal:true};G.surv=null;G.ta=null;
startMatch(ch,SEL.p2===ch?(ch+1)%10:SEL.p2,{keepTraining:true});}
function startChaos(ch){G.mode='chaos';G.surv=null;G.ta=null;G.training=null;startMatch(ch,SEL.p2);}
function startDemo(){G.demo=true;G.paused=false;G.gauntlet=null;G.teams=null;G.watch=null;G.surv=null;G.ta=null;G.training=null;clearMod();
const pool=POOL.concat([PERFECT]);let c0=pick(pool),c1=pick(pool);if(Math.random()<.3)c0=PERFECT;
G.f=[new Fighter(0,c0,WORLD/2-230,null),new Fighter(1,c1,WORLD/2+230,null)];
G.f[0].pal=getPal(c0,false);G.f[1].pal=getPal(c1,true);
G.demoAIs=[new AI(G.f[0],2,true),new AI(G.f[1],2,true)];
G.wins=[0,0];G.round=1;G.projectiles.length=0;G.announce.length=0;resetRound();}
function demoReset(){setStage(Math.floor(rnd(STAGES.length)));const pool=POOL.concat([PERFECT]);
let c0=pick(pool),c1=pick(pool);if(Math.random()<.25)c0=PERFECT;
for(const[i,ch]of[[0,c0],[1,c1]]){const f=G.f[i];f.char=ch;f.CH=CHARS[ch];f.MV=mvTable(ch);f.PS=CHARS[ch].passive||{};f.pal=getPal(ch,i===1);}
G.demoAIs=[new AI(G.f[0],2,true),new AI(G.f[1],2,true)];G.wins=[0,0];G.round=1;resetRound();}
/* ================= 锦标赛 ================= */
const NICKS=['赤鬼','疾风','铁壁','孤星','夜叉','雷公','雪女','花蝶','狂牙','幽影','星咏','石佛','断月','流火','苍隼','霜刃','焚天','踏雪','惊鸿','沉渊'];
const SWISS_ROUNDS=5;
const TOUR={on:false,type:'elim',size:8,round:0,ents:[],rounds:[],champ:-1,pIdx:0,pAlive:true,flawless:true,log:[],busy:false,over:false,diff:1,pChar:0,met:{}};
function tourRoundName(r){if(TOUR.type==='swiss')return '瑞士轮 第 '+(r+1)+' / '+SWISS_ROUNDS+' 轮';const base=TOUR.playoffBase||TOUR.size;const left=base>>r;return left===2?'决赛 FINAL':left===4?'半决赛 SEMI':left+' 强';}
function seedOrder(n){let a=[1,2];while(a.length<n){const m=a.length*2+1,nx=[];for(const v of a){nx.push(v);nx.push(m-v);}a=nx;}return a;}
function tourPower(e){const C=CHARS[e.char];return C.hp/1000+(C.stats[0]+C.stats[1]+C.stats[2]+C.stats[3])/4*.55+e.rating/100*.9+(C.boss?.3:0);}
function buildTour(size,pChar){
if(size>=32){buildTourSwiss(pChar);return;}
TOUR.on=true;TOUR.type='elim';TOUR.met={};TOUR.size=size;TOUR.round=0;TOUR.champ=-1;TOUR.pAlive=true;TOUR.flawless=true;TOUR.log=[];TOUR.busy=false;TOUR.over=false;TOUR.diff=G.diff;TOUR.pChar=pChar;
G.watch=null;G.surv=null;G.ta=null;G.training=null;
const pool=POOL.slice();if(G.bossUnlocked)pool.push(BOSS,PERFECT);
const nicks=NICKS.slice();for(let i=nicks.length-1;i>0;i--){const j=Math.floor(rnd(i+1));[nicks[i],nicks[j]]=[nicks[j],nicks[i]];}
const ents=[{char:pChar,nick:'你',rating:clamp(60+Math.floor(STATS.points/90),60,99),isP:true}];
const used=[];
for(let i=1;i<size;i++){let ch=pick(pool);let guard=0;while(used.filter(x=>x===ch).length>=2&&guard++<20)ch=pick(pool);used.push(ch);
ents.push({char:ch,nick:nicks[(i-1)%nicks.length],rating:Math.floor(rnd(52,97)),isP:false});}
ents.forEach((e,i)=>{e.idx=i;});
const ranked=ents.slice().sort((a,b)=>b.rating-a.rating);ranked.forEach((e,i)=>{e.seed=i+1;});
const order=seedOrder(size);TOUR.ents=ents;TOUR.pIdx=0;TOUR.rounds=[];
const r0=[];for(let i=0;i<size;i+=2){const a=ranked[order[i]-1],b=ranked[order[i+1]-1];r0.push({a:a.idx,b:b.idx,sa:0,sb:0,w:-1,done:false});}
TOUR.rounds.push(r0);
let cnt=size/4;while(cnt>=1){const arr=[];for(let i=0;i<cnt;i++)arr.push({a:-1,b:-1,sa:0,sb:0,w:-1,done:false});TOUR.rounds.push(arr);cnt=cnt/2;}
CFG.tourSize=size;saveJSON('sf7_cfg',CFG);}
function swissKey(a,b){return Math.min(a,b)+'-'+Math.max(a,b);}
function swissRecord(i){let w=0,l=0;TOUR.rounds.forEach(r=>r.forEach(m=>{if(m.done){if(m.w===i)w++;else if(m.a===i||m.b===i)l++;}}));return {w,l};}
function swissPts(i){return swissRecord(i).w;}
function swissActive(){return TOUR.ents.filter(e=>{const r=swissRecord(e.idx);return r.w<3&&r.l<3;}).map(e=>e.idx);}
function swissPair(order){const arr=order.slice(),pairs=[],used=new Set();
 for(let i=0;i<arr.length;i++){if(used.has(arr[i]))continue;let j=i+1;
  while(j<arr.length&&(used.has(arr[j])||TOUR.met[swissKey(arr[i],arr[j])]))j++;
  if(j>=arr.length){for(j=i+1;j<arr.length;j++)if(!used.has(arr[j]))break;}
  if(j<arr.length){used.add(arr[i]);used.add(arr[j]);pairs.push({a:arr[i],b:arr[j],sa:0,sb:0,w:-1,done:false});}}
 return pairs;}
function swissStandings(){const ents=TOUR.ents;const rec={};ents.forEach(e=>{rec[e.idx]=swissRecord(e.idx);});
 const opp=ents.map(()=>[]);TOUR.rounds.forEach(r=>r.forEach(m=>{if(m.a>=0&&m.b>=0&&m.done){opp[m.a].push(m.b);opp[m.b].push(m.a);}}));
 const rows=ents.map(e=>({i:e.idx,w:rec[e.idx].w,l:rec[e.idx].l,omw:0,omw2:0,seed:e.seed}));
 rows.forEach(r=>{r.omw=opp[r.i].reduce((s,j)=>s+(rec[j]?rec[j].w:0),0);});
 const omwMap={};rows.forEach(r=>{omwMap[r.i]=r.omw;});
 rows.forEach(r=>{r.omw2=opp[r.i].reduce((s,j)=>s+(omwMap[j]||0),0);});
 rows.sort((a,b)=>b.w-a.w||a.l-b.l||b.omw-a.omw||b.omw2-a.omw2||a.seed-b.seed);return rows.map(r=>r.i);}
function swissNextRound(){const act=swissActive();if(!act.length)return;const rec={};act.forEach(i=>{rec[i]=swissRecord(i);});
 act.sort((a,b)=>rec[b].w-rec[a].w||rec[a].l-rec[b].l||TOUR.ents[a].seed-TOUR.ents[b].seed);
 TOUR.rounds.push(swissPair(act));}
/* 瑞士轮结束 → 16 强单败淘汰赛（CS Major 式：3 胜晋级 / 3 负淘汰） */
function startMajorPlayoff(){
 const adv=TOUR.ents.filter(e=>swissRecord(e.idx).w>=3).sort((a,b)=>{const ra=swissRecord(a.idx),rb=swissRecord(b.idx);return rb.w-ra.w||ra.l-rb.l||a.seed-b.seed;}).map(e=>e.idx);
 const size=adv.length;TOUR.type='major';TOUR.playoff=true;TOUR.playoffBase=size;TOUR.round=0;TOUR.champ=-1;TOUR.over=false;TOUR.busy=false;TOUR.flawless=false;
 TOUR.pAlive=adv.includes(TOUR.pIdx);
 const r0=[];for(let i=0;i<size/2;i++)r0.push({a:adv[i],b:adv[size-1-i],sa:0,sb:0,w:-1,done:false});
 TOUR.rounds=[r0];let cnt=size/4;while(cnt>=1){const arr=[];for(let i=0;i<cnt;i++)arr.push({a:-1,b:-1,sa:0,sb:0,w:-1,done:false});TOUR.rounds.push(arr);cnt=cnt/2;}
 TOUR.log=['瑞士轮结束：'+size+' 队晋级淘汰赛'];
 if(TOUR.pAlive){unlockAch('swiss32');sysToast('🏅 晋级淘汰赛','瑞士轮 '+swissRecord(TOUR.pIdx).w+' 胜 '+swissRecord(TOUR.pIdx).l+' 负 · 16 强单败','#ffd166');}
 else sysToast('🏁 止步瑞士轮','战绩 '+swissRecord(TOUR.pIdx).w+' 胜 '+swissRecord(TOUR.pIdx).l+' 负 · 仍可观战淘汰赛','#ff8a8a');
}
function buildTourSwiss(pChar){
 TOUR.on=true;TOUR.type='swiss';TOUR.playoff=false;TOUR.playoffBase=0;TOUR.size=32;TOUR.round=0;TOUR.champ=-1;TOUR.pAlive=true;TOUR.flawless=true;TOUR.log=[];TOUR.busy=false;TOUR.over=false;TOUR.diff=G.diff;TOUR.pChar=pChar;TOUR.met={};
 G.watch=null;G.surv=null;G.ta=null;G.training=null;
 const pool=POOL.slice();if(G.bossUnlocked)pool.push(BOSS,PERFECT);
 const nicks=NICKS.slice();for(let i=nicks.length-1;i>0;i--){const j=Math.floor(rnd(i+1));[nicks[i],nicks[j]]=[nicks[j],nicks[i]];}
 while(nicks.length<32)nicks.push('挑战者'+(nicks.length+1));
 const ents=[{char:pChar,nick:'你',rating:clamp(60+Math.floor(STATS.points/90),60,99),isP:true}];const used=[];
 for(let i=1;i<32;i++){let ch=pick(pool);let guard=0;while(used.filter(x=>x===ch).length>=2&&guard++<30)ch=pick(pool);used.push(ch);ents.push({char:ch,nick:nicks[(i-1)%nicks.length],rating:Math.floor(rnd(52,97)),isP:false});}
 ents.forEach((e,i)=>{e.idx=i;});
 const ranked=ents.slice().sort((a,b)=>b.rating-a.rating);ranked.forEach((e,i)=>{e.seed=i+1;});
 TOUR.ents=ents;TOUR.pIdx=0;TOUR.rounds=[];
 TOUR.rounds.push(swissPair(ranked.map(e=>e.idx)));
 CFG.tourSize=32;saveJSON('sf7_cfg',CFG);}
function renderSwiss(){const wrap=$('brWrap');if(!wrap)return;wrap.innerHTML='';
 const st=swissStandings();
 const col=document.createElement('div');col.className='br-col swiss-col';col.innerHTML='<div class="br-rt">瑞士轮积分榜 · 3 胜晋级 / 3 负淘汰</div>';
 st.forEach((ei,k)=>{const e=TOUR.ents[ei];const r=swissRecord(ei);const tag=r.w>=3?'<b class="sw-q">晋级</b>':r.l>=3?'<b class="sw-x">淘汰</b>':'<b class="sw-live">'+r.w+'胜'+r.l+'负</b>';
  const row=document.createElement('div');row.className='sw-row'+(e.isP?' you':'')+(r.w>=3?' top':'')+(r.l>=3?' out':'');
  row.innerHTML='<span class="sw-rk">'+(k+1)+'</span><span class="sw-nm">'+(e.isP?'你':e.nick)+' <em>'+CHARS[e.char].name+'</em></span><span class="sw-rec">'+r.w+' - '+r.l+'</span>'+tag;col.appendChild(row);});
 wrap.appendChild(col);
 const r=TOUR.rounds[TOUR.round]||[];
 const col2=document.createElement('div');col2.className='br-col swiss-col';col2.innerHTML='<div class="br-rt">'+tourRoundName(TOUR.round)+' · 本轮对阵</div>';
 r.forEach(m=>{const card=document.createElement('div');const live=!m.done&&(m.a===TOUR.pIdx||m.b===TOUR.pIdx)&&!TOUR.over;
  card.className='br-match'+(m.done?' done':'')+(live?' live':'');
  [m.a,m.b].forEach((ei,side)=>{const e=tourEnt(ei);const row=document.createElement('div');let cls='br-slot';if(m.done)cls+=(m.w===ei?' win':' lose');if(e&&e.isP)cls+=' you';row.className=cls;
   const rr=e?swissRecord(ei):null;
   row.innerHTML='<span class="br-seed">'+(e?e.seed:'-')+'</span><span class="br-nm">'+(e?(e.isP?'你':e.nick)+' <em>'+CHARS[e.char].name+'</em>':'待定')+'</span><span class="br-sc">'+(m.done?(side===0?m.sa:m.sb):(rr?rr.w+'-'+rr.l:''))+'</span>';card.appendChild(row);});
  col2.appendChild(card);});
 wrap.appendChild(col2);
 const cc=document.createElement('div');cc.className='br-col';cc.style.maxWidth='210px';
 cc.innerHTML='<div class="br-rt">淘汰赛 CHAMPION</div><div class="br-champ"><div class="cup">'+(TOUR.champ>=0?'🏆':'❔')+'</div><b>'+(TOUR.champ>=0?tourName(TOUR.champ):'虚位以待')+'</b><small>'+(TOUR.champ>=0?CHARS[TOUR.ents[TOUR.champ].char].style:'MAJOR TOP 16')+'</small></div>';
 wrap.appendChild(cc);
 $('brTitle').innerHTML='<span class="br-swiss-tag">瑞士轮</span> 32 人 Major <span>'+DIFFS[TOUR.diff].name+' · 3 胜晋级 / 3 负淘汰 · 16 强单败</span>';
 const pm=tourPlayerMatch();const prec=swissRecord(TOUR.pIdx);
 $('brSub').textContent=TOUR.over?('最终冠军：'+tourName(TOUR.champ)):
  (prec.w>=3)?('已晋级 16 强淘汰赛（'+prec.w+' 胜 '+prec.l+' 负）· 等待瑞士轮结束 ｜ S 跳过余下场次'):
  (prec.l>=3)?('瑞士轮止步（'+prec.w+' 胜 '+prec.l+' 负）· 你已被淘汰 ｜ V 观战余下赛程 · S 跳过至冠军'):
  ('第 '+(TOUR.round+1)+' / '+SWISS_ROUNDS+' 轮 · 战绩 '+prec.w+' 胜 '+prec.l+' 负 · 对手：'+tourName(pm?(pm.a===TOUR.pIdx?pm.b:pm.a):-1)+' ｜ Enter 比赛 · V 观战 · S 跳过本轮其余场次');
 $('brLog').innerHTML=TOUR.log.length?('最近战报：'+TOUR.log.join(' ｜ ')):'CS Major 赛制：5 轮瑞士轮，3 胜晋级 16 强单败淘汰赛，3 负淘汰。';
 const nb=$('btnBrNext'),nw=$('btnBrWatch'),ns=$('btnBrSkip'),watchable=tourNextWatchable();
 if(TOUR.busy){nb.classList.add('hidden');nw.classList.add('hidden');ns.classList.add('hidden');}
 else if(TOUR.over){nb.classList.remove('hidden');nb.innerHTML='再来一届 ↻ <small>ENTER</small>';nw.classList.add('hidden');ns.classList.add('hidden');}
 else{if(TOUR.pAlive&&pm&&!pm.done){nb.classList.remove('hidden');nb.innerHTML='进入比赛 ▶ <small>ENTER</small>';}else nb.classList.add('hidden');
  if(watchable){nw.classList.remove('hidden');ns.classList.remove('hidden');ns.innerHTML=TOUR.pAlive?'⏩ 跳过其余场次 <small>S</small>':'⏩ 跳过至冠军 <small>S</small>';}else{nw.classList.add('hidden');ns.classList.add('hidden');}}}
function tourPlayerMatch(){const r=TOUR.rounds[TOUR.round];if(!r)return null;return r.find(m=>m.a===TOUR.pIdx||m.b===TOUR.pIdx)||null;}
function tourEnt(i){return i>=0?TOUR.ents[i]:null;}
function tourName(i){const e=tourEnt(i);if(!e)return '待定';if(e.team)return (e.isP?'你 · ':'')+e.team.map(c=>CHARS[c].name).join('/');return e.isP?'你 · '+CHARS[e.char].name:e.nick;}
function simTourMatch(m){const A=TOUR.ents[m.a],B=TOUR.ents[m.b];let pa=tourPower(A),pb=tourPower(B),sa=0,sb=0;
while(sa<2&&sb<2){const p=clamp(pa/(pa+pb)+rnd(-.13,.13),.12,.88);if(Math.random()<p)sa++;else sb++;}
m.sa=sa;m.sb=sb;m.w=sa>sb?m.a:m.b;m.done=true;if(m.a>=0&&m.b>=0)TOUR.met[swissKey(m.a,m.b)]=1;
TOUR.log.push('<b>'+tourName(m.a)+'</b> '+sa+' : '+sb+' <b>'+tourName(m.b)+'</b>');if(TOUR.log.length>6)TOUR.log.shift();return m.w;}
function tourFillNext(r){const cur=TOUR.rounds[r],nxt=TOUR.rounds[r+1];if(!nxt)return;
cur.forEach((m,i)=>{const t=nxt[Math.floor(i/2)];if(i%2===0)t.a=m.w;else t.b=m.w;});}
function tourStageFor(r){const base=TOUR.playoffBase||TOUR.size;const left=base>>r;if(left===2)return 1;const order=[0,4,2,5,3,6,7,8];return order[r%order.length];}
function tourStartMatch(){const m=tourPlayerMatch();if(!m||m.done||TOUR.busy)return;
const oppIdx=m.a===TOUR.pIdx?m.b:m.a,opp=TOUR.ents[oppIdx];
if(TOUR.type==='team'){
 let pt=TOUR.pTeam.slice(0,3);if(TOUR.carry){const ci=Math.min(2,Math.max(0,TOUR.carry.idx|0));pt=pt.slice(ci).concat(pt.slice(0,ci));}
 G.mode='tourteam';G.diff=TOUR.diff;G.teams=[pt,opp.team.slice(0,3)];G.teamIdx=[0,0];
 startMatch(pt[0],opp.team[0],{keepTour:true,keepTeams:true,stage:tourStageFor(TOUR.round),tourOpp:opp});
 if(TOUR.carry){const f0=G.f[0];f0.hp=Math.max(1,Math.round(f0.maxHp*TOUR.carry.hp));f0.ghostHp=f0.hp;f0.meter=TOUR.carry.meter||0;}
 return;}
G.mode='tournament';G.diff=TOUR.diff;startMatch(TOUR.pChar,opp.char,{keepTour:true,stage:tourStageFor(TOUR.round),tourOpp:opp});}
/* 3v3 锦标赛：8 支三人队单败淘汰，队伍状态继承到下一回合 */
function buildTourTeam(team){
 TOUR.on=true;TOUR.type='team';TOUR.size=8;TOUR.round=0;TOUR.champ=-1;TOUR.pAlive=true;TOUR.flawless=true;TOUR.log=[];TOUR.busy=false;TOUR.over=false;TOUR.diff=G.diff;TOUR.pChar=team[0];TOUR.met={};TOUR.carry=null;TOUR.playoffBase=0;
 TOUR.pTeam=team.slice(0,3);
 G.watch=null;G.surv=null;G.ta=null;G.training=null;
 const pool=POOL.slice();if(G.bossUnlocked)pool.push(BOSS,PERFECT);
 const nicks=NICKS.slice();for(let i=nicks.length-1;i>0;i--){const j=Math.floor(rnd(i+1));[nicks[i],nicks[j]]=[nicks[j],nicks[i]];}
 const ents=[{char:team[0],team:team.slice(0,3),nick:'你',rating:clamp(60+Math.floor(STATS.points/90),60,99),isP:true}];
 for(let i=1;i<8;i++){const t=[];for(let k=0;k<3;k++){let ch=pick(pool),g=0;while(t.includes(ch)&&g++<20)ch=pick(pool);t.push(ch);}
  ents.push({char:t[0],team:t,nick:nicks[(i-1)%nicks.length],rating:Math.floor(rnd(55,95)),isP:false});}
 ents.forEach((e,i)=>{e.idx=i;});
 const ranked=ents.slice().sort((a,b)=>b.rating-a.rating);ranked.forEach((e,i)=>{e.seed=i+1;});
 TOUR.ents=ents;TOUR.pIdx=0;TOUR.rounds=[];
 const r0=[];const order=seedOrder(8);for(let i=0;i<8;i+=2){const a=ranked[order[i]-1],b=ranked[order[i+1]-1];r0.push({a:a.idx,b:b.idx,sa:0,sb:0,w:-1,done:false});}
 TOUR.rounds.push(r0);let cnt=2;while(cnt>=1){const arr=[];for(let i=0;i<cnt;i++)arr.push({a:-1,b:-1,sa:0,sb:0,w:-1,done:false});TOUR.rounds.push(arr);cnt=cnt/2;}
 CFG.tourSize=8;saveJSON('sf7_cfg',CFG);}
/* 拳皇 97 模式：3 人一队，连续击破多支三人队后挑战最终 BOSS 队 */
const KOF_STAGES=7;
function kofRandomTeam(){const pool=POOL.slice();const t=[];for(let i=0;i<3;i++){let ch=pick(pool),g=0;while(t.includes(ch)&&g++<20)ch=pick(pool);t.push(ch);}return t;}
/* 拳皇之路 · 剧情章节（7 幕） */
const KOF_STORY=[
 {title:'第一幕 · 雨夜赌局',teamName:'霓虹清道夫',chars:[6,8,13],before:'霓虹下的地下拳场灯火通明。神秘人向你递来一封「龙皇杯」邀请函：赢下去，就能见到失踪的龙皇。第一场，对手是收钱办事的街头清道夫。',after:'清道夫倒下时丢下一句：「别查了……龙皇是被『神』带走的。」你握紧了拳。'},
 {title:'第二幕 · 霜刃试炼',teamName:'霜刃教团',chars:[3,31,24],before:'邀请函背面写着下一站的坐标：极寒山庄。守庄的霜刃教团擅长冻结一切闯入者。',after:'破冰而出的你解开冰棺上的锁链——里面掉出一枚刻着龙纹的铜牌。'},
 {title:'第三幕 · 赤沙擂台',teamName:'烈阳武馆',chars:[0,32,5],before:'穿过峡谷，赤沙擂台的战鼓已经敲响。烈阳武馆的拳手从不防守——只进攻。',after:'武馆馆主抱拳认输，坦言这场大会的真正目的：为「创世神」挑选降临的容器。'},
 {title:'第四幕 · 影之迷宫',teamName:'影鸦刺客盟',chars:[18,1,21],before:'夜色骤暗，四周只剩脚步声。影鸦刺客盟最擅长以残影与幻术玩弄猎物。',after:'你识破了影子的真假。刺客首领指向王都：「他们会在星穹回廊截杀你。」'},
 {title:'第五幕 · 星穹回廊',teamName:'星轨守护者',chars:[9,16,22],before:'星光落在悬空回廊上。星轨守护者低声警告：再往前，凡人无法承受神域的威压。',after:'星辉碎裂成门。门后传来的心跳声，属于完全体·许文磊。'},
 {title:'第六幕 · 王座前夜',teamName:'龙皇近卫',chars:[23,27,17],before:'王座大厅前，时渊、修罗与判官并肩而立——这是人类最强的三道关卡。',after:'三强倒下，殿门缓缓开启。神光之中，三道身影同时睁开了眼睛……'},
 {title:'第七幕 · 长安月下',teamName:'天可汗亲军',chars:[(typeof TIANCE_CHAR!=='undefined'?CHARS.indexOf(TIANCE_CHAR):33),33,19],before:'硝烟未散，金鼓声自西而来。天可汗-李世民亲率玄甲亲军立于月下：「勇者，可敢接朕三枪？」亲军铁骑列阵，枪缨如林。',after:'最后一杆唐枪插入地面，李世民收枪颔首：「好身手。朕的玄甲军，认得真正的强者。」他递来一枚刻着「天可汗」的金牌。'},
 {title:'第八幕 · 醉虎闹市',teamName:'醉虎双绝',chars:[36,37,40],before:'穿过长安西门，霓虹酒肆人声鼎沸。醉龙与虎尊正喝到兴头上，见你走来，一个晃着酒葫芦、一个身后白虎低吼：「来得正好，陪我们活动活动筋骨！」',after:'酒坛碎了一地，白虎趴在地上打起了呼噜。醉龙把最后半壶酒抛给你：「不错！喝了这口，上路更有劲。」'},
 {title:'第九幕 · 跨世群英',teamName:'霓虹群英',chars:[42,43,38],before:'通往神域的最后一道门前，三道不属于这个时代的身影拦住去路：球王、龙的传人、朔风剑客——跨越时空的群英，只为验一验你的成色。',after:'三英相视而笑，让开了道路。龙的传人拍了拍你的肩：「门后那三位，就交给你了。」'},
 {title:'终幕 · 弑神之巅',teamName:'创世三神',chars:[BOSS,PERFECT,DIVINE],before:'「凡人的极限，到此为止。」创世神、完全体与神化之躯同时降临。这一战，赌上人类的黎明。',after:'神光熄灭，龙皇的真身从王座后走来，向你伸出了手：「这一关，你替凡人打过去了。」'}
];
function kofStory(){return G.kof?(KOF_STORY[Math.min(G.kof.stage,KOF_STORY.length-1)]||KOF_STORY[0]):KOF_STORY[0];}
function startKof(){let my=SEL.team1.slice(0,3);
 if(my.length<3){const fill=[SEL.p1,0,1,2,3].filter(c=>!my.includes(c));while(my.length<3)my.push(fill.shift());}
 const teams=KOF_STORY.map(ch=>ch.chars.slice());G.kofRestart=false;
 G.kof={stage:0,teams,my:my.slice(0,3),next:undefined};G.kofRestart=false;G.celebrate=false;
 G.mode='kof';G.teams=[my.slice(0,3),teams[0].slice(0,3)];G.teamIdx=[0,0];
 startMatch(my[0],teams[0][0],{keepTeams:true,keepKof:true});}
function nextKof(){const k=G.kof;if(!k||!k.next)return;const opp=k.next.slice(0,3);k.next=undefined;G.teams=[k.my.slice(0,3),opp];G.teamIdx=[0,0];G.mode='kof';startMatch(k.my[0],opp[0],{keepTeams:true,keepKof:true});}
function tourRecordPlayer(won,score){const m=tourPlayerMatch();if(!m)return;
m.sa=m.a===TOUR.pIdx?score[0]:score[1];m.sb=m.b===TOUR.pIdx?score[0]:score[1];
m.w=won?TOUR.pIdx:(m.a===TOUR.pIdx?m.b:m.a);m.done=true;if(score[1]>0)TOUR.flawless=false;
if(TOUR.type==='swiss'){TOUR.pAlive=swissRecord(TOUR.pIdx).l<3;}else TOUR.pAlive=won;
if(m.a>=0&&m.b>=0)TOUR.met[swissKey(m.a,m.b)]=1;
TOUR.log.push('<b>你</b> '+m.sa+' : '+m.sb+' <b>'+tourName(m.w===TOUR.pIdx?(m.a===TOUR.pIdx?m.b:m.a):m.w)+'</b>');if(TOUR.log.length>6)TOUR.log.shift();}
function tourPendingOthers(){const r=TOUR.rounds[TOUR.round];if(!r)return [];return r.filter(m=>!m.done&&m.a>=0&&m.b>=0&&m.a!==TOUR.pIdx&&m.b!==TOUR.pIdx);}
function tourNextWatchable(){if(TOUR.over||TOUR.busy)return null;
const others=tourPendingOthers();if(others.length)return {r:TOUR.round,m:others[0]};
if(!TOUR.pAlive){for(let r=TOUR.round;r<TOUR.rounds.length;r++){const m=TOUR.rounds[r].find(m=>!m.done&&m.a>=0&&m.b>=0);if(m)return {r,m};}}
return null;}
function tourSettle(){if(TOUR.over){renderBracket();return;}
const r=TOUR.rounds[TOUR.round];if(!r)return;
if(r.some(m=>!m.done)){renderBracket();return;}
if(TOUR.type==='swiss'){
 if(swissActive().length===0||TOUR.round>=SWISS_ROUNDS-1){startMajorPlayoff();AU.sfx('advance');renderBracket();return;}
 swissNextRound();TOUR.round++;AU.sfx('advance');renderBracket();return;}
tourFillNext(TOUR.round);
if(TOUR.round>=TOUR.rounds.length-1){const fin=r[0];TOUR.champ=fin.w;TOUR.over=true;
if(TOUR.champ!==TOUR.pIdx){AU.sfx('eliminate');sysToast('🏁 本届冠军 · '+tourName(TOUR.champ),'你的征程止步于 '+tourRoundName(TOUR.round),'#ff8a8a');}
renderBracket();return;}
TOUR.round++;AU.sfx('advance');renderBracket();}
function startWatchMatch(w){if(!w||TOUR.busy)return;const m=w.m,A=TOUR.ents[m.a],B=TOUR.ents[m.b];
G.watch={r:w.r,m};G.mode=TOUR.type==='team'?'tourteam':'tournament';startMatch(A.char,B.char,{keepTour:true,stage:tourStageFor(w.r)});}
function skipWatch(){if(!G.watch)return;const m=G.watch.m;G.watch=null;simTourMatch(m);AU.sfx('bracket');
sysToast('⏩ 已跳过本场',tourName(m.a)+' '+m.sa+' : '+m.sb+' '+tourName(m.b),'#ffb02e');tourSettle();setScreen('bracket');}
function tourSkipOthers(){if(TOUR.busy||TOUR.over)return;
 TOUR.busy=true;renderBracket();
 const step=()=>{if(!TOUR.on){TOUR.busy=false;return;}
  if(TOUR.type==='swiss'){
   for(const m of TOUR.rounds[TOUR.round]){if(m.a>=0&&m.b>=0&&!m.done)simTourMatch(m);}
   if(swissActive().length===0||TOUR.round>=SWISS_ROUNDS-1){startMajorPlayoff();}
   else{swissNextRound();TOUR.round++;}
   if(TOUR.type==='swiss'){TOUR.busy=false;renderBracket();return;}
  }
  if(!TOUR.pAlive){
   let rr=TOUR.round;
   while(rr<TOUR.rounds.length){TOUR.rounds[rr].forEach(m=>{if(m.a>=0&&m.b>=0&&!m.done)simTourMatch(m);});tourFillNext(rr);rr++;}
   const fin=TOUR.rounds[TOUR.rounds.length-1][0];TOUR.champ=fin.w;TOUR.over=true;TOUR.busy=false;
   AU.sfx('eliminate');renderBracket();sysToast('🏁 本届冠军 · '+tourName(TOUR.champ),'已跳过余下全部赛程','#ff8a8a');return;}
  const others=tourPendingOthers();
  if(others.length){simTourMatch(others[0]);AU.sfx('bracket');renderBracket();setTimeout(step,40);return;}
  TOUR.busy=false;tourSettle();};
 setTimeout(step,60);}
function tourChampionRewards(){STATS.tourWins=(STATS.tourWins||0)+1;saveJSON('sf7_stats',STATS);
if(TOUR.type==='major')unlockAch('majorchamp');if(TOUR.type==='team')unlockAch('teamchamp');
if(TOUR.type!=='team')unlockAch(TOUR.size>=16?'tourney16':'tourney8');if(TOUR.flawless&&TOUR.type!=='major'&&TOUR.type!=='team')unlockAch('tourflawless');if(TOUR.diff>=2)unlockAch('tourgod');if(STATS.tourWins>=3)unlockAch('tour3');}
function quitTour(){TOUR.on=false;G.watch=null;setScreen('title');}
function bracketPrimary(){if(TOUR.busy)return;
if(TOUR.over){if(TOUR.type==='team')buildTourTeam(TOUR.pTeam);else buildTour(TOUR.size,TOUR.pChar);AU.sfx('confirm');setScreen('bracket');return;}
const pm=tourPlayerMatch();
if(TOUR.pAlive&&pm&&!pm.done){tourStartMatch();return;}
const w=tourNextWatchable();if(w){startWatchMatch(w);return;}
tourSettle();}
function renderBracket(){if(TOUR.type==='swiss'){renderSwiss();return;}const wrap=$('brWrap');if(!wrap)return;wrap.innerHTML='';
const total=TOUR.rounds.length;
for(let r=0;r<total;r++){const col=document.createElement('div');col.className='br-col';
const tt=document.createElement('div');tt.className='br-rt';tt.textContent=tourRoundName(r);col.appendChild(tt);
TOUR.rounds[r].forEach((m,mi)=>{const card=document.createElement('div');
const live=!m.done&&r===TOUR.round&&(m.a===TOUR.pIdx||m.b===TOUR.pIdx)&&TOUR.pAlive;
card.className='br-match'+(m.done?' done':'')+(live?' live':'');card.dataset.no='M'+(mi+1);
[m.a,m.b].forEach((ei,side)=>{const e=tourEnt(ei),row=document.createElement('div');let cls='br-slot';
if(!e)cls+=' tbd';if(m.done)cls+=(m.w===ei?' win':' lose');if(e&&e.isP)cls+=' you';row.className=cls;
const sc=m.done?(side===0?m.sa:m.sb):'';
row.innerHTML='<span class="br-seed">'+(e?e.seed:'-')+'</span><span class="br-nm">'+(e?(e.isP?'你':e.nick)+' <em>'+CHARS[e.char].name+'</em>':'待定')+'</span><span class="br-sc">'+sc+'</span>';
card.appendChild(row);});col.appendChild(card);});wrap.appendChild(col);}
const cc=document.createElement('div');cc.className='br-col';cc.style.maxWidth='170px';
cc.innerHTML='<div class="br-rt">冠军 CHAMPION</div><div class="br-champ"><div class="cup">'+(TOUR.champ>=0?'🏆':'❔')+'</div><b>'+(TOUR.champ>=0?tourName(TOUR.champ):'虚位以待')+'</b><small>'+(TOUR.champ>=0?CHARS[TOUR.ents[TOUR.champ].char].style:'TOURNAMENT')+'</small></div>';
wrap.appendChild(cc);
const ttl=(TOUR.type==='major'?'<span class="br-swiss-tag">16 强淘汰赛</span> ':'')+TOUR.size+' 人锦标赛 <span>'+DIFFS[TOUR.diff].name+' · '+STAGES[tourStageFor(TOUR.round)].name+'</span>';
$('brTitle').innerHTML=ttl;
const pm=tourPlayerMatch();
$('brSub').textContent=TOUR.over?('本届冠军：'+tourName(TOUR.champ)):
TOUR.pAlive?('第 '+(TOUR.round+1)+' 轮 · '+tourRoundName(TOUR.round)+' · 对手：'+tourName(pm?(pm.a===TOUR.pIdx?pm.b:pm.a):-1)+' ｜ Enter 比赛 · V 观战 · S 跳过'):
'你已被淘汰 ｜ V 观战余下赛程 · S 跳过至冠军';
$('brLog').innerHTML=TOUR.log.length?('最近战报：'+TOUR.log.join(' ｜ ')):'赛程已生成，祝武运昌隆。';
const nb=$('btnBrNext'),nw=$('btnBrWatch'),ns=$('btnBrSkip');
const watchable=tourNextWatchable();
if(TOUR.busy){nb.classList.add('hidden');nw.classList.add('hidden');ns.classList.add('hidden');}
else if(TOUR.over){nb.classList.remove('hidden');nb.innerHTML='再来一届 ↻ <small>ENTER</small>';nw.classList.add('hidden');ns.classList.add('hidden');}
else{if(TOUR.pAlive&&pm&&!pm.done){nb.classList.remove('hidden');nb.innerHTML='进入比赛 ▶ <small>ENTER</small>';}else nb.classList.add('hidden');
if(watchable){nw.classList.remove('hidden');ns.classList.remove('hidden');ns.innerHTML=TOUR.pAlive?'⏩ 跳过其他场次 <small>S</small>':'⏩ 跳过至冠军 <small>S</small>';}
else{nw.classList.add('hidden');ns.classList.add('hidden');}}}
/* ================= achievements ================= */
function unlockAch(id){if(STATS.ach[id])return;const a=ACHS.find(x=>x.id===id);if(!a)return;
STATS.ach[id]=true;saveJSON('sf7_stats',STATS);
 if(id==='gauntlet')G.bossUnlocked=true;
 if(id==='divineunlock')G.divineUnlocked=true;
AU.sfx('ach');const t=document.createElement('div');t.className='toast';
t.innerHTML=a.ic+' 成就解锁 · '+a.name+' <small>'+a.desc+'</small>';
$('toasts').appendChild(t);setTimeout(()=>{t.style.opacity='0';t.style.transition='opacity .5s';setTimeout(()=>t.remove(),500);},3400);refreshAchCount();}
function refreshAchCount(){$('achCount').textContent=ACHS.filter(a=>STATS.ach[a.id]).length+'/'+ACHS.length;}
/* ================= simulation ================= */
function getCtrls(){
if(G.demo)return [G.demoAIs[0].ctrl(G.f[1]),G.demoAIs[1].ctrl(G.f[0])];
if(G.watch){IN.press.length=0;return [G.f[0].ai.ctrl(G.f[1]),G.f[1].ai.ctrl(G.f[0])];}
const [c1,c2]=buildCtrls();
if(G.training)return [c1,dummyCtrl(G.f[1],G.f[0])];
return [c1,G.mode!=='versus'?G.f[1].ai.ctrl(G.f[0]):c2];}
function fightSim(){updateFx();
if(G.freeze){G.freeze.t++;IN.press.length=0;if(G.freeze.t>=G.freeze.dur){const f=G.freeze.f;G.freeze=null;deliverSuper(f);}return;}
if(G.hitstop>0){G.hitstop--;return;}
if(G.cinema){try{G.cinema.inp=buildCtrls();}catch(e){}cinemaStep();return;}
G.phaseT++;const [a,b]=G.f;
switch(G.phase){
case 'intro':a.update(EMPTY,b);b.update(EMPTY,a);
if(G.phaseT===70){pushAnnounce('FIGHT!','开战','#ffd166',96,42);AU.sfx('fight');}
 if(G.phaseT>=100){G.phase='fight';a.state='idle';b.state='idle';}
break;
case 'fight':{
if(G.training){/* 无计时 */}
else if(G.ta){G.ta.t--;if(G.ta.t<=0){G.ta.t=0;G.phase='matchend';G.phaseT=0;G.matchWinner=0;AU.sfx('ko');pushAnnounce('TIME OVER','速攻结束','#ffd166',72,80);break;}
if(G.ta.t%60===0&&G.ta.t<=600)AU.sfx('tick');}
else{G.timerF++;if(G.timerF>=60){G.timerF=0;G.timer--;if(G.timer<=10&&G.timer>0)AU.sfx('tick');if(G.timer<=0){timeoutRound();break;}}}
if(G.f.some(f=>f.PS.beat)&&G.frame%30===0&&!G.demo)AU.sfx('beat');
const ctrls=getCtrls();a.update(ctrls[0],b);b.update(ctrls[1],a);pushCollision();meleeHits();updateProjectiles();
G.combo.forEach(c=>{if(c.t>0)c.t--;});break;}
case 'ko':{a.update(EMPTY,b);b.update(EMPTY,a);const winner=G.f[G.koWinner];
if(G.phaseT===46&&!G.cinema){winner.state='win';winner.move=null;winner.vx=0;}
if(G.phaseT===60&&winner.hp===winner.maxHp&&!G.surv&&!G.ta&&!G.training){pushAnnounce('PERFECT','完美胜利','#ffd166',66,70);if(G.mode==='versus'||G.koWinner===0)G.perfect=true;}
if(G.phaseT>=(G.surv||G.ta||G.training?70:115))tallyRound();break;}
case 'draw':a.update(EMPTY,b);b.update(EMPTY,a);if(G.phaseT>=90)resetRound();break;
case 'matchend':a.update(EMPTY,b);b.update(EMPTY,a);if(G.phaseT>=35)showVictory();break;}}
function victorySim(){updateFx();G.f.forEach(f=>f.animT++);if(G.frame%20===0)addFirework(rnd(240,WORLD-240),rnd(120,330));
 if(G.celebrate){if(G.frame%5===0)addFirework(rnd(160,WORLD-160),rnd(80,330));if(G.frame%36===0){addRing(rnd(220,WORLD-220),GROUND-16,'#ffd166',190);addPillar(rnd(220,WORLD-220),'#ffd166',40);shake(4);}}}
/* ================= render ================= */
const canvas=$('game'),ctx=canvas.getContext('2d');
/* V19 render-layer split: world/effects stay on #game, HUD goes above the WebGL 3D layer. */
const hudCanvas=$('hudCanvas'),hudCtx=hudCanvas?hudCanvas.getContext('2d'):ctx;
let _wtShakeX=0,_wtShakeY=0;
function updateCam(){if(!G.f||G.f.length<2){G.cam.x=lerp(G.cam.x,WORLD/2,.05);G.cam.z=lerp(G.cam.z,1,.05);return;}
const [a,b]=G.f;let tx=(a.x+b.x)/2,sep=Math.abs(a.x-b.x),tz=clamp(1280/(sep+560),.92,1.14);
if(G.phase==='ko'){tx=G.f[1-G.koWinner].x;tz=1.2;}
if(G.freeze){tx=G.freeze.f.x;tz=1.16;}
if(G.cinema&&G.cinema.type==='super'){const c=G.cinema;const ranged=['field','storm','barrage','summon','rain','rail','drum','bloom','ink','tide','gear','fate'].includes(c.arch);tx=ranged?(a.x+b.x)/2:c.att.x;tz=ranged?1.02:1.16;}
const half=W/(2*tz);tx=clamp(tx,half-80,WORLD-half+80);G.cam.x=lerp(G.cam.x,tx,.1);G.cam.z=lerp(G.cam.z,tz,.07);}
function worldTransform(c){const shx=G.shakeT>0?rnd(-G.shakeAmp,G.shakeAmp):0,shy=G.shakeT>0?rnd(-G.shakeAmp,G.shakeAmp):0;_wtShakeX=shx;_wtShakeY=shy;
c.translate(W/2+shx,430+shy);c.scale(G.cam.z,G.cam.z);c.translate(-G.cam.x,-430);}
function drawShadows(c){for(const f of G.f){const k=clamp(1+f.y/300,.4,1);c.globalAlpha=.32*k;c.fillStyle='#000';c.beginPath();c.ellipse(f.x,GROUND+7,34*k,7*k,0,0,7);c.fill();}c.globalAlpha=1;}
function drawReflections(c){if(QUAL.level<2)return;c.save();c.beginPath();c.rect(0,GROUND,WORLD,200);c.clip();c.translate(0,GROUND*1.45);c.scale(1,-.45);c.globalAlpha=.12;for(const f of G.f)drawFighter(c,f,GROUND,true);c.restore();c.globalAlpha=1;}
function drawScreenFX(c,now){
if(!vignetteG){vignetteG=c.createRadialGradient(W/2,H/2,H*.42,W/2,H/2,H*.85);vignetteG.addColorStop(0,'rgba(0,0,0,0)');vignetteG.addColorStop(1,'rgba(3,1,10,.55)');}
c.fillStyle=vignetteG;c.fillRect(0,0,W,H);
const cine=G.freeze||(G.cinema&&G.cinema.type==='super'?G.cinema:null);
if(cine){const f=G.freeze?G.freeze.f:G.cinema.att,prog=G.freeze?G.freeze.t/G.freeze.dur:1;
if(G.cinema&&G.cinema.type==='super'&&!G.freeze)drawCinemaBackdrop(c,f,prog);else{c.fillStyle='rgba(4,2,12,.78)';c.fillRect(0,0,W,H);}
c.save();worldTransform(c);glowDot(c,f.x,GROUND+f.y-60,180,f.pal.fx,.35);drawFighterScene(c,f,GROUND);c.restore();
const lines=QUAL.level===2?20:QUAL.level===1?12:6;c.save();c.globalAlpha=.13;c.strokeStyle='#fff';c.lineWidth=2;
for(let i=0;i<lines;i++){const ang=rnd(Math.PI*2),r1=rnd(240,420),r2=r1+rnd(120,300);c.beginPath();c.moveTo(W/2+Math.cos(ang)*r1,H/2+Math.sin(ang)*r1);c.lineTo(W/2+Math.cos(ang)*r2,H/2+Math.sin(ang)*r2);c.stroke();}c.restore();
c.globalAlpha=.12;c.font='900 380px '+FONT;c.textAlign='center';c.fillStyle=f.pal.fx;c.fillText(f.CH.kanji,W*.76,H*.72);c.globalAlpha=1;
c.globalAlpha=Math.min(1,prog*3);c.font='900 44px '+FONT;c.textAlign='left';c.fillStyle='#fff';c.shadowColor=f.pal.fx;c.shadowBlur=22;c.fillText(f.CH.sup.name,70,H-96);c.shadowBlur=0;
c.font='900 15px '+FONT;c.fillStyle=f.pal.fx;c.fillText(f.CH.boss?'TRUE GENESIS ART · 创世真奥义':'SUPER ART · 超必杀奥义',72,H-66);
if(G.freeze){c.font='900 16px '+FONT;c.fillStyle=f.CH.sup.unblockable?'#ff8a8a':'#3bff9e';c.textAlign='right';
c.fillText(f.CH.sup.unblockable?'⚠ 不可防御 · 范围内必中':'可防御 · 按住后方向 / 命中前轻点 = 精准防御',W-70,H-66);}c.globalAlpha=1;}
if(G.flash>0){c.globalAlpha=Math.min(.8,G.flash);c.fillStyle=G.flashColor;c.fillRect(0,0,W,H);c.globalAlpha=1;}}
function skewRect(c,x,y,w,h,sk){c.beginPath();c.moveTo(x+sk,y);c.lineTo(x+w,y);c.lineTo(x+w-sk,y+h);c.lineTo(x,y+h);c.closePath();}
/* 负面/增益状态标签（经典 / 卡通 / 赛博 三套 HUD 共用） */
function mechTags(f){const tags=[];
 if(typeof galMechTags==='function'){const _gt=galMechTags(f);if(_gt&&_gt.length)tags.push(..._gt);}
 if(f.rootT>0)tags.push(['禁足 '+Math.ceil(f.rootT/60)+'s','#3bff9e']);
 if(f.rootN>0&&f.rootT<=0)tags.push(['缠绕 '+f.rootN+'/3','#3bff9e']);
 if(f.chillT>0)tags.push(['冰缓 '+Math.ceil(f.chillT/60)+'s','#8fd0ff']);
 if(f.inkT>0)tags.push(['墨染 '+Math.ceil(f.inkT/60)+'s','#c8c2b2']);
 if(f.verdict>0)tags.push(['罪印 '+f.verdict+'/3','#ff3b3b']);
 if(f.magT>0)tags.push(['磁极','#ff2d78']);
 if(f.burnT>0)tags.push(['灼烧 '+(f.burnN||1)+'/3','#ff7a1f']);
 if(f.timeStopT>0)tags.push(['时停 '+Math.ceil(f.timeStopT/60)+'s','#8ffff0']);
 if(f.route&&f.route.length>=2)tags.push(['连携 '+f.route.length+'/3','#ffd166']);
 if(f.shura)tags.push(['修罗形态','#ff2d4d']);
 if(f.mountT>0)tags.push(['骑虎加速/减伤','#ffd166']);
 if(f.PS&&f.PS.wine&&(f.wineLv||0)>=1)tags.push([(f.wineForm?'真龙帝形态':(f.wineLv>=2?'两酒·吞江已解锁':'一酒·醉境全开')),'#3bff9e']);
 if(f.PS&&f.PS.tiance){if(f.tianceCharge||(f.tianceN||0)>=4)tags.push(['玄甲军令·冲锋就绪','#ffd166']);else if((f.tianceN||0)>0)tags.push(['军令 '+f.tianceN+'/4','#ffd166']);}
 if(f.PS&&f.PS.form)tags.push([f.form==='kun'?'鲲':'鹏','#3fd0ff']);
 if(f.PS&&f.PS.divine&&divTier(f)>0)tags.push(['神威 '+divTier(f)+'段','#ffd166']);
 if(f.bombs&&f.bombs.length)tags.push(['炸弹 ×'+f.bombs.length,'#ff7a1f']);
 return tags;}
/* 机制摘要：供卡通 / 赛博 HUD 的独立状态卡使用（与经典 HUD 的 drawMechGauge 解耦，互不重叠） */
function mechSummary(f){const mech=f.CH.mech,w=f.CH.weapon;
 if(typeof galMechSummary==='function'){const gs=galMechSummary(f);if(gs)return gs;}
 if(w==='football'&&mech)return {name:mech.name,text:'球王能量 '+Math.floor(f.meter)+'%'+(f.meter>=100?' · 下+O 世界进球先生':''),color:f.meter>=100?'#ffd166':f.pal.fx,kind:'bar',val:f.meter,max:100};
 if(w==='dragonheir'&&mech){const aw=(f.wlAwake||0)>0;return {name:mech.name,text:aw?('真龙觉醒 '+Math.ceil(f.wlAwake/60)+'s'):('龙魂 '+Math.round(f.wlSoul||0)+'%'),color:aw?'#ffd166':'#d8c0ff',kind:'dots',val:aw?3:Math.floor((f.wlSoul||0)/100*3+1e-6),max:3};}
 if(!mech)return null;
 switch(mech.id){
  case 'wine':{const lv=f.wineLv||0;return {name:mech.name,text:'酒意 '+lv+'/3 · '+(f.wineForm?'真龙帝形态':lv>=2?'吞江已解锁':lv>=1?'醉境全开':'饮酒'),color:lv>=3?'#ff4d6d':lv>=2?'#ffd166':lv>=1?'#ffe066':'#7d6ba3',kind:'dots',val:lv,max:3,colorOn:lv>=3?'#ff4d6d':lv>=2?'#ffd166':'#ffb02e'};}
  case 'tiance':{const n=f.tianceN||0;return {name:mech.name,text:'玄甲军令 '+n+'/4'+(f.tianceCharge||n>=4?' · 冲锋就绪':''),color:(f.tianceCharge||n>=4)?'#ffd166':(n>0?'#ffe066':'#7d6ba3'),kind:'dots',val:n,max:4,colorOn:'#ffd166'};}
  case 'ink':case 'mirror':{const max=mech.max,val=mech.id==='ink'?f.ink:f.mirror;return {name:mech.name,text:mech.name+' '+val+'/'+max,color:val>=max?'#ff3b3b':f.pal.fx,kind:'dots',val,max};}
  case 'beat':{const ph=G.frame%30,on=ph<=6||ph>=24;return {name:mech.name,text:'节拍 · '+(on?'ON!':'等待'),color:on?'#ffb02e':'#7d6ba3',kind:'none'};}
  case 'tide':{const fl=f.tide==='flood';return {name:mech.name,text:'潮汐 · '+(fl?'涨潮':'退潮')+' '+Math.ceil((f.tideT||0)/60)+'s',color:fl?'#3fd0ff':'#8ff2ff',kind:'none'};}
  case 'turret':return {name:mech.name,text:'机关兽 · '+(f.turret?Math.ceil(f.turret.t/60)+'s':'待命'),color:f.turret?f.pal.fx:'#7d6ba3',kind:'none'};
  case 'dice':return {name:mech.name,text:'命运骰 · '+(f.roll?'🎲 '+f.roll:'待掷'),color:f.roll===6?'#ffd166':f.roll===1?'#ff5a5a':'#b9a8d6',kind:'none'};
  case 'echo':return {name:mech.name,text:'残影 · '+(f.echo?'发动':'待命'),color:f.echo?f.pal.fx:'#7d6ba3',kind:'none'};
  case 'burn':return {name:mech.name,text:'灼烧 · 命中叠加',color:'#ff7a1f',kind:'none'};
  case 'chrono':return {name:mech.name,text:'时之砂 '+Math.round(f.sand||0)+'%'+(f.rewound?'':' · 回溯'),color:(f.sand||0)>=100?f.pal.fx2:'#7d6ba3',kind:'bar',val:f.sand||0,max:100};
  case 'tiger':return {name:mech.name,text:f.mountT>0?('骑虎 '+Math.ceil(f.mountT/60)+'s · 加速/流血'):('虎意 '+(f.tigerN||0)+'/3'),color:f.mountT>0?'#ffd166':'#d8c8ff',kind:f.mountT>0?'none':'dots',val:f.tigerN||0,max:3};
  case 'moon':return {name:mech.name,text:'满月箭 · '+(f.arrowN||0)+'/3'+(f.fullMoon?' · 满月':''),color:f.fullMoon?'#ffe07a':'#7d6ba3',kind:'dots',val:f.arrowN||0,max:3};
  case 'shield':return {name:mech.name,text:'盾反 · '+(f.counterT>0?'反击!':'待命'),color:f.counterT>0?f.pal.fx:'#7d6ba3',kind:'none'};
  case 'bomb':return {name:mech.name,text:'炸弹 · '+((f.bombs&&f.bombs.length)||0)+'/3',color:(f.bombs&&f.bombs.length)?f.pal.fx:'#7d6ba3',kind:'none'};
  case 'shura':{const n=(G.combo[f.id]&&G.combo[f.id].n)||0;return {name:mech.name,text:'杀意 +'+Math.round(Math.min(.5,n*.03)*100)+'%'+(f.shura?' · 修罗形态':''),color:f.shura?'#ff2d4d':'#b9a8d6',kind:'none'};}
  case 'form':{const k=f.form==='kun';return {name:mech.name,text:'化形 · '+(k?'鲲（减伤/吸血）':'鹏（加速/追踪）'),color:k?'#3fd0ff':'#d8fbff',kind:'none'};}
  case 'divine':{const tier=divTier(f);return {name:mech.name,text:'神威 '+Math.round(f.divine||0)+'/300 · '+(tier?tier+'段':'未觉醒'),color:tier>0?'#ffd166':'#7d6ba3',kind:'bar',val:f.divine||0,max:300};}
  default:return {name:mech.name,text:mech.name+(mech.id==='polarity'?' · 磁轨':mech.id==='root'?' · 缠绕':mech.id==='verdict'?' · 罪印':''),color:f.pal.fx,kind:'none'};
 }
}
function drawMechGauge(c,f,i){
const left=i===0,bx=left?44:W-44;c.textAlign=left?'left':'right';
const mech=f.CH.mech;let y=100;
 if(f.CH.weapon==='football'&&mech){c.font='900 10px '+FONT;c.fillStyle='#7d6ba3';c.fillText(mech.name,left?bx:bx,y);
  const bw2=86,bx2=left?bx+84:bx-84-86;c.fillStyle='rgba(8,4,16,.72)';c.fillRect(bx2,y-10,bw2,8);const mr=clamp(f.meter/100,0,1);c.fillStyle=f.meter>=100?'#ffd166':f.pal.fx;c.fillRect(bx2,y-10,bw2*mr,8);
  cr7DrawBall(c,left?bx+72:bx-72,y-5,7,G.frame*.04);
  if(f.meter>=100){c.globalAlpha=.6+.4*Math.sin(G.frame*.25);c.fillStyle='#ffd166';c.fillText('下+O 世界进球先生',left?bx+bw2+92:bx-bw2-92,y);c.globalAlpha=1;}
  return;}
 if(f.CH.weapon==='dragonheir'&&mech){const awake=(f.wlAwake||0)>0;
  c.font='900 10px '+FONT;c.fillStyle=awake?'#ffd166':'#d8c0ff';
  c.fillText(awake?('真龙觉醒 '+Math.ceil(f.wlAwake/60)+'s'):('龙魂 '+Math.round(f.wlSoul||0)+'%'),left?bx:bx,y);
  const bw2=86,bx2=left?bx+84:bx-84-86;c.fillStyle='rgba(8,4,16,.72)';c.fillRect(bx2,y-10,bw2,8);
  const sr=clamp((f.wlSoul||0)/100,0,1);const sg2=c.createLinearGradient(bx2,0,bx2+bw2,0);sg2.addColorStop(0,f.pal.fx);sg2.addColorStop(1,f.pal.fx2);
  c.fillStyle=sg2;c.fillRect(bx2,y-10,bw2*sr,8);
  for(let k=0;k<3;k++){const px=left?bx2+bw2+16+k*12:bx2-16-k*12;c.beginPath();c.arc(px,y-6,3.8,0,7);
   if(awake||(f.wlSoul||0)>=100*(k+1)/3){c.fillStyle=awake?'#fff3c8':f.pal.fx2;c.fill();}else{c.strokeStyle='#6a4a8a';c.lineWidth=1.2;c.stroke();}}
  if(awake){c.globalAlpha=.6+.4*Math.sin(G.frame*.25);c.fillStyle='#ffd166';c.fillText('龙 · 强化中',left?bx+bw2+58:bx-bw2-58,y);c.globalAlpha=1;}
  else if(f.meter>=100&&f.meterLock<=0){c.globalAlpha=.6+.4*Math.sin(G.frame*.25);c.fillStyle='#ffd166';c.fillText('下+P 中华之龙',left?bx+bw2+58:bx-bw2-58,y);c.globalAlpha=1;}
  return;}
 if(typeof galMechGauge==='function'&&galMechGauge(c,f,left,bx,y)){y+=2;}else if(mech){
if(mech.id==='ink'||mech.id==='mirror'){const max=mech.max,val=mech.id==='ink'?f.ink:f.mirror;
c.font='900 10px '+FONT;c.fillStyle='#7d6ba3';c.fillText(mech.name,left?bx:bx,y);
for(let k=0;k<max;k++){const px=left?bx+42+k*13:bx-42-k*13;
c.beginPath();c.arc(px,y-4,4.5,0,7);
if(k<val){c.fillStyle=val>=max?'#ff3b3b':f.pal.fx;c.fill();}else{c.strokeStyle='#4a3180';c.lineWidth=1.2;c.stroke();}}}
 else if(mech.id==='beat'){const ph=G.frame%30,on=ph<=6||ph>=24;const px=left?bx+52:bx-52;
 c.font='900 10px '+FONT;c.fillStyle='#7d6ba3';c.fillText('节拍',left?bx:bx,y);
 c.beginPath();c.arc(px,y-4,on?9:6,0,7);c.strokeStyle=on?'#ffb02e':'#4a3180';c.lineWidth=on?3:1.5;c.stroke();
 if(on){c.globalAlpha=.5;c.fillStyle='#ffb02e';c.beginPath();c.arc(px,y-4,5,0,7);c.fill();c.globalAlpha=1;}}
 else if(mech.id==='tide'){const fl=f.tide==='flood';c.font='900 10px '+FONT;c.fillStyle=fl?'#3fd0ff':'#8ff2ff';c.fillText('潮汐 · '+(fl?'涨潮':'退潮')+' '+Math.ceil((f.tideT||0)/60)+'s',left?bx:bx,y);}
 else if(mech.id==='turret'){c.font='900 10px '+FONT;c.fillStyle=f.turret?f.pal.fx:'#7d6ba3';c.fillText('机关兽 · '+(f.turret?Math.ceil(f.turret.t/60)+'s':'待命'),left?bx:bx,y);}
 else if(mech.id==='dice'){c.font='900 10px '+FONT;c.fillStyle=f.roll===6?'#ffd166':f.roll===1?'#ff5a5a':'#b9a8d6';c.fillText('命运骰 · '+(f.roll?'🎲 '+f.roll:'待掷'),left?bx:bx,y);}
 else if(mech.id==='echo'){c.font='900 10px '+FONT;c.fillStyle=f.echo?f.pal.fx:'#7d6ba3';c.fillText('残影 · '+(f.echo?'发动':'待命'),left?bx:bx,y);}
 else if(mech.id==='burn'){c.font='900 10px '+FONT;c.fillStyle='#ff7a1f';c.fillText('灼烧 · 命中叠加',left?bx:bx,y);}
 else if(mech.id==='chrono'){const full=(f.sand||0)>=100;c.font='900 10px '+FONT;c.fillStyle=full?f.pal.fx2:'#7d6ba3';c.fillText('时之砂 '+Math.round(f.sand||0)+'%'+(f.rewound?'':' · 回溯'),left?bx:bx,y);
  const bw=54,px=left?bx:bx-bw;c.fillStyle='rgba(8,4,16,.85)';c.fillRect(px,y+4,bw,4);c.fillStyle=full?f.pal.fx2:f.pal.fx;c.fillRect(px,y+4,bw*clamp((f.sand||0)/100,0,1),4);y+=8;}
 else if(mech.id==='wine'){const lv=f.wineLv||0;c.font='900 10px '+FONT;c.fillStyle=lv>=3?'#ffd166':lv>=2?'#3bff9e':lv>=1?'#ffe066':'#7d6ba3';
  c.fillText('酒意 '+lv+'/3 · '+(lv>=3?'真龙帝形态':lv>=2?'醉龙·吞江':lv>=1?'醉境全开':'饮酒'),left?bx:bx,y);
  for(let k=0;k<3;k++){const px=left?bx+104+k*13:bx-104-k*13;c.beginPath();c.arc(px,y-4,4.5,0,7);if(k<lv){c.fillStyle=lv>=3?'#ff4d6d':lv>=2?'#ffd166':'#ffb02e';c.fill();}else{c.strokeStyle='#4a3180';c.lineWidth=1.2;c.stroke();}}}
 else if(mech.id==='tiance'){const n=f.tianceN||0,full=n>=4||f.tianceCharge;c.font='900 10px '+FONT;c.fillStyle=full?'#ffd166':(n>0?'#ffe066':'#7d6ba3');
  c.fillText('玄甲军令 '+n+'/4'+(full?' · 冲锋就绪':' · 增伤'+n*4+'%'),left?bx:bx,y);
  for(let k=0;k<4;k++){const px=left?bx+118+k*12:bx-118-k*12;c.beginPath();c.arc(px,y-4,4.2,0,7);if(k<n||full){c.fillStyle=full?'#ffd166':'#ffb02e';c.fill();}else{c.strokeStyle='#4a3180';c.lineWidth=1.2;c.stroke();}}}
 else if(mech.id==='tiger'){c.font='900 10px '+FONT;c.fillStyle=f.mountT>0?'#ffd166':'#d8c8ff';c.fillText(f.mountT>0?('骑虎 · '+Math.ceil(f.mountT/60)+'s'):('虎意 · '+(f.tigerN||0)+'/3'),left?bx:bx,y);}
 else if(mech.id==='moon'){c.font='900 10px '+FONT;c.fillStyle=f.fullMoon?'#ffe07a':'#7d6ba3';c.fillText('满月箭 · '+(f.arrowN||0)+'/3',left?bx:bx,y);}
 else if(mech.id==='shield'){c.font='900 10px '+FONT;c.fillStyle=f.counterT>0?f.pal.fx:'#7d6ba3';c.fillText('盾反 · '+(f.counterT>0?'反击!':'待命'),left?bx:bx,y);}
 else if(mech.id==='bomb'){c.font='900 10px '+FONT;c.fillStyle=(f.bombs&&f.bombs.length)?f.pal.fx:'#7d6ba3';c.fillText('炸弹 · '+((f.bombs&&f.bombs.length)||0)+'/3',left?bx:bx,y);}
 else if(mech.id==='shura'){const n=(G.combo[f.id]&&G.combo[f.id].n)||0;c.font='900 10px '+FONT;c.fillStyle=f.shura?'#ff2d4d':'#b9a8d6';c.fillText('杀意 +'+Math.round(Math.min(.5,n*.03)*100)+'%'+(f.shura?' · 修罗':''),left?bx:bx,y);}
 else if(mech.id==='form'){const k=f.form==='kun';c.font='900 10px '+FONT;c.fillStyle=k?'#3fd0ff':'#d8fbff';c.fillText('化形 · '+(k?'鲲（减伤/吸血）':'鹏（加速/追踪）'),left?bx:bx,y);}
 else if(mech.id==='divine'){const tier=divTier(f);c.font='900 10px '+FONT;c.fillStyle=tier>0?'#ffd166':'#7d6ba3';c.fillText('神威 '+Math.round(f.divine||0)+'/300 · '+(tier?tier+'段':'未觉醒'),left?bx:bx,y);
  const bw=54,px=left?bx:bx-bw;c.fillStyle='rgba(8,4,16,.85)';c.fillRect(px,y+4,bw,4);c.fillStyle='#ffd166';c.fillRect(px,y+4,bw*clamp((f.divine||0)/300,0,1),4);y+=8;}
 else{c.font='900 10px '+FONT;c.fillStyle=f.pal.fx;c.fillText(mech.name+(mech.id==='polarity'?' · 磁轨':mech.id==='root'?' · 缠绕':mech.id==='verdict'?' · 罪印':''),left?bx:bx,y);}
 y+=16;}
const tags=mechTags(f);
tags.forEach((t,k)=>{c.font='900 11px '+FONT;c.fillStyle=t[1];c.fillText(t[0],left?bx:bx,y+k*14);});}
/* ================= 第二套对战 UI：卡通风（粗描边 / 亮色糖果色 / 漫画星星） ================= */
function cartoonTxt(c,txt,x,y,fill,size,align){c.font='900 '+size+'px '+FONT;c.textAlign=align||'center';c.lineJoin='round';c.strokeStyle='#1c1029';c.lineWidth=Math.max(3,size*.15);c.strokeText(txt,x,y);c.fillStyle=fill;c.fillText(txt,x,y);}
/* ================= 第二套对战 UI：卡通风（粗描边 / 亮色糖果色 / 漫画星星） ================= */
function cartoonTxt(c,txt,x,y,fill,size,align){c.font='900 '+size+'px '+FONT;c.textAlign=align||'center';c.lineJoin='round';c.strokeStyle='#1c1029';c.lineWidth=Math.max(3,size*.15);c.strokeText(txt,x,y);c.fillStyle=fill;c.fillText(txt,x,y);}
function drawCartoonHUD(c){const dark='#1c1029';
 /* —— 状态卡尺寸先算好，避免与能量条/连击框/队员点重叠 —— */
 let cardBottom=118;
 for(let i=0;i<2;i++){const f=G.f[i],left=i===0,bx=left?34:W-34-440,by=36,bw=440,bh=28,ratio=clamp(f.hp/f.maxHp,0,1),ghost=clamp(f.ghostHp/f.maxHp,0,1);
  /* 名字牌 + 段位徽章 */
  const nc=left?'#2ad4ff':'#ff4d88';rr(c,bx,8,236,24,12);c.fillStyle=nc;c.fill();c.lineWidth=3;c.strokeStyle=dark;c.stroke();
  c.font='900 14px '+FONT;c.textAlign='left';c.fillStyle='#1c1029';c.fillText((G.watch?(left?'AI·A':'AI·B'):(left?'P1':'P2'))+' · '+f.CH.name,bx+12,25);
  const tier=TIER_OF[f.char]||'brave',TI=TIER_INFO[tier];
  rr(c,bx+244,10,88,21,10);c.fillStyle=TI.col;c.fill();c.lineWidth=2.5;c.strokeStyle=dark;c.stroke();
  c.font='900 11px '+FONT;c.fillStyle='#1c1029';c.textAlign='center';c.fillText(TI.name,bx+288,25);
  /* 体力条 */
  rr(c,bx-4,by-4,bw+8,bh+8,18);c.fillStyle='#fff4dc';c.fill();c.lineWidth=4;c.strokeStyle=dark;c.stroke();
  const gx=left?bx:bx+bw*(1-ghost);if(ghost>0){rr(c,gx,by,Math.max(4,bw*ghost),bh,12);c.fillStyle='#ff9eb5';c.fill();}
  const hpCol=ratio>.5?(left?'#4ef06a':'#3ce8b8'):ratio>.25?'#ffc53d':'#ff5b4d';
  if(ratio>0){const rw=Math.max(10,bw*ratio),rx=left?bx:bx+bw-rw;rr(c,rx,by,rw,bh,12);c.fillStyle=hpCol;c.fill();
   rr(c,rx+3,by+3,Math.max(2,rw-6),8,5);c.fillStyle='rgba(255,255,255,.55)';c.fill();}
  cartoonTxt(c,Math.ceil(ratio*100)+'%',bx+bw/2,by+21,'#ffffff',16,'center');
  /* 斗气格（6 颗糖果豆） */
  for(let k=0;k<6;k++){const cx=left?bx+14+k*30:bx+bw-14-k*30,cy=by+bh+14;rr(c,cx-11,cy,22,9,4);c.fillStyle=f.drive>=100*(k+1)?'#ffb02e':'#4a3a66';c.fill();c.lineWidth=2;c.strokeStyle=dark;c.stroke();}
  /* 奥义条（能量胶囊，标签放进条内，不再与下方状态卡相撞） */
  const my=96,mw=260,mx=left?bx:bx+bw-mw;
  rr(c,mx-3,my-3,mw+6,20,10);c.fillStyle='#fff4dc';c.fill();c.lineWidth=3;c.strokeStyle=dark;c.stroke();
  const mr=clamp(f.meter/100,0,1);if(mr>0){rr(c,mx,my,Math.max(8,mw*mr),14,7);c.fillStyle=f.meterLock>0?'#9a8ab8':'#a855ff';c.fill();}
  cartoonTxt(c,'⚡'+(f.meterLock>0?('冷却 '+Math.ceil(f.meterLock/60)+'s'):(f.meter>=100?'超必杀 MAX!':'超必杀 '+Math.floor(f.meter)+'%')),mx+mw/2,my+11,f.meter>=100?'#fff2b0':'#ffffff',11,'center');
  /* —— 机制 + 状态独立卡片（自动高度，双列排布，超限折叠） —— */
  const ms=mechSummary(f),tags=mechTags(f),shown=tags.slice(0,8);
  if(ms||shown.length){
   const cardX=left?36:W-36-256,cardY=122,cardW=256,rows=Math.ceil(shown.length/2);
   const cardH=(ms?22:4)+(rows?rows*15+4:0)+6;
   rr(c,cardX,cardY,cardW,cardH,10);c.fillStyle='rgba(255,248,226,.94)';c.fill();c.lineWidth=2.5;c.strokeStyle=dark;c.stroke();
   let yy=cardY+15;
   if(ms){c.font='900 11px '+FONT;c.textAlign='left';c.fillStyle='#1c1029';c.fillText(ms.text,cardX+10,yy);
    if(ms.kind==='dots'){const n=ms.max||3;for(let k=0;k<n;k++){const px=cardX+cardW-14-(n-1-k)*14;c.beginPath();c.arc(px,yy-4,4.4,0,7);if(k<Math.floor(ms.val||0)){c.fillStyle=ms.colorOn||ms.color||f.pal.fx;c.fill();}else{c.strokeStyle='#4a3180';c.lineWidth=1.2;c.stroke();}if(k<Math.floor(ms.val||0)){c.lineWidth=1.6;c.strokeStyle=dark;c.stroke();}}}
    else if(ms.kind==='bar'){const bw2=60,bx2=cardX+cardW-bw2-10;c.fillStyle='#e6d6b8';c.fillRect(bx2,yy-9,bw2,6);c.fillStyle=ms.color||f.pal.fx;c.fillRect(bx2,yy-9,bw2*clamp((ms.val||0)/(ms.max||100),0,1),6);c.lineWidth=1;c.strokeStyle=dark;c.strokeRect(bx2,yy-9,bw2,6);}
    yy+=17;}
   for(let k=0;k<shown.length;k++){const r=Math.floor(k/2),col=k%2,tx=cardX+8+col*122,ty=cardY+(ms?30:14)+r*15;
    let lab=String(shown[k][0]);if(lab.length>12)lab=lab.slice(0,11)+'…';
    rr(c,tx,ty-10,118,13,6);c.fillStyle=shown[k][1];c.fill();c.lineWidth=1.5;c.strokeStyle=dark;c.stroke();
    c.font='900 9px '+FONT;c.textAlign='left';c.fillStyle='#1c1029';c.fillText(lab,tx+6,ty);}
   if(tags.length>8){c.font='900 9px '+FONT;c.fillStyle=dark;c.textAlign='right';c.fillText('+'+(tags.length-8),cardX+cardW-8,cardY+cardH-3);}
   cardBottom=Math.max(cardBottom,cardY+cardH);
  }
  /* 3v3 队员点：放在状态卡下方，不再被卡片遮住 */
  if(isTeamBattle())for(let k=0;k<3;k++){const px2=left?bx+10+k*18:bx+bw-10-k*18,py2=cardBottom+16;c.beginPath();c.arc(px2,py2,6,0,7);c.fillStyle=k<G.teamIdx[i]?'#6a5a88':f.pal.fx;c.fill();c.lineWidth=2;c.strokeStyle=dark;c.stroke();}
 }
 /* 中央漫画爆炸星计时器 */
 c.save();c.translate(640,50);c.beginPath();const spikes=12;
 for(let k=0;k<spikes*2;k++){const a=k*Math.PI/spikes,r=k%2?38:60;c.lineTo(Math.cos(a)*r,Math.sin(a)*r);}
 c.closePath();c.fillStyle=G.timer<=10?'#ff5b4d':'#ffd83b';c.fill();c.lineWidth=4;c.strokeStyle=dark;c.stroke();c.restore();
 let cv=String(Math.max(0,G.timer));if(G.training)cv='∞';else if(G.ta)cv=String(Math.ceil(G.ta.t/60));else if(G.surv)cv='W'+G.surv.wave;
 cartoonTxt(c,cv,640,61,'#1c1029',34,'center');
 rr(c,566,112,148,22,11);c.fillStyle='#fff4dc';c.fill();c.lineWidth=3;c.strokeStyle=dark;c.stroke();
 c.font='900 11px '+FONT;c.textAlign='center';c.fillStyle=dark;
 const fl=isTeamBattle()?'3v3 · 每小局 BO1':G.gauntlet?('闯关 '+(G.gauntlet.stage+1)+'/'+GAUNTLET.length):G.training?'修行道场':'三局两胜';
 c.fillText(fl,640,127);
 /* 连击漫画框：下移到状态卡下方，避免与状态文字重叠 */
 for(let i=0;i<2;i++){const cb=G.combo[i];if(cb.t>0&&cb.n>=2){const x=i===0?124:W-124;const alpha=Math.min(1,cb.t/20);
  c.save();c.globalAlpha=alpha;c.translate(x,300);c.rotate(i===0?-.12:.12);
  c.beginPath();for(let k=0;k<20;k++){const a=k*Math.PI/10,r=k%2?52:66;c.lineTo(Math.cos(a)*r,Math.sin(a)*r);}c.closePath();
  c.fillStyle='#ffd83b';c.fill();c.lineWidth=3.5;c.strokeStyle=dark;c.stroke();
  cartoonTxt(c,String(cb.n),0,12,G.f[i].pal.fx,44,'center');
  rr(c,-44,36,88,22,10);c.fillStyle='#ff4d88';c.fill();c.stroke();
  cartoonTxt(c,'HITS!',0,52,'#ffffff',13,'center');c.restore();}
 }
 if(G.mod.list.length){rr(c,330,686,620,24,12);c.fillStyle='rgba(28,16,41,.85)';c.fill();cartoonTxt(c,G.mod.list.map(m=>m.ic+m.name).join(' · '),640,703,'#ff97c1',13,'center');}
 if(G.watch)cartoonTxt(c,'👁 观战 · '+tourRoundName(G.watch.r),640,703,'#22e6ff',14,'center');
}
/* ================= 第三套对战 UI：赛博朋克 CYBERPUNK（霓虹描边 / 斜切面板 / 扫描线 / 数字故障感） ================= */
function cyberPanel(c,x,y,w,h,cut,fill,stroke,lw){c.beginPath();c.moveTo(x+cut,y);c.lineTo(x+w,y);c.lineTo(x+w,y+h-cut);c.lineTo(x+w-cut,y+h);c.lineTo(x,y+h);c.lineTo(x,y+cut);c.closePath();c.fillStyle=fill;c.fill();c.lineWidth=lw||1.6;c.strokeStyle=stroke;c.stroke();}
function cyberTxt(c,txt,x,y,color,size,align,glow){c.font='900 '+size+'px '+FONT;c.textAlign=align||'left';c.fillStyle=color;c.shadowColor=glow||color;c.shadowBlur=Math.max(4,size*.5);c.fillText(txt,x,y);c.shadowBlur=0;}
function drawCyberHUD(c){const C0='#00f0ff',C1='#ff2d95',C2='#ffe600',C3='#7a5cff';
 for(let i=0;i<2;i++){const f=G.f[i],left=i===0,bx=left?28:W-28-470,by=32,bw=470,bh=26,ratio=clamp(f.hp/f.maxHp,0,1),ghost=clamp(f.ghostHp/f.maxHp,0,1);
  const ac=left?C0:C1,ac2=left?C2:'#ff7a1f';
  /* 顶部霓虹主线 */
  c.save();c.globalCompositeOperation='lighter';
  c.globalAlpha=.5;c.strokeStyle=ac;c.lineWidth=1.2;c.beginPath();c.moveTo(bx,20);c.lineTo(bx+bw,20);c.stroke();
  c.globalAlpha=1;c.restore();
  /* 玩家代号 + 姓名 + 段位 */
  const tag=(G.watch?(left?'AI·A':'AI·B'):(left?'P1':'P2'));
  cyberTxt(c,tag+' // '+(left?'LINK-01':'LINK-02'),bx,15,ac,12,'left');
  const nm=f.CH.name+' · '+f.CH.en;cyberTxt(c,nm,bx+92,15,'#eaf6ff',13,'left','#2a6a8a');
  const tier=TIER_OF[f.char]||'brave',TI=TIER_INFO[tier];
  cyberPanel(c,bx+bw-76,3,76,15,4,'rgba(10,14,28,.9)',TI.col,1.4);c.font='900 10px '+FONT;c.textAlign='center';c.fillStyle=TI.col;c.fillText(TI.name,bx+bw-38,14);
  /* 体力槽：斜切底板 + 分段霓虹 + 故障条 */
  cyberPanel(c,bx-6,by-6,bw+12,bh+12,10,'rgba(6,8,18,.86)',ac,1.8);
  c.save();c.beginPath();c.rect(bx,by,bw,bh);c.clip();
  if(ghost>ratio){c.fillStyle='rgba(255,255,255,.45)';c.fillRect(left?bx+(bw*ratio):bx+bw*(1-ghost),by,bw*(ghost-ratio),bh);}
  const hpw=bw*ratio;
  if(hpw>0){const g=left?c.createLinearGradient(bx,0,bx+bw,0):c.createLinearGradient(bx+bw,0,bx,0);
   g.addColorStop(0,left?'#00f0ff':'#ff2d95');g.addColorStop(.55,left?'#3bffb0':'#ff7a1f');g.addColorStop(1,left?'#eaff6a':'#ffe600');
   c.fillStyle=g;c.fillRect(left?bx:bx+bw-hpw,by,hpw,bh);
   /* 霓虹高光与内部细线 */
   c.fillStyle='rgba(255,255,255,.28)';c.fillRect(left?bx:bx+bw-hpw,by+2,hpw,4);
   c.fillStyle='rgba(0,0,0,.28)';for(let y=by+bh-6;y<by+bh;y+=3)c.fillRect(bx,y,bw,1.5);
  }
  /* 分段刻度 */
  c.fillStyle='rgba(4,6,14,.78)';for(let k=1;k<24;k++){const tx=bx+bw*k/24;c.fillRect(tx,by,1.6,bh);}
  c.restore();
  /* 斜切高光小条 */
  c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.55;c.strokeStyle=ac;c.lineWidth=2;
  c.beginPath();c.moveTo(bx-2,by+bh+4);c.lineTo(bx+60,by+bh+4);c.stroke();c.restore();
  cyberTxt(c,Math.ceil(ratio*100)+'%',left?bx+10:bx+bw-10,by+19,'#ffffff',15,left?'left':'right',ac);
  cyberTxt(c,Math.max(0,Math.round(f.hp))+' / '+f.maxHp,left?bx+bw-10:bx+10,by+18,'rgba(210,240,255,.75)',10,left?'right':'left');
  /* 斗气：六格能量电容 */
  cyberTxt(c,'DRIVE',left?bx:bx+bw,by+bh+22,'rgba(140,180,220,.7)',9,left?'left':'right');
  for(let k=0;k<6;k++){const cw=52,gap=6,cx0=left?bx+46:bx+bw-46-cw-k*(cw+gap);
   const full=f.drive>=100*(k+1),part=clamp((f.drive-100*k)/100,0,1);
   cyberPanel(c,cx0,by+bh+12,cw,11,4,'rgba(8,12,24,.85)',full?(k%2?C2:C3):'rgba(110,140,180,.55)',1.2);
   if(part>0){c.fillStyle=full?(f.burnout?'#ff5b5b':(k%2?'#ffe600':'#a07bff')):'rgba(160,200,255,.5)';c.fillRect(cx0+2,by+bh+14,(cw-4)*part,7);}}
  /* 奥义：六边形能量核 + 细长槽 */
  const my=by+bh+34,mw=232,mx=left?bx:bx+bw-mw;
  cyberPanel(c,mx,my,mw,15,6,'rgba(8,10,22,.9)',f.meter>=100?C2:(f.meterLock>0?'#8a7aa8':C3),1.3);
  const mr=clamp(f.meter/100,0,1);
  if(mr>0){c.fillStyle=f.meterLock>0?'#6a5a8a':(left?'#c25bff':'#ff5bd0');c.fillRect(left?mx+2:mx+mw-2-mw*mr*(mw-4)/mw,my+2,(mw-4)*mr,11);
   c.fillStyle='rgba(255,255,255,.35)';c.fillRect(left?mx+2:mx+mw-2-(mw-4)*mr,my+2,(mw-4)*mr,3);}
  for(let k=1;k<10;k++){c.fillStyle='rgba(4,6,14,.7)';c.fillRect(mx+2+(mw-4)*k/10,my+2,1.2,11);}
  const sTxt=f.meterLock>0?('OVERDRIVE COOLDOWN '+Math.ceil(f.meterLock/60)+'s'):(f.meter>=100?'★ OVERDRIVE READY // P':'SUPER '+Math.floor(f.meter)+'%');
  cyberTxt(c,sTxt,left?mx+mw+8:mx-8,my+12,f.meter>=100?C2:'#cfe6ff',10,left?'left':'right');
  if(f.meter>=100){c.save();c.globalAlpha=.35+.3*Math.sin(G.frame*.25);cyberPanel(c,mx-3,my-3,mw+6,21,6,'rgba(255,230,0,0)','#ffe600',1.4);c.restore();}
  /* 机制 + 状态：独立霓虹终端卡片（与经典 gauge 解耦） */
  const ms=mechSummary(f),tags=mechTags(f),shown=tags.slice(0,8);
  if(ms||shown.length){
   const cardX=left?30:W-30-292,cardY=132,cardW=292,rows=Math.ceil(shown.length/2);
   const cardH=(ms?24:4)+(rows?rows*16+4:0)+8;
   cyberPanel(c,cardX,cardY,cardW,cardH,9,'rgba(6,10,22,.86)',ac,1.4);
   /* 顶角扫描装饰 */
   c.fillStyle=ac;c.globalAlpha=.8;c.fillRect(cardX+9,cardY,34,2);c.fillRect(cardX+cardW-44,cardY+cardH-2,34,2);c.globalAlpha=1;
   let yy=cardY+17;
   if(ms){cyberTxt(c,'SYS//',cardX+10,yy,ac,9,'left');cyberTxt(c,ms.text,cardX+42,yy,'#eafaff',11,'left',ac);
    if(ms.kind==='dots'){const n=ms.max||3;for(let k=0;k<n;k++){const px=cardX+cardW-14-(n-1-k)*13;c.save();c.translate(px,yy-4);c.rotate(Math.PI/4);if(k<Math.floor(ms.val||0)){c.fillStyle=ms.colorOn||ms.color||ac;c.shadowColor=c.fillStyle;c.shadowBlur=8;c.fillRect(-4.2,-4.2,8.4,8.4);c.shadowBlur=0;}else{c.strokeStyle='rgba(120,160,200,.6)';c.lineWidth=1.2;c.strokeRect(-4.2,-4.2,8.4,8.4);}c.restore();}}
    else if(ms.kind==='bar'){const bw2=64,bx2=cardX+cardW-bw2-10;cyberPanel(c,bx2-1,yy-10,bw2+2,8,2,'rgba(8,12,24,.9)','rgba(120,160,200,.5)',1);c.fillStyle=ms.color||ac;c.fillRect(bx2+1,yy-9,(bw2-2)*clamp((ms.val||0)/(ms.max||100),0,1),5);}
    yy+=18;}
   for(let k=0;k<shown.length;k++){const r=Math.floor(k/2),col=k%2,tx=cardX+8+col*140,ty=cardY+(ms?32:16)+r*16;
    let lab=String(shown[k][0]);if(lab.length>16)lab=lab.slice(0,15)+'…';
    c.fillStyle=shown[k][1];c.globalAlpha=.9;c.fillRect(tx,ty-9,3,10);c.globalAlpha=1;
    cyberTxt(c,lab,tx+8,ty,shown[k][1],10,'left',shown[k][1]);}
   if(tags.length>8)cyberTxt(c,'+'+(tags.length-8),cardX+cardW-10,cardY+cardH-4,ac,9,'right');
  }
  /* 3v3 队员菱形 */
  if(isTeamBattle())for(let k=0;k<3;k++){const px2=left?bx+10+k*18:bx+bw-10-k*18,py2=190;c.save();c.translate(px2,py2);c.rotate(Math.PI/4);c.fillStyle=k<G.teamIdx[i]?'#3a4666':ac;c.fillRect(-5,-5,10,10);c.strokeStyle=ac;c.lineWidth=1;c.strokeRect(-5,-5,10,10);c.restore();}
 }
 /* 中央：霓虹六边形计时核 */
 c.save();c.translate(640,46);
 c.beginPath();for(let k=0;k<6;k++){const a=k*Math.PI/3-Math.PI/6,r=58;const px=Math.cos(a)*r*1.06,py=Math.sin(a)*r*.86;k?c.lineTo(px,py):c.moveTo(px,py);}c.closePath();
 c.fillStyle='rgba(6,8,20,.9)';c.fill();c.lineWidth=2.2;c.strokeStyle=G.timer<=10?C1:C0;c.shadowColor=c.strokeStyle;c.shadowBlur=14;c.stroke();c.shadowBlur=0;
 c.lineWidth=1;c.strokeStyle='rgba(255,255,255,.25)';c.beginPath();for(let k=0;k<6;k++){const a=k*Math.PI/3,r=46;const px=Math.cos(a)*r*1.06,py=Math.sin(a)*r*.86;k?c.lineTo(px,py):c.moveTo(px,py);}c.closePath();c.stroke();
 c.restore();
 let cv=String(Math.max(0,G.timer)),cc=G.timer<=10?(G.frame%20<10?C1:C2):'#f2fbff';
 if(G.training){cv='∞';cc=C0;}else if(G.ta){const s2=Math.ceil(G.ta.t/60);cv=String(s2);cc=s2<=10?C1:C2;}else if(G.surv){cv='W'+G.surv.wave;cc=C0;}
 c.save();c.globalAlpha=.35;cyberTxt(c,cv,643,60,C1,38,'center');c.restore();
 cyberTxt(c,cv,640,58,cc,36,'center',cc);
 const sub=G.training?'TRAINING':G.ta?('TIME · KILLS '+G.ta.kills):G.surv?'WAVE':G.gauntlet?('GAUNTLET '+(G.gauntlet.stage+1)+'/'+GAUNTLET.length):isTeamBattle()?'3v3 · BO1':'ROUND '+G.round;
 cyberPanel(c,586,92,108,19,6,'rgba(6,8,20,.88)',C0,1.2);c.font='900 10px '+FONT;c.textAlign='center';c.fillStyle=C0;c.fillText(sub,640,105);
 /* 连击：斜切霓虹条 */
 for(let i=0;i<2;i++){const cb=G.combo[i];if(cb.t>0&&cb.n>=2){const f=G.f[i],left=i===0,alpha=Math.min(1,cb.t/22),ac=left?C0:C1;
  c.save();c.globalAlpha=alpha;const px=left?52:W-52-176,py=310;
  cyberPanel(c,px,py,176,62,10,'rgba(6,8,20,.86)',ac,1.8);
  c.fillStyle=ac;c.globalAlpha=alpha*.28;c.fillRect(px+10,py+8,4,46);c.globalAlpha=alpha;
  cyberTxt(c,String(cb.n),px+22,py+46,ac,40,'left',ac);cyberTxt(c,'HITS',px+108,py+30,'#f2fbff',15,'left',ac);cyberTxt(c,'COMBO',px+108,py+44,'rgba(160,220,255,.8)',9,'left');
  if(cb.dmg>0)cyberTxt(c,cb.dmg+' DMG',px+108,py+56,C2,10,'left');
  if(cb.counter)cyberTxt(c,'COUNTER!',px+8,py-6,C2,12,'left');
  c.restore();}}
 if(G.mod.list.length){cyberPanel(c,330,682,620,28,8,'rgba(6,8,20,.88)',C1,1.4);cyberTxt(c,'MUTATION // '+G.mod.list.map(m=>m.name).join(' · '),640,700,'#ff9bd0',13,'center',C1);}
 if(G.watch)cyberTxt(c,'SPECTATE // '+tourRoundName(G.watch.r),640,700,C0,13,'center',C0);
}
function drawHUD(c){if(G.cr7Ult){drawCr7Ult(c);return;}if(G.cinema&&G.cinema.type==='super'&&(G.cinema.arch==='cr7'||G.cinema.arch==='wenlei'))return;if(CFG.hudSkin===2){drawCartoonHUD(c);return;}if(CFG.hudSkin===3){drawCyberHUD(c);return;}c.textBaseline='alphabetic';
for(let i=0;i<2;i++){const f=G.f[i];c.save();if(i===1){c.translate(W,0);c.scale(-1,1);}
const bx=42,by=30,bw=460,bh=24;
c.fillStyle='rgba(8,4,16,.85)';skewRect(c,bx-3,by-3,bw+6,bh+6,12);c.fill();
c.strokeStyle=f.CH.boss?'#8a5a10':'#4a3180';c.lineWidth=1.5;skewRect(c,bx-3,by-3,bw+6,bh+6,12);c.stroke();
const ratio=clamp(f.hp/f.maxHp,0,1),ghost=clamp(f.ghostHp/f.maxHp,0,1);
if(ghost>ratio){c.fillStyle='rgba(255,235,220,.85)';skewRect(c,bx,by,bw*ghost,bh,12);c.fill();}
c.fillStyle=f.CH.boss?'#ffd166':ratio>.35?'#c8ff5e':'#ff5a3b';
if(ratio>0){skewRect(c,bx,by,Math.max(6,bw*ratio),bh,12);c.fill();}
c.fillStyle='rgba(255,255,255,.25)';skewRect(c,bx,by,bw*ratio,7,12);c.fill();
if(ratio>0&&ratio<.25){c.globalAlpha=.3+.3*Math.sin(G.frame*.3);c.fillStyle='#ff3b3b';skewRect(c,bx,by,Math.max(6,bw*ratio),bh,12);c.fill();c.globalAlpha=1;}
const dy=62;
if(f.burnout){const fl2=.55+.45*Math.sin(G.frame*.3);c.globalAlpha=fl2;
c.strokeStyle='rgba(255,59,59,'+(.4+.3*fl2)+')';c.lineWidth=1;for(let k=0;k<6;k++)c.strokeRect(bx+k*74,dy,70,9);c.globalAlpha=1;}
else{for(let k=0;k<6;k++){const cell=clamp((f.drive-100*k)/100,0,1);c.fillStyle='rgba(8,4,16,.85)';c.fillRect(bx+k*74,dy,70,9);
c.strokeStyle='#3a2566';c.lineWidth=1;c.strokeRect(bx+k*74,dy,70,9);if(cell>0){c.fillStyle=f.pal.trim;c.fillRect(bx+k*74+1,dy+1,68*cell,7);}}}
 for(let k=0;k<((G.gauntlet||isTeamBattle())?0:2);k++){const px2=524+k*22,py2=66;c.save();c.translate(px2,py2);c.rotate(Math.PI/4);
if(G.wins[i]>k){c.fillStyle='#ffd166';c.fillRect(-6,-6,12,12);}else{c.strokeStyle='#4a3180';c.lineWidth=1.5;c.strokeRect(-6,-6,12,12);}c.restore();}
if(isTeamBattle())for(let k=0;k<3;k++){const px2=524+k*20,py2=88;c.beginPath();c.arc(px2,py2,5,0,7);
if(k<G.teamIdx[i]){c.fillStyle='#3a2566';c.fill();}else if(k===G.teamIdx[i]){c.fillStyle=f.pal.fx;c.fill();}else{c.strokeStyle='#4a3180';c.lineWidth=1.5;c.stroke();}}
const my=676,mw=300;c.fillStyle='rgba(8,4,16,.85)';rr(c,bx-2,my-2,mw+4,17,4);c.fill();c.strokeStyle='#4a3180';c.lineWidth=1;rr(c,bx-2,my-2,mw+4,17,4);c.stroke();
const mr=f.meter/100;if(mr>0){c.fillStyle=f.meterLock>0?'#6a5a8a':(i===0?'#ff5a9e':'#4fd8ff');rr(c,bx,my,mw*mr,13,3);c.fill();}
c.strokeStyle='rgba(10,5,20,.6)';for(let k=1;k<4;k++){c.beginPath();c.moveTo(bx+mw*k/4,my);c.lineTo(bx+mw*k/4,my+13);c.stroke();}
if(f.meterLock>0){c.fillStyle='rgba(255,59,59,.22)';rr(c,bx,my,mw*(f.meterLock/540),13,3);c.fill();}
c.restore();
c.font='900 16px '+FONT;c.textAlign=i===0?'left':'right';const nx2=i===0?44:W-44;
c.fillStyle=i===0?'#22e6ff':'#ff2d78';c.fillText(G.watch?(i===0?'AI·A':'AI·B'):(i===0?'P1':'P2'),nx2,84);
 c.fillStyle=f.CH.boss?'#ffd166':'#f5e9dc';
 const nm=f.CH.name+' '+f.CH.en;c.fillText(nm,nx2+(i===0?44:-44),84);
 const tier=TIER_OF[f.char]||'brave',TI=TIER_INFO[tier],tw=c.measureText(nm).width,bw2=TI.name.length*11+10;
 const bx3=i===0?nx2+44+tw+8:nx2-44-tw-8-bw2;
 c.fillStyle=TI.col;rr(c,bx3,72,bw2,14,3);c.fill();
 c.font='900 10px '+FONT;c.fillStyle='#12101c';c.textAlign='center';c.fillText(TI.name,bx3+bw2/2,83);
 c.textAlign=i===0?'left':'right';c.font='900 16px '+FONT;
drawMechGauge(c,f,i);
c.textAlign=i===0?'left':'right';
c.font='900 11px '+FONT;c.fillStyle='#7d6ba3';c.fillText('奥义 SUPER',i===0?44:W-44,668);
const sx=i===0?352:W-352;
if(f.meterLock>0){c.fillStyle='#ff8a8a';c.font='900 12px '+FONT;c.fillText('冷却 '+Math.ceil(f.meterLock/60)+'s',sx,688);}
else if(f.meter>=100){c.globalAlpha=.6+.4*Math.sin(G.frame*.25);c.fillStyle='#ffd166';c.font='900 14px '+FONT;c.fillText('READY!',sx,688);c.globalAlpha=1;}
else{c.fillStyle='#b9a8d6';c.font='900 12px '+FONT;c.fillText(Math.floor(f.meter)+'%',sx,688);}}
c.fillStyle='rgba(8,4,16,.9)';c.beginPath();c.moveTo(585,20);c.lineTo(695,20);c.lineTo(683,72);c.lineTo(597,72);c.closePath();c.fill();
c.strokeStyle=G.timer<=10?'#ff3b3b':'#4a3180';c.lineWidth=2;c.stroke();
c.font='900 40px '+FONT;c.textAlign='center';
let centerVal=String(Math.max(0,G.timer)),centerCol=G.timer<=10?(G.frame%20<10?'#ff3b3b':'#ffd166'):'#f5e9dc';
if(G.training){centerVal='∞';centerCol='#22e6ff';}
else if(G.ta){const s=Math.ceil(G.ta.t/60);centerVal=String(s);centerCol=s<=10?(G.frame%20<10?'#ff3b3b':'#ffd166'):'#3bff9e';}
else if(G.surv){centerVal=String(G.surv.wave);centerCol='#22e6ff';}
c.fillStyle=centerCol;c.fillText(centerVal,640,60);
c.font='900 11px '+FONT;c.fillStyle='#7d6ba3';
if(G.training)c.fillText('修行道场',640,86);
else if(G.ta)c.fillText('剩余秒数 · 击败 '+G.ta.kills,640,86);
 else if(G.surv)c.fillText('WAVE 波数',640,86);
 else if(G.gauntlet)c.fillText('单局定胜负',640,86);
 else if(isTeamBattle())c.fillText('3v3 · 每小局 BO1',640,86);
 else c.fillText('三局两胜',640,86);
 if(G.gauntlet){c.font='900 13px '+FONT;c.fillStyle='#ffd166';c.fillText('闯关 '+(G.gauntlet.stage+1)+'/'+GAUNTLET.length,640,102);}
if(G.mod.list.length){c.font='900 13px '+FONT;c.fillStyle='#ff2d78';c.fillText(G.mod.list.map(m=>m.ic+' '+m.name).join('   '),640,104);
c.font='700 10px '+FONT;c.fillStyle='rgba(185,168,214,.75)';c.fillText(G.mod.list.map(m=>m.desc).join(' ｜ '),640,120);}
if(G.watch){c.font='900 13px '+FONT;c.fillStyle='#22e6ff';c.fillText('👁 观战 · '+tourRoundName(G.watch.r),640,102);}
for(let i=0;i<2;i++){const cb=G.combo[i];if(cb.t>0&&cb.n>=2){const alpha=Math.min(1,cb.t/25),x=i===0?110:W-110,f=G.f[i];
c.globalAlpha=alpha;c.textAlign='center';
if(cb.counter){c.font='900 20px '+FONT;c.fillStyle='#ffd166';c.fillText('COUNTER!',x,150);}
 c.font='900 62px '+FONT;c.fillStyle=f.pal.fx;c.shadowColor=f.pal.fx;c.shadowBlur=14;c.fillText(String(cb.n),x,204);c.shadowBlur=0;
 const rk=cb.n>=30?'SS':cb.n>=20?'S':cb.n>=14?'A':cb.n>=9?'B':cb.n>=5?'C':'D';
 const rc={D:'#8fa3c8',C:'#3bff9e',B:'#22e6ff',A:'#c77dff',S:'#ffd166',SS:'#ff4d6d'}[rk];
 c.font='900 30px '+FONT;c.fillStyle=rc;c.shadowColor=rc;c.shadowBlur=10;c.fillText(rk,x+(i===0?62:-62),200);c.shadowBlur=0;
 c.font='900 16px '+FONT;c.fillStyle='#f5e9dc';c.fillText('HITS 连击',x,226);
if(cb.dmg>0){c.font='900 13px '+FONT;c.fillStyle='#ffb02e';c.fillText(cb.dmg+' DMG',x,244);}
c.globalAlpha=1;}}
c.font='700 12px '+FONT;c.textAlign='center';c.fillStyle='rgba(185,168,214,.4)';
c.fillText(G.watch?'Enter 跳过 · 空格 暂停':'空格 暂停 · 后方向轻点 = 精准防御 · 后+K 架招 · 双击前方向按住 = 奔跑',W/2,708);}
function drawAnnounce(c){for(const a of G.announce){const p=a.t/a.dur,alpha=p>.78?(1-p)/.22:1,sc=a.t<8?lerp(2.2,1,ease(a.t/8)):1;
c.save();c.translate(W/2,310);c.scale(sc,sc);c.globalAlpha=alpha;c.textAlign='center';c.font='900 '+a.size+'px '+FONT;
if(a.size>=120){c.fillStyle='rgba(255,45,120,.55)';c.fillText(a.text,-5,2);c.fillStyle='rgba(34,230,255,.55)';c.fillText(a.text,5,-2);}
if(CFG.hudSkin===2){c.lineJoin='round';c.strokeStyle='#1c1029';c.lineWidth=Math.max(6,a.size*.1);c.strokeText(a.text,0,0);}else if(CFG.hudSkin===3){c.lineJoin='miter';c.strokeStyle='rgba(0,240,255,.75)';c.lineWidth=Math.max(2,a.size*.04);c.strokeText(a.text,0,0);}c.fillStyle='#fff';c.shadowColor=a.color;c.shadowBlur=26;c.fillText(a.text,0,0);c.shadowBlur=0;
c.fillStyle=a.color;c.globalAlpha=alpha*.9;c.font='900 '+Math.round(a.size*.28)+'px '+FONT;if(a.sub)c.fillText(a.sub,0,a.size*.42);c.restore();}}
function render(now){const c=ctx;c.setTransform(G.px,0,0,G.px,0,0);c.clearRect(0,0,W,H);
const hc=hudCtx;hc.setTransform(G.px,0,0,G.px,0,0);hc.clearRect(0,0,W,H);
updateCam();drawBG(c,now);c.save();worldTransform(c);G.renderShakeX=_wtShakeX;G.renderShakeY=_wtShakeY;c.drawImage(floorC,0,GROUND);drawReflections(c);drawShadows(c);drawMarks(c);
 if(G.f.length===2){const order=G.f[0].y<0?[G.f[1],G.f[0]]:[G.f[0],G.f[1]];drawFighterScene(c,order[0],GROUND);drawFighterScene(c,order[1],GROUND);}
 drawConstructs(c);drawProjectiles(c);drawParticles(c);drawAmb(c);c.restore();drawScreenFX(c,now);
if(G.screen==='fight'&&!G.demo)drawHUD(hc);drawAnnounce(hc);
 if(G.screen==='select')renderPortrait($('pvCanvas'),SEL.cursor,'idle',1.25,196,150);
if(G.screen==='vs'){renderPortrait($('vsCanvas0'),G.f[0].char,'intro',2.05,420,180);renderPortrait($('vsCanvas1'),G.f[1].char,'intro',2.05,420,180,true);}
if(G.screen==='victory')renderPortrait($('vCanvas'),G.victoryChar||0,'win',1.7,318,140);
 if(G.screen==='title')renderTitleDemo(now);
 if(typeof gl3dRender==='function')gl3dRender(now);}
const TD_LIST=[36,37,29,10,11,23,27,28,0,24,35,41];
let titleBgCache=null,TD_CR7=-1;
function buildTitleBackdrop(){
 const cv=mkCanvas(1280,720),c=cv.getContext('2d');
 const g=c.createLinearGradient(0,0,1280,720);g.addColorStop(0,'#050a15');g.addColorStop(.42,'#081426');g.addColorStop(.76,'#061019');g.addColorStop(1,'#03070e');
 c.fillStyle=g;c.fillRect(0,0,1280,720);
 // 斜切光幕
 c.save();c.globalCompositeOperation='lighter';
 let dg=c.createLinearGradient(300,0,790,660);dg.addColorStop(0,'rgba(95,205,224,.1)');dg.addColorStop(.45,'rgba(47,104,132,.035)');dg.addColorStop(1,'rgba(0,0,0,0)');
 c.fillStyle=dg;c.beginPath();c.moveTo(238,0);c.lineTo(716,0);c.lineTo(893,720);c.lineTo(295,720);c.closePath();c.fill();
 dg=c.createLinearGradient(420,180,650,620);dg.addColorStop(0,'rgba(255,196,91,.16)');dg.addColorStop(.52,'rgba(255,139,59,.055)');dg.addColorStop(1,'rgba(0,0,0,0)');
 c.fillStyle=dg;c.beginPath();c.moveTo(590,0);c.lineTo(749,0);c.lineTo(646,720);c.lineTo(381,720);c.closePath();c.fill();
 c.restore();
 // 右侧半调网点，让金色与青色之间产生印刷品质感
 for(let gy=0;gy<24;gy++)for(let gx=0;gx<64;gx++){
  const x=317+gx*12.4,y=gy*12.4+4,edge=Math.max(0,1-Math.abs(gx-27)/31-Math.abs(gy-5)/23);
  if(edge<=0)continue;c.globalAlpha=edge*.16;c.fillStyle=gx%7===0?'#ffd166':'#9bb5cf';c.beginPath();c.arc(x,y,.75+edge*1.25,0,Math.PI*2);c.fill();
 }
 c.globalAlpha=1;
 // 巨大的背景字，压住中间秀场的重心
 c.save();c.font='900 206px "Arial Black",sans-serif';c.textAlign='center';c.lineWidth=1.3;c.strokeStyle='rgba(255,255,255,.05)';c.strokeText('FURY',533,308);c.restore();
 // 球场地面 / 透视草纹
 const fl=c.createLinearGradient(0,455,0,720);fl.addColorStop(0,'rgba(9,30,36,0)');fl.addColorStop(.2,'rgba(10,32,39,.76)');fl.addColorStop(1,'rgba(3,9,15,.97)');
 c.fillStyle=fl;c.fillRect(0,453,1280,267);
 c.save();c.beginPath();c.rect(0,458,1280,262);c.clip();
 const hx=498,hy=649;
 for(let k=-16;k<=16;k++){
  c.strokeStyle='rgba(87,226,197,'+(k%3===0?.1:.045)+')';c.lineWidth=k%3===0?1.3:.8;
  c.beginPath();c.moveTo(hx,448);c.lineTo(hx+k*92,730);c.stroke();
 }
 for(let i=0;i<7;i++){
  const rx=92+i*64,ry=15+i*12.5;
  c.strokeStyle='rgba(255,209,102,'+(.11-i*.012)+')';c.lineWidth=1.1;c.setLineDash(i%2?[4,8]:[]);
  c.beginPath();c.ellipse(hx,hy,rx,ry,0,0,Math.PI*2);c.stroke();
 }
 c.setLineDash([]);c.restore();
 // 场地两侧暗角压边
 const vg=c.createRadialGradient(510,430,230,510,430,735);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(.72,'rgba(2,5,11,.26)');vg.addColorStop(1,'rgba(2,5,10,.72)');c.fillStyle=vg;c.fillRect(0,0,1280,720);
 // 四角极细刻度，像战术板的一角
 c.strokeStyle='rgba(255,255,255,.08)';c.lineWidth=1;
 for(const [ox,oy,sx,sy] of [[12,70,1,1],[1268,70,-1,1],[12,648,1,-1],[1268,648,-1,-1]]){c.beginPath();c.moveTo(ox+14*sx,oy);c.lineTo(ox,oy);c.lineTo(ox,oy+14*sy);c.stroke();}
 return cv;
}
function renderTitleDemo(now){
 const cv=$('titleFx');if(!cv||typeof cv.getContext!=='function')return;const c=cv.getContext('2d');if(!c)return;
 const W2=1280,H2=720;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,W2,H2);
 if(TD_CR7<0)TD_CR7=CHARS.findIndex(x=>x.weapon==='football');if(TD_CR7<0)return;
 if(!titleBgCache)titleBgCache=buildTitleBackdrop();c.drawImage(titleBgCache,0,0);
 const t=now*.001,hx=498,hy=649,ph=t%9.4,fx=CHARS[TD_CR7].pal.fx,fx2=CHARS[TD_CR7].pal.fx2;
 // 背后巨大的动态暖光 + 球门探照灯
 c.save();c.globalCompositeOperation='lighter';
 const bg=c.createRadialGradient(hx+4,hy-138,12,hx+4,hy-138,275);bg.addColorStop(0,'rgba(255,223,143,.38)');bg.addColorStop(.36,'rgba(255,171,70,.16)');bg.addColorStop(.7,'rgba(38,170,126,.075)');bg.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=bg;c.fillRect(238,248,520,470);
 const beam=c.createLinearGradient(0,86,0,656);beam.addColorStop(0,'rgba(255,222,152,.0)');beam.addColorStop(.16,'rgba(255,214,130,.085)');beam.addColorStop(.72,'rgba(255,182,85,.035)');beam.addColorStop(1,'rgba(0,0,0,0)');
 c.fillStyle=beam;c.beginPath();c.moveTo(hx-20,76);c.lineTo(hx+38,76);c.lineTo(hx+142,656);c.lineTo(hx-116,656);c.closePath();c.fill();
 // 缓缓旋转的战术弧线
 for(let k=0;k<3;k++){c.save();c.translate(hx+3,hy-142);c.rotate(Math.sin(t*.17+k)*.05+k*.03);c.globalAlpha=.34;c.strokeStyle=k===1?fx2:fx;c.lineWidth=1.3;c.setLineDash(k===1?[3,10]:[42,14,7,18]);c.lineDashOffset=-t*(k?13:-9);
  c.beginPath();c.ellipse(0,0,116+k*27,218+k*17,0,Math.PI*(-.94+k*.1),Math.PI*(.12+k*.1));c.stroke();c.restore();}
 c.setLineDash([]);
 // 脚下的星盘 / 定位环
 const spin=t*.28;
 for(let k=0;k<4;k++){const rx=98+k*19+Math.sin(t*.55+k)*2,ry=21+k*4.3;c.globalAlpha=.34-k*.05;c.strokeStyle=k%2?fx:fx2;c.lineWidth=k===0?2.6:1.4;
  c.beginPath();c.ellipse(hx,hy,rx,ry,0,k===1?spin:0,k===1?spin+Math.PI*2:Math.PI*2);c.stroke();}
 for(let k=0;k<10;k++){const a=spin*.7+k*Math.PI*.2;c.globalAlpha=.45+.28*Math.sin(t*1.6+k);c.fillStyle=k%2?fx:fx2;c.beginPath();c.arc(hx+Math.cos(a)*(136+Math.sin(k)*8),hy+Math.sin(a)*29,1.5+(k%3)*.55,0,Math.PI*2);c.fill();}
 c.restore();
 // 背景漂浮的星屑与迷你足球
 c.save();c.globalCompositeOperation='lighter';
 for(let i=0;i<28;i++){const p=((t*.025+i*.137)%1),x=354+((i*97)%294)+Math.sin(t*.33+i)*11,y=644-p*530,a=Math.sin(p*Math.PI);if(a<=0)continue;c.globalAlpha=a*.5;c.fillStyle=i%4===0?'#ffd166':i%4===1?'#6ce7d2':'#f7fbff';c.beginPath();c.arc(x,y,1+(i%3)*.55,0,Math.PI*2);c.fill();}
 for(let i=0;i<4;i++){const x=367+((i*73+t*19)%210),y=442+((t*31+i*93)%178);c.globalAlpha=.17;cr7DrawBall(c,x,y,5.2+(i%2)*2,t*.35+i);}
 c.restore();
 // 落在地面的柔影
 const sh=c.createRadialGradient(hx,hy+1,4,hx,hy+1,112);sh.addColorStop(0,'rgba(0,0,0,.72)');sh.addColorStop(.48,'rgba(0,0,0,.38)');sh.addColorStop(1,'rgba(0,0,0,0)');c.save();c.translate(hx,hy+3);c.scale(1,.24);c.fillStyle=sh;c.beginPath();c.arc(0,0,112,0,Math.PI*2);c.fill();c.restore();
 // 球王本体：待机呼吸 / 定时起脚抽射
 const fake={x:hx,y:0,facing:1,char:TD_CR7,CH:CHARS[TD_CR7],pal:skinPal(CHARS[TD_CR7].pal,TD_CR7,skinIdx(TD_CR7)),animT:Math.floor(t*60)+17,state:'idle',move:null,stun:0,stunType:'',ctrl:EMPTY,flashT:0,burnout:false,meter:100,invuln:0,downPending:false,hitLevel:'mid',blockLow:false,stateT:0,vy:0,vx:0,frozen:0,pscale:2.27,ink:0,mirror:0,rootT:0,rootN:0,verdict:0,magT:0,route:[],guarding:false,guardFlash:0,echo:null,turret:null,tide:'flood',tideT:0,roll:0,sand:0,rewound:false,timeStopT:0,burnT:0,burnN:0,mountT:0,wineLv:0,tigerN:0,crSiu:0,siu:null,spinRot:0,cr7Ult:0};
 if(ph>5.36&&ph<6.46){fake.state='attack';fake.move={pose:'kick',startup:7,active:8,recovery:16,total:31,box:null,crouch:false,air:false,chain:0};fake.moveT=(ph-5.36)*60;}
 c.save();drawFighter(c,fake,hy,false);c.restore();
 // 起脚后的弧线球与小拖尾
 if(ph>5.43&&ph<7.05){const u=clamp((ph-5.43)/1.46,0,1),easeU=Math.sin(u*Math.PI);const bx=hx+78+u*102,by=hy-38-easeU*146;
  c.save();c.globalCompositeOperation='lighter';
  for(let k=1;k<=8;k++){const uu=Math.max(0,u-k*.035),px=hx+78+uu*102,py=hy-38-Math.sin(uu*Math.PI)*146;c.globalAlpha=easeU*(1-k/10)*.55;c.strokeStyle=k%2?fx:fx2;c.lineWidth=6*(1-k/10);c.lineCap='round';c.beginPath();c.arc(px,py,18,Math.PI*.65,Math.PI*1.45);c.stroke();}
  c.globalAlpha=easeU*.8;const gr=c.createRadialGradient(bx,by,1,bx,by,54);gr.addColorStop(0,'rgba(255,241,185,.82)');gr.addColorStop(.4,'rgba(255,187,78,.32)');gr.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=gr;c.fillRect(bx-56,by-56,112,112);c.restore();
  c.save();c.globalAlpha=Math.min(1,easeU*2.2);cr7DrawBall(c,bx,by,15.5+u*3.5,fake.animT*.22);c.restore();
 }
 // 飞溅的星屑收尾：全部留在中间秀场，不打扰两侧菜单
 c.save();c.globalCompositeOperation='lighter';for(let i=0;i<10;i++){const a=i*.628+t*.14,rr=108+Math.sin(t*1.1+i)*14;c.globalAlpha=.22+.16*Math.sin(t*1.7+i*1.8);c.fillStyle=i%2?fx2:fx;c.beginPath();c.arc(hx+Math.cos(a)*rr*.86,hy-16+Math.sin(a)*24,1.2+(i%2)*.8,0,Math.PI*2);c.fill();}c.restore();
}
function renderPortrait(cnv,charId,pose,sc,gy,cx,flip){const pc=cnv.getContext('2d'),lw=cnv.width/2,lh=cnv.height/2;
pc.setTransform(2,0,0,2,0,0);pc.clearRect(0,0,lw,lh);const pal=skinPal(CHARS[charId].pal,charId,skinIdx(charId));
const g=pc.createRadialGradient(lw/2,gy-90,20,lw/2,gy-90,220);g.addColorStop(0,pal.vest2+'66');g.addColorStop(1,'rgba(8,4,16,0)');pc.fillStyle=g;pc.fillRect(0,0,lw,lh);
pc.fillStyle='rgba(0,0,0,.4)';pc.beginPath();pc.ellipse(cx,gy+6,55,6.5,0,0,7);pc.fill();
pc.strokeStyle=pal.trim+'55';pc.lineWidth=2;pc.beginPath();pc.moveTo(10,gy+4);pc.lineTo(lw-10,gy+4);pc.stroke();
 const fake={_glPreview:true,x:cx,y:0,facing:flip?-1:1,char:charId,CH:CHARS[charId],pal,animT:G.frame,state:pose,move:null,stun:0,stunType:'',ctrl:EMPTY,flashT:0,burnout:false,meter:100,invuln:0,downPending:false,hitLevel:'mid',blockLow:false,stateT:0,vy:0,vx:0,frozen:0,pscale:sc,ink:0,mirror:3,rootT:0,rootN:0,verdict:0,magT:0,route:[],guarding:false,guardFlash:0,echo:null,turret:null,tide:'flood',tideT:0,roll:0,sand:0,rewound:false,timeStopT:0,burnT:0,burnN:0};
drawFighterScene(pc,fake,gy);}
const tileCtx=[];let tileTick=0;
function renderTiles(){if(++tileTick%3!==0)return;
for(let i=0;i<NC;i++){const tc=tileCtx[i];if(!tc)continue;tc.setTransform(2,0,0,2,0,0);tc.clearRect(0,0,80,80);
const pal=skinPal(CHARS[i].pal,i,skinIdx(i));const g=tc.createRadialGradient(40,46,4,40,46,46);g.addColorStop(0,pal.vest2+'88');g.addColorStop(1,'rgba(0,0,0,0)');tc.fillStyle=g;tc.fillRect(0,0,80,80);
const fake={x:40,y:0,facing:1,char:i,CH:CHARS[i],pal,animT:G.frame+i*13,state:'idle',move:null,stun:0,stunType:'',ctrl:EMPTY,flashT:0,burnout:false,meter:0,invuln:0,downPending:false,hitLevel:'mid',blockLow:false,stateT:0,vy:0,vx:0,frozen:0,pscale:.56,ink:0,mirror:3,rootT:0,rootN:0,verdict:0,magT:0,route:[],guarding:false,guardFlash:0,echo:null,turret:null,tide:'flood',tideT:0,roll:0,sand:0,rewound:false,timeStopT:0,burnT:0,burnN:0};
drawFighter(tc,fake,74,true);}}
/* ================= UI ================= */
const SEL={p1:0,p2:1,l1:false,l2:false,active:1,cursor:0,team1:[],team2:[],teamPick:1,step:1,page:0};
const ROSTER_PAGE=12;
function pageCount(){return Math.max(1,Math.ceil(ORDER.length/ROSTER_PAGE));}
function setRosterPage(pg){SEL.page=(pg+pageCount())%pageCount();AU.sfx('select');refreshSelect();}
const MODE_ORDER=['single','versus','team','kof','tourteam','tournament','gauntlet','survival','timeattack','chaos','training'];
const MODE_NAMES={single:'单人挑战',versus:'双人对战',team:'3v3 组队赛',kof:'拳皇之路 3v3',tourteam:'3v3 锦标赛',tournament:'锦标赛',gauntlet:'连战闯关',survival:'无尽生存',timeattack:'限时速攻',chaos:'乱数乱斗',training:'修行道场'};
function selCanNext(){if(G.mode==='kof'||G.mode==='tourteam')return SEL.team1.length>=3;if(G.mode==='team')return SEL.team1.length>=3&&SEL.team2.length>=3;if((SEL.p1===BOSS||SEL.p1===PERFECT)&&!G.bossUnlocked)return false;if(SEL.p1===DIVINE&&!G.divineUnlocked)return false;return true;}
function selGoto(n){n=clamp(n,1,3);if(n===2){const _ci=ORDER.indexOf(SEL.cursor);if(_ci>=0)SEL.page=Math.floor(_ci/ROSTER_PAGE);}if(n>=3&&!selCanNext()){AU.sfx('deny');const tm=(G.mode==='kof'||G.mode==='tourteam'||G.mode==='team');sysToast(tm?'还需选择斗士':'当前斗士未解锁',tm?('3v3 需选满 3 名斗士（当前 '+SEL.team1.length+'/3）'):'请选择其他斗士','#ff8a8a');return;}SEL.step=n;AU.sfx('select');refreshSelect();}
function setModeQuick(k){if(MODE_ORDER.indexOf(k)<0)return;G.mode=k;CFG.mode=k;saveJSON('sf7_cfg',CFG);SEL.l1=SEL.l2=false;if(k==='team'){SEL.team1=[];SEL.team2=[];SEL.teamPick=1;}if(k==='kof'||k==='tourteam'){SEL.team1=[];SEL.teamPick=1;}if(k!=='kof'){G.kof=null;G.kofRestart=false;}G.teams=null;TOUR.on=false;AU.sfx('select');refreshSelect();}
const MODE_IDS={single:'modeSingle',versus:'modeVersus',team:'modeTeam',kof:'modeKof',tourteam:'modeTourTeam',gauntlet:'modeGauntlet',tournament:'modeTournament',survival:'modeSurvival',timeattack:'modeTimeAttack',training:'modeTraining',chaos:'modeChaos'};
function setScreen(name){G.screen=name;
 document.body.classList.toggle('is-title',name==='title');
 ['scrTitle','scrSelect','scrVS','scrVictory','scrBracket'].forEach(id=>$(id).classList.remove('active'));
const map={title:'scrTitle',select:'scrSelect',vs:'scrVS',victory:'scrVictory',bracket:'scrBracket'};
if(map[name])$(map[name]).classList.add('active');
$('btnPauseTop').classList.toggle('hidden',name!=='fight');
$('p2keys').classList.toggle('hidden',!(name==='fight'&&G.mode==='versus')&&name!=='select');
$('trainBar').classList.toggle('hidden',!(name==='fight'&&!!G.training));
 const db=$('demoBadge');if(db)db.classList.add('hidden');
 if(name==='title'){AU.setIntensity('title');refreshTitleStats();G.demo=false;G.f=[];G.projectiles.length=0;G.particles.length=0;}
if(name==='select'){G.demo=false;refreshSelect();AU.setIntensity('menu');}
if(name==='bracket'){G.demo=false;AU.setIntensity('tour');renderBracket();}
if(name!=='fight'){G.paused=false;$('scrPause').classList.remove('active');AU.duck(false);}
 if(name!=='victory'){G.celebrate=false;const sv=$('scrVictory');if(sv)sv.classList.remove('champ');}
IN.press.length=0;}
/* ================= 主界面 · 生涯战绩与积分卡（VER 14 重做） ================= */
let _ptsShown=-1;
function fmtPts(n){n=Math.max(0,Math.round(Number(n)||0));if(n>=10000000)return (n/10000).toFixed(0)+'万';return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,',');}
function setPtsText(v){const pe=$('stPoints');if(!pe)return;const s=fmtPts(v);pe.textContent=s;const L=s.length;pe.style.fontSize=(L<=4?24:L===5?21:L===6?18:L===7?16:14)+'px';}
function refreshTitleStats(){updateBgmLabel();
 const pts=Math.max(0,Math.round(Number(STATS.points)||0));STATS.points=pts;
 $('stWins').textContent=STATS.wins;$('stCombo').textContent=STATS.maxCombo;
 $('stWave').textContent=STATS.bestWave||0;
 /* —— 段位与积分卡：宽卡显示、千分位、自适应字号、进位动画、下一段位进度条 —— */
 let ri=0;for(let i=0;i<RANKS.length;i++)if(pts>=RANKS[i][0])ri=i;
 const rank=RANKS[ri][1],rkEl=$('stRank');if(rkEl){rkEl.textContent=rank;rkEl.style.fontSize=(rank.length>=4?11.5:rank.length===3?13.5:16)+'px';}
 const card=$('stPointsCard'),pe=$('stPoints');
 if(pe){
  const target=pts,start=_ptsShown;
  if(card)card.title='段位积分 '+pts+' · '+rank;
  if(start<0||start===target){setPtsText(target);_ptsShown=target;}
  else{
   const t0=performance.now(),dur=720,from=start,to=target;
   if(card){card.classList.remove('pts-pop');void card.offsetWidth;card.classList.add('pts-pop');}
   const tick=()=>{const k=clamp((performance.now()-t0)/dur,0,1),e=1-Math.pow(1-k,3);if(!card||G.screen!=='title'){setPtsText(to);_ptsShown=to;return;}setPtsText(Math.round(from+(to-from)*e));if(k<1)requestAnimationFrame(tick);else _ptsShown=to;};
   requestAnimationFrame(tick);
  }
  const nxt=RANKS[ri+1],bar=$('stPointsBar'),hint=$('stPointsHint');
  if(nxt){const lo=RANKS[ri][0],span=Math.max(1,nxt[0]-lo),prog=clamp((pts-lo)/span,0,1);
   if(bar)bar.style.width=Math.max(5,Math.round(prog*100))+'%';
   if(hint)hint.textContent='距「'+nxt[1]+'」还差 '+(nxt[0]-pts)+' 分';
  }else{if(bar)bar.style.width='100%';if(hint)hint.textContent='已达最高段位 · 觉醒纪元';}
 }
 refreshAchCount();
 const ub=$('unlockBar');if(ub){if(G.divineUnlocked){ub.innerHTML='🔱 <b>神化·许文磊已降临</b> · 无双级斗士参战';ub.classList.add('done');}
 else if(G.bossUnlocked){ub.innerHTML='👑 <b>双许文磊已解锁</b> · 以完全体击败创世神可唤醒「神化」';ub.classList.add('done');}
else{ub.innerHTML='🔒 通关「连战闯关」'+GAUNTLET.length+' 关，解锁 <b>创世神 & 完全体·许文磊</b>';ub.classList.remove('done');}}}
function buildRoster(){const ro=$('roster');ro.innerHTML='';
 ORDER.forEach(i=>{const t=document.createElement('div');const tier=TIER_OF[i]||'brave';
 t.className='tile t-'+tier+(i===PERFECT?' perfect':i===BOSS?' boss':'');t.id='tile'+i;t.dataset.kanji=CHARS[i].kanji;
 const cv=document.createElement('canvas');cv.width=160;cv.height=160;t.appendChild(cv);
 const nm=document.createElement('div');nm.className='tn';nm.textContent=i===PERFECT?'完全体':CHARS[i].name;t.appendChild(nm);
 const en=document.createElement('div');en.className='te';en.textContent=i===PERFECT?'许文磊 · PERFECT':CHARS[i].en;t.appendChild(en);
 const tg=document.createElement('div');tg.className='tg';tg.id='tg'+i;t.appendChild(tg);
 const nb=document.createElement('div');nb.className='tiertag t-'+tier;nb.textContent=TIER_INFO[tier].name;t.appendChild(nb);
 if(CHARS[i].is3D){const gl=document.createElement('div');gl.className='badge3d';gl.textContent='3D';t.appendChild(gl);}
 if(CHARS[i].agile){const ag=document.createElement('div');ag.className='agile';ag.textContent='空冲';t.appendChild(ag);}
 t.addEventListener('click',()=>tileClick(i));
 t.addEventListener('pointerenter',()=>{SEL.cursor=i;refreshPreview();AU.sfx('hover');});
 ro.appendChild(t);tileCtx[i]=cv.getContext('2d');});}
function refreshPreview(){const C=CHARS[SEL.cursor],tier=TIER_OF[SEL.cursor]||'brave',TI=TIER_INFO[tier],SP=skinPal(C.pal,SEL.cursor,skinIdx(SEL.cursor));
 $('pvName').innerHTML=C.name+' <span>'+C.en+(C.divine?' · 无双隐藏':C.perfect?' · 真·隐藏':C.boss?' · 隐藏 BOSS':'')+'</span><em class="pv-tier t-'+tier+'">'+TI.name+'</em>';
$('pvName').style.color=C.boss?'#ffd166':SP.fx;
const _skl=SKINS[SEL.cursor]||[],_si=skinIdx(SEL.cursor);
const _sft=skinFeat(SEL.cursor,_si);
$('pvStyle').textContent=C.style+(C.agile?' · 空中冲刺':'')+' · '+(_si>0&&_skl[_si-1]?'皮肤「'+_skl[_si-1].name+'」':'原皮')+(_si>0?' · 特色「'+_sft.name+'」':'')+(_si>0&&TIER_OF[SEL.cursor]==='mythic'?' · ❖无双臻品':'');
 for(let i=0;i<6;i++){const b=$('skinChip'+i);if(!b)continue;const sft=skinFeat(SEL.cursor,i);b.textContent=i===0?'原皮':((_skl[i-1]&&_skl[i-1].name)||('皮肤'+i));b.title=i===0?'默认造型':('皮肤特色：'+sft.name+' — '+sft.desc);b.classList.toggle('on',i===_si);b.style.display=(i>0&&!_skl[i-1])?'none':'';}
const labels=['力量','速度','体力','射程'],el=$('pvStats');el.innerHTML='';
labels.forEach((lb,k)=>{const row=document.createElement('div');row.className='srow';
row.innerHTML='<label>'+lb+'</label><div class="bar"><i style="width:'+(C.stats[k]/5*100)+'%;background:linear-gradient(90deg,'+SP.fx+','+SP.fx2+')"></i></div>';el.appendChild(row);});
 const kt=(typeof galKitOf==='function'&&galKitOf({CH:C}))||KIT[C.weapon];
 const cut=(s,n)=>{s=String(s||'');return s.length>n?s.slice(0,n)+'…':s;};
 $('pvMech').innerHTML=(C.mech?'<b>◈ '+C.mech.name+'</b> '+cut(C.mech.desc,46):'<b>◈ 基础型</b> 无额外机制，纯粹的拳脚与指令。')+(kt&&kt.trait?'<br><b class="tr">◆ 特技</b> '+cut(kt.trait,40):'');
{const kb=$('kofStoryBox');if(kb){if(G.mode==='kof'){kb.classList.remove('hidden');kb.innerHTML='<b>📖 龙皇杯 · 十幕剧情</b>'+KOF_STORY.map((ch,i)=>'<div>'+(i+1)+'. '+ch.title+'（'+ch.teamName+'）</div>').join('');}else{kb.textContent='';kb.classList.add('hidden');}}}
 if($('pvMoves'))$('pvMoves').innerHTML='';if($('pvBio'))$('pvBio').textContent='';}
function refreshSelect(){
 for(let i=1;i<=3;i++){const pg=$('selStep'+i);if(pg)pg.classList.toggle('hidden',SEL.step!==i);}
 const sbar=$('selSteps');if(sbar&&sbar.querySelectorAll){sbar.querySelectorAll('.sdot').forEach(d=>{const k=+d.dataset.stp;d.classList.toggle('on',k===SEL.step);d.classList.toggle('done',k<SEL.step);});}
const rbtn=$('btnRandom');if(rbtn)rbtn.style.visibility=SEL.step===2?'visible':'hidden';
for(const k in MODE_IDS)$(MODE_IDS[k]).classList.toggle('on',G.mode===k);
$('tourRow').classList.toggle('hidden',G.mode!=='tournament');
updateHudStyleLabels();
$('sz8').classList.toggle('on',CFG.tourSize===8);$('sz16').classList.toggle('on',CFG.tourSize===16);$('sz32').classList.toggle('on',CFG.tourSize===32);
updateSkinLabels();
$('diffRow').classList.toggle('dim',G.mode==='versus');
const dbx=$('diffBox');if(dbx)dbx.classList.toggle('hidden',G.mode==='versus');
const dd=$('diffDesc');if(dd)dd.textContent=['轻松热身 · AI 反应温和','标准对抗 · 攻守均衡（默认）','极高强度 · 高速读招 + 体力伤害加成'][G.diff]||'';
for(let i=0;i<3;i++)$('diff'+i).classList.toggle('on',G.diff===i);
const ts=$('turboSel');ts.classList.toggle('on',G.turbo);ts.querySelector('i').textContent=G.turbo?'ON':'OFF';
const qs=$('qualSel');qs.querySelector('i').textContent=qualLabel();qs.classList.toggle('on',!QUAL.auto);
$('teamStrip').classList.toggle('hidden',G.mode!=='team'&&G.mode!=='kof'&&G.mode!=='tourteam');
const titles={team:'组建战队 <span>TEAM · 各选 3 人</span>',kof:'拳皇之路 · 3v3 闯关 <span>KOF · 选 3 人一路打穿</span>',tourteam:'3v3 锦标赛 · 选 3 人 <span>TEAM TOURNAMENT · 单败 8 队</span>',gauntlet:'选择闯关斗士 <span>GAUNTLET · '+GAUNTLET.length+' 关</span>',tournament:'锦标赛 · 选择斗士 <span>TOURNAMENT</span>',survival:'无尽生存 <span>SURVIVAL · 波次递增</span>',timeattack:'限时速攻 <span>TIME ATTACK · 90s</span>',training:'修行道场 <span>TRAINING · 自由练习</span>',chaos:'乱数乱斗 <span>CHAOS · 随机突变</span>'};
$('selTitle').innerHTML=SEL.step===1?'选择模式 <span>STEP 1 / 3 · MODE</span>':(SEL.step===3?'对战设置 <span>STEP 3 / 3 · SETTINGS</span>':((titles[G.mode]||'选择斗士 <span>CHOOSE YOUR FIGHTER</span>')+' <span>STEP 2 / 3</span>'));
{const _pc=pageCount();SEL.page=clamp(SEL.page,0,_pc-1);
 const dots=$('pgDots');if(dots){let h='';for(let k=0;k<_pc;k++)h+='<i class="'+(k===SEL.page?'on':'')+'" data-pg="'+k+'"></i>';dots.innerHTML=h;}
 const pl=$('pgLabel');if(pl)pl.textContent='第 '+(SEL.page+1)+' / '+_pc+' 页 · 每页 '+ROSTER_PAGE+' 位';}
ORDER.forEach((i,ki)=>{const t=$('tile'+i);if(!t)return;t.classList.toggle('pg-off',Math.floor(ki/ROSTER_PAGE)!==SEL.page);
const isTeamMode=(G.mode==='team'||G.mode==='kof'||G.mode==='tourteam');
const isP1=isTeamMode?SEL.team1.includes(i):SEL.p1===i;
const isP2=G.mode==='team'?SEL.team2.includes(i):(SEL.p2===i&&(G.mode==='versus'||SEL.l1));
t.classList.toggle('cur-p1',isP1);t.classList.toggle('cur-p2',isP2);
t.classList.toggle('locked',(SEL.p1===i&&SEL.l1)||(SEL.p2===i&&SEL.l2&&G.mode==='versus'));
 const bossLocked=(i===BOSS||i===PERFECT)&&!G.bossUnlocked;
 const divLocked=i===DIVINE&&!G.divineUnlocked;
 t.classList.toggle('locked-tile',bossLocked||divLocked);t.classList.toggle('unlocked-boss',(i===BOSS||i===PERFECT)&&G.bossUnlocked);
 t.classList.toggle('divine-tile',i===DIVINE&&G.divineUnlocked);
const tg=$('tg'+i);tg.innerHTML='';
if(isP1)tg.innerHTML+='<em class="p1">P1</em>';
if(isP2)tg.innerHTML+=G.mode==='versus'||G.mode==='team'?'<em class="p2">P2</em>':'<em class="cpu">CPU</em>';});
if(G.mode==='team'||G.mode==='kof'||G.mode==='tourteam'){$('teamList1').textContent=SEL.team1.map(i=>CHARS[i].name).join(' → ')||'（点击选择 3 名斗士）';
$('teamList2').textContent=G.mode==='team'?(SEL.team2.map(i=>CHARS[i].name).join(' → ')||'（点击选择）'):(G.mode==='kof'?'对手：6 支随机队伍 + 最终 BOSS':'对手：7 支随机三人队');}
const hints={team:'依次为 <b style="color:#22e6ff">P1</b> 与 <b style="color:#ff2d78">P2</b> 各点选 3 名斗士',kof:'拳皇 97 模式：点选 <b>3 名斗士</b>，连续击败 6 支随机三人队，最后挑战 BOSS 队（创世神 / 完全体 / 神化）',tourteam:'点选 <b>3 名斗士</b>组成队伍 · 8 队单败淘汰 · 队伍剩余体力与斗气继承到下一回合',
gauntlet:'连战 '+GAUNTLET.length+' 关，先破创世神，再战 <b style="color:#ffd166">完全体·许文磊</b>',
tournament:'选定斗士生成 '+CFG.tourSize+' 人赛程 · 可观战 / 跳过',
survival:'一波接一波，敌人越来越强 · 每 5 波精英 · 击败后回复 22% 体力',
timeattack:'全局 90 秒 · 击败 +20s · 被击败 -10s · 追求最高击杀数',
training:'无限资源与假人设置 · 战斗中底部控制台随时调整 · R 键重置',
chaos:'每回合随机 2 条突变规则（重力 / 伤害 / 体型 / 精防窗口…）',
versus:'P1：<span class="kbd">A/D</span>+<span class="kbd">J</span> ｜ P2：<span class="kbd">←/→</span>+<span class="kbd">1</span>'};
$('selHint').innerHTML=SEL.step===1?'<span class="kbd">A/D</span> 切换模式 · <span class="kbd">Enter</span> 下一步':(SEL.step===3?'<span class="kbd">Enter</span> 开战 · <span class="kbd">Esc</span> 返回上一步':((hints[G.mode]||'<span class="kbd">A/D</span> 选择 · <span class="kbd">J</span> 确认 · 双击前进＝冲刺，按住＝奔跑')+(G.bossUnlocked?'':' · <b style="color:#ff8a8a">两位许文磊需通关闯关解锁</b>')+' <span class="kbd">Enter</span> 下一步'));
const sum=$('selSummary');if(sum){const isTm=(G.mode==='kof'||G.mode==='tourteam'||G.mode==='team');const nm=isTm?SEL.team1.map(i=>CHARS[i].name).join(' / ')||'（未选）':CHARS[SEL.p1].name;const sk=skinIdx(isTm?(SEL.team1[0]||0):SEL.p1);const skl=SKINS[isTm?(SEL.team1[0]||0):SEL.p1]||[];sum.innerHTML='<div class="cfg-label">出战确认 SUMMARY</div><div class="sum-line"><b>模式</b><span>'+(MODE_NAMES[G.mode]||G.mode)+(G.mode==='tournament'?' · '+CFG.tourSize+' 人':'')+'</span></div>'+(isTm?'<div class="sum-line"><b>队伍</b><span>'+nm+'</span></div>':'<div class="sum-line"><b>斗士</b><span>'+nm+'</span></div>')+'<div class="sum-line"><b>皮肤</b><span>'+(sk>0&&skl[sk-1]?skl[sk-1].name+'（'+skinFeat(isTm?(SEL.team1[0]||0):SEL.p1,sk).name+'）':'原皮')+'</span></div><div class="sum-line"><b>难度</b><span>'+DIFFS[G.diff].name+'</span></div><div class="sum-line"><b>地图</b><span>'+(G.stageSel<0?'随机':STAGES[G.stageSel].name)+'</span></div>';}
refreshPreview();refreshStagePicker();}
function tileClick(i){
 if((i===BOSS||i===PERFECT)&&!G.bossUnlocked){AU.sfx('deny');addToastLocked(i);return;}
 if(i===DIVINE&&!G.divineUnlocked){AU.sfx('deny');sysToast('🔒 ？？？','隐藏角色 · 需要以完全体·许文磊击败创世神·许文磊','#8ff2ff');return;}
if(G.mode==='team'){if(SEL.teamPick===1){SEL.team1.push(i);if(SEL.team1.length>=3)SEL.teamPick=2;}else SEL.team2.push(i);
AU.sfx(SEL.team1.length>=3&&SEL.team2.length>=3?'confirm':'select');SEL.cursor=i;refreshSelect();return;}
if(G.mode==='kof'||G.mode==='tourteam'){if(SEL.team1.length>=3)SEL.team1.shift();SEL.team1.push(i);SEL.cursor=i;AU.sfx(SEL.team1.length>=3?'confirm':'select');refreshSelect();return;}
if(G.mode!=='versus'){SEL.p1=i;SEL.l1=true;SEL.p2=POOL[(POOL.indexOf(i)+1)%POOL.length];SEL.l2=true;AU.sfx('confirm');}
else{if(!SEL.l1){SEL.p1=i;SEL.l1=true;SEL.active=2;AU.sfx('confirm');}
else if(!SEL.l2){SEL.p2=i;SEL.l2=true;AU.sfx('confirm');}
else{SEL.l1=false;SEL.l2=false;SEL.p1=i;SEL.l1=true;SEL.active=2;AU.sfx('select');}}
SEL.cursor=i;refreshSelect();}
function sysToast(title,sub,color){const t=document.createElement('div');t.className='toast';if(color){t.style.borderColor=color;t.style.color=color;}
t.innerHTML=title+(sub?' <small>'+sub+'</small>':'');$('toasts').appendChild(t);
setTimeout(()=>{t.style.opacity='0';t.style.transition='opacity .5s';setTimeout(()=>t.remove(),500);},3000);}
function addToastLocked(i){const nm=i===PERFECT?'完全体·许文磊':'创世神·许文磊';
sysToast('🔒 '+nm+' 尚未解锁','通关「连战闯关」全部 '+GAUNTLET.length+' 关后同时解锁','#ff8a8a');}
function launchFight(){
 if((SEL.p1===BOSS||SEL.p1===PERFECT)&&!G.bossUnlocked){AU.sfx('deny');addToastLocked(SEL.p1);SEL.p1=0;SEL.cursor=0;SEL.l1=false;refreshSelect();return;}
 if(SEL.p1===DIVINE&&!G.divineUnlocked){AU.sfx('deny');sysToast('🔒 ？？？','隐藏角色尚未解锁','#8ff2ff');SEL.p1=0;SEL.cursor=0;SEL.l1=false;refreshSelect();return;}
if(G.mode==='versus'&&(SEL.p2===BOSS||SEL.p2===PERFECT)&&!G.bossUnlocked){AU.sfx('deny');addToastLocked(SEL.p2);SEL.p2=1;SEL.l2=false;refreshSelect();return;}
if(G.mode==='kof'){startKof();return;}
if(G.mode==='tourteam'){const t=SEL.team1.slice(0,3);if(t.length<3){AU.sfx('deny');sysToast('需要选择 3 名斗士','点击名册加入队伍','#ff8a8a');return;}buildTourTeam(t);AU.sfx('confirm');setScreen('bracket');return;}
if(G.mode==='tournament'){buildTour(CFG.tourSize||8,SEL.p1);AU.sfx('confirm');setScreen('bracket');return;}
if(G.mode==='team'){while(SEL.team1.length<3)SEL.team1.push(pick(POOL));while(SEL.team2.length<3)SEL.team2.push(pick(POOL));
G.teams=[SEL.team1.slice(),SEL.team2.slice()];G.teamIdx=[0,0];startMatch(G.teams[0][0],G.teams[1][0],{keepTeams:true});return;}
if(G.mode==='gauntlet'){G.gauntlet={stage:0,hero:SEL.p1};startMatch(SEL.p1,GAUNTLET[0],{keepGauntlet:true});return;}
if(G.mode==='survival'){startSurvival(SEL.p1);return;}
if(G.mode==='timeattack'){startTimeAttack(SEL.p1);return;}
if(G.mode==='training'){startTraining(SEL.p1);return;}
if(G.mode==='chaos'){startChaos(SEL.p1);return;}
if(!SEL.l1)SEL.l1=true;
if(G.mode==='single'){SEL.p2=POOL[(POOL.indexOf(SEL.p1)+1)%POOL.length];SEL.l2=true;}else if(!SEL.l2)SEL.l2=true;
startMatch(SEL.p1,SEL.p2);}
function pauseGame(v){if(G.screen!=='fight')return;G.paused=v;$('scrPause').classList.toggle('active',v);
$('btnPauseTop').textContent=v?'▶ 继续':'⏸ 暂停';AU.duck(v);if(v)AU.sfx('select');IN.press.length=0;}
function autoPause(){if(G.screen==='fight'&&!G.paused&&!G.guideOpen&&!G.storyOpen)pauseGame(true);}
function restartCurrent(){G.paused=false;$('scrPause').classList.remove('active');
if(G.training){resetTraining();return;}
if(G.watch){startWatchMatch(G.watch);return;}
if(G.surv){startSurvival(G.f[0].char);return;}
if(G.ta){startTimeAttack(G.f[0].char);return;}
if(G.mode==='kof'&&G.kof){const k=G.kof;G.teams=[k.my.slice(0,3),k.teams[k.stage].slice(0,3)];G.teamIdx=[0,0];startMatch(k.my[0],G.teams[1][0],{keepTeams:true,keepKof:true});return;}
if((G.mode==='tournament'||G.mode==='tourteam')&&TOUR.on){const pm=tourPlayerMatch();if(pm&&!pm.done){tourStartMatch();return;}startMatch(G.f[0].char,G.f[1].char,{keepTour:true,stage:tourStageFor(TOUR.round)});return;}
startMatch(G.f[0].char,G.f[1].char,{keepGauntlet:!!G.gauntlet,keepTeams:!!G.teams});}
function openGuide(){if(G.screen==='fight'&&!G.paused)pauseGame(true);G.guideOpen=true;$('scrGuide').classList.add('active');AU.sfx('confirm');}
function closeGuide(){G.guideOpen=false;$('scrGuide').classList.remove('active');AU.sfx('select');}
function openStory(){if(G.screen==='fight'&&!G.paused)pauseGame(true);G.storyOpen=true;$('scrStory').classList.add('active');AU.sfx('confirm');}
function closeStory(){G.storyOpen=false;$('scrStory').classList.remove('active');AU.sfx('select');}
function openAch(){if(G.screen==='fight'&&!G.paused)pauseGame(true);
$('storyBody').innerHTML='<h4>成就殿堂 · '+ACHS.filter(a=>STATS.ach[a.id]).length+'/'+ACHS.length+'</h4><div class="ach-grid">'+
ACHS.map(a=>'<div class="ach'+(STATS.ach[a.id]?' got':'')+'"><div class="ic">'+a.ic+'</div><div><b>'+a.name+(STATS.ach[a.id]?' ✓':'')+'</b><small>'+a.desc+'</small></div></div>').join('')+'</div>';
document.querySelector('#scrStory .guide-head h2').innerHTML='成就殿堂 <span>HALL OF ACHIEVEMENTS</span>';
G.storyOpen=true;$('scrStory').classList.add('active');AU.sfx('confirm');}
function fillStory(){document.querySelector('#scrStory .guide-head h2').innerHTML='世界观 <span>DRAGON GENESIS · 龙皇创世录</span>';
$('storyBody').innerHTML=
'<h4>序章 · 龙形开天</h4><p>太初无光，唯有混沌翻涌。一条金龙自虚无中睁眼——他名 <span class="god">许文磊</span>。他以龙形劈开混沌：鳞化群山，息成江海，瞳中坠出双月。他又捏起一簇不肯熄灭的火，说：「要有热血。」于是人间有了拳，有了胜负，有了不肯低头的人。</p>'+
'<h4>第一章 · 霓虹纪元</h4><p>创世之后，许文磊封印神力，化作凡人行走于霓虹街头，留下十块 <span class="c">「觉醒石碑」</span>：能以拳意唤醒者，可得他一缕创世之力。十位觉醒者齐聚街头，为创世之力而战。</p>'+
'<h4>第二章 · 新的规矩</h4><p><b>其一</b>：奥义之力用尽需 <span class="r">冷却九息</span>。<b>其二</b>：任何奥义都 <span class="g">可被防御、可被打断</span>。<b>其三</b>：在攻击及身前一刻侧身沉气者，可得 <span class="g">「精准防御」</span> 之赐，反夺其力。</p>'+
'<h4>第三章 · 觉醒纪元</h4><p>石碑裂开的那夜，六道新的影子走上街头——</p>'+
'<p><span class="m">墨白</span> 以笔为刃，五层墨韵一笔泼尽；<span class="c">磁曜</span> 拆了满街路灯造炮，贴上磁极的人逃不出她的射程；<span class="m">雷鼓</span> 的鼓点就是心跳，踩准拍子的拳会重上三成；<span class="c">青藤</span> 在你脚踝种下三层缠绕，然后你再也跳不起来；<span class="m">镜华</span> 碎一面镜换一条命，落点永远在你身后；<span class="c">判官</span> 只记次数——你挡得越多，他判得越重。</p>'+
 '<p>与此同时，街头开出了新的赌局：<b>无尽生存</b> 的波次、<b>限时速攻</b> 的秒表、<b>乱数乱斗</b> 的骰子，以及供人磨拳的 <b>修行道场</b>。</p>'+
 '<h4>第四章 · 六星降临</h4><p>虚空裂隙撕开街口的那一夜，六道身影踏光而来——</p>'+
 '<p><span class="m">胧</span> 的残影永远比她慢 26 帧，于是你总被打两次；<span class="c">熔</span> 的枪尖带着地心的火，烧到第三层就该逃了；<span class="m">潮</span> 涨潮时一切变大，退潮时一切变快；<span class="c">千机</span> 从不亲自出手，线一牵，机关兽替你把仗打完；<span class="m">爻</span> 把胜负写在牌面上，掷出六点就是天胡。</p>'+
 '<p>而最后一位，连创世神都未曾见过——<span class="god">传说级 · 时渊</span>。他从时间的缝隙里走出，镰刀落下之前，你的下一秒已经被改写。</p>'+
'<h4>终章 · 完全体降临</h4><p>当有人连破 '+GAUNTLET.length+' 关，封印彻底碎裂。王冠自虚空落定，真龙大剑出鞘——<span class="god">完全体·许文磊</span> 登场。但即便是神，也遵守自己立下的规矩：这一剑，挡得住。</p>'+
'<p style="color:#ffd166">「让我看看，你们把我的火，烧成了什么样子。」——许文磊</p>';}
AU.titleTracks=['title','heir','menu','victory','overture'];
function updateBgmLabel(){const names={title:'龙虎序曲',menu:'都市夜行',heir:'龙的传人',victory:'凯旋进行曲',dragon:'赤龙战歌',battle:'霓虹激斗',clash:'霓虹冲突',blaze:'烈焰擂台',thunder:'雷光疾走',dread:'暗夜压迫',boss:'龙皇降临',final:'终焉决战',tour:'赛场进行曲',surv:'无尽狂潮',emperor:'龙皇·苍炎战歌',genesis:'创世天临',divine:'万象归一',jade:'醉卧龙渊',tiger:'白虎啸风',overture:'天穹序曲',tiance:'天可汗·万国来朝'};const el=$('bgmTrackName');if(el)el.textContent=names[AU.intensity]||AU.intensity;const b=$('btnBgmToggle');if(b){b.textContent=AU.on?'ON':'OFF';b.title=AU.on?'BGM 开启':'BGM 关闭';}}
function cycleTitleBgm(){AU.unlock();AU.setOn(true);const list=AU.titleTracks;AU.titleTrackIdx=((AU.titleTrackIdx||0)+1)%list.length;AU.intensity=list[AU.titleTrackIdx];AU.step=0;if(AU.ctx)AU.nextNote=AU.ctx.currentTime+.05;updateBgmLabel();AU.sfx('select');}
function toggleBgmOnly(){AU.unlock();AU.setOn(!AU.on);updateBgmLabel();}
function updateSoundLabels(){updateBgmLabel();$('btnSound').textContent=AU.on?'🔊 音效 ON':'🔇 已静音';
const pl=$('soundPauseLabel');pl.textContent=AU.on?'ON':'OFF';pl.classList.toggle('off',!AU.on);}
function updateTurboLabels(){G.turbo=!G.turbo;CFG.turbo=G.turbo;saveJSON('sf7_cfg',CFG);
const tl=$('turboPauseLabel');tl.textContent=G.turbo?'ON':'OFF';tl.classList.toggle('off',!G.turbo);
const ts=$('turboSel');ts.classList.toggle('on',G.turbo);ts.querySelector('i').textContent=G.turbo?'ON':'OFF';AU.sfx('select');}
function qualLabel(){return QUAL.auto?'自动·'+['低','中','高'][QUAL.level]:['低','中','高'][QUAL.level];}
function cycleQual(){const order=[-1,2,1,0];const cur=QUAL.auto?-1:QUAL.level;const next=order[(order.indexOf(cur)+1)%4];
if(next<0){QUAL.auto=true;}else{QUAL.auto=false;QUAL.level=next;}
CFG.qual=QUAL.auto?-1:QUAL.level;saveJSON('sf7_cfg',CFG);QUAL.hi=0;QUAL.lo=0;updateQualLabels();AU.sfx('select');}
function updateQualLabels(){const l=qualLabel();$('qualPauseLabel').textContent=l;
const qs=$('qualSel');qs.querySelector('i').textContent=l;qs.classList.toggle('on',!QUAL.auto);}
function togglePad(){CFG.p2pad=!CFG.p2pad;saveJSON('sf7_cfg',CFG);updatePadLabels();AU.sfx('select');}
function updateSkinLabels(){const s=$('skinSel');if(s){s.classList.toggle('on',CFG.skin);s.querySelector('i').textContent=CFG.skin?'ON':'OFF';}}
function hudName(){return CFG.hudSkin===2?'第二套 · 卡通风':CFG.hudSkin===3?'第三套 · 赛博朋克':'第一套 · 经典街机';}
function toggleHudStyle(){CFG.hudSkin=CFG.hudSkin===2?3:CFG.hudSkin===3?1:2;saveJSON('sf7_cfg',CFG);updateHudStyleLabels();AU.sfx('select');sysToast('对战 UI 已切换',hudName(),'#ffd166');}
function updateHudStyleLabels(){const nm=CFG.hudSkin===2?'卡通':CFG.hudSkin===3?'赛博':'经典';const s=CFG.hudSkin===2?'UI: 卡通':CFG.hudSkin===3?'UI: 赛博':'UI: 经典';const b=$('btnHudStyle');if(b)b.textContent=s;const b2=$('hudStyleSel');if(b2){b2.classList.toggle('on',CFG.hudSkin!==1);b2.querySelector('i').textContent=nm;}}
function toggleSkin(){CFG.skin=!CFG.skin;saveJSON('sf7_cfg',CFG);AU.sfx('select');updateSkinLabels();if(G.screen==='select')refreshSelect();}
function updatePadLabels(){const ps=$('padSel');if(ps){ps.classList.toggle('on',CFG.p2pad);ps.querySelector('i').textContent=CFG.p2pad?'ON':'OFF';}
const pl=$('padPauseLabel');if(pl){pl.textContent=CFG.p2pad?'ON':'OFF';pl.classList.toggle('off',!CFG.p2pad);}}
function buildStagePicker(){const g=$('stageGrid');if(g){g.innerHTML='';
const mk=(label,sub,idx)=>{const b=document.createElement('button');b.className='stage-chip';b.innerHTML=label+' <i>'+sub+'</i>';
b.addEventListener('click',()=>{G.stageSel=idx;CFG.stage=idx;saveJSON('sf7_cfg',CFG);refreshStagePicker();AU.sfx('select');});g.appendChild(b);};
mk('随机','RANDOM',-1);STAGES.forEach((s,i)=>mk(s.name,s.en,i));}
const d=$('stageSelDrop');if(d){d.innerHTML='';const opt=(v,t)=>{const o=document.createElement('option');o.value=v;o.textContent=t;d.appendChild(o);};opt(-1,'🎲 随机地图');STAGES.forEach((s,i)=>opt(i,s.name+' · '+s.en));d.onchange=()=>{G.stageSel=+d.value;CFG.stage=G.stageSel;saveJSON('sf7_cfg',CFG);refreshStagePicker();AU.sfx('select');};}
refreshStagePicker();}
function refreshStagePicker(){const g=$('stageGrid');if(g)Array.prototype.forEach.call(g.children,(b,i)=>b.classList.toggle('on',(i-1)===G.stageSel));
const d=$('stageSelDrop');if(d)d.value=String(G.stageSel);
const sn=$('stageName');if(sn)sn.textContent=G.stageSel<0?'每场随机地图':STAGES[G.stageSel].name+' · '+STAGES[G.stageSel].en;}
function guideTab(id){const tab=$('gTab');if(!tab)return;
 tab.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x.dataset.pane===id));
 document.querySelectorAll('#scrGuide .g-pane').forEach(p=>p.classList.toggle('on',p.id===id));}
function wireGuideTabs(){const tab=$('gTab');if(!tab)return;
 tab.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{guideTab(b.dataset.pane);AU.sfx('select');}));}
function buildCharMoves(){const el=$('charMv');if(!el)return;
el.innerHTML=ORDER.map(i=>{const C=CHARS[i],sig=C.sig||{};
const _kk=(typeof galKitOf==='function'&&galKitOf({CH:C}))||((C.tiance&&typeof TIANCE_KIT!=='undefined')?TIANCE_KIT:KIT[C.weapon]);const trait=_kk?_kk.trait:'';
return '<div class="cm-card"><h4 style="color:'+C.pal.fx+'">'+C.name+'<span>'+C.en+' · '+C.style+'</span></h4><div class="l">'+
(C.mech?'<b class="mech">◈ '+C.mech.name+'</b> '+C.mech.desc+'<br>':'')+
(trait?'<b class="tr">◆ 特技</b> '+trait+'<br>':'')+
'<b>U</b> '+C.u.name+' · <b>I</b> EX'+(C.ex.hits>1?'×'+C.ex.hits:'')+' · <b>O</b> '+C.o.name+'<br>'+
'<b>P</b> '+C.sup.name+'（'+C.sup.hits+'×'+C.sup.dmg+(C.sup.unblockable?'·不可防':'')+'）<br>'+
'<b>前+L</b> '+(sig.cmd||'突进重击')+' · <b>后+L</b> '+(sig.aa||'对空升击')+'<br>'+
'<b>S+U</b> '+(sig.lowu||'下段武技')+' · <b>S+I</b> '+(sig.exlow||'EX下段')+'<br>'+
'<b>S+O</b> '+(sig.quake||'震地爆发')+' · <b>空U</b> '+(sig.airu||'空中武技')+' · <b>空O</b> '+(sig.dive||'俯冲坠击')+'<br>'+
'<b>前+K</b> '+(sig.step||'步进踢')+' · <b>后+K</b> '+(sig.parry||'架招')+' · <b>J→J</b> '+(sig.lp2||'连拳')+' · <b>冲刺J</b> '+(sig.dashlp||'疾风拳')+'<br>'+
'<b class="mech">连携</b> '+(sig.route||'连携终结')+'（轻→中→重命中后接必杀 ×1.3）'+
'</div></div>';}).join('');}
function buildMechPane(){const el=$('mechList');if(!el)return;
el.innerHTML=ORDER.map(i=>{const C=CHARS[i],kt=(typeof galKitOf==='function'&&galKitOf({CH:C}))||KIT[C.weapon]||{};
return '<div class="cm-card"><h4 style="color:'+C.pal.fx+'">'+C.name+' · '+(C.mech?C.mech.name:'专属特技')+'<span>'+C.en+'</span></h4><div class="l">'+
(C.mech?'<b class="mech">◈ '+C.mech.name+'</b> '+C.mech.desc+'<br>':'')+
(kt.trait?'<b class="tr">◆ 特技</b> '+kt.trait+'<br>':'')+
'<b>定位</b> '+C.style+' · 体力 '+C.hp+' · '+(C.agile?'空中二段冲刺':'标准机动')+'</div></div>';}).join('');}
function refreshTrainBar(){const t=G.training;if(!t)return;
document.querySelectorAll('#trainBar [data-dummy]').forEach(b=>b.classList.toggle('on',b.dataset.dummy===t.dummy));
document.querySelectorAll('#trainBar [data-flag]').forEach(b=>{const v=!!t[b.dataset.flag];b.classList.toggle('on',v);b.querySelector('i').textContent=v?'ON':'OFF';});}
function handleUIKey(e){const code=e.code;
if(code==='KeyM'){AU.setOn(!AU.on);return;}
if(G.guideOpen){if(code==='Escape'||code==='Enter'||code==='KeyH')closeGuide();return;}
if(G.storyOpen){if(code==='Escape'||code==='Enter')closeStory();return;}
const onBtn=document.activeElement&&document.activeElement.tagName==='BUTTON';
switch(G.screen){
case 'title':if(code==='Enter'&&!onBtn){AU.sfx('confirm');SEL.step=1;setScreen('select');}else if(code==='KeyH'||code==='Slash')openGuide();break;
case 'select':{
if(SEL.step===1){if(code==='KeyA'||code==='ArrowLeft'){const i=MODE_ORDER.indexOf(G.mode);setModeQuick(MODE_ORDER[(i+MODE_ORDER.length-1)%MODE_ORDER.length]);}
 else if(code==='KeyD'||code==='ArrowRight'){const i=MODE_ORDER.indexOf(G.mode);setModeQuick(MODE_ORDER[(i+1)%MODE_ORDER.length]);}
 else if(code==='Enter'&&!onBtn)selGoto(2);
 else if(code==='Escape')setScreen('title');break;}
if(SEL.step===3){if(code==='Enter'&&!onBtn)launchFight();else if(code==='Escape')selGoto(2);else if(code==='KeyH'||code==='Slash')openGuide();break;}
const idx=ORDER.indexOf(SEL.cursor);
if(code==='KeyA'||(G.mode!=='versus'&&code==='ArrowLeft')){SEL.cursor=ORDER[(idx+ORDER.length-1)%ORDER.length];SEL.page=Math.floor(ORDER.indexOf(SEL.cursor)/ROSTER_PAGE);if(G.mode!=='team'){SEL.p1=SEL.cursor;SEL.l1=false;}AU.sfx('select');refreshSelect();}
else if(code==='KeyD'||(G.mode!=='versus'&&code==='ArrowRight')){SEL.cursor=ORDER[(idx+1)%ORDER.length];SEL.page=Math.floor(ORDER.indexOf(SEL.cursor)/ROSTER_PAGE);if(G.mode!=='team'){SEL.p1=SEL.cursor;SEL.l1=false;}AU.sfx('select');refreshSelect();}
else if(code==='KeyW'||code==='ArrowUp'&&G.mode!=='versus'){SEL.cursor=ORDER[(idx+ORDER.length-6)%ORDER.length];SEL.page=Math.floor(ORDER.indexOf(SEL.cursor)/ROSTER_PAGE);if(G.mode!=='team'){SEL.p1=SEL.cursor;SEL.l1=false;}AU.sfx('select');refreshSelect();}
else if(code==='KeyS'){SEL.cursor=ORDER[(idx+6)%ORDER.length];SEL.page=Math.floor(ORDER.indexOf(SEL.cursor)/ROSTER_PAGE);if(G.mode!=='team'){SEL.p1=SEL.cursor;SEL.l1=false;}AU.sfx('select');refreshSelect();}
else if(code==='PageUp'||code==='KeyQ'||code==='BracketLeft'){setRosterPage(SEL.page-1);}
else if(code==='PageDown'||code==='KeyE'||code==='BracketRight'){setRosterPage(SEL.page+1);}
else if(code==='KeyJ')tileClick(SEL.cursor);
else if(code==='ArrowLeft'&&G.mode==='versus'){if(!SEL.l2){SEL.p2=ORDER[(ORDER.indexOf(SEL.p2)+ORDER.length-1)%ORDER.length];AU.sfx('select');refreshSelect();}}
else if(code==='ArrowRight'&&G.mode==='versus'){if(!SEL.l2){SEL.p2=ORDER[(ORDER.indexOf(SEL.p2)+1)%ORDER.length];AU.sfx('select');refreshSelect();}}
else if((code==='Digit1'||code==='Numpad1')&&G.mode==='versus'){if(!SEL.l2){SEL.l2=true;AU.sfx('confirm');refreshSelect();}}
else if(code==='Enter'&&!onBtn)selGoto(3);
else if(code==='Escape'){if(G.mode==='team'&&(SEL.team1.length||SEL.team2.length)){SEL.team1=[];SEL.team2=[];SEL.teamPick=1;refreshSelect();AU.sfx('select');}
else if(G.mode==='kof'||G.mode==='tourteam'){SEL.team1=[];SEL.teamPick=1;refreshSelect();AU.sfx('select');}
else{SEL.l1=SEL.l2=false;SEL.active=1;selGoto(1);}}
else if(code==='KeyH'||code==='Slash')openGuide();break;}
case 'vs':if(code==='Enter'||code==='Escape'||code==='Space')G.vsT=0;break;
case 'bracket':if(code==='Enter'&&!onBtn)bracketPrimary();
else if(code==='KeyV'){const w=tourNextWatchable();if(w)startWatchMatch(w);}
else if(code==='KeyS')tourSkipOthers();
else if(code==='Escape')quitTour();break;
case 'fight':
if(code==='Space'||code==='Escape'){if(code==='Escape'&&performance.now()-lastFsExit<260)return;pauseGame(!G.paused);}
else if(G.paused){if(code==='KeyR')restartCurrent();else if(code==='Enter'&&!onBtn)pauseGame(false);}
else if(code==='Enter'&&G.watch)skipWatch();
else if(code==='KeyR'&&G.training){resetTraining();sysToast('↻ 道场已重置','位置 / 体力 / 斗气全部复位','#22e6ff');}
else if(code==='KeyH'||code==='Slash')openGuide();break;
case 'victory':if((code==='Enter'&&!onBtn)||code==='KeyR')victoryPrimary();else if(code==='Escape')quitTour();break;}}
function wireUI(){const on=(id,fn)=>{const el=$(id);if(el)el.addEventListener('click',fn);};
document.querySelectorAll('button').forEach(b=>{b.addEventListener('pointerenter',()=>AU.sfx('hover'));b.addEventListener('click',()=>b.blur());});
const goMode=m=>{G.mode=m;CFG.mode=m;G.kof=null;G.kofRestart=false;G.teams=null;TOUR.on=false;saveJSON('sf7_cfg',CFG);SEL.l1=SEL.l2=false;SEL.active=1;
if(m==='team'||m==='kof'||m==='tourteam'){SEL.team1=[];SEL.team2=[];SEL.teamPick=1;}SEL.step=2;AU.sfx('confirm');setScreen('select');};
on('btnKof',()=>goMode('kof'));on('btnTourTeam',()=>goMode('tourteam'));
 for(let i=0;i<6;i++)on('skinChip'+i,()=>{CFG.skins=CFG.skins||{};if(i===0)delete CFG.skins[SEL.cursor];else CFG.skins[SEL.cursor]=i;saveJSON('sf7_cfg',CFG);AU.sfx('select');refreshPreview();});
on('btnStart',()=>goMode('single'));
on('btnTournament',()=>goMode('tournament'));
on('btnGauntlet',()=>goMode('gauntlet'));
on('btnTeam',()=>goMode('team'));
on('btnVersus',()=>goMode('versus'));
on('btnSurvival',()=>goMode('survival'));
on('btnTimeAttack',()=>goMode('timeattack'));
on('btnTraining',()=>goMode('training'));
on('btnChaos',()=>goMode('chaos'));
on('btnStory',()=>{fillStory();openStory();});
on('btnStoryTop',()=>{if(G.storyOpen)closeStory();else{fillStory();openStory();}});
on('btnAch',openAch);
on('btnAchTop',()=>{if(G.storyOpen)closeStory();else openAch();});
on('btnStoryClose',closeStory);
 on('btnGuideTitle',openGuide);
 on('btnPvMore',()=>{openGuide();guideTab('gChars');});
on('btnGuideTop',()=>{if(G.guideOpen)closeGuide();else openGuide();});
on('btnGuideClose',closeGuide);
on('btnPauseTop',()=>{if(G.guideOpen)closeGuide();if(G.storyOpen)closeStory();pauseGame(!G.paused);});
on('btnSound',()=>{AU.unlock();AU.setOn(!AU.on);});
on('btnBgmNext',cycleTitleBgm);on('btnBgmToggle',toggleBgmOnly);
on('btnFull',()=>{AU.unlock();toggleFullscreen();});
['fullscreenchange','webkitfullscreenchange'].forEach(ev=>document.addEventListener(ev,onFsChange));
onFsChange();
on('btnSelBack',()=>{if(SEL.step>1){selGoto(SEL.step-1);}else{AU.sfx('select');setScreen('title');}});
on('btnStep1Next',()=>selGoto(2));on('btnSelPrev2',()=>selGoto(1));on('btnSelNext',()=>selGoto(3));on('btnSelPrev3',()=>selGoto(2));
on('btnRandom',()=>{SEL.cursor=pick(POOL);SEL.p1=SEL.cursor;SEL.l1=false;SEL.page=Math.floor(ORDER.indexOf(SEL.cursor)/ROSTER_PAGE);AU.sfx('select');refreshSelect();});
on('btnPgPrev',()=>setRosterPage(SEL.page-1));on('btnPgNext',()=>setRosterPage(SEL.page+1));
{const pd=$('pgDots');if(pd)pd.addEventListener('click',ev=>{const t=ev.target;const pg=t&&t.dataset?t.dataset.pg:null;if(pg!==null&&pg!==undefined)setRosterPage(+pg);});}
for(const k in MODE_IDS)on(MODE_IDS[k],()=>{G.mode=k;CFG.mode=k;saveJSON('sf7_cfg',CFG);SEL.l1=SEL.l2=false;
if(k==='team'){SEL.team1=[];SEL.team2=[];SEL.teamPick=1;}if(k==='kof'||k==='tourteam'){SEL.team1=[];SEL.teamPick=1;}
if(k!=='kof'){G.kof=null;G.kofRestart=false;}G.teams=null;TOUR.on=false;SEL.step=2;AU.sfx('confirm');refreshSelect();});
on('sz8',()=>{CFG.tourSize=8;saveJSON('sf7_cfg',CFG);AU.sfx('select');refreshSelect();});
on('sz16',()=>{CFG.tourSize=16;saveJSON('sf7_cfg',CFG);AU.sfx('select');refreshSelect();});
on('sz32',()=>{CFG.tourSize=32;saveJSON('sf7_cfg',CFG);AU.sfx('select');refreshSelect();});
for(let i=0;i<3;i++)on('diff'+i,()=>{G.diff=i;CFG.diff=i;saveJSON('sf7_cfg',CFG);AU.sfx('select');refreshSelect();});
on('turboSel',updateTurboLabels);on('qualSel',cycleQual);on('hudStyleSel',toggleHudStyle);on('btnHudStyle',toggleHudStyle);on('btnPauseQual',cycleQual);on('padSel',togglePad);on('btnPausePad',togglePad);
on('btnFight',launchFight);
on('btnMoreCfg',()=>{const b=$('cfgMoreBox');if(b){b.classList.toggle('hidden');$('btnMoreCfg').textContent=b.classList.contains('hidden')?'⚙ 更多设置（画质 / 极速 / 小键盘）▾':'收起更多设置 ▴';}});
const vs=$('scrVS');if(vs)vs.addEventListener('pointerdown',()=>{G.vsT=0;});
on('btnResume',()=>pauseGame(false));on('btnPauseGuide',openGuide);on('btnRestart',restartCurrent);
on('btnPauseTurbo',updateTurboLabels);on('btnPauseSound',()=>{AU.unlock();AU.setOn(!AU.on);});
on('btnQuit',()=>{AU.sfx('select');if(G.watch){G.watch=null;setScreen('bracket');}else setScreen('title');});
on('btnRematch',victoryPrimary);on('btnChange',victorySecondary);
on('btnMenu',()=>{AU.sfx('select');setScreen('title');});
on('btnBrNext',bracketPrimary);
on('btnBrWatch',()=>{const w=tourNextWatchable();if(w)startWatchMatch(w);});
on('btnBrSkip',tourSkipOthers);
on('btnBrBack',quitTour);on('btnBrMenu',quitTour);
document.querySelectorAll('#trainBar [data-dummy]').forEach(b=>b.addEventListener('click',()=>{if(!G.training)return;G.training.dummy=b.dataset.dummy;refreshTrainBar();AU.sfx('select');}));
document.querySelectorAll('#trainBar [data-flag]').forEach(b=>b.addEventListener('click',()=>{if(!G.training)return;const k=b.dataset.flag;G.training[k]=!G.training[k];refreshTrainBar();AU.sfx('select');}));
on('btnTrainReset',()=>{resetTraining();AU.sfx('confirm');});}
/* ================= loop ================= */
function resize(){const wrap=$('stageWrap'),aw=wrap.clientWidth,ah=wrap.clientHeight,s=Math.min(aw/W,ah/H);
$('stage').style.transform='translate(-50%,-50%) scale('+s+')';
const px=clamp((window.devicePixelRatio||1)*s,1,QUAL.level===0?1.25:1.75);G.px=px;
canvas.width=Math.round(W*px);canvas.height=Math.round(H*px);if(hudCanvas){hudCanvas.width=canvas.width;hudCanvas.height=canvas.height;}vignetteG=null;}
let last=performance.now(),acc=0,errCount=0;
function recoverFromError(err){errCount++;
try{G.cinema=null;G.freeze=null;G.hitstop=0;G.slow=0;
for(const f of G.f){if(!f)continue;
if(f.state==='thrown'||f.state==='throw'){f.state='idle';f.move=null;f.stun=0;f.y=0;f.vy=0;}
if(f.move&&!f.move.pose)f.move=null;
if(!isFinite(f.x)||!isFinite(f.y)){f.x=WORLD/2;f.y=0;f.vx=0;f.vy=0;}}
G.projectiles.length=0;}catch(e){}
if(errCount<=2){console.error('[SF7] recovered:',err);try{sysToast('⚠ 已自动恢复','检测到异常判定，已重置当前动作','#ffb02e');}catch(e){}}}
function logic(){G.frame++;
try{switch(G.screen){
 case 'title':updateFx();break;
case 'fight':if(!G.paused&&!G.guideOpen&&!G.storyOpen)fightSim();else{IN.press.length=0;}break;
case 'vs':G.vsT--;IN.press.length=0;if(G.vsT<=0)beginFight();break;
case 'victory':victorySim();IN.press.length=0;break;
case 'bracket':updateFx();IN.press.length=0;break;
default:IN.press.length=0;}}catch(err){recoverFromError(err);}}
function frame(now){requestAnimationFrame(frame);
const raw=now-last;let dt=Math.min(50,raw);last=now;
QUAL.ms=QUAL.ms*.9+Math.min(raw,80)*.1;
if(QUAL.auto){if(QUAL.ms>27){QUAL.lo++;QUAL.hi=0;}else if(QUAL.ms<17){QUAL.hi++;QUAL.lo=0;}else{QUAL.lo=0;QUAL.hi=0;}
if(QUAL.lo>36&&QUAL.level>0){QUAL.level--;QUAL.lo=0;resize();updateQualLabels();}
if(QUAL.hi>240&&QUAL.level<2){QUAL.level++;QUAL.hi=0;resize();updateQualLabels();}}
const step=1000/60;let speed=1;
if(G.screen==='fight')speed=(G.paused||G.guideOpen||G.storyOpen)?0:(G.turbo?1.28:1)*(G.slow>0?.3:1);
acc+=dt*speed;let n=0;while(acc>=step&&n<4){acc-=step;logic();n++;}if(n>=4)acc=0;
render(now);if(G.screen==='select')renderTiles();}
/* ================= init ================= */
window.SFFX={G,WORLD,GROUND,clamp,lerp,rnd,pick,addP,addMark,addTracer,addRing,addPillar,addDust,addText,sparks,shake,AU,STATS,SEL,MUSIC,BATTLE_TRACKS,WLFX,
  addShock,addArc,addGlyph,addStarBurst,addSmoke,addShard,addFlame,addLeaf,addBolt,addWisp,emitProj,resolveHit,damage,CHARS,SKINS,TIER_OF,skinIdx,skinPal};
if(typeof gl3dInit==='function')gl3dInit(window.SFFX);
buildBG();buildRoster();buildStagePicker();wireGuideTabs();buildCharMoves();buildMechPane();wireUI();IN.init();
updateSoundLabels();updateQualLabels();updatePadLabels();fillStory();
const tl=$('turboPauseLabel');tl.textContent=G.turbo?'ON':'OFF';tl.classList.toggle('off',!G.turbo);
resize();addEventListener('resize',resize);
setScreen('title');requestAnimationFrame(frame);
})();
