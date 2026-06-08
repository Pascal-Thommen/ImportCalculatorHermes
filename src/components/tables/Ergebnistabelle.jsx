import { formatPYG } from '../ui/format.js';

export default function Ergebnistabelle({ data, sprache }) {
  const { fobPYG, cifPYG, cifW2, ergebnis, importacionTotals, nationaleTotals } = data;

  return (
    <div className="bg-white rounded-lg shadow p-4 mb-6">
      <h2 className="text-lg font-semibold mb-3"># Ergebnis</h2>
      <div className="grid grid-cols-3 gap-4 mb-4 text-sm bg-gray-100 rounded p-3">
        <div><strong>FOB (PYG):</strong> {formatPYG(fobPYG)}</div>
        <div><strong>CIF (PYG):</strong> {formatPYG(cifPYG)}</div>
        <div><strong>CIF (USD):</strong> {formatPYG(cifW2)}</div>
      </div>
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="bg-gray-800 text-white">
            <th className="text-left p-2">{sprache.beschreibung}</th>
            <th className="text-right p-2">{sprache.menge}</th>
            <th className="text-right p-2">{sprache.kostenPYG}</th>
            <th className="text-right p-2">{sprache.steuernPYG}</th>
            <th className="text-right p-2">{sprache.kostenProUnidad}</th>
          </tr>
        </thead>
        <tbody>
          {ergebnis.map((p, i) => (
            <tr key={i} className="border-b border-gray-200">
              <td className="p-2">{p.name}</td>
              <td className="p-2 text-right">{p.menge}</td>
              <td className="p-2 text-right font-mono">{formatPYG(p.kosten)}</td>
              <td className="p-2 text-right font-mono">{formatPYG(p.steuern)}</td>
              <td className="p-2 text-right font-mono">{formatPYG(p.kostenProUnidad)}</td>
            </tr>
          ))}
          <tr className="bg-gray-100 font-semibold">
            <td className="p-2">Σ</td>
            <td className="p-2 text-right">-</td>
            <td className="p-2 text-right font-mono">{formatPYG(ergebnis.reduce((s,p)=>s+p.kosten,0))}</td>
            <td className="p-2 text-right font-mono">{formatPYG(ergebnis.reduce((s,p)=>s+p.steuern,0))}</td>
            <td className="p-2 text-right">-</td>
          </tr>
        </tbody>
      </table>
      <div className="mt-3 text-sm space-y-1">
        <div><strong>Importación {sprache.kosten}:</strong> {formatPYG(importacionTotals.kosten)} | <strong>{sprache.steuern}:</strong> {formatPYG(importacionTotals.steuern)}</div>
        <div><strong>Nationale {sprache.kosten}:</strong> {formatPYG(nationaleTotals.kosten)} | <strong>{sprache.steuern}:</strong> {formatPYG(nationaleTotals.steuern)}</div>
      </div>
    </div>
  );
}
