export default function Sidebar({ verlauf, aktivId, onNew, onLoad, onRename, sprache, onSprache }) {
  return (
    <div className="w-52 h-screen bg-gray-800 text-white flex flex-col p-3 shrink-0">
      <h1 className="text-lg font-bold mb-4">Importkalk</h1>
      <button
        onClick={onNew}
        className="mb-4 bg-blue-600 hover:bg-blue-500 text-white text-sm py-1.5 px-3 rounded"
      >
        {sprache.neu}
      </button>
      <div className="flex-1 overflow-auto">
        <p className="text-xs text-gray-400 uppercase mb-2">{sprache.verlauf}</p>
        {verlauf.map(k => (
          <div
            key={k.meta.id}
            onClick={() => onLoad(k.meta.id)}
            className={`cursor-pointer text-sm px-2 py-1 rounded mb-1 truncate ${
              k.meta.id === aktivId ? 'bg-blue-700' : 'hover:bg-gray-700'
            }`}
            title={k.meta.name}
          >
            <span
              onDoubleClick={e => {
                e.stopPropagation();
                const name = prompt('Name:', k.meta.name);
                if (name) onRename(k.meta.id, name);
              }}
            >
              {k.meta.name}
            </span>
          </div>
        ))}
      </div>
      <div className="mt-4 pt-3 border-t border-gray-600 text-xs">
        <div className="flex gap-2">
          {['DE','ES','EN'].map(lng => (
            <button
              key={lng}
              onClick={() => onSprache(lng)}
              className={`${sprache === lng ? 'text-white font-bold' : 'text-gray-400 hover:text-white'}`}
            >
              {lng}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
