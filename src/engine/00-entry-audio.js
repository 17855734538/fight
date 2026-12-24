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
