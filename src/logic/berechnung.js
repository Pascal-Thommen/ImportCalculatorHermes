function splitBetrag(betrag, impuesto) {
  switch (impuesto) {
    case 'Exento':       return { kosten: betrag,        steuern: 0 };
    case 'Anticipo IRE': return { kosten: 0,              steuern: betrag };
    case 'IVA CF':       return { kosten: 0,              steuern: betrag };
    case '10%':          return { kosten: betrag / 1.10,  steuern: betrag / 11 };
    case '5%':           return { kosten: betrag / 1.05,  steuern: betrag / 21 };
    default:             return { kosten: betrag,        steuern: 0 };
  }
}

function getAnteil(produkt, aufteilung, alleProdukte) {
  if (alleProdukte.length === 1) return 1;
  switch (aufteilung) {
    case 'Wert': {
      const fob = alleProdukte.reduce((s, p) => s + p.betrag * p.menge, 0);
      return fob === 0 ? 0 : (produkt.betrag * produkt.menge) / fob;
    }
    case 'Maßeinheit': {
      const sumME = alleProdukte.reduce((s, p) => s + (p.maseinheit || 0), 0);
      return sumME === 0 ? 0 : (produkt.maseinheit || 0) / sumME;
    }
    case 'Menge': {
      const sumMG = alleProdukte.reduce((s, p) => s + p.menge, 0);
      return sumMG === 0 ? 0 : produkt.menge / sumMG;
    }
    default: return 0;
  }
}

export function berechne(state) {
  const { produkte, flete, importacion, nationale } = state;
  const wk1 = Number(produkte.wechselkurs) || 1;
  const wk2 = Number(flete.wechselkurs) || 1;

  const fobPYG = produkte.zeilen.reduce((s, p) => s + p.betrag * p.menge * wk1, 0);

  const fletePYG = flete.zeilen.reduce((s, z) => s + z.betrag * wk2, 0);
  const cifPYG = fobPYG + fletePYG;

  const alleZeilen = [
    ...produkte.zeilen.map(p => ({
      betrag: p.betrag * p.menge * wk1,
      impuesto: 'Exento',
      aufteilung: 'Wert'
    })),
    ...flete.zeilen.map(z => ({
      betrag: z.betrag * wk2,
      impuesto: 'Exento',
      aufteilung: z.aufteilung
    })),
    ...importacion.zeilen.map(z => ({
      betrag: Number(z.betrag) || 0,
      impuesto: z.impuesto,
      aufteilung: z.aufteilung
    })),
    ...nationale.zeilen.map(z => ({
      betrag: Number(z.betrag) || 0,
      impuesto: z.impuesto,
      aufteilung: z.aufteilung
    })),
  ];

  const ergebnis = produkte.zeilen.map(p => ({ ...p, kosten: 0, steuern: 0 }));

  for (const zeile of alleZeilen) {
    const { kosten, steuern } = splitBetrag(zeile.betrag, zeile.impuesto);
    for (let i = 0; i < produkte.zeilen.length; i++) {
      const anteil = produkte.zeilen.length === 1
        ? 1
        : getAnteil(produkte.zeilen[i], zeile.aufteilung, produkte.zeilen);
      ergebnis[i].kosten  += kosten  * anteil;
      ergebnis[i].steuern += steuern * anteil;
    }
  }

  return {
    fobPYG,
    cifPYG,
    cifW2: cifPYG / wk2,
    ergebnis: ergebnis.map(p => ({
      name: p.name,
      menge: p.menge,
      kosten: p.kosten,
      steuern: p.steuern,
      total: p.kosten + p.steuern,
      kostenProUnidad: p.menge === 0 ? 0 : p.kosten / p.menge,
    })),
    importacionTotals: {
      kosten: importacion.zeilen.reduce((s, z) => s + splitBetrag(Number(z.betrag)||0, z.impuesto).kosten, 0),
      steuern: importacion.zeilen.reduce((s, z) => s + splitBetrag(Number(z.betrag)||0, z.impuesto).steuern, 0),
    },
    nationaleTotals: {
      kosten: nationale.zeilen.reduce((s, z) => s + splitBetrag(Number(z.betrag)||0, z.impuesto).kosten, 0),
      steuern: nationale.zeilen.reduce((s, z) => s + splitBetrag(Number(z.betrag)||0, z.impuesto).steuern, 0),
    },
  };
}
