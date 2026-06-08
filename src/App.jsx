import { useMemo } from 'react';
import { useKalkulation } from './hooks/useKalkulation.js';
import { berechne } from './logic/berechnung.js';
import { t } from './i18n/translations.js';
import Sidebar from './components/layout/Sidebar.jsx';
import MainArea from './components/layout/MainArea.jsx';
import ProdukteTabelle from './components/tables/ProdukteTabelle.jsx';
import FleteSeguroTabelle from './components/tables/FleteSeguroTabelle.jsx';
import KostenTabelle from './components/tables/KostenTabelle.jsx';
import Ergebnistabelle from './components/tables/Ergebnistabelle.jsx';

export default function App() {
  const { state, updateState, verlauf, aktivId, createNew, loadKalkulation, renameKalkulation, saveCurrent } = useKalkulation();

  const sprache = t[state.sprache] || t.DE;

  const ergebnis = useMemo(() => berechne(state), [state]);

  const mehrere = state.produkte.zeilen.length > 1;

  const impuestoOptions = ['Exento', 'Anticipo IRE', 'IVA CF', '10%', '5%'];

  return (
    <div className="flex h-screen">
      <Sidebar
        verlauf={verlauf}
        aktivId={aktivId}
        onNew={createNew}
        onLoad={loadKalkulation}
        onRename={renameKalkulation}
        sprache={sprache}
        onSprache={lng => updateState(s => ({ ...s, sprache: lng }))}
      />
      <MainArea>
        <ProdukteTabelle
          data={state.produkte}
          onChange={produkte => updateState(s => ({ ...s, produkte }))}
          sprache={sprache}
          mehrere={mehrere}
        />

        <FleteSeguroTabelle
          data={state.flete}
          onChange={flete => updateState(s => ({ ...s, flete }))}
          sprache={sprache}
          mehrere={mehrere}
        />

        <KostenTabelle
          title={sprache.importacion}
          data={state.importacion}
          onChange={importacion => updateState(s => ({ ...s, importacion }))}
          sprache={sprache}
          mehrere={mehrere}
          impuestoOptions={impuestoOptions}
        />

        <KostenTabelle
          title={sprache.nationale}
          data={state.nationale}
          onChange={nationale => updateState(s => ({ ...s, nationale }))}
          sprache={sprache}
          mehrere={mehrere}
          impuestoOptions={impuestoOptions}
        />

        <Ergebnistabelle data={ergebnis} sprache={sprache} />
      </MainArea>
    </div>
  );
}
