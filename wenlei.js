/* ============================================================
   wenlei.js —— VER 14.0 · 龙的传人-许文磊（XU WENLEI · DRAGON HEIR）
   ─ 独立角色包：专属姿势 / 程序化步态 / 赤色道服建模 / 专属龙魂特效钩子
   ─ 建模重点：黑短发层次与冷色轮廓光、利落剑眉与修长星目（无眼镜）、
      赤红空手道服的交叠衣襟与褶皱、黑带绳结与垂带、裸足与脚趾、
      小臂筋线、指节与掌纹、胸前金龙刺绣、腰间龙纹垂带。
   ─ 动作重点：空手道发力——蓄势(沉腰)→急起→命中(绷紧)→随动→回稳；
      待机踮步呼吸、行走/奔跑摆臂与道服摆动、胜利「抱拳/举拳」与盘龙绕身。
   ─ 特效重点：赤金色「龙魂」体系——龙珠环绕、觉醒盘龙、神龙冲拳、
      龙鳞架势、地脉龙涌、天降神龙、奥义「龙腾四海」演出。
   ============================================================ */

/* 13 元姿势：[hy,hx,lean,bhx,bhy,fhx,fhy,bfx,bfy,ffx,ffy,hdx,hdy]
   hy/hx=髋部；lean=躯干前倾；b/f 前缀=后/前手脚目标；hd=头部微调。
   腿长约束 2×27.5，全部着地姿势的髋高均已按约束校对。 */
const WL_POSES={
 /* —— 生活姿态 —— */
 wlIdle:      [-50,   0, .06, -12,-46, 16,-50, -15,  0, 15,  0,  0,  0],
 wlCrouch:    [-36,   0, .20, -15,-36, 17,-38, -16,  0, 17,  0,  0,  1],
 wlJump:      [-50,   0, .06, -20,-60, 16,-64, -15,-20, 15,-26,  0,  0],
 wlFall:      [-49,  -2,-.02, -24,-58, 14,-62, -17, -8, 13,-18,  0,  0],
 wlGuard:     [-48,   0, .04,   6,-62, 23,-76, -14,  0, 15,  0,  0,  0],
 wlGuardLow:  [-35,   0, .14,   4,-48, 19,-58, -15,  0, 16,  0,  0,  0],
 wlIntro:     [-50,   0, .04, -15,-47, 16,-50, -14,  0, 13,  0,  0,  0],
 wlWin:       [-50,   0,-.02, -15,-44, 32,-99, -13,  0, 14,  0,  1, -2],
 wlDash:      [-46,   0, .34, -22,-50, 26,-56, -17, -4, 22, -8,  2,  1],
 wlBackdash:  [-49,   0,-.16, -10,-56, 20,-62, -10, -6, 18,  0, -1,  1],
 /* —— 基础空手道动作 —— */
 wlJab:       [-50,   0, .16,  -8,-62, 48,-82, -15,  0, 15,  0,  1,  0],
 wlJabW:      [-50,  -1, .06, -16,-48,  6,-52, -15,  0, 15,  0,  0,  0],
 wlJabF:      [-50,   1, .14, -10,-58, 28,-70, -15,  0, 15,  0,  0,  0],
 wlJab2:      [-50,   1, .22,  -6,-60, 52,-84, -15,  0, 16,  0,  1,  0],
 wlJab2W:     [-50,  -1, .08, -16,-48,  8,-54, -15,  0, 15,  0,  0,  0],
 wlJab2F:     [-50,   1, .18,  -8,-58, 30,-72, -15,  0, 16,  0,  0,  0],
 wlCJab:      [-36,   0, .24, -10,-40, 40,-52, -16,  0, 17,  0,  1,  0],
 wlCJabW:     [-36,   0, .14, -14,-36,  4,-40, -16,  0, 17,  0,  0,  0],
 wlCJabF:     [-36,   1, .20, -10,-38, 24,-46, -16,  0, 17,  0,  0,  0],
 wlKick:      [-50,   0, .02, -18,-50, 16,-56,  -8,  0, 48,-46,  0,  0],
 wlKickW:     [-50,  -1, .08, -18,-50, 12,-56, -10,  0, 12,-24,  0,  0],
 wlKickF:     [-49,   1, .06, -18,-50, 18,-54,  -8,  0, 36,-30,  0,  0],
 wlCKick:     [-36,   0, .12, -14,-38, 14,-44, -10,  0, 42,-10,  0,  0],
 wlCKickW:    [-36,   0, .16, -14,-38, 10,-42, -12,  0, 12,-12,  0,  0],
 wlCKickF:    [-36,   1, .10, -14,-38, 14,-42, -10,  0, 34, -8,  0,  0],
 wlSweep:     [-28,   0, .22, -20,-22, 12,-30, -14,  0, 50, -6,  0,  2],
 wlSweepW:    [-34,   0, .20, -16,-32, 10,-38, -16,  0, 10, -8,  0,  1],
 wlSweepF:    [-29,   1, .18, -20,-20, 12,-28, -14,  0, 42, -4,  0,  2],
 wlHighKick:  [-50,  -1,-.16, -26,-48,  6,-70,  -6,  0, 46,-84,  0,  0],
 wlHighKickW: [-50,  -1, .04, -18,-50, 10,-58, -12,  0, 14,-20,  0,  0],
 wlHighKickF: [-49,   1,-.08, -24,-48,  8,-68,  -8,  0, 38,-66,  0,  0],
 wlStep:      [-50,   0, .10, -18,-50, 18,-56, -10,  0, 44,-34,  0,  0],
 wlStepW:     [-50,   0, .04, -18,-50, 12,-56, -14,  0, 14,-14,  0,  0],
 wlStepF:     [-50,   1, .08, -18,-50, 18,-54, -12,  0, 34,-20,  0,  0],
 wlAirKick:   [-50,   0, .10, -22,-60, 14,-62, -16,-18, 40,-36,  0,  0],
 wlAirKickW:  [-50,   0, .04, -22,-60, 12,-62, -16,-14, 14,-24,  0,  0],
 wlAirKickF:  [-50,   0, .06, -22,-60, 14,-60, -16,-12, 32,-22,  0,  0],
 wlDashPunch: [-48,   0, .28, -10,-60, 48,-80, -15, -4, 20, -8,  1,  0],
 wlDashPunchW:[-50,  -1, .06, -16,-48, 10,-54, -14,  0, 14,-12,  0,  0],
 wlDashPunchF:[-48,   1, .22, -12,-58, 32,-72, -15, -4, 20, -8,  1,  0],
 wlShoulder:  [-47,   1, .30, -16,-56, 38,-70, -18, -4, 18,-16,  2,  0],
 wlShoulderW: [-50,  -1, .06, -18,-48, 12,-54, -14,  0, 15,  0,  0,  0],
 wlShoulderF: [-47,   2, .24, -18,-54, 30,-66, -18, -4, 18,-12,  2,  0],
 wlSlide:     [-26,   0,-.30, -22,-16, 24,-20, -22, -2, 50, -4,  0,  2],
 wlSlideW:    [-38,   0, .10, -18,-34, 14,-40, -14,  0, 16,  0,  0,  1],
 wlSlideF:    [-27,   1,-.24, -22,-14, 22,-18, -22, -2, 42, -4,  0,  2],
 wlElbow:     [-48,   2, .34, -10,-60, 42,-74, -16, -2, 16, -8,  2,  0],
 wlElbowW:    [-50,  -2, .04, -16,-50, 10,-54, -14,  0, 15,  0,  0,  0],
 wlElbowF:    [-49,   1, .28, -10,-60, 32,-70, -16, -2, 16, -8,  1,  0],
 wlRisePalm:  [-58,   0,-.22, -20,-54, 22,-118, -14, 0, 18, -6,  0, -1],
 wlRisePalmW: [-36,   0, .24, -12,-32, 16,-38, -16,  0, 17,  0,  0,  1],
 wlRisePalmF: [-54,   0,-.08, -20,-56, 26,-98, -14,  0, 17, -4,  0,  0],
 wlParry:     [-48,   0,-.04,   6,-66, 24,-72, -14,  0, 14,  0,  0,  0],
 wlParryW:    [-50,   0,-.02,  -2,-56, 10,-60, -14,  0, 14,  0,  0,  0],
 wlDive:      [-50,   0, .30, -26,-58,  8,-60, -16,-22, 34,-52,  1,  0],
 wlDiveW:     [-50,   0, .10, -22,-62, 14,-64, -16,-20, 14,-26,  0,  0],
 wlDiveF:     [-50,   1, .26, -26,-56, 12,-58, -16,-16, 30,-40,  1,  0],
 /* —— U 游龙三式 —— */
 wlU1:        [-49,   2, .24, -12,-60, 54,-84, -16,  0, 20,  0,  1,  0],
 wlU1W:       [-50,  -2, .02, -16,-48,  4,-52, -15,  0, 15,  0,  0,  0],
 wlU1F:       [-49,   3, .20, -12,-60, 36,-74, -16,  0, 20,  0,  1,  0],
 wlU2:        [-52,  -2,-.30, -30,-56, 16,-72,  -4,  0, 48,-90,  0,  0],
 wlU2W:       [-48,   2, .16, -20,-50, 14,-58, -14,  0, 22,-14,  0,  0],
 wlU2F:       [-50,   2,-.10, -28,-54, 12,-68,  -8,  0, 42,-70,  0,  0],
 wlPalm:      [-48,   3, .16,  -2,-72, 46,-82, -18,  0, 22,  0,  1,  0],
 wlPalmW:     [-50,  -2,-.04, -16,-48, -2,-54, -14,  0, 15,  0,  0,  0],
 wlPalmF:     [-48,   3, .12,  -6,-68, 36,-78, -18,  0, 22,  0,  1,  0],
 /* —— 下+U 潜龙·扫渊 —— */
 wlLowSweep:  [-30,   2, .10, -24,-18, 28,-28, -12,  0, 52, -6,  0,  2],
 wlLowSweepW: [-36,  -1, .18, -18,-30, 12,-38, -15,  0, 16,  0,  0,  1],
 wlLowSweepF: [-31,   2, .06, -24,-16, 24,-26, -14,  0, 46, -4,  0,  2],
 /* —— I 龙鳞·反震架势 / 龙鳞·冲 —— */
 wlEx:        [-47,   0, .04,   8,-64, 24,-72, -15,  0, 15,  0,  0,  0],
 wlExW:       [-46,   0, .12, -12,-46,  8,-54, -15,  0, 15,  0,  0,  0],
 wlExF:       [-48,   0, .02,  12,-62, 28,-74, -15,  0, 15,  0,  0,  0],
 /* —— 下+I 龙鳞·崩地 —— */
 wlGroundSlam:  [-30, 0, .42, 26,-12, 32,-10, -16,  0, 18,  0,  2,  2],
 wlGroundSlamW: [-50, 0,-.06, -12,-48,  4,-54, -14,  0, 14,  0, -1, -1],
 wlGroundSlamF: [-32, 0, .38, 24,-14, 30,-12, -16,  0, 18,  0,  2,  2],
 /* —— O 龙腾·踏云 / 龙腾·天坠 —— */
 wlRiseKick:  [-56,  -2,-.16, -18,-52, 22,-118, -8,-24, 30,-58,  0, -1],
 wlRiseKickW: [-36,   0, .26, -14,-34, 14,-40, -16,  0, 17,  0,  0,  1],
 wlRiseKickF: [-52,  -1, .02, -18,-52, 24,-98, -12,-14, 28,-40,  0,  0],
 wlDiveKick:  [-52,   2, .34, -26,-58, 12,-60, -18,-24, 36,-70,  1,  0],
 wlDiveKickW: [-54,   0,-.06, -22,-62, 16,-70, -16,-26, 20,-48,  0,  0],
 wlDiveKickF: [-52,   2, .30, -26,-56, 14,-58, -18,-20, 34,-56,  1,  0],
 /* —— 下+O 龙腾·四海 —— */
 wlCommand:   [-50,   0,-.10, -14,-58, 20,-128, -15,  0, 15,  0,  0, -2],
 wlCommandW:  [-46,   0, .10, -16,-46,  6,-56, -16,  0, 16,  0,  0,  1],
 wlCommandF:  [-46,   2, .26, -14,-56, 28,-44, -18,  0, 20,  0,  2,  1],
 /* —— 奥义 —— */
 wlSuperW:    [-48,  -2, .06, -18,-50,  6,-52, -15,  0, 15,  0,  0,  0],
 wlSuperF:    [-48,   3, .18,  -2,-72, 48,-86, -18,  0, 22,  0,  1, -1]
};

/* ============================================================
   动画层：空手道四段式发力 + 生活步态
   ============================================================ */
function wlClamp(v,a,b){return v<a?a:v>b?b:v;}
function wlMix(a,b,k){return a+(b-a)*k;}
function wlPoseLerp(a,b,k){const o=new Array(13);for(let i=0;i<13;i++)o[i]=a[i]+(b[i]-a[i])*k;return o;}
function wlEaseIn(t){t=wlClamp(t,0,1);return t*t*t;}
function wlEaseOut(t){t=wlClamp(t,0,1);return 1-Math.pow(1-t,4);}
function wlEaseInOut(t){t=wlClamp(t,0,1);return t*t*(3-2*t);}
function wlEaseOutBack(t){t=wlClamp(t,0,1);const c=1.18;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2);}

