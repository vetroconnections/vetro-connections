/* Voci aggiuntive del configuratore: profilo, RAL/bicolore, aperture, scorrevoli,
   laterali fissi, accessori e servizi di posa. Caricare DOPO lo script principale. */
(function () {
  // ── traduzioni (chiave = testo italiano) ─────────────────────────
  const L = ['en', 'es', 'pt'];
  [
    ['Profilo (facoltativo)', 'Profile (optional)', 'Perfil (opcional)', 'Perfil (opcional)'],
    ['Consigliatemi voi', 'Advise me', 'Aconséjenme', 'Aconselhem-me'],
    ['Profilo {x}', '{x} profile', 'Perfil {x}', 'Perfil {x}'],
    ['Bicolore (interno/esterno)', 'Two-tone (inside/outside)', 'Bicolor (interior/exterior)', 'Bicolor (interior/exterior)'],
    ['Due colori diversi', 'Two different colours', 'Dos colores distintos', 'Duas cores diferentes'],
    ['Indica il codice RAL o i due colori', 'Enter the RAL code or the two colours', 'Indica el código RAL o los dos colores', 'Indique o código RAL ou as duas cores'],
    ['Anta-ribalta, apertura destra', 'Tilt and turn, right opening', 'Oscilobatiente, apertura derecha', 'Oscilobatente, abertura direita'],
    ['Anta-ribalta, apertura sinistra', 'Tilt and turn, left opening', 'Oscilobatiente, apertura izquierda', 'Oscilobatente, abertura esquerda'],
    ['Si apre a battente e si inclina a ribalta', 'Opens inwards and tilts', 'Abre batiente y abate', 'Abre de batente e bascula'],
    ['3 ante', '3 sashes', '3 hojas', '3 folhas'],
    ['Tre ante a battente', 'Three hinged sashes', 'Tres hojas batientes', 'Três folhas de batente'],
    ['Apertura verso l\'esterno, destra', 'Outward opening, right', 'Apertura al exterior, derecha', 'Abertura para o exterior, direita'],
    ['Apertura verso l\'esterno, sinistra', 'Outward opening, left', 'Apertura al exterior, izquierda', 'Abertura para o exterior, esquerda'],
    ['Si apre verso l\'esterno', 'Opens outwards', 'Abre hacia fuera', 'Abre para fora'],
    ['A bilico (pivot)', 'Pivot', 'Pivotante', 'Pivotante'],
    ['Ruota su un perno decentrato', 'Rotates on an off-centre pivot', 'Gira sobre un eje descentrado', 'Roda sobre um eixo descentrado'],
    ['Sistema di scorrimento', 'Sliding system', 'Sistema corredero', 'Sistema de correr'],
    ['Alzante scorrevole', 'Lift and slide', 'Elevadora corredera', 'Elevatória de correr'],
    ['L\'anta si solleva e scorre, ideale per grandi vetrate', 'The sash lifts and slides, ideal for large glazing', 'La hoja se eleva y desliza, ideal para grandes ventanales', 'A folha eleva-se e desliza, ideal para grandes envidraçados'],
    ['Traslante a ribalta', 'Tilt and slide', 'Osciloparalela', 'Osciloparalela'],
    ['L\'anta si inclina e scorre parallela', 'The sash tilts and slides parallel', 'La hoja abate y desliza en paralelo', 'A folha bascula e desliza em paralelo'],
    ['A libro', 'Folding', 'Plegable', 'De harmónio'],
    ['Le ante si piegano a fisarmonica', 'The sashes fold like an accordion', 'Las hojas se pliegan en acordeón', 'As folhas dobram em harmónio'],
    ['Laterali fissi', 'Fixed side panels', 'Laterales fijos', 'Laterais fixas'],
    ['Pannelli fissi accanto alla porta', 'Fixed panels next to the door', 'Paneles fijos junto a la puerta', 'Painéis fixos ao lado da porta'],
    ['Tapparella motorizzata', 'Motorised roller shutter', 'Persiana enrollable motorizada', 'Estore exterior motorizado'],
    ['Tapparella con azionamento elettrico', 'Electrically operated roller shutter', 'Persiana enrollable eléctrica', 'Estore exterior elétrico'],
    ['Persiane', 'Hinged shutters', 'Contraventanas', 'Portadas'],
    ['Scuri o persiane esterne coordinate', 'Matching outdoor shutters', 'Contraventanas exteriores a juego', 'Portadas exteriores a condizer'],
    ['Soglia ribassata', 'Low threshold', 'Umbral rebajado', 'Soleira rebaixada'],
    ['Per passare senza gradino', 'Step-free passage', 'Paso sin escalón', 'Passagem sem degrau'],
    ['Posa in opera', 'Installation', 'Instalación', 'Instalação'],
    ['Montaggio dei nuovi serramenti (Treviso e provincia)', 'Fitting of the new windows and doors (Treviso and province)', 'Montaje de la carpintería nueva (Treviso y provincia)', 'Montagem da caixilharia nova (Treviso e província)'],
    ['Smontaggio e smaltimento', 'Removal and disposal', 'Desmontaje y retirada', 'Desmontagem e eliminação'],
    ['Rimozione dei vecchi serramenti', 'Removal of the old windows and doors', 'Retirada de la carpintería antigua', 'Remoção da caixilharia antiga'],
  ].forEach(row => L.forEach((l, i) => {
    const d = window.VC_CFG && window.VC_CFG[l];
    if (d && !d[row[0]]) d[row[0]] = row[i + 1];
  }));

  // ── opzioni ──────────────────────────────────────────────────────
  COLOR_OPTS.push(PERGOLA_COLOR_EXTRA,
    { id:'bicolore', name:'Bicolore (interno/esterno)', code:'Due colori diversi', color:'linear-gradient(90deg,#F4F4F4 50%,#3A4044 50%)', stroke:'#999999', surcharge:0, wood:false, isCustom:true });

  const RIB = 'Si apre a battente e si inclina a ribalta';
  ['finestra', 'porta-finestra'].forEach(k => OPENING_OPTS[k].push(
    { id:'ar-dx', name:'Anta-ribalta, apertura destra', desc:RIB },
    { id:'ar-sx', name:'Anta-ribalta, apertura sinistra', desc:RIB },
    { id:'3a', name:'3 ante', desc:'Tre ante a battente' }));
  OPENING_OPTS['porta-ingresso'].push(
    { id:'ext-dx', name:'Apertura verso l\'esterno, destra', desc:'Si apre verso l\'esterno' },
    { id:'ext-sx', name:'Apertura verso l\'esterno, sinistra', desc:'Si apre verso l\'esterno' },
    { id:'bilico', name:'A bilico (pivot)', desc:'Ruota su un perno decentrato' });

  const SERVICES = [
    { id:'posa', name:'Posa in opera', desc:'Montaggio dei nuovi serramenti (Treviso e provincia)', price:0 },
    { id:'smontaggio', name:'Smontaggio e smaltimento', desc:'Rimozione dei vecchi serramenti', price:0 },
  ];
  ACCESSORY_OPTS.push(
    { id:'tapparella-motor', name:'Tapparella motorizzata', desc:'Tapparella con azionamento elettrico', price:0 },
    { id:'persiane', name:'Persiane', desc:'Scuri o persiane esterne coordinate', price:0 },
    { id:'soglia-rib', name:'Soglia ribassata', desc:'Per passare senza gradino', price:0 },
    ...SERVICES);
  ENTRY_ACCESSORY_OPTS.push(...SERVICES);

  const SLIDES = [
    { id:'alzante', name:'Alzante scorrevole', desc:'L\'anta si solleva e scorre, ideale per grandi vetrate' },
    { id:'traslante', name:'Traslante a ribalta', desc:'L\'anta si inclina e scorre parallela' },
    { id:'libro', name:'A libro', desc:'Le ante si piegano a fisarmonica' },
  ];
  const PROFILES = {
    pvc: ['IDEAL 4000', 'IDEAL 5000', 'IDEAL 7000', 'IDEAL 8000', 'IDEAL neo AD', 'IDEAL neo MD', 'energeto 8000', 'energeto neo'],
    legno: ['IV 68', 'IV 92'],
    alluminio: [],
  };
  Object.assign(st, { profile:'', slideSystem:null, sidelights:false, colorNote:'' });
  const isCustomColor = () => st.color === 'altro' || st.color === 'bicolore';
  const h = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstChild; };

  // ── profilo (dentro il blocco materiale) ─────────────────────────
  const profileBox = h(`<div style="margin-top:14px;"><label for="cfg-profile" style="display:block;font-size:.8rem;font-weight:700;color:var(--text-mid);margin-bottom:6px;"></label>
    <select id="cfg-profile" style="width:100%;padding:10px;border:1px solid var(--border);border-radius:var(--radius-sm);font:inherit;"></select></div>`);
  document.getElementById('mat-block').appendChild(profileBox);
  const select = profileBox.querySelector('select');
  select.addEventListener('change', () => { st.profile = select.value; });
  function renderProfiles() {
    const list = PROFILES[st.material] || [];
    if (!list.includes(st.profile)) st.profile = '';
    profileBox.querySelector('label').textContent = tr('Profilo (facoltativo)');
    select.innerHTML = `<option value="">${tr('Consigliatemi voi')}</option>` + list.map(p => `<option>${p}</option>`).join('');
    select.value = st.profile;
  }

  // ── nota colore RAL / bicolore ───────────────────────────────────
  const noteBox = h(`<div style="display:none;flex-direction:column;gap:6px;margin-top:14px;"><label for="cfg-color-note" style="font-size:.85rem;font-weight:600;"></label>
    <input type="text" id="cfg-color-note" maxlength="80" style="padding:10px;border:1px solid var(--border);border-radius:var(--radius-sm);font:inherit;"></div>`);
  document.getElementById('color-grid').after(noteBox);
  noteBox.querySelector('input').addEventListener('input', e => { st.colorNote = e.target.value; });
  function syncNote() {
    noteBox.style.display = isCustomColor() ? 'flex' : 'none';
    noteBox.querySelector('label').textContent = tr('Indica il codice RAL o i due colori');
  }

  // ── aggancio alle funzioni esistenti ─────────────────────────────
  const baseMaterial = selectMaterial, baseType = selectType, baseColor = selectColor,
        baseColorGrid = renderColorGrid, baseOpening = renderOpeningGrid, baseAcc = renderAccList, baseSpecs = getConfigSpecs;
  selectMaterial = function (id) { baseMaterial(id); renderProfiles(); };
  selectType = function (id) {
    Object.assign(st, { slideSystem:null, sidelights:false, colorNote:'' });
    noteBox.querySelector('input').value = '';
    baseType(id); syncNote();
  };
  selectColor = function (id) { baseColor(id); syncNote(); };
  renderColorGrid = function () { baseColorGrid(); syncNote(); };

  const card = (selected, click, name, desc) => `
    <div class="opening-card toggle-card${selected ? ' selected' : ''}" onclick="${click}" role="button" tabindex="0" aria-pressed="${selected}">
      <div><div class="opening-card-name">${tr(name)}</div><div class="opening-card-desc">${tr(desc)}</div></div>
      <div class="radio-dot" aria-hidden="true"></div></div>`;
  renderOpeningGrid = function () {
    baseOpening();
    const el = document.getElementById('opening-grid');
    if (st.type === 'scorrevole') {
      el.insertAdjacentHTML('beforeend', `<div class="opening-divider">${tr('Sistema di scorrimento')}</div>` +
        SLIDES.map(s => card(st.slideSystem === s.id, `pickSlide('${s.id}')`, s.name, s.desc)).join(''));
    }
    if (st.type === 'porta-ingresso') {
      el.insertAdjacentHTML('beforeend', `<div class="opening-divider">${tr('Opzione aggiuntiva')}</div>` +
        card(st.sidelights, 'toggleSidelights()', 'Laterali fissi', 'Pannelli fissi accanto alla porta'));
    }
  };
  window.pickSlide = id => { st.slideSystem = st.slideSystem === id ? null : id; renderOpeningGrid(); };
  window.toggleSidelights = () => { st.sidelights = !st.sidelights; renderOpeningGrid(); };

  const ICONS = {
    'tapparella-motor': 'M4 4h16v3H4V4zm0 5h16v3H4V9zm0 5h16v3H4v-3zm0 5h16v2H4v-2z',
    'persiane': 'M3 3h8v18H3V3zm10 0h8v18h-8V3zM5 7h4v2H5V7zm10 0h4v2h-4V7z',
    'soglia-rib': 'M2 17h20v3H2v-3zM5 4h2v11H5V4zm12 0h2v11h-2V4z',
    'posa': 'M22 19l-9-9a6 6 0 00-8-7l4 4-2 2-4-4a6 6 0 007 8l9 9 3-3z',
    'smontaggio': 'M6 19a2 2 0 002 2h8a2 2 0 002-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z',
  };
  renderAccList = function () {
    baseAcc();
    document.querySelectorAll('#acc-list .acc-item').forEach(el => {
      const id = (el.getAttribute('onclick').match(/'([^']+)'/) || [])[1];
      if (ICONS[id]) el.querySelector('.acc-icon svg').innerHTML = '<path d="' + ICONS[id] + '"/>';
    });
  };

  // le voci nuove entrano nelle righe esistenti: riepilogo, PDF ed email le includono
  getConfigSpecs = function (piece, loc) {
    const specs = baseSpecs(piece, loc);
    if (st.type === 'pergola' || st.type === 'parapetto') return specs;
    const T = loc ? tr : (s => s);
    const row = key => specs.find(r => r[0] === T(key));
    const add = (key, text) => { const r = row(key); if (r) r[1] += ' · ' + text; };
    if (st.profile) add('Tipo', T('Profilo {x}').replace('{x}', st.profile));
    const slide = SLIDES.find(s => s.id === st.slideSystem);
    if (st.type === 'scorrevole' && slide) add('Apertura', T(slide.name));
    if (st.type === 'porta-ingresso' && st.sidelights) add('Apertura', T('Laterali fissi'));
    if (isCustomColor() && st.colorNote.trim()) add('Colore profilo', st.colorNote.trim());
    return specs;
  };

  document.addEventListener('vc:langchange', () => { renderProfiles(); syncNote(); });
  renderProfiles();
})();
