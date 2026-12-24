/* SF7 boot: start registered feature plugins after the legacy engine has exposed SFFX. */
(function () {
  if (!window.SF7 || !window.SFFX) return;
  window.SF7.start(window.SFFX);
})();
