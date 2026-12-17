(() => {
  const find = id => document.getElementById(id);
  const slider = find('exponent');
  const fmt = n => String(Math.round(n * 100) / 100);
  function refresh() {
    const x = slider.valueAsNumber;
    const px = 50 + 36 * x;
    const curves = {d: 2 + x/2, u: 2 + x/3, l: Math.max(2 + x/4, 4/3 + x/3)};
    find('xval').textContent = 'x = ' + fmt(x);
    find('guide-rule').setAttribute('transform', 'translate(' + px + ')');
    for (const [key, val] of Object.entries(curves)) {
      const dot = find('dot-' + key);
      dot.setAttribute('cx', px);
      dot.setAttribute('cy', 246 - 36 * (val - 2));
      find(key + 'v').textContent = fmt(val);
    }
    find('chart-tip').textContent = x === 0 ? 'All three exponents equal 2 at fixed high accuracy.'
      : x < 8 ? 'Rare activations give the stronger lower bound.'
      : x === 8 ? 'At x = 8 the two lower estimates coincide.'
      : 'Output rotations give the stronger lower bound. The gap in the power of d is 2/3.';
  }
  slider.addEventListener('input', refresh);
  refresh();
})();
