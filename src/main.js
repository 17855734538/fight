/* SF7 boot — true ES module graph: plugin-bus is imported explicitly by
   select-tools and gamepad, then started with the legacy engine bridge. */
import { SF7 } from './core/plugin-bus.js';
import './features/select-tools.js';
import './input/gamepad.js';
if (window.SFFX) SF7.start(window.SFFX);
