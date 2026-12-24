/* ================= achievements ================= */
function unlockAch(id){if(STATS.ach[id])return;const a=ACHS.find(x=>x.id===id);if(!a)return;
STATS.ach[id]=true;saveJSON('sf7_stats',STATS);
 if(id==='gauntlet')G.bossUnlocked=true;
 if(id==='divineunlock')G.divineUnlocked=true;
AU.sfx('ach');const t=document.createElement('div');t.className='toast';
t.innerHTML=a.ic+' 成就解锁 · '+a.name+' <small>'+a.desc+'</small>';
$('toasts').appendChild(t);setTimeout(()=>{t.style.opacity='0';t.style.transition='opacity .5s';setTimeout(()=>t.remove(),500);},3400);refreshAchCount();}
function refreshAchCount(){$('achCount').textContent=ACHS.filter(a=>STATS.ach[a.id]).length+'/'+ACHS.length;}