function wlIdlePose(f){
 const p=WL_POSES.wlIdle.slice(),t=f.animT;
 const br=Math.sin(t*.055),sw=Math.sin(t*.034+.6),bounce=Math.sin(t*.07+1.1);
 p[0]+=br*1.05+bounce*.35;
 p[2]+=br*.016+sw*.007;
 p[3]+=-sw*1.8;p[4]+=bounce*1.9;
 p[5]+=sw*2.1;p[6]+=bounce*1.6;
 p[11]=1+Math.sin(t*.031)*.9;p[12]=1+Math.cos(t*.043)*.5;
 return p;
}
function wlWalkPose(f){
 const t=f.animT,c=t*.23,s=Math.sin(c),co=Math.cos(c),p=WL_POSES.wlIdle.slice();
 p[0]=-49.4+Math.abs(s)*2.1+Math.sin(c*2)*.45;
 p[2]=.11+s*.02;
 p[3]=-11-s*14;p[4]=-67+co*1.8;
 p[5]=20+s*13;p[6]=-71-co*1.9;
 p[7]=-15+s*15;p[8]=-Math.max(0,co)*8.5;
 p[9]=15-s*15;p[10]=-Math.max(0,-co)*8.5;
 p[11]=1+s*.6;p[12]=1+Math.abs(co)*.5;
 return p;
}
function wlRunPose(f){
 const t=f.animT,c=t*.43,s=Math.sin(c),co=Math.cos(c),p=WL_POSES.wlIdle.slice();
 p[0]=-46.6+Math.abs(s)*3.0;
 p[2]=.30+s*.032;
 p[3]=-9-s*22;p[4]=-69-Math.max(0,co)*6;
 p[5]=22+s*20;p[6]=-73-Math.max(0,-co)*6;
 p[7]=-16+s*24;p[8]=-Math.max(0,co)*16-Math.max(0,s)*4;
 p[9]=15-s*24;p[10]=-Math.max(0,-co)*16-Math.max(0,-s)*4;
 p[11]=1.4+Math.sin(c*2)*.55;p[12]=1.2+Math.abs(co)*.55;
 return p;
}
function wlWinPose(f){
 /* 胜利：右拳高举、左拳收腰，脚下马步微沉，衣摆与垂带随风 */
 const p=WL_POSES.wlWin.slice(),t=f.animT,b=Math.sin(t*.09),b2=Math.sin(t*.13+1.2);
 p[0]+=-Math.abs(Math.sin(t*.08))*1.8+b*.4;p[2]+=b*.012;
 p[5]+=b2*1.4;p[6]+=b2*1.8;p[3]+=b*1.2;p[11]+=Math.sin(t*.07)*.8;p[12]=Math.sin(t*.05)*.6;
 return p;
}
/* 供给 engine.getPose 的生活姿态；返回 null 则交回通用受击/倒地处理 */
function wlLivingPose(f){
 if(!f.CH||f.CH.weapon!=='dragonheir')return null;
 const W=WL_POSES,t=f.animT;
 if(f.move)return null;
 if(f.state==='intro'){
  const p=W.wlIntro.slice(),s=Math.sin(t*.05),s2=Math.sin(t*.037+1.3);
  p[0]+=s*.9;p[2]+=s*.014;p[4]+=Math.cos(t*.042)*1.3;p[6]+=Math.cos(t*.042+.5)*1.3;p[3]+=s2*1.2;p[5]-=s2*1.4;
  p[11]+=Math.sin(t*.03)*1.0;return p;
 }
 if(f.state==='win')return wlWinPose(f);
 if(f.state==='land')return wlPoseLerp(W.wlCrouch,W.wlIdle,wlEaseOut(1-wlClamp(f.stateT/5,0,1)));
 if(f.state==='guard'||f.state==='block'){const p=(f.blockLow?W.wlGuardLow:W.wlGuard).slice();p[0]+=Math.sin(t*.075)*.9;p[4]+=Math.sin(t*.06)*.8;return p;}
 if(f.state==='run')return wlRunPose(f);
 if(f.state==='dash'){
  const p=W.wlDash.slice(),k=Math.sin(t*.35)*1.6;p[3]+=k;p[5]-=k;p[0]+=Math.abs(k)*.3;return p;
 }
 if(f.state==='backdash'){
  const p=W.wlBackdash.slice(),k=Math.sin(t*.3)*1.2;p[5]+=k;p[3]-=k*.6;return p;
 }
 if(f.state==='super'){
  const p=W.wlSuperW.slice(),pulse=Math.sin(t*.22);
  p[0]+=pulse*.8;p[3]+=pulse*1.6;p[5]-=pulse*1.8;p[11]+=pulse*.8;return p;
 }
 if(f.state==='jump'||f.y<0){
  const base=f.vy<0?W.wlJump:W.wlFall,p=base.slice(),k=wlClamp((f.vy||0)/24,-.6,.6);
  p[3]+=Math.sin(t*.17)*2.6;p[5]-=Math.sin(t*.17)*2.0;p[0]+=k*1.1;
  if(f.CH.weapon==='dragonheir'&&f.vy>6){p[9]+=6;p[10]-=8;}return p;
 }
 if(f.state==='crouch'){const p=W.wlCrouch.slice();p[0]+=Math.sin(t*.06)*.9;p[2]+=Math.sin(t*.045)*.014;return p;}
 if(f.state==='walk')return wlWalkPose(f);
 if(f.state==='idle')return wlIdlePose(f);
 return null;
}
/* 供给 engine.attackPose：预兆(沉腰)→蓄势(缓入)→命中(绷紧)→随动(惯性延伸)→回稳(阻尼回弹) */
function wlAttackPose(f){
 const m=f.move,t=f.moveT,pose=(m&&m.pose)||'wlU1',W=WL_POSES;
 const base=(m.crouch?W.wlCrouch:(m.air||f.y<0)?W.wlJump:W.wlIdle);
 const act=W[pose]||W.wlJab;
 const wind=W[pose+'W']||null,follow=W[pose+'F']||null;
 const su=Math.max(1,m.startup||1),ac=Math.max(0,m.active||0),rec=Math.max(1,m.recovery||1);
 const total=su+ac+rec;
 if(!wind&&!follow){
  if(t<su)return wlPoseLerp(base,act,wlEaseInOut(t/su));
  if(t<su+ac)return act.slice();
  const p=wlPoseLerp(act,base,wlEaseInOut((t-su-ac)/Math.max(1,total-su-ac)));
  p[0]+=Math.sin(wlClamp((t-su-ac)/Math.max(1,total-su-ac),0,1)*Math.PI)*.8;return p;
 }
 const wWind=Math.max(1,Math.round(su*.50));
 if(t<=wWind)return wlPoseLerp(base,wind||act,wlEaseOut(t/wWind));
 if(t<su)return wlPoseLerp(wind||act,act,wlEaseIn((t-wWind)/Math.max(1,su-wWind)));
 if(t<=su+ac){
  if(!follow||!ac)return act.slice();
  /* 命中帧：由发力点向随动姿态「甩出」，保留继续延伸的张力 */
  const k=wlEaseOut((t-su)/ac);
  return wlPoseLerp(act,follow,k*.42);
 }
 const rt=t-su-ac;
 if(!follow){
  const u=wlClamp(rt/rec,0,1),p=wlPoseLerp(act,base,wlEaseInOut(u));
  p[0]+=Math.sin(u*Math.PI*2)*.8*(1-u);p[2]+=Math.sin(u*Math.PI)*.03*(1-u);return p;
 }
 const hold=rec*.30;
 if(rt<=hold)return wlPoseLerp(act,follow,wlEaseOut(.42+.58*(rt/Math.max(1,hold))));
 const u=wlClamp((rt-hold)/Math.max(1,rec-hold),0,1);
 const p=wlPoseLerp(follow,base,wlEaseInOut(u));
 p[0]+=Math.sin(u*Math.PI)*1.7*(1-u);p[2]+=Math.sin(u*Math.PI)*.02*(1-u);
 return p;
}

/* ============================================================
   通用绘制工具（本地坐标系）
   ============================================================ */
function wlRGB(hex){
 if(Array.isArray(hex))return hex;
 let s=String(hex||'#ffffff').replace('#','');
 if(s.indexOf('rgb')===0){const m=s.match(/(\d+)[^\d]+(\d+)[^\d]+(\d+)/);return m?[+m[1],+m[2],+m[3]]:[255,255,255];}
 if(s.length===3)s=s[0]+s[0]+s[1]+s[1]+s[2]+s[2];
 return [parseInt(s.slice(0,2),16)||0,parseInt(s.slice(2,4),16)||0,parseInt(s.slice(4,6),16)||0];
}
function wlShade(col,k){const a=wlRGB(col);return 'rgb('+a.map(v=>wlClamp(Math.round(v*k),0,255)).join(',')+')';}
function wlLight(col,k){const a=wlRGB(col);return 'rgb('+a.map(v=>wlClamp(Math.round(v+(255-v)*k),0,255)).join(',')+')';}
function wlRGBA(col,a){const v=wlRGB(col);return 'rgba('+v[0]+','+v[1]+','+v[2]+','+a+')';}
function wlMixHex(a,b,k){const A=wlRGB(a),B=wlRGB(b);return 'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*k)).join(',')+')';}
function wlRR(c,x,y,w,h,r){r=Math.min(r,w/2,h/2);c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
function wlSeg(c,x1,y1,x2,y2,w,col,alpha){
 if(alpha!==undefined)c.globalAlpha=alpha;
 c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();
 if(alpha!==undefined)c.globalAlpha=1;
}
function wlIK(rx,ry,tx,ty,l1,l2,bend){
 let dx=tx-rx,dy=ty-ry;const dist=Math.hypot(dx,dy)||.001,max=l1+l2-.35;
 if(dist>max){tx=rx+dx/dist*max;ty=ry+dy/dist*max;dx=tx-rx;dy=ty-ry;}
 const d2=Math.hypot(dx,dy)||.001,a=Math.atan2(dy,dx),co=wlClamp((l1*l1+d2*d2-l2*l2)/(2*l1*d2),-1,1),ang=a+bend*Math.acos(co);
 return {jx:rx+Math.cos(ang)*l1,jy:ry+Math.sin(ang)*l1,tx,ty};
}
function wlEdgeCol(pal){const a=wlRGB((pal&&pal.suit)||'#b3121f');const lum=(a[0]*.3+a[1]*.59+a[2]*.11)/255;return lum<.20?'rgba(140,186,230,.86)':'rgba(26,8,12,.92)';}
function wlGlow(c,x,y,r,col,a){
 const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,wlRGBA(col,a));g.addColorStop(.45,wlRGBA(col,a*.5));g.addColorStop(1,wlRGBA(col,0));
 c.save();c.globalCompositeOperation='lighter';c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);c.restore();
}
/* 椭圆描边环（透视光环 / 龙珠环） */
function wlRing(c,x,y,rx,ry,col,w,alpha,rot){
 c.save();if(alpha!==undefined)c.globalAlpha=alpha;c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.ellipse(x,y,rx,ry,rot||0,0,Math.PI*2);c.stroke();c.restore();
}

/* ============================================================
   神龙绘制：wlDrawDragon —— 蛇形龙身 + 背鳍 + 鳞纹 + 龙首（角/须/鬃/牙）
   原点为龙身中段；len 为总长，scale 缩放，phase 驱动游动相位，dir=1 头朝右
   ============================================================ */
function wlDragonPts(len,scale,phase,dir,amp,thick){
 const N=24,pts=[];
 for(let i=0;i<=N;i++){
  const u=i/N;
  const px=(u-.5)*len*dir;
  const wave=Math.sin(phase-u*5.6);
  const py=-Math.sin(u*Math.PI)*len*.10*amp+wave*len*.075*amp*(.28+u*.72);
  const r=(.30+.70*Math.pow(u,.80))*thick*1.28*scale;
  pts.push({x:px,y:py,r,u});
 }
 return pts;
}
function wlDrawDragon(c,x,y,len,scale,phase,col,col2,alpha,dir,opts){
 opts=opts||{};dir=dir===undefined?1:dir;
 const amp=opts.amp===undefined?1:opts.amp,thick=opts.thick===undefined?10.5:opts.thick;
 const pts=wlDragonPts(len,scale,phase,dir,amp,thick);
 c.save();c.translate(x,y);c.globalAlpha=alpha===undefined?1:alpha;c.lineJoin='round';c.lineCap='round';
 const A=wlRGB(col),B=wlRGB(col2);
 const bodyCol='rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*.35)).join(',')+')';
 const bodyDark=wlShade(col,.62),belly=wlLight(col2,.2);
 /* —— 尾部飘焰（尾端 2 片鳍） —— */
 const tail=pts[0],tail2=pts[2];
 const ta=Math.atan2(tail.y-tail2.y,tail.x-tail2.x);
 c.fillStyle=wlRGBA(col2,.72);
 for(let k=-1;k<=1;k++){c.save();c.translate(tail.x,tail.y);c.rotate(ta+k*.55+Math.sin(phase*2)*.12);
  c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-len*.06,-thick*.9*scale,-len*.115,-thick*1.4*scale*Math.abs(k)+ -len*.02*k);c.quadraticCurveTo(-len*.05,-thick*.5*scale,0,0);c.closePath();c.fill();c.restore();}
 /* —— 龙身轮廓（填充带） —— */
 const up=[],dn=[],norm=[];
 for(let i=0;i<pts.length;i++){
  const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)];
  let tx=b.x-a.x,ty=b.y-a.y;const tl=Math.hypot(tx,ty)||1;tx/=tl;ty/=tl;
  const nx=-ty,ny=tx;norm.push({nx,ny,tx,ty});
  up.push({x:pts[i].x+nx*pts[i].r,y:pts[i].y+ny*pts[i].r});
  dn.push({x:pts[i].x-nx*pts[i].r,y:pts[i].y-ny*pts[i].r});
 }
 /* —— 背鳍（先画在身后，锯齿火焰状） —— */
 for(let i=3;i<pts.length-2;i+=2){
  const p=pts[i],n=norm[i],r=p.r;
  const bx=p.x+n.nx*r*.82,by=p.y+n.ny*r*.82;
  const fl=r*.92*(.72+.28*Math.sin(phase*1.3+i));
  const dx=n.tx,dy=n.ty;
  c.fillStyle=wlRGBA(col2,.9);
  c.beginPath();c.moveTo(bx-dx*r*.62,by-dy*r*.62);
  c.quadraticCurveTo(bx+n.nx*fl*.5-dx*r*.2,by+n.ny*fl*.5-dy*r*.2,bx+n.nx*fl-dx*r*1.2,by+n.ny*fl-dy*r*1.2);
  c.quadraticCurveTo(bx+n.nx*fl*.4+dx*r*.2,by+n.ny*fl*.4+dy*r*.2,bx+dx*r*.5,by+dy*r*.5);
  c.closePath();c.fill();
 }
 /* —— 龙身填充 —— */
 c.beginPath();c.moveTo(up[0].x,up[0].y);
 for(let i=1;i<up.length;i++)c.quadraticCurveTo(pts[i].x+norm[i].nx*pts[i].r*1.04,pts[i].y+norm[i].ny*pts[i].r*1.04,up[i].x,up[i].y);
 for(let i=dn.length-1;i>=0;i--)c.lineTo(dn[i].x,dn[i].y);
 c.closePath();
 const grad=c.createLinearGradient(up[12].x,up[12].y-20,dn[8].x,dn[8].y+30);
 grad.addColorStop(0,wlLight(col,.2));grad.addColorStop(.45,bodyCol);grad.addColorStop(1,bodyDark);
 c.fillStyle=grad;c.fill();
 c.strokeStyle='rgba(40,12,8,.55)';c.lineWidth=Math.max(1,1.3*scale);c.stroke();
 /* —— 龙爪（前二后二，覆于龙身下缘） —— */
 if(opts.legs!==false){
  for(const li of [.20,.46]){
   const i=Math.round(li*(pts.length-1)),p=pts[i],n=norm[i],r=p.r;
   const sgn=(up[i].y<dn[i].y)?1:-1;
   const lx=p.x-n.nx*r*.34*sgn,ly=p.y-n.ny*r*.34*sgn;
   const reach=r*2.85,sway=Math.sin(phase*1.6+i)*r*.5,reachX=dir*r*1.35;
   const kx2=lx+reachX*.55+sway,ky2=ly+reach*.62;
   const fx2=lx+reachX+sway*1.4,fy2=ly+reach*1.02;
   wlSeg(c,lx,ly,kx2,ky2,Math.max(2.6,r*.72),bodyDark);
   wlSeg(c,lx,ly,kx2,ky2,Math.max(1.6,r*.46),bodyCol);
   wlSeg(c,kx2,ky2,fx2,fy2,Math.max(2.2,r*.56),bodyDark);
   wlSeg(c,kx2,ky2,fx2,fy2,Math.max(1.3,r*.32),wlLight(col,.08));
   c.strokeStyle=col2;c.lineWidth=Math.max(1.5,r*.3);c.lineCap='round';
   for(let k=-1;k<=1;k++){
    const cxx=fx2+dir*r*.12,cyy=fy2+r*.08;
    c.beginPath();c.moveTo(cxx,cyy);c.quadraticCurveTo(cxx+dir*r*.86+k*r*.4,cyy+r*.5,cxx+dir*r*.8+k*r*.72,cyy+r*1.12);c.stroke();
   }
  }
 }
 /* —— 腹甲（沿龙身下侧的亮带 + 横节） —— */
 c.beginPath();
 for(let i=0;i<pts.length;i++){const p=pts[i],n=norm[i];const px=p.x-n.nx*p.r*.64,py=p.y-n.ny*p.r*.64;if(i===0)c.moveTo(px,py);else c.lineTo(px,py);}
 c.strokeStyle=wlRGBA(belly,.58);c.lineWidth=Math.max(1.4,3.0*scale);c.stroke();
 c.strokeStyle=wlRGBA(bodyDark,.42);c.lineWidth=Math.max(.8,1.0*scale);
 for(let i=2;i<pts.length-1;i+=2){const p=pts[i],n=norm[i],r=p.r;c.beginPath();c.moveTo(p.x-n.nx*r*.98,p.y-n.ny*r*.98);c.lineTo(p.x-n.nx*r*.30,p.y-n.ny*r*.30);c.stroke();}
 /* —— 鳞纹 —— */
 c.strokeStyle=wlRGBA(bodyDark,.55);c.lineWidth=Math.max(.9,1.15*scale);
 for(let i=3;i<pts.length-1;i+=2){
  const p=pts[i],n=norm[i],r=p.r*.62;
  c.beginPath();c.arc(p.x-n.nx*r*.25,p.y-n.ny*r*.25,r*.86,Math.atan2(n.ny,n.nx)-1.15,Math.atan2(n.ny,n.nx)+1.15);c.stroke();
 }
 /* —— 龙首 —— */
 const hp=pts[pts.length-1],hp2=pts[pts.length-3];
 const ha=Math.atan2(hp.y-hp2.y,hp.x-hp2.x),hr=hp.r;
 c.save();c.translate(hp.x,hp.y);c.rotate(ha);c.scale(1.16,1.16);
 /* 鬃毛 */
 c.fillStyle=wlRGBA(col,.92);
 for(let k=0;k<4;k++){const a=-1.9+k*.42;c.beginPath();c.moveTo(-hr*.35,-hr*.5-k*1.6*scale);c.quadraticCurveTo(-hr*1.5*Math.cos(a)*.6-hr*.6,-hr*(1.35+k*.2),-hr*(1.55+k*.3)*Math.cos(k*.4),-hr*(.62+k*.42));c.closePath();c.fill();}
 /* 头颅 */
 const hg=c.createLinearGradient(-hr, -hr, hr*2.4, hr);
 hg.addColorStop(0,bodyCol);hg.addColorStop(.6,wlLight(col,.14));hg.addColorStop(1,bodyDark);
 c.fillStyle=hg;
 c.beginPath();c.moveTo(-hr*.9,-hr*.72);
 c.quadraticCurveTo(hr*.4,-hr*1.34,hr*1.36,-hr*.62);        /* 额顶 */
 c.quadraticCurveTo(hr*2.02,-hr*.48,hr*2.46,0);             /* 上吻 */
 c.quadraticCurveTo(hr*2.34,hr*.26,hr*1.9,hr*.2);           /* 上唇 */
 c.lineTo(hr*1.55,hr*.52);                                  /* 口内 */
 c.quadraticCurveTo(hr*1.0,hr*1.02,hr*.15,hr*.95);          /* 下颌 */
 c.quadraticCurveTo(-hr*.6,hr*.82,-hr*.95,hr*.2);c.closePath();c.fill();
 c.strokeStyle='rgba(40,12,8,.6)';c.lineWidth=Math.max(1,1.1*scale);c.stroke();
 /* 下颚 */
 c.fillStyle=bodyDark;c.beginPath();c.moveTo(-hr*.18,hr*.78);c.quadraticCurveTo(hr*.8,hr*1.06,hr*1.62,hr*.58);c.quadraticCurveTo(hr*1.15,hr*1.22,hr*.1,hr*1.05);c.closePath();c.fill();
 /* 牙 */
 c.fillStyle='#fff6e0';
 for(let k=0;k<3;k++){const tx2=hr*(1.42+k*.28);c.beginPath();c.moveTo(tx2,hr*.2);c.lineTo(tx2+hr*.1,hr*.5);c.lineTo(tx2+hr*.2,hr*.2);c.closePath();c.fill();}
 /* 鹿角 */
 c.strokeStyle=col2;c.lineWidth=Math.max(1.4,hr*.17);c.lineCap='round';
 c.beginPath();c.moveTo(hr*.25,-hr*.9);c.quadraticCurveTo(-hr*.15,-hr*2.05,-hr*1.05,-hr*2.2);c.stroke();
 c.beginPath();c.moveTo(-hr*.25,-hr*1.62);c.quadraticCurveTo(-hr*.72,-hr*1.85,-hr*1.15,-hr*1.55);c.stroke();
 c.beginPath();c.moveTo(hr*.62,-hr*1.02);c.quadraticCurveTo(hr*.5,-hr*1.85,-hr*.05,-hr*2.32);c.stroke();
 /* 龙须 */
 c.strokeStyle=wlRGBA(col2,.95);c.lineWidth=Math.max(1,hr*.11);
 c.beginPath();c.moveTo(hr*2.3,-hr*.05);c.bezierCurveTo(hr*3.05,-hr*.55,hr*3.3,hr*.5,hr*3.9,hr*.12+Math.sin(phase*2.2)*hr*.25);c.stroke();
 c.beginPath();c.moveTo(hr*2.15,hr*.18);c.bezierCurveTo(hr*2.9,hr*.9,hr*3.05,hr*.15,hr*3.62,hr*.8+Math.cos(phase*2)*hr*.2);c.stroke();
 /* 眉骨与眼 */
 c.fillStyle=wlRGBA(col2,.95);c.beginPath();c.moveTo(hr*.52,-hr*.62);c.quadraticCurveTo(hr*1.06,-hr*.92,hr*1.52,-hr*.52);c.quadraticCurveTo(hr*1.0,-hr*.66,hr*.56,-hr*.42);c.closePath();c.fill();
 c.fillStyle='#fffbe8';c.beginPath();c.ellipse(hr*1.0,-hr*.32,hr*.23,hr*.15,-.15,0,Math.PI*2);c.fill();
 c.fillStyle='#3a0d08';c.beginPath();c.arc(hr*1.05,-hr*.32,hr*.075,0,Math.PI*2);c.fill();
 /* 鼻息光点 */
 if(!opts.noGlow)wlGlow(c,hr*2.5,0,hr*1.6,col2,.4);
 c.restore();
 /* —— 高光沿线 —— */
 c.beginPath();
 for(let i=2;i<pts.length-2;i++){const p=pts[i],n=norm[i];const px=p.x+n.nx*p.r*.42,py=p.y+n.ny*p.r*.42;if(i===2)c.moveTo(px,py);else c.lineTo(px,py);}
 c.strokeStyle=wlRGBA(col2,.42);c.lineWidth=Math.max(1,1.6*scale);c.stroke();
 c.restore();
}

