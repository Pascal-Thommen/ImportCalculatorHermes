import EditableCell from '../ui/EditableCell.jsx';
import { formatUSD, formatPYG } from '../ui/format.js';

export default function ProdukteTabelle({ data, onChange, sprache, mehrere }) {
  const { waehrung, wechselkurs, zeilen } = data;
  const wk = Number(wechselkurs) || 1;

  const updateZeile = (idx, field, val) => {
    const next = [...zeilen];
    next[idx] = { ...next[idx], [field]: val };
    onChange({ ...data, zeilen: next });
  };

  const addZeile = () => {
    onChange({
      ...data,
      zeilen: [...zeilen, { id: crypto.randomUUID(), name: `Produkt ${zeilen.length + 1}`, betrag: 0, menge: 0, maseinheit: 0 }]
    });
  };

  const removeZeile = (idx) => {
    if (zeilen.length <= 1) return;
    const next = zeilen.filter((_, i) => i !== idx);
    onChange({ ...data, zeilen: next });
  };

  const fobUSD = zeilen.reduce((s, z) => s + z.betrag * z.menge, 0);
  const fobPYG = fobUSD * wk;

  return (
    <div className="bg-white rounded-lg shadow p-4 mb-6">
      <h2 className="text-lg font-semibold mb-3"># {sprache.produkte}</h2>
      <div className="flex gap-4 mb-3 text-sm">
        <label>
          {sprache.waehrung}: <EditableCell value={waehrung} onChange={v => onChange({ ...data, waehrung: v })} />
        </label>
        <label>
          {sprache.wechselkurs}{waehrung}: <EditableCell type="number" value={wechselkurs} onChange={v => onChange({ ...data, wechselkurs: v })} />
        </label>
      </div>
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="bg-gray-100">
            <th className="text-left p-2">{sprache.beschreibung}</th>
            <th className="text-left p-2 w-28">{sprache.betrag}</th>
            <th className="text-left p-2 w-20">{sprache.menge}</th>
            {mehrere && <th className="text-left p-2 w-24">{sprache.maseinheit}</th>}
            <th className="text-right p-2 w-32">Total</th>
            <th className="w-8"></th>
          </tr>
        </thead>
        <tbody>
          {zeilen.map((z, i) => (
            <tr key={z.id} className="border-b border-gray-200">
              <td className="p-2"><EditableCell value={z.name} onChange={v => updateZeile(i, 'name', v)} /></td>
              <td className="p-2"><EditableCell type="number" value={z.betrag} onChange={v => updateZeile(i, 'betrag', v)} /></td>
              <td className="p-2"><EditableCell type="number" value={z.menge} onChange={v => updateZeile(i, 'menge', v)} /></td>
              {mehrere && <td className="p-2"><EditableCell type="number" value={z.maseinheit} onChange={v => updateZeile(i, 'maseinheit', v)} /></td>}
              <td className="p-2 text-right font-mono">{formatUSD(z.betrag * z.menge)}</td>
              <td className="p-2 text-center"><button onClick={() => removeZeile(i)} className="text-red-500 hover:text-red-700">🗑</button></td>
            </tr>
          ))}
        </tbody>
      </table>
      <button onClick={addZeile} className="mt-2 text-blue-600 text-sm hover:underline">{sprache.zeile_hinzufuegen}</button>
      <div className="mt-3 bg-gray-100 rounded p-3 text-sm space-y-1">
        <div><strong>{sprache.fob} ({waehrung}):</strong> {formatUSD(fobUSD)}</div>
        <div><strong>{sprache.fob} (PYG):</strong> {formatPYG(fobPYG)}</div>
      </div>
    </div>
  );
}
