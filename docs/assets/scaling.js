(() => {
  const find = id => document.getElementById(id);
  const slider = find('exponent');
  function exact(num, den) {
    if ((2 * num) % den === 0) return String(num / den);
    let a = num, b = den;
    while (b) [a, b] = [b, a % b];
    return (num / a) + '/' + (den / a);
  }

  function refresh() {
    const x = slider.valueAsNumber;
    // One unit is a quarter step. Display exact powers at every setting.
    const n = Math.round(x * 4);
    const d = exact(16 + n, 8);
    const q = exact(24 + n, 12);
    const gap = exact(n, 24);
    const exponent = 'x = ' + x;
    const dilationY = 246 - 36 * x;
    const switchY = 246 - 24 * x;
    find('xval').textContent = exponent;
    find('chart-tracker').setAttribute('transform', 'translate(' + (50 + 72 * x) + ')');
    find('dot-d').setAttribute('cy', dilationY);
    find('dot-q').setAttribute('cy', switchY);
    find('guide-rule').setAttribute('d', 'M0 ' + switchY + 'V268');
    find('difference').setAttribute('d', 'M0 ' + dilationY + 'V' + switchY);
    find('dv').textContent = d;
    find('qv').textContent = q;
    find('gap').textContent = gap;
    slider.setAttribute('aria-valuetext', exponent + '. Dilation exponent ' + d
      + ', switch exponent ' + q + ', difference ' + gap + '.');
    const tip = find('chart-tip');
    if (x === 0) {
      tip.textContent = 'Both costs grow quadratically in d at fixed high accuracy.';
    } else if (x === 3 || x === 6) {
      tip.textContent = 'At ' + exponent + ' the dilation costs more by a factor of order '
        + (x === 3 ? '√d.' : 'd.');
    } else {
      const power = document.createElement('sup');
      power.textContent = gap;
      tip.replaceChildren('At ' + exponent + ' the dilation costs more by a factor of order d', power, '.');
    }
  }

  slider.addEventListener('input', refresh);
  refresh();
})();
