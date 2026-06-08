export default function EditableCell({ value, onChange, type = 'text', className = '' }) {
  return (
    <input
      type={type}
      value={value}
      onChange={e => onChange(type === 'number' ? parseFloat(e.target.value) || 0 : e.target.value)}
      className={`w-full bg-transparent outline-none px-1 py-0.5 ${className}`}
    />
  );
}
