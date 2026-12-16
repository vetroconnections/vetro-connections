/* Testi di bonus-infissi.html. Caricare DOPO i18n-dict.js e PRIMA di i18n.js.
   Contenuto aggiornato al 16/12/2026: ricontrollare dopo l'approvazione della Legge di Bilancio 2027. */
(function () {
  var T = {
    it: { title:'Bonus infissi', sub:'La detrazione fiscale per chi sostituisce finestre e porte', updated:'Aggiornato al 16 dicembre 2026',
      h1:'Quanto si detrae', th1:'Immobile', r1:'Abitazione principale', r2:'Seconda casa e altri immobili', y26:'Spese 2026', y27:'Spese 2027*', ten:'La detrazione si recupera in 10 rate annuali di pari importo.',
      p27:'* Il 2027 al 50% e 36% è previsto dal disegno di Legge di Bilancio, non ancora approvato. Se la proroga non passasse, le aliquote sarebbero 36% e 30%. Pagando entro il 31 dicembre 2026 si applicano le aliquote del 2026.',
      h2:'Come fare', s1:'Richiedi il preventivo e il rilievo delle misure.', s2:'Paga con bonifico “parlante”: causale con riferimento di legge, codice fiscale di chi detrae e partita IVA di chi riceve.', s3:'Invia la comunicazione ENEA entro 90 giorni dalla fine dei lavori.', s4:'Indica la spesa nella dichiarazione dei redditi.',
      h3:'Documenti da conservare', d1:'Fatture e ricevute dei bonifici', d2:'Dati tecnici dei nuovi serramenti (valore di trasmittanza)', d3:'Ricevuta dell’invio ENEA',
      note:'Queste informazioni sono generali e non sono una consulenza fiscale. Requisiti, limiti di spesa e percentuali vanno verificati con il tuo commercialista o CAF, su ENEA e Agenzia delle Entrate.', cta:'Richiedi un preventivo', link:'Bonus infissi' },
    en: { title:'Window tax bonus (Italy)', sub:'The Italian tax deduction for replacing windows and doors', updated:'Updated 16 December 2026',
      h1:'How much you can deduct', th1:'Property', r1:'Main home', r2:'Second homes and other properties', y26:'2026 spending', y27:'2027 spending*', ten:'The deduction is recovered in 10 equal yearly instalments.',
      p27:'* 50% and 36% for 2027 are in the draft Budget Law, which has not been approved yet. Without the extension the rates would be 36% and 30%. Payments made by 31 December 2026 get the 2026 rates.',
      h2:'How it works', s1:'Request a quote and an on-site survey.', s2:'Pay with the special “bonifico parlante” bank transfer: legal reference, tax code of the person claiming and VAT number of the recipient.', s3:'Send the ENEA notification within 90 days of completing the work.', s4:'Include the expense in your tax return.',
      h3:'Documents to keep', d1:'Invoices and bank transfer receipts', d2:'Technical data of the new windows (thermal transmittance)', d3:'ENEA submission receipt',
      note:'This is general information, not tax advice. Check requirements, spending limits and rates with your accountant or tax assistance centre, ENEA and the Italian Revenue Agency.', cta:'Request a quote', link:'Window tax bonus' },
    es: { title:'Bono para ventanas (Italia)', sub:'La deducción fiscal italiana por sustituir ventanas y puertas', updated:'Actualizado el 16 de diciembre de 2026',
      h1:'Cuánto se deduce', th1:'Inmueble', r1:'Vivienda habitual', r2:'Segunda vivienda y otros inmuebles', y26:'Gastos 2026', y27:'Gastos 2027*', ten:'La deducción se recupera en 10 cuotas anuales iguales.',
      p27:'* El 50% y 36% para 2027 figura en el proyecto de Ley de Presupuestos, aún no aprobado. Sin la prórroga, los porcentajes serían 36% y 30%. Si se paga antes del 31 de diciembre de 2026 se aplican los de 2026.',
      h2:'Cómo hacerlo', s1:'Solicita el presupuesto y la toma de medidas.', s2:'Paga con la transferencia especial “bonifico parlante”: referencia legal, código fiscal de quien deduce y número de IVA de quien cobra.', s3:'Envía la comunicación a ENEA en los 90 días siguientes al fin de las obras.', s4:'Incluye el gasto en la declaración de la renta.',
      h3:'Documentos que conservar', d1:'Facturas y justificantes de las transferencias', d2:'Datos técnicos de las nuevas ventanas (transmitancia)', d3:'Justificante del envío a ENEA',
      note:'Esta información es general y no constituye asesoramiento fiscal. Verifica requisitos, límites de gasto y porcentajes con tu asesor, ENEA y la Agencia Tributaria italiana.', cta:'Solicitar presupuesto', link:'Bono para ventanas' },
    pt: { title:'Bónus janelas (Itália)', sub:'A dedução fiscal italiana para a substituição de janelas e portas', updated:'Atualizado a 16 de dezembro de 2026',
      h1:'Quanto se deduz', th1:'Imóvel', r1:'Habitação própria permanente', r2:'Segunda habitação e outros imóveis', y26:'Despesas 2026', y27:'Despesas 2027*', ten:'A dedução é recuperada em 10 prestações anuais iguais.',
      p27:'* Os 50% e 36% para 2027 estão na proposta de Lei do Orçamento, ainda não aprovada. Sem a prorrogação, as taxas seriam 36% e 30%. Pagando até 31 de dezembro de 2026 aplicam-se as taxas de 2026.',
      h2:'Como fazer', s1:'Peça o orçamento e o levantamento de medidas.', s2:'Pague com a transferência especial “bonifico parlante”: referência legal, número fiscal de quem deduz e número de IVA de quem recebe.', s3:'Envie a comunicação à ENEA no prazo de 90 dias após o fim das obras.', s4:'Indique a despesa na declaração de rendimentos.',
      h3:'Documentos a guardar', d1:'Faturas e comprovativos das transferências', d2:'Dados técnicos das novas janelas (transmitância)', d3:'Comprovativo do envio à ENEA',
      note:'Estas informações são gerais e não constituem aconselhamento fiscal. Confirme requisitos, limites de despesa e taxas com o seu contabilista, a ENEA e a Autoridade Tributária italiana.', cta:'Pedir orçamento', link:'Bónus janelas' }
  };
  Object.keys(T).forEach(function (lang) {
    Object.keys(T[lang]).forEach(function (k) { window.VC_I18N[lang]['bon.' + k] = T[lang][k]; });
  });
})();
