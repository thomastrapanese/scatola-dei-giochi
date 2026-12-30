/* Collega un gioco al menu. Se il gioco è aperto da solo, non fa nulla.
   Titolo, nome del bambino, suoni, schermo intero e uscita stanno nella barra del menu: il gioco non li rifà.
     Shell.collega(fn)          fn({ pilota, muto }) viene chiamata all'inizio e ogni volta che cambiano
     Shell.indietro(fn, nome)   mostra nella barra la freccia per tornare indietro dentro il gioco; Shell.indietro(null) la toglie
     Shell.attiva               true se il gioco è dentro il menu
     Shell.esci()               torna al menu
     Shell.schermoIntero()      accende o spegne lo schermo intero
     Shell.salvaPilota(nome)    aggiorna il nome per tutti i giochi */
window.Shell = (() => {
  let fn = null, dietro = null;
  const manda = (tipo, dati) => parent.postMessage({ menuGiochi: 1, tipo, ...dati }, '*');
  const s = {
    attiva: false,
    collega(f) { fn = f; if (parent !== window) manda('pronto'); },
    indietro(f, nome = 'Indietro') { dietro = f; if (parent !== window) manda('indietro', { nome: f ? nome : '' }); },
    esci() { if (s.attiva) manda('esci'); },
    schermoIntero() { if (s.attiva) manda('schermo'); },
    salvaPilota(pilota) { if (s.attiva) manda('pilota', { pilota }); },
  };
  addEventListener('message', e => {
    if (parent === window || e.source !== parent || !e.data || e.data.menuGiochi !== 1) return;
    if (e.data.tipo === 'indietro' && dietro) dietro();
    if (e.data.tipo === 'benvenuto') { s.attiva = true; if (fn) fn({ pilota: String(e.data.pilota || ''), muto: !!e.data.muto }); }
  });
  return s;
})();
