/* SF7 plugin registry — V19
   Small, dependency-free extension point for optional UI/input features.
   Legacy game code stays untouched while features register themselves here. */
(function (global) {
  const plugins = [];
  const listeners = new Map();
  const SF7 = {
    version: '19.0.0',
    api: null,
    register(name, definition) {
      if (plugins.some(p => p.name === name)) return false;
      plugins.push({ name, definition: definition || {} });
      return true;
    },
    start(api) {
      if (SF7.api) return SF7.api;
      SF7.api = api || {};
      for (const p of plugins) {
        try { if (typeof p.definition.init === 'function') p.definition.init(SF7.api); }
        catch (err) { console.error('[SF7] plugin failed: ' + p.name, err); }
      }
      const ev = new CustomEvent('sf7:ready', { detail: { version: SF7.version, plugins: plugins.map(p => p.name) } });
      global.dispatchEvent(ev);
      return SF7.api;
    },
    on(name, fn) { if (!listeners.has(name)) listeners.set(name, []); listeners.get(name).push(fn); },
    emit(name, detail) { for (const fn of listeners.get(name) || []) { try { fn(detail); } catch (e) { console.error(e); } } },
    plugins
  };
  global.SF7 = SF7;
})(window);