/* ============================================================
   WLFX：角色专属特效队列（飞龙 / 天降神龙 / 龙鳞盾 / 残影）
   由 engine.updateFx → wlUpdateFx() 推进，drawParticles → wlDrawFx() 绘制
   ============================================================ */
const WLFX=[];
function wlAddFx(o){o.age=0;WLFX.push(o);if(WLFX.length>40)WLFX.shift();return o;}
function wlClearFx(){WLFX.length=0;}
function wlUpdateFx(){
 for(let i=WLFX.length-1;i>=0;i--){
  const p=WLFX[i];p.age++;
  if(p.type==='dragon'){
   p.x=(p.x||0)+(p.vx||0);p.y=(p.y||0)+(p.vy||0);p.phase=(p.phase||0)+(p.spin===undefined?.09:p.spin);
   if(p.grav)p.vy=(p.vy||0)+p.grav;
  }else if(p.type==='dragonDrop'){
   p.y+=(p.vy||0);p.vy=(p.vy||0)*1.12;
  }else if(p.type==='geyser'){
   /* 由 engine 负责伤害与粒子，这里只推进动画 */
  }
  if(p.age>=p.life)WLFX.splice(i,1);
 }
}
function wlDrawFx(c){
 if(!WLFX.length)return;
 for(const p of WLFX){
  const a=wlClamp(p.age/p.life,0,1),fade=p.fadeIn?Math.min(1,a*6):1,out=1-a*a;
  c.save();c.globalCompositeOperation='lighter';
  if(p.type==='dragon'){
   const al=(p.alpha===undefined?.9:p.alpha)*fade*out;
   wlDrawDragon(c,p.x,p.y,p.len||220,p.scale||1.05,p.phase||0,p.col||'#ffd166',p.col2||'#ff3b2f',al,p.dir||1,{amp:p.amp,thick:p.thick,legs:p.legs,noGlow:p.noGlow});
  }else if(p.type==='dragonDrop'){
   /* 天降神龙：自高空俯冲而下的龙头（俯视角度拉长） */
   const k=1-Math.pow(1-a,2.2),yy=p.y-(1-k)*(p.fromY||260);
   wlDrawDragon(c,p.x,yy,p.len||230,(p.scale||1.1)*(.7+.5*k),p.phase||0,p.col||'#ffd166',p.col2||'#ff3b2f',(p.alpha===undefined?.95:p.alpha)*Math.min(1,a*5)*out,1,{amp:.4,thick:p.thick||12,legs:false});
   wlGlow(c,p.x,(p.groundY||0),120,p.col2||'#ffd166',.35*out*Math.min(1,a*4));
  }
  c.restore();
 }
}
/* ============================================================
   建模层 · 腿：宽松道裤 → 束口裤脚 → 裸踝 → 裸足（脚趾/足弓/足跟）
   ============================================================ */
function wlDrawLeg(c,f,pal,hx,hy,fx,fy,side,back,simple,t,awake){
 const pants=pal.leg||'#9a0f1b', gi=pal.suit||'#b3121f', skin=pal.arm||'#e9b78e', fx2=pal.fx2||'#ffd166';
 const edge=wlEdgeCol(pal);
 const hipX=hx+side*.95, hipY=hy+1.6;
 const j=wlIK(hipX,hipY,fx,fy,27.5,27.5,-1);
 const kx=j.jx,ky=j.jy,ax=j.tx,ay=j.ty;
 const dim=back?.82:1;
 const pCol=wlShade(pants,dim), pLite=wlLight(pants,dim<1?.02:.2), pDark=wlShade(pants,.60*dim);
 const sCol=wlShade(skin,dim), sLite=wlLight(skin,dim<1?.04:.24), sDark=wlShade(skin,.72*dim);
 /* 大腿：宽裤管 + 轮廓 + 侧缝高光 */
 wlSeg(c,hipX,hipY,kx,ky,14.9,edge);
 const tg=c.createLinearGradient(hipX-6,hipY,kx+6,ky);
 tg.addColorStop(0,wlLight(pants,dim<1?.02:.16));tg.addColorStop(.52,pCol);tg.addColorStop(1,pDark);
 wlSeg(c,hipX,hipY,kx,ky,12.7,tg);
 /* 小腿：略收；裤脚在踝上堆成一圈束口，再露出裸踝 */
 const dx=ax-kx,dy=ay-ky,len=Math.hypot(dx,dy)||1,ux=dx/len,uy=dy/len,nx=-uy,ny=ux;
 const ct=len>12?.87:.78;
 const cx=kx+dx*ct,cy=ky+dy*ct;
 const hx0=kx+dx*Math.max(.55,ct-.14),hy0=ky+dy*Math.max(.55,ct-.14);
 wlSeg(c,kx,ky,cx,cy,12.4,edge);
 const sg=c.createLinearGradient(kx-nx*5,ky-ny*5,kx+nx*6,ky+ny*6);
 sg.addColorStop(0,pDark);sg.addColorStop(.42,pCol);sg.addColorStop(1,wlShade(pants,.88*dim));
 wlSeg(c,kx,ky,cx,cy,10.3,sg);
 /* 裤脚束口：沿小腿方向的短粗布褶 + 收紧的裤口暗边 */
 wlSeg(c,hx0,hy0,cx,cy,12.6,edge);
 wlSeg(c,hx0,hy0,cx,cy,10.8,wlShade(pLite,.94));
 if(!simple){
  const mx=wlMix(hx0,cx,.55),my=wlMix(hy0,cy,.55);
  wlSeg(c,mx-nx*4.6,my-ny*4.6,mx+nx*4.4,my+ny*4.4,1.05,'rgba(46,10,14,.5)',.8);
  wlSeg(c,hx0+ux*.8-nx*4.2,hy0+uy*.8-ny*4.2,hx0+ux*.8+nx*4.2,hy0+uy*.8+ny*4.2,1.0,'rgba(255,226,206,.24)',.7);
 }
 /* 裤口收紧边 */
 wlSeg(c,cx-nx*5.9,cy-ny*5.9,cx+nx*5.9,cy+ny*5.9,2.2,edge);
 /* 裸踝 */
 wlSeg(c,cx-ux*.6,cy-uy*.6,ax,ay,6.6,edge);
 wlSeg(c,cx,cy,ax,ay,4.8,sCol);
 /* 觉醒：踝部龙鳞光纹 */
 if(awake&&!simple){
  const qx=wlMix(cx,ax,.55),qy=wlMix(cy,ay,.55);
  c.strokeStyle=wlRGBA(fx2,.8);c.lineWidth=1.1;c.lineCap='round';
  for(let i=-1;i<=1;i++){c.beginPath();c.arc(qx+nx*i*1.9,qy+ny*i*1.9,2.3,.2,1.6);c.stroke();}
 }
 /* 裸足：随小腿角度摆动 */
 let br=Math.atan2(ay-ky,ax-kx)-Math.PI/2;br=Math.atan2(Math.sin(br),Math.cos(br));
 br=wlClamp(br*.72,-1.02,1.02);
 c.save();c.translate(ax,ay);c.rotate(br);
 const fg=c.createLinearGradient(-4,-4,8,5);fg.addColorStop(0,sLite);fg.addColorStop(.55,sCol);fg.addColorStop(1,sDark);
 c.fillStyle=fg;c.strokeStyle=edge;c.lineWidth=1.25;c.lineJoin='round';
 /* 足跟 → 足底 → 前掌 → 脚背 → 踝 */
 c.beginPath();c.moveTo(-5.0,-2.2);
 c.quadraticCurveTo(-6.2,-.4,-5.6,1.8);
 c.quadraticCurveTo(-5.0,3.6,-2.6,3.8);
 c.lineTo(4.4,4.4);
 c.quadraticCurveTo(8.6,4.8,11.2,3.6);
 c.quadraticCurveTo(13.0,2.6,12.6,1.0);
 c.quadraticCurveTo(12.0,-.6,9.6,-1.2);
 c.quadraticCurveTo(6.6,-2.2,4.0,-3.4);
 c.quadraticCurveTo(.8,-5.0,-2.4,-4.4);
 c.quadraticCurveTo(-4.4,-3.8,-5.0,-2.2);c.closePath();c.fill();c.stroke();
 /* 大脚趾与二趾 */
 c.fillStyle=sCol;c.strokeStyle='rgba(70,34,24,.72)';c.lineWidth=.85;
 c.beginPath();c.ellipse(10.4,.4,2.5,2.0,-.12,0,Math.PI*2);c.fill();c.stroke();
 c.beginPath();c.ellipse(11.4,2.2,1.7,1.35,.18,0,Math.PI*2);c.fill();c.stroke();
 c.beginPath();c.ellipse(9.2,3.1,1.3,1.0,.3,0,Math.PI*2);c.fill();c.stroke();
 /* 趾甲与足背筋线 */
 if(!simple){
  c.fillStyle='rgba(255,246,232,.5)';c.beginPath();c.ellipse(10.6,-.1,1.15,.7,-.1,0,Math.PI*2);c.fill();
  c.strokeStyle=wlRGBA(sLite,.6);c.lineWidth=.9;c.beginPath();c.moveTo(1.8,-2.4);c.quadraticCurveTo(5.4,-1.6,8.2,-.9);c.stroke();
  c.strokeStyle='rgba(70,34,24,.4)';c.lineWidth=.8;c.beginPath();c.moveTo(-3.4,2.4);c.quadraticCurveTo(1.4,2.9,4.8,2.7);c.stroke();
  /* 冷色轮廓光（参考图发丝与肩头的青蓝边光） */
  c.strokeStyle='rgba(120,205,255,.32)';c.lineWidth=1.0;c.beginPath();c.moveTo(-5.2,-.6);c.quadraticCurveTo(-5.6,1.6,-4.6,3.2);c.stroke();
 }
 c.restore();
 return [ax,ay];
}

/* ============================================================
   建模层 · 臂：宽袖（七分袖口翻边）→ 裸前臂筋线 → 红绳腕带 → 拳/掌
   ============================================================ */
