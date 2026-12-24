/* SF7 plugin registry — V19
   ES module (V21): features import this singleton explicitly instead of
   discovering each other through shared classic-script globals. `window.SF7`
   is only a debugging mirror; app code uses the live ES module binding. */
const root = typeof window !== 'undefined' ? window : globalThis;
const plugins = [];
const listeners = new Map();
export const SF7 = {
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
      if (typeof root.dispatchEvent === 'function' && typeof CustomEvent !== 'undefined') {
        const ev = new CustomEvent('sf7:ready', { detail: { version: SF7.version, plugins: plugins.map(p => p.name) } });
        root.dispatchEvent(ev);
      }
      return SF7.api;
    },
    on(name, fn) { if (!listeners.has(name)) listeners.set(name, []); listeners.get(name).push(fn); },
    emit(name, detail) { for (const fn of listeners.get(name) || []) { try { fn(detail); } catch (e) { console.error(e); } } },
    plugins
};
if (typeof window !== 'undefined') window.SF7 = SF7;
