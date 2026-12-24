/* V19 Xbox / standard-mapping gamepad support (P1).
   The legacy engine listens to KeyboardEvents. This adapter polls the Gamepad API
   on rAF, computes an edge-triggered key set per context, and dispatches normal
   KeyboardEvents so every existing menu, combo and buffer keeps working unchanged. */
(function () {
  const SF7 = window.SF7; if (!SF7) return;
  const DI = { up: 'KeyW', down: 'KeyS', left: 'KeyA', right: 'KeyD' };
  function contextKey(G, SEL) {
    if (G.guideOpen) return 'guide';
    if (G.storyOpen) return 'story';
    return (G.screen || 'title') + '|' + ((G.screen === 'select' ? (SEL.step || 1) : '')) + '|' + (G.paused ? 'paused' : 'run');
  }
  function mapCodes(pad, ctx) {
    const out = new Set(), b = i => !!(pad.buttons[i] && (pad.buttons[i].pressed || pad.buttons[i].value > 0.45));
    const ax = pad.axes || [], x = ax[0] || 0, y = ax[1] || 0, dz = 0.45;
    const left = x < -dz || b(14), right = x > dz || b(15), up = y < -dz || b(12), down = y > dz || b(13);
    const part = ctx.split('|')[0], step = +(ctx.split('|')[1] || 0) || 0;
    const add = (...codes) => codes.forEach(c => { if (c) out.add(c); });
    if (part === 'fight') {
      if (ctx.includes('paused')) {
        if (b(0) || b(9)) add('Enter');
        if (b(1) || b(8)) add('Escape');
        if (b(2)) add('KeyR');
        return out;
      }
      add(left && DI.left, right && DI.right, up && DI.up, down && DI.down);
      // Xbox layout: A jump · B light · X medium · Y heavy · LB special · RB EX · LT impact · RT super
      add(b(0) && 'KeyW', b(1) && 'KeyJ', b(2) && 'KeyK', b(3) && 'KeyL',
          b(4) && 'KeyU', b(5) && 'KeyI', b(6) && 'KeyO', b(7) && 'KeyP',
          b(9) && 'Space', b(8) && 'KeyH');
      return out;
    }
    if (part === 'select') {
      add(left && DI.left, right && DI.right, up && DI.up, down && DI.down);
      if (step === 1) {
        if (b(0) || b(9)) add('Enter');
      } else if (step === 2) {
        if (b(0)) add('KeyJ');
        if (b(9)) add('Enter');
        if (b(4)) add('KeyQ'); if (b(5)) add('KeyE');
      } else {
        if (b(0) || b(9)) add('Enter');
      }
      if (b(1) || b(8)) add('Escape');
      return out;
    }
    if (part === 'title' || part === 'victory' || part === 'bracket' || part === 'vs') {
      if (b(0) || b(9)) add('Enter'); else if (b(2)) add('KeyH');
      if (b(1)) add('Escape');
      return out;
    }
    if (part === 'guide' || part === 'story') {
      if (b(0) || b(9)) add('Enter'); if (b(1)) add('Escape'); return out;
    }
    return out;
  }
  const KEYNAME = c => c === 'Space' ? ' ' : c.startsWith('Key') ? c.slice(3).toLowerCase() : c;
  function fire(type, code) {
    window.dispatchEvent(new KeyboardEvent(type, { code, key: KEYNAME(code), bubbles: true, cancelable: true, repeat: false }));
  }
  SF7.gamepadCore = { contextKey, mapCodes };
  SF7.register('xbox-gamepad', {
    init(api) {
      const badge = document.createElement('div');
      badge.id = 'xboxPadHud'; badge.className = 'pad-hud off'; badge.title = 'Xbox 手柄 P1：A 跳跃/确认 · B 轻/返回 · X 中 · Y 重 · LB 武技 · RB EX · LT 爆发 · RT 奥义 · Start 暂停/下一步';
      badge.innerHTML = '<i></i><span>Xbox 手柄未连接</span>';
      const top = document.getElementById('topbar');
      if (top) top.appendChild(badge);
      let prev = new Set(), lastCtx = '', blocked = false, lastConnected = false, lastId = '';
      function setBadge(on, id) {
        if (on === lastConnected && id === lastId) return;
        lastConnected = on; lastId = id || '';
        badge.classList.toggle('off', !on);
        badge.querySelector('span').textContent = on ? 'Xbox 手柄已连接 · P1' : 'Xbox 手柄未连接';
        badge.title = on ? (id || 'Xbox 手柄') + '\nA 跳跃/确认 · B 轻/返回 · X 中 · Y 重\nLB 武技 · RB EX · LT 爆发 · RT 奥义 · Start 暂停/确认' : '插入 Xbox 手柄后按任意键连接（标准映射）';
      }
      function tick() {
        requestAnimationFrame(tick);
        const G = api.G, SEL = api.SEL; if (!G || !SEL) return;
        let pads = [];
        try { pads = navigator.getGamepads ? [...navigator.getGamepads()].filter(Boolean) : []; } catch {}
        const pad = pads.find(p => p.connected !== false) || null;
        setBadge(!!pad, pad && pad.id);
        if (!pad) { for (const c of prev) fire('keyup', c); prev.clear(); blocked = false; lastCtx = ''; return; }
        const ctx = contextKey(G, SEL);
        const any = (pad.buttons || []).some((b, i) => b && (b.pressed || b.value > 0.45)) || Math.abs((pad.axes || [])[0] || 0) > 0.45 || Math.abs((pad.axes || [])[1] || 0) > 0.45;
        if (ctx !== lastCtx) {
          for (const c of prev) fire('keyup', c); prev.clear(); lastCtx = ctx; blocked = any; if (any) return;
        }
        if (blocked) { if (any) return; blocked = false; }
        const next = mapCodes(pad, ctx);
        for (const c of prev) if (!next.has(c)) fire('keyup', c);
        for (const c of next) if (!prev.has(c)) fire('keydown', c);
        prev = next;
      }
      tick();
      SF7.gamepad = { mapCodes, contextKey, get state() { return { lastCtx, blocked, prev: [...prev] }; }, get pad() { try { return [...navigator.getGamepads()].find(Boolean) || null; } catch { return null; } } };
    }
  });
})();