function wlDrawArm(c,f,pal,sx,sy,tx,ty,isFront,simple,t,openHand,awake){
 const gi=pal.suit||'#b3121f', skin=pal.arm||'#e9b78e', edge=wlEdgeCol(pal), fx2=pal.fx2||'#ffd166';
 const j=wlIK(sx,sy,tx,ty,20.6,21.4,1);
 const ex=j.jx,ey=j.jy,wx=j.tx,wy=j.ty;
 const dim=isFront?1:.82;
 const sCol=wlShade(skin,dim), sLite=wlLight(skin,dim<1?.04:.26), sDark=wlShade(skin,.72*dim);
 const slW=9.6;
 /* 上臂袖 */
 wlSeg(c,sx,sy,ex,ey,slW+2.7,edge);
 const sg=c.createLinearGradient(sx,sy-4,ex+4,ey);
 sg.addColorStop(0,wlLight(gi,dim<1?.02:.2));sg.addColorStop(.5,wlShade(gi,dim));sg.addColorStop(1,wlShade(gi,.68*dim));
 wlSeg(c,sx,sy,ex,ey,slW+1.1,edge);
 wlSeg(c,sx,sy,ex,ey,slW,sg);
 /* 前臂袖：肘 → 袖口（72% 处） */
 const k=.70,mx=wlMix(ex,wx,k),my=wlMix(ey,wy,k);
 const fdx=wx-ex,fdy=wy-ey,fl=Math.hypot(fdx,fdy)||1,fnx=-fdy/fl,fny=fdx/fl;
 wlSeg(c,ex,ey,mx,my,slW*.88+2.5,edge);
 wlSeg(c,ex,ey,mx,my,slW*.88,sg);
 /* 肘部褶线 */
 if(!simple){
  wlSeg(c,wlMix(sx,ex,.3)-2,wlMix(sy,ey,.3)-2.6,wlMix(sx,ex,.72)-1.6,wlMix(sy,ey,.72)-2.2,1.3,wlLight(gi,.24),.5);
  wlSeg(c,ex+fnx*2.6-fdx*.07,ey+fny*2.6-fdy*.07,ex-fnx*3.2+fdx*.14,ey-fny*3.2+fdy*.14,1.1,'rgba(40,8,12,.46)',.75);
 }
 /* 袖口翻边 */
 const cw=slW*.88*.52;
 wlSeg(c,mx-fnx*cw-fdx*.05,my-fny*cw-fdy*.05,mx+fnx*cw-fdx*.05,my+fny*cw-fdy*.05,4.6,edge);
 wlSeg(c,mx-fnx*(cw-.7)-fdx*.05,my-fny*(cw-.7)-fdy*.05,mx+fnx*(cw-.7)-fdx*.05,my+fny*(cw-.7)-fdy*.05,2.9,wlShade(gi,.84*dim));
 if(!simple)wlSeg(c,mx-fnx*(cw-1.4)-fdx*.16,my-fny*(cw-1.4)-fdy*.16,mx+fnx*(cw-1.4)-fdx*.16,my+fny*(cw-1.4)-fdy*.16,.95,wlRGBA(fx2,.5));
 /* 裸前臂 */
 wlSeg(c,mx,my,wx,wy,7.3,edge);
 const fg=c.createLinearGradient(mx-fnx*3,my-fny*3,mx+fnx*3,my+fny*3);
 fg.addColorStop(0,sDark);fg.addColorStop(.45,sCol);fg.addColorStop(1,sLite);
 wlSeg(c,mx,my,wx,wy,5.5,fg);
 if(!simple){
  const h1x=wlMix(mx,wx,.18)-fnx*1.2,h1y=wlMix(my,wy,.18)-fny*1.2,h2x=wlMix(mx,wx,.78)-fnx*1.2,h2y=wlMix(my,wy,.78)-fny*1.2;
  wlSeg(c,h1x,h1y,h2x,h2y,1.45,sLite,.62);
  wlSeg(c,wlMix(mx,wx,.42)+fnx*1.3,wlMix(my,wy,.42)+fny*1.3,wlMix(mx,wx,.86)+fnx*.9,wlMix(my,wy,.86)+fny*.9,1.0,sDark,.5);
 }
 /* 觉醒：小臂龙鳞纹 */
 if(awake&&!simple){
  const gx=wlMix(mx,wx,.46),gy=wlMix(my,wy,.46);
  c.strokeStyle=wlRGBA(fx2,.85);c.lineWidth=1.15;c.lineCap='round';
  for(let i=-1;i<=1;i++){const ox=fnx*i*2.1,oy=fny*i*2.1;c.beginPath();c.arc(gx+ox-fdx*.04,gy+oy-fdy*.04,2.5,Math.atan2(fdy,fdx)-1.2,Math.atan2(fdy,fdx)+1.2);c.stroke();}
 }
 /* 红绳腕带 + 金纹 */
 const w1x=wlMix(mx,wx,.84),w1y=wlMix(my,wy,.84),w2x=wlMix(mx,wx,.95),w2y=wlMix(my,wy,.95);
 wlSeg(c,w1x-fnx*3.3,w1y-fny*3.3,w1x+fnx*3.3,w1y+fny*3.3,2.4,edge);
 wlSeg(c,w1x-fnx*2.9,w1y-fny*2.9,w1x+fnx*2.9,w1y+fny*2.9,1.5,'#c8102e');
 wlSeg(c,w2x-fnx*3.0,w2y-fny*3.0,w2x+fnx*3.0,w2y+fny*3.0,1.05,wlRGBA(fx2,.9));
 /* 手：拳 / 掌 */
 const ang=Math.atan2(wy-ey,wx-ex);
 c.save();c.translate(wx,wy);c.rotate(ang);
 c.lineJoin='round';
 if(openHand){
  /* 立掌：掌根 + 四指 + 拇指 */
  c.fillStyle=sCol;c.strokeStyle=edge;c.lineWidth=1.1;
  c.beginPath();c.ellipse(2.0,0,4.6,4.0,0,0,Math.PI*2);c.fill();c.stroke();
  const fAng=[-.36,-.12,.12,.36],fLen=[6.4,7.2,6.9,5.6],fOff=[-2.7,-1.0,.8,2.5];
  for(let i=0;i<4;i++){
   const fx0=3.6,fy0=fOff[i],fx1=fx0+Math.cos(fAng[i])*fLen[i],fy1=fy0+Math.sin(fAng[i])*fLen[i];
   wlSeg(c,fx0,fy0,fx1,fy1,3.5,edge);wlSeg(c,fx0,fy0,fx1-.2,fy1,2.3,i===0?sLite:sCol);
  }
  wlSeg(c,.6,-3.6,2.6,-6.2,3.6,edge);wlSeg(c,.6,-3.6,2.6,-6.2,2.4,sCol);
  if(!simple){c.strokeStyle=wlRGBA(sLite,.6);c.lineWidth=.9;c.beginPath();c.moveTo(1.2,-1.4);c.quadraticCurveTo(3.4,-.4,4.6,0);c.stroke();}
 }else{
  /* 拳：掌骨 + 指节弧 + 拇指 */
  const kg=c.createLinearGradient(-3,-4,5,4);kg.addColorStop(0,sLite);kg.addColorStop(.55,sCol);kg.addColorStop(1,sDark);
  c.fillStyle=kg;c.strokeStyle=edge;c.lineWidth=1.15;
  c.beginPath();c.ellipse(2.3,0,5.0,4.2,0,0,Math.PI*2);c.fill();c.stroke();
  c.beginPath();c.ellipse(.7,-3.5,2.3,1.55,-.4,0,Math.PI*2);c.fill();c.stroke();
  if(!simple){
   c.strokeStyle='rgba(70,34,24,.6)';c.lineWidth=.85;
   c.beginPath();c.moveTo(3.6,-2.4);c.quadraticCurveTo(4.6,-1.8,4.7,-.8);c.stroke();
   c.beginPath();c.moveTo(4.5,-.9);c.quadraticCurveTo(5.0,-.3,4.9,.5);c.stroke();
   c.beginPath();c.moveTo(3.8,.9);c.quadraticCurveTo(4.5,1.3,4.4,1.9);c.stroke();
   c.fillStyle='rgba(255,255,255,.26)';c.beginPath();c.ellipse(1.6,-1.5,2.2,.9,-.2,0,Math.PI*2);c.fill();
  }
 }
 c.restore();
 return [wx,wy];
}

/* ============================================================
   建模层 · 躯干：赤红道服（交叠衣襟 + V 领 + 褶皱 + 金龙刺绣）
              + 黑色腰带（双绕带 + 方结 + 两条龙纹垂带）
   ============================================================ */
function wlTorsoFrame(hx,hy,nx,ny){
 const shW=25.8,hipW=16.8,waistK=.40;
 const Sx=nx,Sy=ny+1.4,Hx=hx,Hy=hy+4.2;
 const hw=u=>{u=wlClamp(u,0,1.16);
  if(u<.30)return wlMix(shW*.5,shW*.445,u/.30);
  if(u<.62)return wlMix(shW*.445,shW*waistK,(u-.30)/.32);
  if(u<.90)return wlMix(shW*waistK,hipW*.5,(u-.62)/.28);
  return wlMix(hipW*.5,hipW*.60,(u-.90)/.26);};
 const dx=Hx-Sx,dy=Hy-Sy,dl=Math.hypot(dx,dy)||1;
 const ux=dx/dl,uy=dy/dl,px=uy,py=-ux;
 const at=(u,v)=>[Sx+(Hx-Sx)*u+px*hw(u)*v,Sy+(Hy-Sy)*u+py*hw(u)*v];
 return {at,px,py,ux,uy,ang:Math.atan2(py,px)};
}
function wlTorsoPath(c,T){
 const pts=[T.at(0,-1),T.at(.30,-1),T.at(.62,-1),T.at(.90,-1),T.at(1.02,-.90),T.at(1.13,-.70),T.at(1.15,0),T.at(1.13,.70),T.at(1.02,.90),T.at(.90,1),T.at(.62,1),T.at(.30,1),T.at(0,1),T.at(0,.45),T.at(0,0),T.at(0,-.45)];
 c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)c.lineTo(pts[i][0],pts[i][1]);c.closePath();
}
function wlBand(c,pts,w,dark,mid,hi){
 c.lineJoin='round';c.lineCap='round';
 c.strokeStyle=dark;c.lineWidth=w+1.9;c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)c.lineTo(pts[i][0],pts[i][1]);c.stroke();
 c.strokeStyle=mid;c.lineWidth=w;c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)c.lineTo(pts[i][0],pts[i][1]);c.stroke();
 if(hi){c.strokeStyle=hi;c.lineWidth=Math.max(.9,w*.24);c.beginPath();c.moveTo(pts[0][0],pts[0][1]-w*.22);for(let i=1;i<pts.length;i++)c.lineTo(pts[i][0],pts[i][1]-w*.22);c.stroke();}
}
function wlDrawTorso(c,f,pal,hx,hy,nx,ny,lean,simple,t,awake){
 const gi=pal.suit||'#b3121f', skin=pal.arm||'#e9b78e', belt=pal.belt||'#14131a', fx2=pal.fx2||'#ffd166';
 const T=wlTorsoFrame(hx,hy,nx,ny),at=T.at;
 /* —— 道服主体 —— */
 const fill=c.createLinearGradient(nx-T.px*10,ny-8,hx+T.px*14,hy+18);
 fill.addColorStop(0,wlLight(gi,.2));fill.addColorStop(.34,gi);fill.addColorStop(.72,wlShade(gi,.82));fill.addColorStop(1,wlShade(gi,.58));
 c.fillStyle=fill;wlTorsoPath(c,T);c.fill();
 c.strokeStyle=wlEdgeCol(pal);c.lineWidth=1.75;c.lineJoin='round';c.stroke();
 /* —— 下摆侧开衩阴影与衣摆折光 —— */
 if(!simple){
  let p1=at(.66,-.86),p2=at(.96,-.72);c.strokeStyle='rgba(40,8,12,.34)';c.lineWidth=1.3;c.beginPath();c.moveTo(p1[0],p1[1]);c.quadraticCurveTo(p2[0]-2,p2[1]+3,p2[0],p2[1]);c.stroke();
  let g1=at(.12,.34),g2=at(.30,.52),g3=at(.56,.42);
  c.fillStyle='rgba(255,236,214,.14)';c.beginPath();c.moveTo(g1[0],g1[1]);c.quadraticCurveTo(g2[0]+3,g2[1]-2,g3[0],g3[1]);c.quadraticCurveTo(g2[0]-2,g2[1]+5,g1[0],g1[1]);c.closePath();c.fill();
 }
 /* —— V 领肌肤（锁骨与胸骨） —— */
 let v0=at(.005,-.36),v1=at(.005,.36),v2=at(.205,.015),v3=at(.105,-.10),v4=at(.105,.13);
 c.fillStyle=wlShade(skin,.86);c.beginPath();c.moveTo(v0[0],v0[1]);c.lineTo(v1[0],v1[1]);c.lineTo(v2[0],v2[1]);c.closePath();c.fill();
 if(!simple){
  c.strokeStyle='rgba(255,230,206,.34)';c.lineWidth=1.1;c.beginPath();c.moveTo(v0[0],v0[1]);c.lineTo(v3[0],v3[1]);c.stroke();c.beginPath();c.moveTo(v1[0],v1[1]);c.lineTo(v4[0],v4[1]);c.stroke();
  c.strokeStyle='rgba(90,40,24,.4)';c.lineWidth=.9;c.beginPath();c.moveTo(at(.07,-.05)[0],at(.07,-.05)[1]);c.lineTo(at(.17,.01)[0],at(.17,.01)[1]);c.stroke();
 }
 /* —— 交叠衣襟 —— */
 const lapUnder=[at(0,.50),at(.085,.24),at(.19,.03)];
 wlBand(c,lapUnder,4.2,wlEdgeCol(pal),wlShade(gi,.84),null);
 const lapOver=[at(0,-.56),at(.105,-.16),at(.29,.15),at(.52,.38),at(.80,.58)];
 wlBand(c,lapOver,4.8,wlEdgeCol(pal),wlLight(gi,.07),wlRGBA(wlLight(gi,.5),.36));
 /* 领口内侧暗边 */
 let n1=at(0,-.74),n2=at(.02,-.44);c.strokeStyle='rgba(30,8,12,.5)';c.lineWidth=1.4;c.beginPath();c.moveTo(n1[0],n1[1]);c.lineTo(n2[0],n2[1]);c.stroke();
 /* 肩线 / 腋下褶 */
 if(!simple){
  let a1=at(.24,-.9),a2=at(.44,-.64);c.strokeStyle='rgba(40,8,12,.36)';c.lineWidth=1.25;c.beginPath();c.moveTo(a1[0],a1[1]);c.quadraticCurveTo(at(.3,-.7)[0],at(.3,-.7)[1],a2[0],a2[1]);c.stroke();
  let w1=at(.60,-.62),w2=at(.74,-.1);c.beginPath();c.moveTo(w1[0],w1[1]);c.quadraticCurveTo(w1[0]-2,w1[1]+5,w2[0],w2[1]);c.stroke();
  let w3=at(.66,.56),w4=at(.82,.2);c.beginPath();c.moveTo(w3[0],w3[1]);c.quadraticCurveTo(w3[0]-1,w3[1]-6,w4[0],w4[1]);c.stroke();
 }
 /* —— 胸前金龙刺绣 —— */
 if(!simple||awake){
  const ep=at(.285,.30),ang=T.ang;
  c.save();c.translate(ep[0],ep[1]);c.rotate(ang);
  c.strokeStyle=wlRGBA(fx2,.92);c.lineWidth=1.15;c.lineCap='round';
  c.beginPath();c.arc(0,0,3.5,0,Math.PI*2);c.stroke();
  c.beginPath();c.moveTo(-2.3,1.3);c.bezierCurveTo(-1.2,-2.2,1.4,-2.4,2.2,.2);c.bezierCurveTo(2.6,1.6,.8,2.2,0,1.1);c.stroke();
  c.fillStyle=fx2;c.beginPath();c.arc(1.9,-.9,.85,0,Math.PI*2);c.fill();
  c.restore();
 }
 /* —— 黑色腰带（主干） —— */
 const bmid=at(.945,0);
 const bL=at(.945,-1.04),bR=at(.945,1.04);
 wlSeg(c,bL[0],bL[1],bR[0],bR[1],10.4,'rgba(16,8,12,.94)');
 const bg=c.createLinearGradient(bL[0],bL[1]-4,bR[0],bR[1]+4);
 bg.addColorStop(0,wlLight(belt,.14));bg.addColorStop(.5,belt);bg.addColorStop(1,wlShade(belt,.55));
 wlSeg(c,bL[0],bL[1],bR[0],bR[1],8.2,bg);
 /* 腰带织纹高光与金线 */
 if(!simple){
  let h1=at(.915,-.98),h2=at(.915,.98);wlSeg(c,h1[0],h1[1],h2[0],h2[1],1.15,'rgba(255,255,255,.2)');
  let h3=at(.975,-.98),h4=at(.975,.98);wlSeg(c,h3[0],h3[1],h4[0],h4[1],1.0,'rgba(0,0,0,.5)');
  let k1=at(.935,-.8),k2=at(.935,.8);wlSeg(c,k1[0],k1[1],k2[0],k2[1],.9,wlRGBA(fx2,.42));
 }
 /* 腹部/下摆高光 */
 if(!simple){
  let hh=at(1.08,-.5),hh2=at(1.08,.52);c.strokeStyle='rgba(255,236,214,.16)';c.lineWidth=1.4;c.beginPath();c.moveTo(hh[0],hh[1]);c.lineTo(hh2[0],hh2[1]);c.stroke();
 }
}
/* 腰带方结与两条龙纹垂带：在前腿之后绘制，确保垂带自然压在裤腿前方 */
function wlDrawBeltKnot(c,f,pal,hx,hy,nx,ny,lean,t,simple,awake){
 const belt=pal.belt||'#14131a', fx2=pal.fx2||'#ffd166', edge='rgba(16,8,12,.94)';
 const T=wlTorsoFrame(hx,hy,nx,ny),at=T.at;
 const kp=at(.95,.60);
 const swing=wlClamp(-(f.vx||0)*(f.facing||1)*.16,-3.6,3.6)*(f.y<0?.5:1);
 const kx=kp[0]+T.px*1.6,ky=kp[1]+T.py*1.6+2.4;
 const sw=Math.sin(t*.075)*1.5+swing,sw2=Math.sin(t*.075+.8)*1.2+swing*.8;
 const airLift=(f.y<0||Math.abs(f.vx||0)>8)?-.28:0;
 const bg=c.createLinearGradient(kx-3,ky,kx+3,ky+22);
 bg.addColorStop(0,wlShade(belt,.86));bg.addColorStop(.5,belt);bg.addColorStop(1,wlShade(belt,.62));
 /* 后垂带（长） */
 const a1x=kx-1.6,a1y=ky+1.0,a2x=kx-4.2+sw,a2y=ky+11.5+airLift*8,a3x=kx-3.4+sw*1.7,a3y=ky+21.5+airLift*14;
 wlSeg(c,a1x,a1y,a2x,a2y,4.5,edge);wlSeg(c,a1x,a1y,a2x,a2y,3.0,bg);
 wlSeg(c,a2x,a2y,a3x,a3y,4.1,edge);wlSeg(c,a2x,a2y,a3x,a3y,2.6,bg);
 /* 前垂带（短） */
 const b1x=kx+1.4,b1y=ky+1.0,b2x=kx+2.6+sw2,b2y=ky+9.6+airLift*7;
 wlSeg(c,b1x,b1y,b2x,b2y,4.0,edge);wlSeg(c,b1x,b1y,b2x,b2y,2.5,bg);
 if(!simple){
  /* 垂带金线龙纹 */
  c.strokeStyle=wlRGBA(fx2,.82);c.lineWidth=.95;c.lineCap='round';
  c.beginPath();c.moveTo(a1x-1.1+sw*.3,a1y+6.2+airLift*4);c.lineTo(a2x-.4,a2y-1.6);c.lineTo(a2x+.9,a2y+.6);c.stroke();
  c.beginPath();c.moveTo(a2x-.5,a2y+3.4+airLift*2);c.lineTo(a3x+.5,a3y-1.6);c.stroke();
  c.beginPath();c.moveTo(b1x+.2,b1y+3.2+airLift*2);c.lineTo(b2x-.2,b2y-1.2);c.stroke();
  /* 带尾金箍 */
  wlSeg(c,a3x-1.7,a3y-1.9,a3x+1.5,a3y-1.5,1.25,fx2);
  wlSeg(c,b2x-1.6,b2y-.9,b2x+1.5,b2y-.6,1.1,fx2);
 }
 /* 方结（两绕交叠） */
 c.save();c.translate(kp[0],kp[1]);c.rotate(T.ang);
 c.fillStyle=edge;wlRR(c,-5.0,-4.0,10.0,8.0,2.5);c.fill();
 const kg=c.createLinearGradient(-4,-4,4,4);kg.addColorStop(0,wlLight(belt,.26));kg.addColorStop(.45,belt);kg.addColorStop(1,wlShade(belt,.48));
 c.fillStyle=kg;wlRR(c,-4.0,-3.0,8.0,6.0,2.0);c.fill();
 c.strokeStyle='rgba(255,255,255,.22)';c.lineWidth=1.0;c.beginPath();c.moveTo(-3.2,-.4);c.quadraticCurveTo(0,.7,3.3,-.2);c.stroke();
 c.beginPath();c.moveTo(-3.0,1.4);c.quadraticCurveTo(0,2.3,2.9,1.5);c.stroke();
 c.strokeStyle='rgba(0,0,0,.5)';c.lineWidth=1.0;c.beginPath();c.moveTo(-.3,-2.8);c.lineTo(.4,2.8);c.stroke();
 if(!simple||awake){c.fillStyle=fx2;c.beginPath();c.arc(.1,.3,1.05,0,Math.PI*2);c.fill();}
 c.restore();
}

