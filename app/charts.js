// Small horizontal bar charts, drawn as plain HTML so they need no library and
// no canvas. Each row shows a label, a bar scaled to the largest value, and the
// value itself. Negative values get the red treatment and grow left to right
// from zero, so a downturn like 2020 reads at a glance.

export function barChart(rows, { unit = '', decimals = 1 } = {}) {
  const max = Math.max(...rows.map((r) => Math.abs(r.value)), 1);
  const fmt = (v) => {
    const shown = v.toFixed(decimals);
    return unit === '%' ? `${shown}%` : unit === 'm' ? `${shown}m` : shown;
  };
  return rows
    .map((r) => {
      const width = (Math.abs(r.value) / max) * 100;
      const cls = r.value < 0 ? 'bar-row negative' : 'bar-row';
      return `<div class="${cls}">
  <span>${escape(r.label ?? r.year)}</span>
  <span class="bar-track"><span class="bar-fill" style="display:block;width:${width.toFixed(1)}%"></span></span>
  <span class="bar-val">${fmt(r.value)}</span>
</div>`;
    })
    .join('');
}

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
