import { defaultImportacionZeilen, defaultNationaleZeilen, defaultFleteZeilen } from './defaultRows.js';

function uuid() {
  return crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export const beispiel1Produkt = {
  meta: { id: uuid(), name: 'Ejemplo 1 Producto', datum: new Date().toISOString() },
  sprache: 'ES',
  produkte: {
    waehrung: 'USD',
    wechselkurs: 6000,
    zeilen: [
      { id: uuid(), name: 'Televisor 55"', betrag: 500, menge: 10, maseinheit: 50 }
    ]
  },
  flete: {
    waehrung: 'USD',
    wechselkurs: 6000,
    zeilen: [
      { id: uuid(), beschreibung: 'Flete Internacional', betrag: 200, aufteilung: 'Wert' },
      { id: uuid(), beschreibung: 'Seguro', betrag: 50, aufteilung: 'Wert' },
    ]
  },
  importacion: {
    zeilen: [
      { id: uuid(), beschreibung: 'Derecho Aduanero', betrag: 500000, aufteilung: 'Wert', impuesto: 'Exento' },
      { id: uuid(), beschreibung: 'IVA', betrag: 350000, aufteilung: 'Wert', impuesto: 'IVA CF' },
      ...defaultImportacionZeilen.slice(2).map(z => ({ ...z, id: uuid() }))
    ]
  },
  nationale: {
    zeilen: [
      { id: uuid(), beschreibung: 'Flete Aduana-Depósito', betrag: 150000, aufteilung: 'Maßeinheit', impuesto: '10%' },
    ]
  }
};

export const beispiel2Produkte = {
  meta: { id: uuid(), name: 'Ejemplo 2 Productos', datum: new Date().toISOString() },
  sprache: 'ES',
  produkte: {
    waehrung: 'USD',
    wechselkurs: 6000,
    zeilen: [
      { id: uuid(), name: 'Televisor 55"', betrag: 500, menge: 10, maseinheit: 50 },
      { id: uuid(), name: 'Parlante BT', betrag: 100, menge: 20, maseinheit: 10 }
    ]
  },
  flete: {
    waehrung: 'USD',
    wechselkurs: 6000,
    zeilen: [
      { id: uuid(), beschreibung: 'Flete Internacional', betrag: 200, aufteilung: 'Wert' },
      { id: uuid(), beschreibung: 'Seguro', betrag: 50, aufteilung: 'Wert' },
    ]
  },
  importacion: {
    zeilen: defaultImportacionZeilen.map(z => ({ ...z, id: uuid() }))
  },
  nationale: {
    zeilen: defaultNationaleZeilen.map(z => ({ ...z, id: uuid() }))
  }
};
