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
