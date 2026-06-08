import EditableCell from '../ui/EditableCell.jsx';
import DropdownCell from '../ui/DropdownCell.jsx';
import { formatPYG } from '../ui/format.js';

export default function KostenTabelle({ title, data, onChange, sprache, mehrere, impuestoOptions }) {
  const { zeilen } = data;

  const updateZeile = (idx, field, val) => {
    const next = [...zeilen];
    next[idx] = { ...next[idx], [field]: val };
    onChange({ ...data, zeilen: next });
  };

  const addZeile = () => {
    onChange({
      ...data,
      zeilen: [...zeilen, { id: crypto.randomUUID(), beschreibung: '', betrag: 0, aufteilung: 'Wert', impuesto: 'Exento' }]
    });
  };

  const removeZeile = (idx) => {
    if (zeilen.length <= 1) return;
    const next = zeilen.filter((_, i) => i !== idx);
    onChange({ ...data, zeilen: next });
  };

  const total = zeilen.reduce((s, z) => s + (Number(z.betrag) || 0), 0);

  return (
    <div className="bg-white rounded-lg shadow p-4 mb-6">
      <h2 className="text-lg font-semibold mb-3"># {title}</h2>
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="bg-gray-100">
            <th className="text-left p-2">{sprache.beschreibung}</th>
            <th className="text-left p-2 w-28">{sprache.betrag}</th>
            {mehrere && <th className="text-left p-2 w-32">{sprache.aufteilung}</th>}
            <th className="text-left p-2 w-28">{sprache.impuesto}</th>
            <th className="w-8"></th>
          </tr>
        </thead>
        <tbody>
          {zeilen.map((z, i) => (
            <tr key={z.id} className="border-b border-gray-200">
              <td className="p-2"><EditableCell value={z.beschreibung} onChange={v => updateZeile(i, 'beschreibung', v)} /></td>
              <td className="p-2"><EditableCell type="number" value={z.betrag} onChange={v => updateZeile(i, 'betrag', v)} /></td>
              {mehrere && <td className="p-2">
                <DropdownCell
                  value={z.aufteilung}
                  options={['Wert', 'Maßeinheit', 'Menge']}
                  onChange={v => updateZeile(i, 'aufteilung', v)}
                />
              </td>}
              <td className="p-2">
                <DropdownCell
                  value={z.impuesto}
                  options={impuestoOptions}
                  onChange={v => updateZeile(i, 'impuesto', v)}
                />
              </td>
              <td className="p-2 text-center"><button onClick={() => removeZeile(i)} className="text-red-500 hover:text-red-700">🗑</button></td>
            </tr>
          ))}
        </tbody>
      </table>
      <button onClick={addZeile} className="mt-2 text-blue-600 text-sm hover:underline">{sprache.zeile_hinzufuegen}</button>
      <div className="mt-3 bg-gray-100 rounded p-3 text-sm">
        <strong>Total (PYG):</strong> {formatPYG(total)}
      </div>
    </div>
  );
}
