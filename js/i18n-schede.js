/* Testi della pagina schede-tecniche.html. Caricare DOPO i18n-dict.js e PRIMA di i18n.js. */
(function () {
  var T = {
    it: { title:'Schede tecniche', sub:'Dati tecnici dei nostri sistemi per finestre in PVC e legno', print:'Stampa o salva in PDF',
      pvc:'Finestre in PVC', legno:'Finestre in legno', depth:'Profondità di montaggio', uw:'Valore Uw fino a', glass:'Spessore vetro', upTo:'fino a', range:'da {a} a {b} mm',
      seals:'Guarnizioni', chambers:'Camere del profilo', sound:'Abbattimento acustico fino a', weight:'Peso massimo anta', quote:'Richiedi un preventivo',
      preview:'Sezione tecnica', pdf:'Scarica la scheda PDF', note:'Le sezioni dei profili non sono in scala. Il valore Uw indicato è il migliore ottenibile e dipende da vetro, distanziatore e dimensioni del serramento (misura di riferimento 1230 × 1480 mm). Dati soggetti a modifiche tecniche: i valori della tua configurazione sono confermati nel preventivo.' },
    en: { title:'Technical data sheets', sub:'Technical data for our PVC and timber window systems', print:'Print or save as PDF',
      pvc:'PVC windows', legno:'Timber windows', depth:'Installation depth', uw:'Uw value down to', glass:'Glass thickness', upTo:'up to', range:'from {a} to {b} mm',
      seals:'Seals', chambers:'Profile chambers', sound:'Sound insulation up to', weight:'Maximum sash weight', quote:'Request a quote',
      preview:'Technical section', pdf:'Download PDF sheet (Italian)', note:'Profile sections are not to scale. The Uw value shown is the best achievable and depends on glazing, spacer and window size (reference size 1230 × 1480 mm). Data subject to technical changes: the values for your configuration are confirmed in the quote.' },
    es: { title:'Fichas técnicas', sub:'Datos técnicos de nuestros sistemas de ventanas de PVC y madera', print:'Imprimir o guardar en PDF',
      pvc:'Ventanas de PVC', legno:'Ventanas de madera', depth:'Profundidad de instalación', uw:'Valor Uw hasta', glass:'Espesor del vidrio', upTo:'hasta', range:'de {a} a {b} mm',
      seals:'Juntas', chambers:'Cámaras del perfil', sound:'Aislamiento acústico hasta', weight:'Peso máximo de la hoja', quote:'Solicitar presupuesto',
      preview:'Sección técnica', pdf:'Descargar ficha PDF (en italiano)', note:'Las secciones de los perfiles no están a escala. El valor Uw indicado es el mejor alcanzable y depende del vidrio, del separador y del tamaño de la ventana (medida de referencia 1230 × 1480 mm). Datos sujetos a cambios técnicos: los valores de su configuración se confirman en el presupuesto.' },
    pt: { title:'Fichas técnicas', sub:'Dados técnicos dos nossos sistemas de janelas em PVC e madeira', print:'Imprimir ou guardar em PDF',
      pvc:'Janelas em PVC', legno:'Janelas em madeira', depth:'Profundidade de instalação', uw:'Valor Uw até', glass:'Espessura do vidro', upTo:'até', range:'de {a} a {b} mm',
      seals:'Vedantes', chambers:'Câmaras do perfil', sound:'Isolamento acústico até', weight:'Peso máximo da folha', quote:'Pedir orçamento',
      preview:'Secção técnica', pdf:'Descarregar ficha PDF (em italiano)', note:'As secções dos perfis não estão à escala. O valor Uw indicado é o melhor possível e depende do vidro, do espaçador e das dimensões da janela (medida de referência 1230 × 1480 mm). Dados sujeitos a alterações técnicas: os valores da sua configuração são confirmados no orçamento.' }
  };
  Object.keys(T).forEach(function (lang) {
    Object.keys(T[lang]).forEach(function (k) { window.VC_I18N[lang]['sch.' + k] = T[lang][k]; });
  });
})();