/* ============================================================
   建模层 · 头部（无镜新版）：黑短发（碎刘海 + 冷色轮廓光）、
   剑眉、星目、挺直鼻梁、立体双唇与利落下颌线
   ============================================================ */
/* ============================================================
   建模层 · 头部（重制）：利落骨相侧脸（眉骨/鼻梁/下颌线清晰）、
   剑眉星目（虹膜裁剪在眼眶内）、鼻翼体积阴影而非粗描边、
   轻薄双唇、黑短发侧分碎刘海（成束发片 + 柔和发梢）
   ============================================================ */
/* ============================================================
   建模层 · 头部（重制 v3）：利落骨相侧脸（眉骨/挺拔鼻梁/清晰下颌线）、
   剑眉星目（虹膜裁剪在眼眶内、视线聚焦前方）、鼻翼体积阴影而非粗描边、
   轻薄双唇、黑短发侧分碎刘海（露出部分额头，清爽发束）
   ============================================================ */
/* ============================================================
   建模层 · 头部（重制 v3）：利落骨相侧脸（眉骨/挺拔鼻梁/清晰下颌线）、
   剑眉星目（虹膜裁剪在眼眶内、视线聚焦前方）、鼻翼体积阴影而非粗描边、
   轻薄双唇、黑短发侧分碎刘海（露出部分额头，清爽发束）
   ============================================================ */
/* ============================================================
   建模层 · 头部（重制 v3）：利落骨相侧脸（眉骨/挺拔鼻梁/清晰下颌线）、
   剑眉星目（虹膜裁剪在眼眶内、视线聚焦前方）、鼻翼体积阴影而非粗描边、
   轻薄双唇、黑短发侧分碎刘海（露出部分额头，清爽发束）
   ============================================================ */
