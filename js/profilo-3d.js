/* Anteprima illustrativa di un profilo (disegno originale in SVG, non in scala).
   m = { d: profondità mm, g: vetro, s: guarnizioni }, mat = 'pvc' | 'legno' */
function profilo3D(m, mat, label) {
  const wood = mat === 'legno';
  const c = wood
    ? { face:'#D9A05F', side:'#8A5A2B', line:'#6B4220', detail:'#B97F43' }
    : { face:'#FFFFFF', side:'#C3CCD8', line:'#64748B', detail:'#E2E8F0' };
  const W = Math.round(m.d * 1.3), x = 30, s = x + 16, DX = 46, DY = -24;
  const frame = `M${x},130H${x+26}V141H${x+W-14}V128H${x+W}V188H${x}Z`;
  const sash  = `M${s},72H${s+14}V84H${s+W-18}V76H${s+W}V137H${s+W-12}V139H${s+12}V128H${s}Z`;
  const panes = m.d >= 76 ? 3 : 2;
  const gw = W - 40, gx = s + 18;
  const glassX = Array.from({ length:panes }, (_, i) => gx + i * (gw - 6) / (panes - 1));

  let out = '';
  // lati: la sagoma ripetuta all'indietro
  for (let i = 24; i > 0; i--) {
    const t = `translate(${DX*i/24},${DY*i/24})`;
    out += `<g transform="${t}" fill="${c.side}" stroke="${i === 24 ? c.line : c.side}">` +
      `<path d="${frame}"/><path d="${sash}"/></g>` +
      glassX.map(px => `<rect transform="${t}" x="${px}" y="30" width="6" height="54" fill="#BAE6FD" opacity=".16"/>`).join('');
  }
  out += glassX.map(px => `<rect x="${px}" y="30" width="6" height="54" fill="#7DD3FC" stroke="#0369A1" stroke-width=".8"/>`).join('');
  out += `<rect x="${gx}" y="76" width="${gw}" height="8" fill="#94A3B8"/>`;
  out += `<g fill="${c.face}" stroke="${c.line}" stroke-width="1.4" stroke-linejoin="round"><path d="${frame}"/><path d="${sash}"/></g>`;

  if (wood) {
    // venature del legno
    for (let i = 0; i < 4; i++) {
      out += `<path d="M${x+4},${150+i*10}q${W/4},${-7} ${W/2},0t${W/2-8},-2" fill="none" stroke="${c.detail}" stroke-width="1.6"/>` +
             `<path d="M${s+4},${92+i*10}q${W/4},${7} ${W/2},0t${W/2-8},2" fill="none" stroke="${c.detail}" stroke-width="1.6"/>`;
    }
  } else {
    // camere e rinforzi in acciaio
    [[s+5,88,9,36],[s+18,90,W-40,32],[s+W-18,88,13,44],[x+5,146,9,36],[x+18,147,W-40,34],[x+W-18,146,13,36]]
      .forEach(([a,b,w,h]) => out += `<rect x="${a}" y="${b}" width="${w}" height="${h}" rx="2" fill="${c.detail}" stroke="${c.line}" stroke-width=".8"/>`);
    [[s+22,95,W-48,22],[x+22,152,W-48,24]]
      .forEach(([a,b,w,h]) => out += `<rect x="${a}" y="${b}" width="${w}" height="${h}" fill="#FFFFFF" stroke="#475569" stroke-width="4"/>`);
  }
  // guarnizioni
  [[s+14,79],[x+W-12,133],[x+26,136]].slice(0, m.s).concat([[s+W-18,79]])
    .forEach(([a,b]) => out += `<circle cx="${a}" cy="${b}" r="3.6" fill="#1E293B"/>`);

  return `<svg class="sch-img" viewBox="10 0 230 195" role="img" aria-label="${label}">${out}</svg>`;
}
