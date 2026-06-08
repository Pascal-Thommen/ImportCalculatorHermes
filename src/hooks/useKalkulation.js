import { useState, useEffect, useCallback } from 'react';
import { defaultProdukteZeilen, defaultFleteZeilen, defaultImportacionZeilen, defaultNationaleZeilen } from '../data/defaultRows.js';
import { beispiel1Produkt, beispiel2Produkte } from '../data/exampleKalkulationen.js';

function uuid() {
  return crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2) + Date.now().toString(36);
}

function createEmpty() {
  return {
    meta: { id: uuid(), name: 'Kalkulation #1', datum: new Date().toISOString() },
    sprache: 'DE',
    produkte: {
      waehrung: 'USD',
      wechselkurs: 6000,
      zeilen: defaultProdukteZeilen.map(z => ({ ...z, id: uuid() }))
    },
    flete: {
      waehrung: 'USD',
      wechselkurs: 6000,
      zeilen: defaultFleteZeilen.map(z => ({ ...z, id: uuid() }))
    },
    importacion: {
      zeilen: defaultImportacionZeilen.map(z => ({ ...z, id: uuid() }))
    },
    nationale: {
      zeilen: defaultNationaleZeilen.map(z => ({ ...z, id: uuid() }))
    }
  };
}

const STORAGE_KEY = 'importkalk_verlauf';
const ACTIVE_KEY = 'importkalk_aktiv';

export function useKalkulation() {
  const [verlauf, setVerlauf] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch {}
    return [beispiel1Produkt, beispiel2Produkte];
  });

  const [aktivId, setAktivId] = useState(() => {
    try {
      return localStorage.getItem(ACTIVE_KEY) || verlauf[0]?.meta?.id;
    } catch { return verlauf[0]?.meta?.id; }
  });

  const [state, setState] = useState(() => {
    return verlauf.find(k => k.meta.id === aktivId) || createEmpty();
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(verlauf));
  }, [verlauf]);

  useEffect(() => {
    if (aktivId) localStorage.setItem(ACTIVE_KEY, aktivId);
  }, [aktivId]);

  const saveCurrent = useCallback(() => {
    setVerlauf(prev => {
      const idx = prev.findIndex(k => k.meta.id === state.meta.id);
      const next = [...prev];
      if (idx >= 0) next[idx] = state;
      else next.push(state);
      return next;
    });
  }, [state]);

  const createNew = useCallback(() => {
    saveCurrent();
    const neu = createEmpty();
    neu.meta.name = 'Kalkulation #' + (verlauf.length + 1);
    setState(neu);
    setAktivId(neu.meta.id);
    setVerlauf(prev => [...prev, neu]);
  }, [saveCurrent, verlauf.length]);

  const loadKalkulation = useCallback((id) => {
    saveCurrent();
    const found = verlauf.find(k => k.meta.id === id);
    if (found) {
      setState(found);
      setAktivId(id);
    }
  }, [verlauf, saveCurrent]);

  const renameKalkulation = useCallback((id, name) => {
    setVerlauf(prev => prev.map(k => k.meta.id === id ? { ...k, meta: { ...k.meta, name } } : k));
    if (state.meta.id === id) {
      setState(s => ({ ...s, meta: { ...s.meta, name } }));
    }
  }, [state.meta.id]);

  const updateState = useCallback((updater) => {
    setState(prev => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      return { ...prev, ...next };
    });
  }, []);

  return { state, updateState, verlauf, aktivId, createNew, loadKalkulation, renameKalkulation, saveCurrent };
}
