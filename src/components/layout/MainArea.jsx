export default function MainArea({ children }) {
  return (
    <div className="flex-1 h-screen overflow-auto bg-gray-50">
      <div className="max-w-5xl mx-auto p-6 pb-40">
        {children}
      </div>
    </div>
  );
}
