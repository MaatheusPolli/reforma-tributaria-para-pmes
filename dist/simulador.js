(function (root) {
  function simular(base, ibs, cbs, credito) {
    if ([base, ibs, cbs, credito].some(n => !Number.isFinite(n) || n < 0 || n > 1e9) || ibs > 100 || cbs > 100) throw new RangeError('Valores inválidos');
    const brutoIbs = base * ibs / 100, brutoCbs = base * cbs / 100;
    return { brutoIbs, brutoCbs, total: Math.max(0, brutoIbs + brutoCbs - credito) };
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = { simular }; else root.simular = simular;
})(globalThis);
