export default function Header() {
  return (
    <header className="w-full bg-white shadow px-6 py-4 flex justify-between items-center w-full px-4 py-3 sticky bg-white border-b border-slate-200 ">
      <input
        type="text"
        placeholder="Search..."
        className="border px-3 py-2 rounded w-1/3"
      />

      <div className="flex items-center gap-3">
        <span className="text-sm font-medium">Shivani</span>
        <div className="w-8 h-8 bg-gray-300 rounded-full" />
      </div>
    </header>
  );
}