function wlHeadPath(c){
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
function wlHairPath(c){
 c.beginPath();c.moveTo(-10.05,2.4);
 c.bezierCurveTo(-11.5,-.8,-12.0,-4.8,-11.3,-8.4);
 c.bezierCurveTo(-11.9,-9.9,-11.85,-11.3,-10.95,-12.2);
 c.bezierCurveTo(-10.95,-13.4,-10.5,-14.4,-9.35,-14.8);
 c.bezierCurveTo(-8.95,-16.3,-7.4,-17.15,-5.6,-17.0);
 c.bezierCurveTo(-4.0,-18.4,-1.6,-18.6,.2,-17.8);
 c.bezierCurveTo(2.2,-18.8,4.8,-18.2,6.2,-16.6);
 c.bezierCurveTo(8.4,-16.6,10.2,-15.2,10.9,-13.2);
 c.bezierCurveTo(12.1,-12.2,12.45,-10.7,11.95,-9.35);
 c.bezierCurveTo(12.25,-8.4,11.95,-7.0,11.15,-6.1);
 /* 侧分碎刘海（偏三七分，露出额头更清爽）：三束大发片自眉上右前方扫落，发梢圆润 */
 c.bezierCurveTo(10.5,-6.3,9.75,-6.65,9.15,-7.9);
 c.bezierCurveTo(8.6,-7.0,7.6,-6.35,6.5,-6.85);
 c.bezierCurveTo(5.9,-7.5,5.2,-8.3,4.5,-8.9);
 c.bezierCurveTo(4.1,-7.9,3.2,-6.8,2.0,-6.75);
 c.bezierCurveTo(1.1,-7.6,.1,-8.4,-1.15,-8.5);
 c.bezierCurveTo(-2.5,-7.9,-4.0,-7.3,-5.1,-7.2);
 c.bezierCurveTo(-5.45,-5.6,-5.8,-4.0,-6.1,-2.4);
 c.bezierCurveTo(-6.55,-1.0,-7.3,.1,-7.85,.9);
 c.bezierCurveTo(-8.3,1.45,-9.3,1.9,-10.05,2.4);
 c.closePath();
}
function wlDrawHead(c,f,pal,hcx,hcy,lean,t,simple,awake){
 const skin=pal.arm||'#e9b78e',skinD=wlShade(skin,.70),skinL=wlLight(skin,.27);
 const hair=pal.hair||'#16131c',fx2=pal.fx2||'#ffd166';
 const hHex=String(hair).replace('#',''),hR=parseInt(hHex.slice(0,2),16)||0,hG=parseInt(hHex.slice(2,4),16)||0,hB=parseInt(hHex.slice(4,6),16)||0;
 const lightHair=(hR*.3+hG*.59+hB*.11)>150,hOut=lightHair?wlRGBA(wlShade(hair,.62),.7):'rgba(10,8,14,.46)',hSep=lightHair?wlRGBA(wlShade(hair,.7),.42):'rgba(6,5,10,.5)';
 const mv=f.move,shout=!!(mv&&(mv.special||mv.super)&&f.moveT>=Math.max(2,(mv.startup||0)-2)&&f.moveT<=(mv.startup||0)+(mv.active||0)+8);
 const blink=(Math.sin(t*.031+1.7)>.992)?1:0;
 const vyTilt=wlClamp(-(f.vy||0)*.012,-.12,.12);
 c.save();c.translate(hcx,hcy);c.rotate(wlClamp(lean*.5+vyTilt,-.5,.58));
 /* —— 耳廓（位于鬓角之后：耳轮、对耳轮、耳甲腔、耳屏、耳垂） —— */
 c.fillStyle=wlShade(skin,.86);c.strokeStyle='rgba(84,42,28,.8)';c.lineWidth=.95;
 c.beginPath();c.ellipse(-8.45,2.2,2.0,3.35,-.16,0,Math.PI*2);c.fill();c.stroke();
 c.strokeStyle=wlShade(skin,.52);c.lineWidth=.85;c.lineCap='round';c.beginPath();c.arc(-8.28,2.05,1.42,-1.45,1.35);c.stroke();
 c.fillStyle=wlShade(skin,.68);c.beginPath();c.ellipse(-8.3,2.55,.66,1.08,-.12,0,Math.PI*2);c.fill();
 c.fillStyle=wlShade(skin,.92);c.beginPath();c.ellipse(-7.35,3.25,.5,.72,-.1,0,Math.PI*2);c.fill();c.strokeStyle='rgba(84,42,28,.5)';c.lineWidth=.7;c.stroke();
 c.fillStyle='rgba(255,232,208,.28)';c.beginPath();c.ellipse(-8.95,1.3,.62,1.35,-.15,0,Math.PI*2);c.fill();
 c.fillStyle=wlRGBA(wlLight(skin,.2),.5);c.beginPath();c.ellipse(-8.35,4.7,.9,.62,-.1,0,Math.PI*2);c.fill();
 /* —— 脸部主体 —— */
 const fg=c.createLinearGradient(-6,-12,10,13);fg.addColorStop(0,skinL);fg.addColorStop(.48,skin);fg.addColorStop(1,skinD);
 c.fillStyle=fg;wlHeadPath(c);c.fill();
 c.strokeStyle='rgba(84,40,26,.9)';c.lineWidth=1.06;c.lineJoin='round';c.stroke();
 /* —— 面部明暗（裁剪在脸型内，干净通透，避免成块脏影） —— */
 c.save();wlHeadPath(c);c.clip();
 /* 下颌下缘柔和暗面 */
 const jg=c.createLinearGradient(0,6,2,13.2);jg.addColorStop(0,'rgba(96,44,28,0)');jg.addColorStop(.6,'rgba(96,44,28,.05)');jg.addColorStop(1,'rgba(96,44,28,.17)');
 c.fillStyle=jg;c.beginPath();c.moveTo(-11.4,2.6);c.lineTo(-8.6,8.4);c.lineTo(-3.4,12.2);c.lineTo(3.4,14);c.lineTo(8.4,12.4);c.lineTo(1.6,10.4);c.lineTo(-4.6,8.0);c.lineTo(-8.4,1.2);c.closePath();c.fill();
 /* 额头 / 颧骨 / 下巴 三处柔光 */
 const hl=c.createRadialGradient(3.2,-7.4,0.5,3.2,-7.4,6.4);hl.addColorStop(0,'rgba(255,244,230,.22)');hl.addColorStop(1,'rgba(255,244,230,0)');
 c.fillStyle=hl;c.fillRect(-4,-13,14,11);
 const hc2=c.createRadialGradient(4.6,3.4,0.4,4.6,3.4,4.4);hc2.addColorStop(0,'rgba(255,240,224,.2)');hc2.addColorStop(1,'rgba(255,240,224,0)');
 c.fillStyle=hc2;c.fillRect(0,-1,9.5,9.5);
 /* 下颌缘柔光（骨相立体） */
 if(!simple){c.strokeStyle='rgba(255,236,214,.2)';c.lineWidth=.95;c.lineCap='round';c.beginPath();c.moveTo(1.2,10.0);c.quadraticCurveTo(4.8,10.6,7.4,9.55);c.stroke();}
 /* 觉醒：颧骨龙纹金辉 */
 if(awake){c.strokeStyle=wlRGBA(fx2,.55);c.lineWidth=1.0;c.lineCap='round';c.beginPath();c.moveTo(1.4,3.9);c.lineTo(3.3,5.5);c.moveTo(2.7,3.45);c.lineTo(4.5,5.05);c.stroke();}
 c.restore();
 /* —— 黑短发：侧分碎刘海 + 成束发片 —— */
 wlHairPath(c);
 const hgg=c.createLinearGradient(-6,-18,10,-4);
 hgg.addColorStop(0,wlLight(hair,lightHair?.06:.16));hgg.addColorStop(.45,hair);hgg.addColorStop(1,wlShade(hair,.9));
 c.fillStyle=hgg;c.fill();
 c.strokeStyle=hOut;c.lineWidth=.66;c.lineJoin='round';c.stroke();
 if(!simple){
  /* 轮廓外碎发丝（打破硬边，增添发丝轻盈感） */
  c.fillStyle=hair;c.globalAlpha=.96;
  c.beginPath();c.moveTo(2.2,-17.6);c.quadraticCurveTo(3.4,-18.5,4.5,-19.9);c.quadraticCurveTo(4.2,-18.4,4.4,-17.4);c.closePath();c.fill();
  c.beginPath();c.moveTo(8.6,-15.9);c.quadraticCurveTo(10.2,-16.2,11.4,-16.8);c.quadraticCurveTo(10.8,-15.6,11.1,-14.5);c.closePath();c.fill();
  c.beginPath();c.moveTo(-9.6,-13.6);c.quadraticCurveTo(-10.6,-14.6,-11.2,-15.9);c.quadraticCurveTo(-10.3,-14.6,-9.0,-14.2);c.closePath();c.fill();
  c.beginPath();c.moveTo(11.2,-6.2);c.quadraticCurveTo(12.5,-6.5,13.5,-7.2);c.quadraticCurveTo(12.6,-6.9,12.2,-7.9);c.closePath();c.fill();
  c.globalAlpha=1;
  c.save();wlHairPath(c);c.clip();
  c.lineCap='round';
  /* 柔光带 */
  const sg=c.createLinearGradient(-2,-17.5,9,-8);sg.addColorStop(0,'rgba(170,205,255,0)');sg.addColorStop(.5,lightHair?'rgba(255,255,255,.22)':'rgba(170,205,255,.15)');sg.addColorStop(1,'rgba(170,205,255,0)');
  c.fillStyle=sg;c.beginPath();c.ellipse(4.0,-13.2,8.0,2.3,-.35,0,Math.PI*2);c.fill();
  /* 亮发丝（顺刘海流向） */
  c.strokeStyle=lightHair?'rgba(255,255,255,.6)':wlRGBA(wlLight(hair,.5),.48);c.lineWidth=.9;
  c.beginPath();c.moveTo(-.6,-14.2);c.bezierCurveTo(4.4,-14.8,8.4,-12.4,10.4,-9.3);c.stroke();
  c.beginPath();c.moveTo(-1.2,-11.4);c.bezierCurveTo(2.4,-11.2,5.4,-9.4,6.8,-7.2);c.stroke();
  c.globalAlpha=.38;c.beginPath();c.moveTo(-3.6,-13.0);c.bezierCurveTo(-.4,-13.4,3.0,-12.2,5.6,-10.2);c.stroke();c.globalAlpha=1;
  /* 暗部分束 */
  c.strokeStyle=hSep;c.lineWidth=.95;
  c.beginPath();c.moveTo(2.0,-16.2);c.bezierCurveTo(4.0,-14.2,4.6,-11.2,4.4,-9.0);c.stroke();
  c.beginPath();c.moveTo(-4.2,-15.8);c.bezierCurveTo(-3.2,-13.2,-1.6,-10.6,-1.2,-8.6);c.stroke();
  c.beginPath();c.moveTo(6.8,-15.2);c.bezierCurveTo(8.2,-13.0,9.2,-10.4,9.2,-8.2);c.stroke();
  /* 轮廓光（贴合发缘；浅发改白色柔光） */
  c.strokeStyle=lightHair?'rgba(255,255,255,.45)':'rgba(118,202,255,.5)';c.lineWidth=1.15;
  c.beginPath();c.moveTo(-11.35,-4.6);c.bezierCurveTo(-11.6,-7.2,-11.2,-9.8,-10.6,-11.2);c.stroke();
  c.strokeStyle=lightHair?'rgba(255,255,255,.32)':'rgba(150,220,255,.32)';c.lineWidth=.95;
  c.beginPath();c.moveTo(-9.3,-14.7);c.bezierCurveTo(-8.5,-16.0,-7.2,-16.5,-5.9,-16.5);c.stroke();
  c.beginPath();c.moveTo(8.0,-15.8);c.bezierCurveTo(9.5,-15.3,10.5,-14.3,10.8,-13.1);c.stroke();
  c.restore();
 }else{
  c.fillStyle=lightHair?'rgba(255,255,255,.45)':'rgba(96,122,168,.4)';c.beginPath();c.ellipse(2.8,-13.2,4.2,1.25,-.28,0,Math.PI*2);c.fill();
 }
 /* —— 剑眉：眉头低、眉峰上挑、眉尾收细，粗细适中 —— */
 if(!shout){
  c.fillStyle='#16121b';
  c.beginPath();c.moveTo(3.1,-4.05);c.quadraticCurveTo(6.7,-5.62,10.5,-4.72);c.quadraticCurveTo(10.42,-4.28,9.95,-4.25);c.quadraticCurveTo(6.7,-4.95,3.35,-3.74);c.closePath();c.fill();
  if(!simple){c.strokeStyle='rgba(92,74,96,.55)';c.lineWidth=.58;c.lineCap='round';
   c.beginPath();c.moveTo(4.2,-4.38);c.lineTo(6.5,-4.98);c.moveTo(6.2,-4.68);c.lineTo(8.6,-4.78);c.stroke();}
 }else{
  c.fillStyle='#16121b';
  c.beginPath();c.moveTo(3.15,-4.6);c.quadraticCurveTo(6.7,-5.72,10.35,-5.82);c.quadraticCurveTo(10.3,-5.35,9.85,-5.3);c.quadraticCurveTo(6.7,-5.18,3.4,-4.12);c.closePath();c.fill();
 }
 /* —— 星目：修长瑞凤眼；虹膜裁剪在眼眶内、视线聚焦前方 —— */
 c.save();c.translate(6.35,-2.05);
  const eh=blink?.12:1;
  const eyeOpen=function(){c.beginPath();c.moveTo(-2.6,-.02);c.bezierCurveTo(-1.6,-1.5*eh,.7,-1.72*eh,2.62,-.34*eh);c.bezierCurveTo(2.4,.42*eh,.4,1.08*eh,-1.0,.95*eh);c.bezierCurveTo(-1.9,.82*eh,-2.45,.42*eh,-2.6,-.02);c.closePath();};
  c.fillStyle='#f8f1e7';eyeOpen();c.fill();
  if(!shout){
   c.save();eyeOpen();c.clip();
   const ig=c.createRadialGradient(.6,-.5,.15,.6,-.1,1.8);
   ig.addColorStop(0,awake?'#ffd166':'#8a5326');ig.addColorStop(.5,awake?'#d08a1c':'#5a3218');ig.addColorStop(1,awake?'#f0b23a':'#2a160c');
   c.fillStyle=ig;c.beginPath();c.arc(.62,-.12,1.58,0,Math.PI*2);c.fill();
   c.fillStyle=awake?'#fff3c8':'#140c11';c.beginPath();c.arc(.78,-.12,.72,0,Math.PI*2);c.fill();
   /* 上眼睑投影 */
   c.fillStyle='rgba(40,20,26,.2)';c.beginPath();c.ellipse(0,-1.35,2.6,.5,0,0,Math.PI*2);c.fill();
   /* 双高光（靠瞳孔，凝聚眼神） */
   c.fillStyle='rgba(255,255,255,.97)';c.beginPath();c.arc(.28,-.5,.36,0,Math.PI*2);c.fill();
   c.fillStyle=awake?'rgba(255,240,200,.8)':'rgba(255,222,184,.5)';c.beginPath();c.arc(1.28,.36,.21,0,Math.PI*2);c.fill();
   c.restore();
  }else{
   c.save();eyeOpen();c.clip();
   c.fillStyle=awake?'#ffd166':'#5a3218';c.beginPath();c.arc(.6,-.08,1.32,0,Math.PI*2);c.fill();
   c.fillStyle='#170e13';c.beginPath();c.arc(.72,-.08,.7,0,Math.PI*2);c.fill();
   c.fillStyle='rgba(255,255,255,.95)';c.beginPath();c.arc(.24,-.42,.32,0,Math.PI*2);c.fill();
   c.fillStyle='rgba(40,20,26,.24)';c.beginPath();c.ellipse(0,-1.3,2.5,.46,0,0,Math.PI*2);c.fill();
   c.restore();
  }
  /* 上睑线（外眼角收尖上挑） */
  c.strokeStyle='#1d1218';c.lineWidth=1.32;c.lineCap='round';
  c.beginPath();c.moveTo(-2.7,.02);c.bezierCurveTo(-1.65,-1.58*eh,.72,-1.8*eh,2.68,-.36*eh);c.lineTo(3.18,-.64);c.stroke();
  /* 下睑淡线 + 卧蚕 */
  c.strokeStyle='rgba(126,72,48,.48)';c.lineWidth=.72;c.beginPath();c.moveTo(-2.05,.82*eh);c.bezierCurveTo(-.6,1.22*eh,1.3,1.14*eh,2.2,.44*eh);c.stroke();
  if(!simple){c.strokeStyle='rgba(255,232,208,.28)';c.lineWidth=.82;c.beginPath();c.moveTo(-1.7,1.54*eh);c.bezierCurveTo(-.3,1.9*eh,1.2,1.74*eh,2.0,1.15*eh);c.stroke();}
  /* 双眼皮褶 */
  c.strokeStyle=wlShade(skin,.56);c.lineWidth=.72;c.beginPath();c.moveTo(-2.2,-1.68*eh);c.bezierCurveTo(-1.0,-2.5*eh,.8,-2.46*eh,2.42,-1.52*eh);c.stroke();
 c.restore();
 /* —— 鼻：以很淡的明暗体积塑形，取消粗描边，鼻翼小巧 —— */
 const ng=c.createLinearGradient(9.6,0,12.4,1.6);
 ng.addColorStop(0,'rgba(96,46,30,0)');ng.addColorStop(.6,'rgba(96,46,30,.08)');ng.addColorStop(1,'rgba(96,46,30,.21)');
 c.fillStyle=ng;c.beginPath();c.moveTo(10.1,-3.4);c.bezierCurveTo(10.45,-1.4,11.25,.7,11.85,2.5);c.bezierCurveTo(11.85,3.1,11.25,3.6,10.4,3.45);c.bezierCurveTo(9.5,3.25,8.95,2.6,8.9,1.5);c.bezierCurveTo(9.1,-.2,9.65,-1.9,10.1,-3.4);c.closePath();c.fill();
 /* 鼻底、鼻翼沟与鼻孔（细而准确） */
 c.strokeStyle='rgba(96,46,30,.66)';c.lineWidth=.85;c.lineCap='round';c.beginPath();c.moveTo(11.65,3.92);c.quadraticCurveTo(11.1,4.0,10.45,3.62);c.stroke();
 c.strokeStyle='rgba(100,50,34,.55)';c.lineWidth=.85;c.beginPath();c.moveTo(9.5,2.7);c.quadraticCurveTo(9.2,3.4,9.72,3.9);c.stroke();
 c.fillStyle=wlRGBA('#3a1a12',.62);c.beginPath();c.ellipse(10.62,3.86,.82,.33,.16,0,Math.PI*2);c.fill();
 if(!simple){
  c.strokeStyle='rgba(255,247,228,.3)';c.lineWidth=.72;c.beginPath();c.moveTo(11.05,-2.2);c.quadraticCurveTo(11.75,0,12.15,1.5);c.stroke();
  c.fillStyle='rgba(255,244,224,.3)';c.beginPath();c.ellipse(12.58,2.72,.55,.4,-.4,0,Math.PI*2);c.fill();
  c.strokeStyle='rgba(120,60,40,.17)';c.lineWidth=.85;c.beginPath();c.moveTo(7.4,4.7);c.quadraticCurveTo(8.3,5.8,8.05,7.0);c.stroke();
 }
 /* —— 人中 —— */
 c.strokeStyle=wlRGBA(wlShade(skin,.62),.45);c.lineWidth=.78;c.beginPath();c.moveTo(11.1,4.58);c.lineTo(10.94,5.35);c.stroke();
 /* —— 唇：唇形轻薄清晰、下唇微润，嘴角浅笑上扬 —— */
 if(shout){
  /* 唇缘（外圈，带血色） */
  c.fillStyle='rgba(176,88,72,.6)';c.beginPath();c.ellipse(7.5,8.2,3.35,2.3,.06,0,Math.PI*2);c.fill();
  c.strokeStyle='rgba(96,40,30,.6)';c.lineWidth=.85;c.stroke();
  /* 口腔（中心略亮的暗红渐变） */
  const mg=c.createRadialGradient(7.6,8.9,.3,7.5,8.2,3.1);mg.addColorStop(0,'#7a2626');mg.addColorStop(.55,'#521a1c');mg.addColorStop(1,'#2c0d10');
  c.fillStyle=mg;c.beginPath();c.ellipse(7.48,8.15,2.8,1.82,.05,0,Math.PI*2);c.fill();
  /* 上齿列（带齿缝与下缘阴影） */
  c.fillStyle='#fffbf2';c.beginPath();c.moveTo(5.15,7.38);c.quadraticCurveTo(7.45,6.88,9.72,7.36);c.lineTo(9.58,7.98);c.quadraticCurveTo(7.4,7.62,5.28,7.96);c.closePath();c.fill();
  c.strokeStyle='rgba(150,120,110,.45)';c.lineWidth=.5;c.beginPath();c.moveTo(6.5,7.16);c.lineTo(6.42,7.76);c.moveTo(7.45,7.05);c.lineTo(7.45,7.68);c.moveTo(8.4,7.14);c.lineTo(8.48,7.76);c.stroke();
  c.strokeStyle='rgba(60,30,30,.5)';c.lineWidth=.8;c.beginPath();c.moveTo(5.34,7.96);c.quadraticCurveTo(7.4,7.62,9.54,7.98);c.stroke();
  /* 舌面（圆润、偏下） */
  c.fillStyle='rgba(214,104,104,.82)';c.beginPath();c.ellipse(7.28,9.28,1.75,.82,.04,0,Math.PI*2);c.fill();
  c.fillStyle='rgba(255,170,160,.35)';c.beginPath();c.ellipse(7.1,9.02,1.0,.32,.04,0,Math.PI*2);c.fill();
  /* 下唇内缘高光与唇角牵拉纹 */
  c.strokeStyle='rgba(255,214,192,.36)';c.lineWidth=1.0;c.beginPath();c.moveTo(5.6,9.55);c.quadraticCurveTo(7.4,10.25,9.25,9.5);c.stroke();
  c.strokeStyle='rgba(92,40,30,.55)';c.lineWidth=.9;c.lineCap='round';c.beginPath();c.moveTo(4.1,7.9);c.lineTo(3.7,7.75);c.moveTo(10.9,7.85);c.lineTo(11.3,7.7);c.stroke();
 }else{
  /* 上唇：薄 */
  c.fillStyle='rgba(158,78,62,.3)';
  c.beginPath();c.moveTo(4.2,7.3);c.quadraticCurveTo(6.6,6.75,7.7,6.96);c.quadraticCurveTo(8.9,6.44,10.8,6.7);c.quadraticCurveTo(7.4,7.9,4.2,7.3);c.closePath();c.fill();
  /* 下唇：润而薄 */
  c.fillStyle='rgba(202,114,94,.32)';
  c.beginPath();c.moveTo(4.9,7.64);c.quadraticCurveTo(7.5,8.2,10.5,6.9);c.quadraticCurveTo(9.9,8.62,7.5,8.82);c.quadraticCurveTo(5.7,8.66,4.9,7.64);c.closePath();c.fill();
  if(!simple){c.fillStyle='rgba(255,238,218,.42)';c.beginPath();c.ellipse(7.3,8.02,1.15,.26,.1,0,Math.PI*2);c.fill();}
  /* 唇缝：嘴角轻轻上扬 */
  c.strokeStyle='#4a221b';c.lineWidth=1.46;c.lineCap='round';c.beginPath();c.moveTo(4.0,7.32);c.quadraticCurveTo(7.4,7.98,11.02,6.6);c.stroke();
  c.lineWidth=1.0;c.beginPath();c.moveTo(9.9,6.46);c.quadraticCurveTo(10.62,6.3,11.05,6.5);c.stroke();
  /* 下唇下方浅影 */
  c.strokeStyle='rgba(120,58,40,.28)';c.lineWidth=1.0;c.beginPath();c.moveTo(5.8,9.3);c.quadraticCurveTo(7.4,9.66,8.8,9.22);c.stroke();
 }
 if(!simple){c.fillStyle='rgba(255,240,222,.24)';c.beginPath();c.ellipse(7.9,10.85,1.25,.5,.05,0,Math.PI*2);c.fill();}
 /* —— 觉醒：龙角光纹 + 眉心灵光 —— */
 if(awake){
  c.strokeStyle=wlRGBA(fx2,.88);c.lineWidth=1.5;c.lineCap='round';
  c.beginPath();c.moveTo(5.6,-15.6);c.quadraticCurveTo(4.6,-20.2,7.4,-22.8);c.moveTo(4.6,-18.6);c.quadraticCurveTo(1.8,-20.4,1.2,-22.6);c.moveTo(-2.8,-16.0);c.quadraticCurveTo(-4.6,-19.4,-2.6,-22.6);c.stroke();
  c.strokeStyle=wlRGBA('#fff3c8',.66);c.lineWidth=.78;
  c.beginPath();c.moveTo(5.6,-15.6);c.quadraticCurveTo(4.6,-20.2,7.4,-22.8);c.stroke();
  c.fillStyle=wlRGBA(fx2,.82);c.beginPath();c.arc(8.7,-5.4,.72,0,Math.PI*2);c.fill();
 }
 c.restore();
 if(!simple&&!awake)wlGlow(c,hcx+4,hcy-1,10,fx2,.06);
 if(!simple&&awake)wlGlow(c,hcx+5,hcy-2,16,fx2,.22);
}











/* ============================================================
   招式拖尾：每一式一种龙形轨迹，区别于通用刀光
   ============================================================ */
function wlStrikeFx(c,f,pal,m,prog){
 const bcx=(m.box[0]+m.box[1])/2,bcy=(m.box[2]+m.box[3])/2;
 const pose=m.pose||'',fx=pal.fx||'#ff3b2f',fx2=pal.fx2||'#ffd166';
 const fade=1-prog*.35;
 c.save();c.globalCompositeOperation='lighter';c.lineCap='round';c.lineJoin='round';
 if(pose==='wlU1'||pose==='wlJab'||pose==='wlJab2'||pose==='wlDashPunch'||pose==='wlCJab'||pose==='wlElbow'){
  c.globalAlpha=.6*fade;c.strokeStyle=fx2;c.lineWidth=8;c.beginPath();c.moveTo(-12,-62);c.quadraticCurveTo(26,-80+prog*6,68,-66);c.stroke();
  c.globalAlpha=.36*fade;c.strokeStyle='#fff';c.lineWidth=3;c.beginPath();c.moveTo(0,-64);c.quadraticCurveTo(28,-75+prog*6,56,-66);c.stroke();
  for(let k=0;k<3;k++){c.globalAlpha=.3*fade;c.strokeStyle=k%2?fx:fx2;c.lineWidth=2.6;c.beginPath();c.arc(38,-66-k*7,22+k*3,-1.2+prog*.5,.3+prog*.5);c.stroke();}
 }else if(pose==='wlU2'||pose==='wlHighKick'){
  c.globalAlpha=.62*fade;c.strokeStyle=fx2;c.lineWidth=10;c.beginPath();c.arc(-6,-56,66,-1.9+prog*.7,.25+prog*.7);c.stroke();
  c.globalAlpha=.36*fade;c.strokeStyle='#fff';c.lineWidth=3.6;c.beginPath();c.arc(-6,-56,56,-1.75+prog*.7,.1+prog*.7);c.stroke();
  c.globalAlpha=.3*fade;c.strokeStyle=fx;c.lineWidth=5;c.beginPath();c.arc(-6,-56,78,-2.05+prog*.7,.4+prog*.7);c.stroke();
  c.globalAlpha=.42*fade;c.strokeStyle=fx;c.lineWidth=3.4;c.beginPath();c.moveTo(-38,-28);c.bezierCurveTo(-10,-8+prog*6,30,-10+prog*4,58,-44+prog*8);c.stroke();
 }else if(pose==='wlPalm'||pose==='wlSuperF'){
  c.globalAlpha=.6*fade;c.strokeStyle=fx2;c.lineWidth=9;c.beginPath();c.arc(28,-72,42,-1.15+prog*.4,.55+prog*.4);c.stroke();
  c.globalAlpha=.34*fade;c.strokeStyle='#fff';c.lineWidth=3.4;c.beginPath();c.arc(28,-72,33,-1.0+prog*.4,.42+prog*.4);c.stroke();
  c.globalAlpha=.35*fade;c.strokeStyle=fx;c.lineWidth=4;c.beginPath();c.arc(28,-72,52,-1.3+prog*.4,.7+prog*.4);c.stroke();
 }else if(pose==='wlLowSweep'||pose==='wlSlide'||pose==='wlSweep'){
  const y=Math.max(-30,bcy);
  c.globalAlpha=.58*fade;c.strokeStyle=fx2;c.lineWidth=8;c.beginPath();c.arc(bcx-16,y,50,-.62+prog*.4,.62+prog*.4);c.stroke();
  c.globalAlpha=.3*fade;c.strokeStyle=fx;c.lineWidth=5;c.beginPath();c.arc(bcx-16,y+6,42,-.5+prog*.4,.5+prog*.4);c.stroke();
 }else if(pose==='wlEx'||pose==='wlExF'||pose==='wlParry'){
  for(let k=0;k<3;k++){c.globalAlpha=(.42-k*.1)*fade;c.strokeStyle=k%2?fx2:fx;c.lineWidth=4-k*.6;c.beginPath();c.arc(18,-64,26+k*7,-1.2+prog*.2,1.2-prog*.2);c.stroke();}
 }else if(pose==='wlGroundSlam'||pose==='wlCommand'||pose==='wlCommandF'){
  c.globalAlpha=.5*fade;c.strokeStyle=fx2;c.lineWidth=6;c.beginPath();c.arc(0,-6,56+prog*8,0,Math.PI*2);c.stroke();
  c.globalAlpha=.3*fade;c.strokeStyle=fx;c.lineWidth=4;c.beginPath();c.arc(0,-6,38+prog*6,0,Math.PI*2);c.stroke();
 }else if(pose==='wlRiseKick'||pose==='wlRisePalm'||pose==='wlDiveKick'||pose==='wlDive'||pose==='wlAirKick'){
  c.globalAlpha=.58*fade;c.strokeStyle=fx2;c.lineWidth=8;c.beginPath();c.arc(bcx-8,bcy-4,48,-2.0+prog*.8,-.2+prog*.8);c.stroke();
  c.globalAlpha=.34*fade;c.strokeStyle='#fff';c.lineWidth=3.2;c.beginPath();c.arc(bcx-8,bcy-4,38,-1.85+prog*.8,-.3+prog*.8);c.stroke();
 }else{
  const rad=(pose==='wlKick'||pose==='wlStep'||pose==='wlCKick')?48:38;
  c.globalAlpha=.56*fade;c.strokeStyle=fx2;c.lineWidth=8;c.beginPath();c.arc(bcx-12,bcy,rad,-1.25+prog*.7,.35+prog*.7);c.stroke();
  c.globalAlpha=.35*fade;c.strokeStyle='#fff';c.lineWidth=3.2;c.beginPath();c.arc(bcx-12,bcy,rad-7,-1.15+prog*.7,.25+prog*.7);c.stroke();
  c.globalAlpha=.28*fade;c.strokeStyle=fx;c.lineWidth=4;c.beginPath();c.arc(bcx-12,bcy,rad+7,-1.35+prog*.7,.1+prog*.7);c.stroke();
 }
 c.fillStyle=fx2;
 for(let i=0;i<4;i++){const a=-1.15+prog*1.1+i*.3,rr=46*(.75+i*.06);c.globalAlpha=(1-prog)*.72;c.beginPath();c.arc(bcx*.7+Math.cos(a)*rr,bcy+Math.sin(a)*rr*.65,1.5+i%2*.7,0,Math.PI*2);c.fill();}
 c.restore();
}

/* ============================================================
   建模总装：drawWlFighter(c,f,pal,p,simple)
   调用前 engine 已完成 translate(f.x, gy+f.y) 与 scale(facing*sc, sc)
   ============================================================ */
function drawWlFighter(c,f,pal,p,simple){
 const [hy,hx,lean,bhx,bhy,fhx,fhy,bfx,bfy,ffx,ffy,hdx,hdy]=p;
 const nx=hx+Math.sin(lean)*41,ny=hy-Math.cos(lean)*41;
 const hcx=nx+Math.sin(lean)*13.4+hdx,hcy=ny-Math.cos(lean)*13.4+hdy;
 const t=f.animT,fx=pal.fx||'#ff3b2f',fx2=pal.fx2||'#ffd166';
 const awake=(f.wlAwake||0)>0,soul=f.wlSoul||0,meter=f.meter||0;
 const pose=(f.move&&f.move.pose)||(f.state==='win'?'wlWin':f.state==='super'?'wlSuperW':'');
 const openF=(pose==='wlPalm'||pose==='wlGroundSlam'||pose==='wlGroundSlamF'||pose==='wlEx'||pose==='wlExF'||pose==='wlCommand'||pose==='wlSuperF'||pose==='wlWin'||pose==='wlParry'||pose==='wlRisePalm');
 const openB=(pose==='wlPalm'||pose==='wlGroundSlam'||pose==='wlGroundSlamF'||pose==='wlEx'||pose==='wlCommand'||pose==='wlSuperF'||pose==='wlSuperW');
 const fast=(f.state==='run'||f.state==='dash')||Math.abs(f.vx||0)>9;
 /* —— 龙魂光珠 / 觉醒龙环（本地坐标） —— */
 if(!simple&&(awake||meter>=100||soul>0)){
  c.save();c.globalCompositeOperation='lighter';
  const nOrb=awake?5:Math.min(3,Math.floor(soul/34));
  for(let k=0;k<nOrb;k++){
   const a=t*.055+k*Math.PI*2/Math.max(1,nOrb)+(awake?k*.7:0);
   const ox=Math.cos(a)*36,oy=-62+Math.sin(a*1.15)*24+Math.sin(a)*8;
   wlGlow(c,ox,oy,awake?12:8.5,k%2?fx2:fx,.85);
   c.fillStyle=awake?'#fff3c8':fx2;c.beginPath();c.arc(ox,oy,awake?3.0:2.2,0,Math.PI*2);c.fill();
   c.globalAlpha=.45;c.strokeStyle=k%2?fx:fx2;c.lineWidth=1.4;c.beginPath();c.arc(ox,oy,awake?5.6:4.2,a*2,a*2+2.2);c.stroke();
  }
  if(awake){
   const rx=47+Math.sin(t*.1)*3.5;
   c.globalAlpha=.5;c.strokeStyle=fx2;c.lineWidth=2.2;c.beginPath();c.ellipse(0,-3,rx,11,0,0,Math.PI*2);c.stroke();
   c.globalAlpha=.32;c.strokeStyle=fx;c.lineWidth=1.8;c.beginPath();c.ellipse(0,-3,rx+10,15,0,Math.PI*2,0);c.stroke();
   for(let k=0;k<3;k++){const a=t*.09+k*2.094;const px=Math.cos(a)*rx,py=-3+Math.sin(a)*11;c.globalAlpha=.55;c.fillStyle=fx2;c.beginPath();c.arc(px,py,1.8,0,Math.PI*2);c.fill();}
  }
  c.restore();
 }
 /* —— 冲刺速度线 —— */
 if(!simple&&fast){
  c.save();c.globalCompositeOperation='lighter';c.lineCap='round';c.strokeStyle=fx2;
  for(let i=0;i<3;i++){c.globalAlpha=.16+.06*i;c.lineWidth=2.0-i*.35;c.beginPath();c.moveTo(-26-i*5,-22-i*18);c.quadraticCurveTo(-48-i*6,-38-i*16,-68-i*7,-40-i*17);c.stroke();}
  c.restore();
 }
 /* —— 防守 / 霸体 / 控制状态环 —— */
 if(f.guarding&&!f.move&&f.stun<=0&&f.state!=='ko'){c.save();c.globalAlpha=.25+(f.guardFlash>0?.45:0);c.strokeStyle=f.guardFlash>0?'#ffd166':fx2;c.lineWidth=2.6;c.beginPath();c.arc(16,-57,35,-1.1,1.1);c.stroke();c.restore();}
 if(f.move&&f.move.armor&&f.moveT>=f.move.armor[0]&&f.moveT<=f.move.armor[1]){c.save();c.globalAlpha=.5;c.strokeStyle=fx2;c.lineWidth=3;c.beginPath();c.arc(0,-56,52+Math.sin(t*.5)*3,0,Math.PI*2);c.stroke();c.restore();}
 if(f.rootT>0){c.save();c.strokeStyle='#3bff9e';c.globalAlpha=.6;c.lineWidth=3;for(let i=0;i<3;i++){c.beginPath();c.moveTo(-14+i*14,2);c.quadraticCurveTo(-10+i*14,-18,-16+i*14,-30);c.stroke();}c.restore();}
 if(f.magT>0){c.save();c.globalAlpha=.5;c.strokeStyle='#ff2d78';c.lineWidth=2;c.beginPath();c.arc(0,-58,44,0,Math.PI*2);c.stroke();c.restore();}
 /* —— 后侧手臂、后腿 —— */
 const shOff=6.6;
 wlDrawArm(c,f,pal,nx-shOff,ny+4.6,bhx,bhy,false,simple,t,openB,awake);
 wlDrawLeg(c,f,pal,hx,hy,bfx,bfy,-2.7,true,simple,t,awake);
 /* —— 躯干：赤红道服 + 黑带 —— */
 wlDrawTorso(c,f,pal,hx,hy,nx,ny,lean,simple,t,awake);
 /* —— 颈 / 头 —— */
 const neckX=wlMix(nx,hcx,.30),neckY=wlMix(ny,hcy,.30);
 wlSeg(c,neckX-1.4,ny+1.8,neckX+.2,hcy+8.8,9.8,'rgba(26,8,12,.9)');
 wlSeg(c,neckX-1.2,ny+2.2,neckX+.3,hcy+9.0,7.3,wlShade(pal.arm||'#e9b78e',.78));
 if(!simple)wlSeg(c,neckX+1.5,ny+3.4,neckX+2.2,hcy+8.2,1.5,wlLight(pal.arm||'#e9b78e',.24),.36);
 if(!simple){
  /* 男性颈部起伏：喉结、胸锁乳突肌线与下颌投影 */
  const skN=pal.arm||'#e9b78e',thX=wlMix(neckX+.4,neckX+1.7,.4),thY=wlMix(ny+3.9,hcy+8.8,.4);
  wlSeg(c,thX,thY-1.0,thX+.3,thY+.9,2.5,wlShade(skN,.6),.42);
  wlSeg(c,thX+.1,thY-1.0,thX+.35,thY-.2,1.1,wlLight(skN,.26),.4);
  wlSeg(c,neckX-2.7,ny+3.0,wlMix(neckX-.1,hcx,.42),hcy+9.4,1.25,wlShade(skN,.62),.32);
  c.fillStyle='rgba(70,28,18,.2)';c.beginPath();c.ellipse(wlMix(neckX,hcx,.6),hcy+9.9,6.6,2.5,lean*.3,0,Math.PI*2);c.fill();
 }
 wlDrawHead(c,f,pal,hcx,hcy,lean,t,simple,awake);
 /* —— 前腿、腰带垂带、前臂 —— */
 wlDrawLeg(c,f,pal,hx,hy,ffx,ffy,2.7,false,simple,t,awake);
 wlDrawBeltKnot(c,f,pal,hx,hy,nx,ny,lean,t,simple,awake);
 const fh=wlDrawArm(c,f,pal,nx+shOff,ny+4.6,fhx,fhy,true,simple,t,openF,awake);
 /* —— 招式拖尾 —— */
 const active=f.move&&f.move.box&&f.moveT>f.move.startup&&f.moveT<=f.move.startup+(f.move.active||0);
 if(active&&!simple){const m=f.move,prog=wlClamp((f.moveT-m.startup)/Math.max(1,m.active),0,1);wlStrikeFx(c,f,pal,m,prog);}
 /* —— 觉醒：拳面常驻金辉 —— */
 if(awake&&!simple){
  c.save();c.globalCompositeOperation='lighter';
  wlGlow(c,fh[0],fh[1],14,fx2,.4+.15*Math.sin(t*.3));
  wlGlow(c,bhx,bhy,11,fx2,.3);
  c.restore();
 }
 /* —— 冰冻 / 闪白受击反馈 —— */
 if(f.frozen>0){c.save();c.globalAlpha=.42;c.fillStyle='#bfe8ff';c.beginPath();c.ellipse(0,-55,27,59,0,0,Math.PI*2);c.fill();c.strokeStyle='#fff';c.lineWidth=1.6;c.globalAlpha=.6;c.stroke();c.restore();}
 if(f.flashT>0&&!simple)wlGlow(c,0,-58,60,'#ffffff',Math.min(.75,f.flashT/12));
}

/* ============================================================
   场景挂载：觉醒盘龙（身后）与金焰（身前）
   ============================================================ */
function wlSceneBack(c,f,gy){
 if(!f.CH||f.CH.weapon!=='dragonheir')return;
 const pal=f.pal,t=f.animT,s=f.CH.scale*(f.pscale||1),awake=(f.wlAwake||0)>0,soul=f.wlSoul||0,dir=f.facing||1;
 if(f.state==='ko')return;
 c.save();c.globalCompositeOperation='lighter';
 if(awake){
  /* 盘龙虚影：自脚下后方盘旋而上，龙首越肩——觉醒标志 */
  wlDrawDragon(c,f.x-dir*14*s,gy+f.y-90*s,226*s,1.0*s,t*.075,f.pal.fx2,f.pal.fx,.6,dir,{amp:.95,thick:10});
  wlRing(c,f.x,gy+f.y-4,60*s,14.5*s,pal.fx2,2.2*s,.4+.16*Math.sin(t*.2));
  wlRing(c,f.x,gy+f.y-4,76*s,18.5*s,pal.fx,1.6*s,.32+.14*Math.cos(t*.17));
 }else if(soul>=34){
  /* 龙魂初凝：淡淡的龙影伴行 */
  wlDrawDragon(c,f.x-dir*10*s,gy+f.y-82*s,152*s,.62*s,t*.05,f.pal.fx2,f.pal.fx,.24+.1*Math.sin(t*.09),dir,{amp:.8,thick:9,noGlow:true});
 }else if((f.meter||0)>=100){
  wlRing(c,f.x,gy+f.y-5,50*s,12*s,pal.fx2,1.8*s,.3+.12*Math.sin(t*.16));
 }
 c.restore();
}
function wlSceneFront(c,f,gy){
 if(!f.CH||f.CH.weapon!=='dragonheir'||f.state==='ko')return;
 if(!((f.wlAwake||0)>0))return;
 const s=f.CH.scale*(f.pscale||1),t=f.animT;
 c.save();c.globalCompositeOperation='lighter';
 for(let i=0;i<5;i++){
  const p=((t*.011+i*.2)%1),px=f.x+Math.sin(p*6.28+i*2)*34*s,py=gy+f.y-4-p*120*s;
  c.globalAlpha=(1-p)*.5;c.fillStyle=i%2?f.pal.fx2:f.pal.fx;c.beginPath();c.arc(px,py,2.3*s*(1-p*.5),0,Math.PI*2);c.fill();
 }
 c.restore();
}

/* ============================================================
   专属弹道：dragonpalm（游龙出海 · 龙首气劲，非普通光波）
   调用时 context 已 translate 到弹道中心并沿飞行方向翻转
   ============================================================ */
function wlDrawProjectile(c,p,t){
 if(p.shape!=='dragonpalm')return false;
 const fx=p.col||'#ff3b2f',fx2=p.col2||'#ffd166',r=p.r,big=!!p.awakeBig||!!p.ex;
 /* 拖尾：龙身节状气浪 */
 c.save();c.globalCompositeOperation='lighter';c.lineCap='round';
 for(let k=0;k<6;k++){
  const u=k/6,sx=-r*(.8+k*.78),sy=Math.sin(t*.46-k*1.05)*r*.5*(1-u*.4);
  c.globalAlpha=.3*(1-u*.82);c.strokeStyle=k%2?fx2:fx;c.lineWidth=r*.42*(1-u*.62);
  c.beginPath();c.moveTo(sx,sy);c.lineTo(sx-r*.62,sy*1.15);c.stroke();
 }
 c.globalAlpha=.36;c.strokeStyle=fx2;c.lineWidth=Math.max(1.6,r*.12);
 for(let k=0;k<3;k++){c.beginPath();c.arc(-r*.5,0,r*(.9+k*.34),-1.15,1.15);c.stroke();c.globalAlpha*=.6;}
 c.restore();
 /* 龙首气劲 */
 c.save();
 wlGlow(c,0,0,r*2.35,fx2,.4);wlGlow(c,r*.3,0,r*1.25,'#fff7e0',.3);
 const hr=r*.92;
 c.translate(r*.08,0);
 /* 角与鬃 */
 c.strokeStyle=fx2;c.lineWidth=Math.max(1.6,hr*.2);c.lineCap='round';
 c.beginPath();c.moveTo(hr*.2,-hr*.68);c.quadraticCurveTo(-hr*.2,-hr*1.5,-hr*.85,-hr*1.6);c.stroke();
 c.beginPath();c.moveTo(hr*.7,-hr*.74);c.quadraticCurveTo(hr*.5,-hr*1.46,hr*.02,-hr*1.74);c.stroke();
 /* 龙首 */
 const hg=c.createLinearGradient(0,-hr,0,hr);hg.addColorStop(0,'#ffefc4');hg.addColorStop(.42,fx2);hg.addColorStop(1,fx);
 c.fillStyle=hg;
 c.beginPath();c.moveTo(-hr*.95,-hr*.5);c.quadraticCurveTo(hr*.2,-hr*1.16,hr*1.15,-hr*.48);
 c.quadraticCurveTo(hr*1.86,-hr*.3,hr*2.16,hr*.05);c.quadraticCurveTo(hr*1.9,hr*.36,hr*1.4,hr*.3);
 c.lineTo(hr*1.0,hr*.66);c.quadraticCurveTo(hr*.3,hr*.95,-hr*.4,hr*.72);c.quadraticCurveTo(-hr*1.0,hr*.4,-hr*.95,-hr*.5);c.closePath();c.fill();
 c.strokeStyle='rgba(70,16,10,.4)';c.lineWidth=Math.max(1,r*.06);c.stroke();
 /* 口腔与牙 */
 c.fillStyle='rgba(70,16,10,.74)';c.beginPath();c.moveTo(hr*1.15,hr*.28);c.lineTo(hr*2.1,hr*.1);c.lineTo(hr*1.45,hr*.58);c.closePath();c.fill();
 c.fillStyle='#fffbe8';for(let k=0;k<4;k++){const tx=hr*(1.38+k*.2);c.beginPath();c.moveTo(tx,hr*.14);c.quadraticCurveTo(tx+hr*.05,hr*.34,tx+hr*.1,hr*.14);c.closePath();c.fill();}
 /* 眼 */
 c.fillStyle='#fff';c.beginPath();c.ellipse(hr*.72,-hr*.32,hr*.2,hr*.13,-.2,0,Math.PI*2);c.fill();
 c.fillStyle='#5a1408';c.beginPath();c.arc(hr*.78,-hr*.32,hr*.07,0,Math.PI*2);c.fill();
 /* 龙须 */
 c.strokeStyle=wlRGBA(fx2,.95);c.lineWidth=Math.max(1.2,hr*.11);
 c.beginPath();c.moveTo(hr*2.0,hr*.14);c.bezierCurveTo(hr*2.7,-hr*.3,hr*2.9,hr*.6,hr*3.4,hr*.25+Math.sin(t*.5)*hr*.2);c.stroke();
 if(big){
  /* 觉醒强化：双龙并进 —— 上方叠一头稍小的龙首 */
  c.save();c.translate(-hr*.55,-hr*1.16);c.scale(.62,.62);c.globalAlpha=.78;
  c.fillStyle=hg;c.beginPath();c.moveTo(-hr*.6,-hr*.4);c.quadraticCurveTo(hr*.3,-hr*1.05,hr*1.3,-hr*.4);c.quadraticCurveTo(hr*2.0,-hr*.2,hr*2.2,hr*.1);c.quadraticCurveTo(hr*1.4,hr*.5,hr*.2,hr*.7);c.quadraticCurveTo(-hr*.9,hr*.4,-hr*.6,-hr*.4);c.closePath();c.fill();
  c.fillStyle='#fffbe8';c.beginPath();c.ellipse(hr*.9,-hr*.24,hr*.2,hr*.13,0,0,Math.PI*2);c.fill();
  c.restore();
 }
 c.restore();
 return true;
}

/* ============================================================
   奥义「龙腾四海」专属演出背景（由 engine.drawCinemaBackdrop 调用）
   ============================================================ */
function wlDrawSuperBg(c,pal,k,dur,W,H,FONT){
 const col=pal.fx||'#ff3b2f',col2=pal.fx2||'#ffd166';
 const fade=Math.min(wlClamp(k/10,0,1),wlClamp((dur-k)/12,0,1));
 c.save();
 const bg=c.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#130609');bg.addColorStop(.46,'#1e0908');bg.addColorStop(1,'#07040a');
 c.globalAlpha=fade*.96;c.fillStyle=bg;c.fillRect(0,0,W,H);
 c.globalCompositeOperation='lighter';
 for(let i=0;i<18;i++){const ang=i*Math.PI/9+k*.004,sp=.04+.03*Math.sin(i*1.9);c.globalAlpha=fade*(.03+.045*Math.abs(Math.sin(i*1.31+k*.045)));
  c.fillStyle=i%2?col2:col;c.beginPath();c.moveTo(W/2,H*.48);c.lineTo(W/2+Math.cos(ang-sp)*1100,H*.48+Math.sin(ang-sp)*1100);c.lineTo(W/2+Math.cos(ang+sp)*1100,H*.48+Math.sin(ang+sp)*1100);c.closePath();c.fill();}
 const g=c.createRadialGradient(W/2,H*.5,16,W/2,H*.5,H*.82);g.addColorStop(0,'rgba(255,226,150,.36)');g.addColorStop(.34,'rgba(255,90,60,.24)');g.addColorStop(.72,'rgba(90,14,10,.13)');g.addColorStop(1,'rgba(0,0,0,0)');
 c.globalAlpha=fade;c.fillStyle=g;c.fillRect(0,0,W,H);
 /* 巨型「龍」字水印 */
 c.globalAlpha=fade*.075;c.fillStyle=col2;c.font='900 520px '+FONT;c.textAlign='center';c.fillText('龍',W*.5,H*.74);
 c.globalAlpha=fade*.17;c.lineWidth=4;c.strokeStyle=col2;c.strokeText('龍',W*.5,H*.74);
 /* 双龙盘旋 */
 wlDrawDragon(c,W/2,H*.44+k*.4,600+H*.16,1.4,k*.11,col2,col,fade*.78,1,{amp:1.05,thick:11});
 wlDrawDragon(c,W/2,H*.56-k*.3,540+H*.14,1.16,-k*.1+2.4,col,col2,fade*.48,-1,{amp:1.0,thick:10});
 /* 金色龙鳞星屑 */
 for(let i=0;i<42;i++){const x=(i*97+Math.sin(i*1.7+k*.05)*40)%W,y=H-((i*61+k*(3+i%4)*1.4)%(H+60));c.globalAlpha=fade*(.25+.4*Math.abs(Math.sin(i*2.1+k*.08)));c.fillStyle=i%3?col2:'#fff6d8';
  c.beginPath();c.moveTo(x,y-6);c.lineTo(x+4,y);c.lineTo(x,y+6);c.lineTo(x-4,y);c.closePath();c.fill();}
 c.restore();
}



/* ============================================================
   角色数据包：WL_SKINS / WL_CHAR（由 data.js 注册进 CHARS / SKINS）
   ============================================================ */
const WL_SKINS=[
 {name:'玄墨·夜龙',fx:'void',desc:'玄墨道服 · 赤瞳青焰 夜龙随行',pal:{hair:'#1a1a26',suit:'#1c1e2c',leg:'#13141f',vest:'#262a40',vest2:'#0e0f18',trim:'#ff4d5e',glove:'#d9dbe8',boot:'#e8b58c',head:'#15151f',eye:'#6fe7ff',aura:'#ff3b5c',fx:'#ff3b5c',fx2:'#6fe7ff',scarf:'#6fe7ff',metal:'#cfe0ff',belt:'#ece6d8',arm:'#e6b68e'}},
 {name:'白金·圣龙',fx:'gold',desc:'白金道服 · 赤带金龙 圣辉加身',pal:{hair:'#f4ecd8',suit:'#f2eee4',leg:'#ded8c8',vest:'#fffaf0',vest2:'#c8b88a',trim:'#ffd166',glove:'#fff6e0',boot:'#f0c8a4',head:'#2a2418',eye:'#ffd166',aura:'#ffe9a8',fx:'#ffd166',fx2:'#fff8e0',scarf:'#c8102e',metal:'#fff2c0',belt:'#c8102e',arm:'#f0c8a4'}}
];
const WL_CHAR={
 name:'龙的传人-许文磊',en:'XU WENLEI · DRAGON HEIR',style:'无双·龙的传人·赤龙拳',kanji:'龍',
  hp:1380,walk:4.2,jump:-16.6,grav:.86,weight:.76,dash:13.5,scale:1.12,agile:true,
 stats:[5,4.5,4.5,4.5],weapon:'dragonheir',tier:'mythic',legendary:true,entrance:'dragon',
 pal:{hair:'#16131c',suit:'#b3121f',leg:'#9a0f1b',vest:'#d61f2c',vest2:'#6a0a12',trim:'#ffd166',glove:'#f2ece0',boot:'#e8b58c',head:'#1a1622',eye:'#ffcf5a',aura:'#ff9d2e',fx:'#ff3b2f',fx2:'#ffd166',scarf:'#ffd166',metal:'#ffe9b0',arm:'#e9b78e',belt:'#14131a'},
  passive:{name:'龙的传人',desc:'命中与受击积攒龙魂，满 100 自动进入「真龙觉醒」10 秒：伤害 +15%、减伤 10%、移速 +10%，U 游龙三式 / I 龙鳞瞬影 / O 龙腾踏云 全面强化并追加金龙追击；U/I/O 拳波命中回复造成伤害的 50% 体力。龙脉连携：各技能出手后可取消衔接其他技能。I 龙鳞·瞬影：延迟 0.5 秒自敌人背后闪出突袭；隐藏绝技：下+P「中华之龙」燃尽全部资源，召唤中华金龙于屏幕上方每 0.5 秒俯冲一次，持续 3 秒，伤害巨大且不可防御。',dmgMul:1.06,defMul:.94,meterMul:1.15,dregen:.4},
 sig:{cmd:'游龙·破军肘',aa:'升龙掌',lowu:'潜龙·扫渊',exlow:'龙鳞·崩地',quake:'龙腾·四海',airu:'空中·游龙摆尾',dive:'龙陨·坠',lp2:'龙形·二连拳',step:'龙步进',parry:'龙鳞架',dashlp:'疾龙拳',route:'龙魂·真龙觉醒'},
 mv:{
  lp:{pose:'wlJab',dmg:42,startup:4,active:3,recovery:8},
  lp2:{pose:'wlJab2',dmg:36,startup:4,active:3,recovery:10},
  clp:{pose:'wlCJab',dmg:36,startup:4,active:3,recovery:8},
  mk:{pose:'wlKick',dmg:70,startup:7,active:4,recovery:12},
  cmk:{pose:'wlCKick',dmg:60,startup:6,active:4,recovery:11},
  chk:{pose:'wlSweep',dmg:90,startup:9,active:4,recovery:20},
  hk:{pose:'wlHighKick',dmg:108,startup:10,active:4,recovery:18,box:[24,90,-108,-58]},
  step:{pose:'wlStep',dmg:64,startup:7,active:4,recovery:14},
  aj:{pose:'wlAirKick',dmg:60},ak:{pose:'wlAirKick',dmg:78},al:{pose:'wlAirKick',dmg:96},
  dashlp:{pose:'wlDashPunch',dmg:48},dashatk:{pose:'wlShoulder',dmg:92},slide:{pose:'wlSlide',dmg:64},
  cmd:{pose:'wlElbow',dmg:106,startup:10,active:5,recovery:20,box:[14,96,-108,-44],lunge:[3,16,12],armor:[3,18],hitstop:11,shake:8},
  aa:{pose:'wlRisePalm',dmg:98,startup:6,active:8,recovery:26,box:[-8,58,-138,-26],rise:-11.8,invuln:12,knockdown:true,hitstop:10,shake:7},
  parry:{pose:'wlParry',riposte:100,parry:[3,13]},
  dive:{pose:'wlDive',dmg:98},
  u1:{pose:'wlU1',chain:4.1,freeCancel:true,special:true,startup:7,active:4,recovery:11,dmg:70,hs:24,bs:12,push:6,level:'mid',box:[14,92,-108,-44],lunge:[2,10,13],hitstop:8,shake:5,sfx:'hitM',cname:'游龙探爪'},
  u2:{pose:'wlU2',chain:4.2,freeCancel:true,special:true,startup:9,active:5,recovery:14,dmg:92,hs:28,bs:14,push:9,level:'mid',box:[8,102,-124,-30],lunge:[1,9,9],knockdown:true,hitstop:9,shake:6,sfx:'hitH',cname:'游龙摆尾'},
  u3:{pose:'wlPalm',chain:4.3,special:true,startup:10,active:0,recovery:18,dmg:78,hs:26,bs:14,push:9,level:'mid',box:null,hitstop:9,shake:6,sfx:'hitH',cname:'游龙出海'},
  lowu:{pose:'wlLowSweep',spawn:0,special:true,startup:10,active:6,recovery:18,dmg:106,hs:30,bs:15,push:8,level:'low',box:[8,112,-26,0],lunge:[2,16,16],knockdown:true,lowKd:true,hitstop:10,shake:6,sfx:'hitH',cname:'潜龙·扫渊'},
  ex:{pose:'wlEx',chain:4.9,special:true,ex:true,cost:200,spawn:0,startup:30,active:6,recovery:16,invuln:36,armor:[1,36],dmg:132,hs:32,bs:18,push:11,level:'mid',box:[8,92,-112,-24],knockdown:true,guardcrush:true,hitstop:11,shake:8,sfx:'hitH',cname:'龙鳞·瞬影'},
  i2:{pose:'wlShoulder',chain:4.95,special:true,startup:5,active:5,recovery:14,dmg:104,hs:28,bs:16,push:11,level:'mid',box:[12,88,-104,-40],lunge:[2,14,15],armor:[1,12],guardcrush:true,hitstop:10,shake:7,sfx:'hitH',cname:'龙鳞·冲'},
  exlow:{pose:'wlGroundSlam',special:true,ex:true,cost:200,spawn:0,startup:12,active:0,recovery:22,dmg:0,box:null,hitstop:8,shake:7,cname:'龙鳞·崩地'},
  impact:{pose:'wlRiseKick',cost:100,special:true,chain:4.6,startup:8,active:7,recovery:12,dmg:112,hs:28,bs:14,push:8,level:'mid',box:[6,98,-140,-28],lunge:[2,12,14],armor:[2,16],invuln:10,rise:-12.6,knockdown:true,hitstop:11,shake:7,sfx:'hitH',cname:'龙腾·踏云'},
  o2:{pose:'wlDiveKick',air:true,special:true,chain:5,startup:2,active:22,recovery:8,dmg:108,hs:30,bs:16,push:9,level:'high',box:[4,80,-100,8],dive:true,knockdown:true,hitstop:11,shake:8,sfx:'hitH',cname:'龙腾·天坠'},
  quake:{pose:'wlCommand',special:true,cost:150,startup:20,active:6,recovery:26,dmg:165,hs:36,bs:20,push:13,level:'mid',box:[-40,200,-156,0],knockdown:true,guardcrush:true,quakeFx:false,spinFx:false,armor:[4,30],hitstop:14,shake:12,sfx:'hitH',cname:'龙腾·四海'},
  airu:{pose:'wlAirKick',spawn:0,air:true,special:true,chain:0,startup:6,active:7,recovery:12,dmg:96,hs:26,bs:13,push:6,level:'high',box:[6,90,-98,-20],hitstop:9,shake:6,sfx:'hitH',cname:'空中·游龙摆尾'},
  wlext:{pose:'wlSuperW',startup:8,active:0,recovery:182,special:true,box:null,chain:0,hitstop:0,shake:0,cname:'隐藏绝技·中华之龙'}
 },
 u:{shape:'dragonpalm',spd:11,r:24,dmg:72,name:'游龙三式'},
 ex:{hits:1,dmg:132,name:'龙鳞·瞬影'},
 o:{kind:'pass',name:'龙腾·踏云',dmg:104},
  sup:{arch:'wenlei',name:'奥义·龙腾四海',hits:8,dmg:56,gap:5,cinemaDur:114},
  mech:{id:'dragonheir',name:'龙·龙魂觉醒',max:100,desc:'龙的传人：命中与受击积攒「龙魂」，满 100 自动进入「真龙觉醒」10 秒（伤害 +15%、减伤 10%、移速 +10%，U/I/O 与 ↓ 组合技全面强化并追加金龙追击）。U/I/O 拳波命中回复造成伤害的 50% 体力；龙脉连携：任意技能出手后可取消衔接其他技能（游龙三式可循环重启，空中 O 直接天坠，连携越长回复龙魂越多）。I 龙鳞·瞬影：延迟 0.5 秒自敌人背后闪出并突袭；↓+I 龙鳞·崩地；隐藏绝技：下+P「中华之龙」燃尽全部资源（奥义 / 斗气 / 龙魂 / 觉醒），召唤中华金龙于屏幕上方每 0.5 秒俯冲轰击敌人一次，持续 3 秒，伤害巨大且不可防御；奥义·龙腾四海 8 段终结，终幕回复 18% 体力并延长真龙觉醒。'},
 bio:'无双级。褪去龙皇金甲与真龙大剑，他换上红色道服、系紧黑带，以一双清澈笃定的眼睛直视前方——以「龙的传人」之名重新出拳。赤龙不在天上，在每一记拳风里。'
};
