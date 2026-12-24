/* V19 select-screen tools:
   - Recently used roster row
   - Rarity / role filter, rendering live result cards
   - Inline moveset/details inside the fighter preview (no forced guide jump)
   All data comes through the public window.SFFX bridge; engine stays decoupled. */
(function () {
  const SF7 = window.SF7;
  if (!SF7) return;
  const TIER_NAMES = { brave: '勇者', epic: '史诗', legend: '传说', mythic: '无双', treasure: '珍品', all: '全部' };
  const ROLES = ['all', '强攻', '疾攻', '重装', '术法', '远程', '均衡'];
  const RANGED = new Set(['gun', 'railgun', 'bow', 'bomb', 'cards', 'talisman', 'stinger', 'threads', 'brush']);
  const CASTER = new Set(['orbstaff', 'vine', 'mirror', 'shadow', 'divine', 'dragonclaw', 'jadedragon']);
  const HEAVY = new Set(['hammer', 'shield', 'gavel', 'staraxe', 'ironfist', 'drumstick', 'greatsword']);
  const AGILE = new Set(['claw', 'twinblade', 'windblade', 'fan', 'football', 'thunderfist', 'shu']);
  const POWER = new Set(['sword', 'spear', 'trident', 'scythe', 'glaive', 'dragonheir', 'emberclaw', 'flamedge', 'voidscythe', 'zenblade', 'tigerfist']);
  const RECENT_KEY = 'sf7_recent_v19';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  function roleOf(C) {
    if (!C) return '均衡';
    const w = C.weapon || '';
    if (RANGED.has(w)) return '远程';
    if (HEAVY.has(w)) return '重装';
    if (CASTER.has(w)) return '术法';
    if (POWER.has(w)) return '强攻';
    if (AGILE.has(w) || C.agile) return '疾攻';
    return '均衡';
  }
  function filterChars(chars, tier, role) {
    return chars.map((c, i) => ({ c, i })).filter(({ c, i }) => {
      const t = (window.SFFX && window.SFFX.TIER_OF && window.SFFX.TIER_OF[i]) || c.tier || 'brave';
      return (tier === 'all' || t === tier) && (role === 'all' || roleOf(c) === role);
    }).map(x => x.i);
  }
  SF7.selectCore = { roleOf, filterChars, TIER_NAMES, ROLES };

  SF7.register('select-tools', {
    init(api) {
      const $ = id => document.getElementById(id);
      const CHARS = api.CHARS || [];
      if (!CHARS.length || !$('roster')) return;
      const rosterCol = document.querySelector('.roster-col');
      const filters = { tier: 'all', role: 'all' };
      let lastCursor = -1, lastL1 = false, lastP1 = -1, lastScreen = '', lastFightChar = -1;

      /* ---------- recent history ---------- */
      function readRecent() {
        try { const a = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]'); return Array.isArray(a) ? a.filter(i => Number.isInteger(i) && i >= 0 && i < CHARS.length).slice(0, 10) : []; }
        catch { return []; }
      }
      let recent = readRecent();
      function addRecent(i) {
        if (!Number.isInteger(i) || i < 0 || i >= CHARS.length) return;
        recent = [i, ...recent.filter(x => x !== i)].slice(0, 10);
        try { localStorage.setItem(RECENT_KEY, JSON.stringify(recent)); } catch {}
        renderRecent();
      }

      /* ---------- inject controls above the roster ---------- */
      const tools = document.createElement('div');
      tools.id = 'sf7SelectTools';
      tools.className = 'sf7-select-tools';
      const filterBox = document.createElement('div');
      filterBox.id = 'sf7Filter';
      filterBox.className = 'sf7-filter';
      filterBox.innerHTML = '<div class="sf7-filter-row" data-kind="tier"><span>稀有度</span></div><div class="sf7-filter-row" data-kind="role"><span>定位</span></div>';
      tools.appendChild(filterBox);
      rosterCol.insertBefore(tools, $('roster'));
      const recentBox = document.createElement('div');
      recentBox.id = 'sf7Recent';
      recentBox.className = 'sf7-recent';
      rosterCol.insertBefore(recentBox, $('roster'));

      const results = document.createElement('div');
      results.id = 'sf7FilterResults';
      results.className = 'sf7-filter-results';
      results.style.display = 'none';
      $('roster').parentNode.insertBefore(results, $('roster').nextSibling);

      function buildFilterButtons() {
        const tierRow = filterBox.querySelector('[data-kind="tier"]');
        tierRow.insertAdjacentHTML('beforeend', ['all', 'brave', 'epic', 'legend', 'mythic', 'treasure'].map(v => `<button type="button" class="sf7-fbtn${v === 'all' ? ' on' : ''}" data-kind="tier" data-val="${v}">${TIER_NAMES[v]}</button>`).join(''));
        const roleRow = filterBox.querySelector('[data-kind="role"]');
        roleRow.insertAdjacentHTML('beforeend', ROLES.map(v => `<button type="button" class="sf7-fbtn${v === 'all' ? ' on' : ''}" data-kind="role" data-val="${v}">${v === 'all' ? '全部' : v}</button>`).join(''));
      }
      function updateFilterButtons() {
        filterBox.querySelectorAll('.sf7-fbtn').forEach(b => b.classList.toggle('on', filters[b.dataset.kind] === b.dataset.val));
      }
      function renderFilter() {
        updateFilterButtons();
        const active = filters.tier !== 'all' || filters.role !== 'all';
        $('roster').style.display = active ? 'none' : '';
        document.querySelector('.pg-bar').style.display = active ? 'none' : '';
        results.style.display = active ? 'grid' : 'none';
        if (!active) { results.innerHTML = ''; return; }
        const ids = filterChars(CHARS, filters.tier, filters.role);
        results.innerHTML = '<div class="sf7-filter-summary"><span>筛选结果 <b>' + ids.length + '</b> / ' + CHARS.length + '</span><button type="button" id="sf7FilterClear">清除筛选 ✕</button></div>' + ids.map(i => {
          const C = CHARS[i];
          const tier = (api.TIER_OF && api.TIER_OF[i]) || C.tier || 'brave';
          return `<button type="button" class="sf7-result-card" data-i="${i}" title="${esc(C.name)} · ${esc(roleOf(C))}"><canvas width="96" height="96"></canvas><b>${esc(C.name)}</b><small>${esc(TIER_NAMES[tier] || tier)} · ${esc(roleOf(C))}</small></button>`;
        }).join('');
        ids.forEach(i => {
          const card = results.querySelector('.sf7-result-card[data-i="' + i + '"]');
          const src = $('tile' + i) && $('tile' + i).querySelector('canvas');
          if (card && src) { const ctx = card.querySelector('canvas').getContext('2d'); try { ctx.drawImage(src, 0, 0, 96, 96); } catch {} }
        });
      }
      function renderRecent() {
        recentBox.innerHTML = '<span class="sf7-recent-label">最近使用</span>' + (recent.length
          ? recent.map(i => `<button type="button" class="sf7-recent-chip" data-i="${i}" title="选择 ${esc(CHARS[i].name)}"><i>${esc(CHARS[i].name.slice(0, 1))}</i>${esc(CHARS[i].name)}</button>`).join('') + '<button type="button" class="sf7-recent-clear" id="sf7RecentClear">清空</button>'
          : '<em class="sf7-recent-empty">暂无记录 — 选过的斗士会留在这里</em>');
      }
      function choose(i) {
        const tile = $('tile' + i); if (!tile) return;
        if (api.G.screen !== 'select') return;
        const all = [...document.querySelectorAll('#roster .tile')];
        const pos = all.indexOf(tile);
        if (pos >= 0) {
          const target = Math.floor(pos / 12), cur = api.SEL.page || 0;
          const btn = target > cur ? $('btnPgNext') : $('btnPgPrev');
          for (let k = 0; k < Math.abs(target - cur); k++) if (btn) btn.click();
        }
        tile.click();
        addRecent(i);
      }
      tools.addEventListener('click', e => {
        const b = e.target.closest('.sf7-fbtn'); if (!b) return;
        filters[b.dataset.kind] = b.dataset.val; renderFilter(); api.AU && api.AU.sfx && api.AU.sfx('select');
      });
      results.addEventListener('click', e => {
        if (e.target.closest('#sf7FilterClear')) { filters.tier = 'all'; filters.role = 'all'; renderFilter(); return; }
        const c = e.target.closest('.sf7-result-card'); if (c) choose(+c.dataset.i);
      });
      recentBox.addEventListener('click', e => {
        if (e.target.closest('#sf7RecentClear')) { recent = []; try { localStorage.removeItem(RECENT_KEY); } catch {} renderRecent(); return; }
        const c = e.target.closest('.sf7-recent-chip'); if (c) choose(+c.dataset.i);
      });
      $('roster').addEventListener('click', e => {
        const tile = e.target.closest('.tile'); if (tile) addRecent(+tile.id.replace('tile', ''));
      });
      buildFilterButtons(); renderRecent();

      /* ---------- inline moveset ---------- */
      const moves = document.createElement('details');
      moves.id = 'sf7InlineMoves';
      moves.className = 'pv-moves-inline';
      moves.innerHTML = '<summary>🥊 招式表 · <span class="pm-name"></span><span class="pm-hint">点开查看</span></summary><div class="pm-body"></div>';
      const pvStyle = $('pvStyle');
      if (pvStyle && pvStyle.parentNode) pvStyle.parentNode.insertBefore(moves, pvStyle.nextSibling);
      const more = $('btnPvMore'); if (more) { more.textContent = '📚 完整图鉴 · 传记'; more.title = '打开全角色图鉴；当前角色招式可在上方「招式表」展开'; }
      function updateMoves(i) {
        const C = CHARS[i]; if (!C) return;
        moves.querySelector('.pm-name').textContent = C.name;
        const s = C.sig || {};
        const m = C.mv || {};
        const line = (label, val) => val ? `<span class="pm-row"><b>${esc(label)}</b><i>${esc(val)}</i></span>` : '';
        const special = [
          line('U', (C.u && C.u.name) + (C.u && C.u.dmg ? ' · ' + C.u.dmg : '')),
          line('EX', (C.ex && C.ex.name || 'EX 技') + (C.ex ? ' · ' + C.ex.hits + '段×' + C.ex.dmg : '')),
          line('O', (C.o && C.o.name) + (C.o && C.o.dmg ? ' · ' + C.o.dmg : '')),
          line('P', (C.sup && C.sup.name) + (C.sup ? ' · ' + C.sup.hits + '段×' + C.sup.dmg : ''))
        ].join('');
        const cmds = [
          ['前+L', s.cmd], ['后+L', s.aa], ['下+U', s.lowu], ['下+I', s.exlow], ['下+O', s.quake], ['空+U', s.airu], ['空+O', s.dive], ['前+K', s.step], ['后+K', s.parry], ['J→J', s.lp2], ['冲刺J', s.dashlp]
        ].filter(x => x[1]).map(x => line(x[0], x[1])).join('');
        const traits = [C.mech && (C.mech.name + ' · ' + (C.mech.desc || '')), C.passive && C.passive.name ? ('被动 · ' + C.passive.name + (C.passive.desc ? ' — ' + C.passive.desc : '')) : '', s.route ? ('连携 · ' + s.route) : ''].filter(Boolean).map(esc).join('<br>');
        moves.querySelector('.pm-body').innerHTML = '<div class="pm-group"><h5>必杀 / 奥义</h5><div class="pm-grid">' + special + '</div></div>' + (cmds ? '<div class="pm-group"><h5>指令招式</h5><div class="pm-grid">' + cmds + '</div></div>' : '') + (traits ? '<div class="pm-traits">' + traits + '</div>' : '');
      }
      updateMoves(api.SEL.cursor);

      /* ---------- one lightweight rAF synchronizer for all select UI ---------- */
      let raf = 0;
      function tick() {
        raf = requestAnimationFrame(tick);
        const G = api.G, SEL = api.SEL;
        if (!G || !SEL) return;
        if (G.screen === 'select') {
          if (lastScreen !== 'select') { lastScreen = 'select'; lastCursor = -1; lastL1 = !!SEL.l1; lastP1 = SEL.p1; renderRecent(); updateFilterButtons(); }
          lastFightChar = -1;
          if (SEL.cursor !== lastCursor) { lastCursor = SEL.cursor; updateMoves(SEL.cursor); }
          if (SEL.l1 && (!lastL1 || SEL.p1 !== lastP1)) addRecent(SEL.p1);
          lastL1 = !!SEL.l1; lastP1 = SEL.p1;
        } else {
          if (G.screen === 'fight' && G.f && G.f[0] && (lastScreen !== 'fight' || lastFightChar !== G.f[0].char)) {
            lastFightChar = G.f[0].char; addRecent(lastFightChar);
          }
          if (lastScreen !== G.screen) lastScreen = G.screen;
        }
        if (G.screen !== 'select' && lastScreen === 'select') { /* no-op; keeps filtering state when returning */ }
      }
      tick();
      SF7.selectTools = { filters, choose, addRecent, renderFilter, updateMoves };
    }
  });
})();
