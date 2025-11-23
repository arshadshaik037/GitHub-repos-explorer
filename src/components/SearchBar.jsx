export default function SearchBar({ value, onChange, onSearch }) {
  return (
    <div className="flex-1 flex gap-4">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyPress={(e) => e.key === "Enter" && onSearch()}
        placeholder="🔍 Search repositories (e.g. react, AI)"
        className="flex-1 px-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-blue-500/30 backdrop-blur-xl"
      />
      <button
        onClick={onSearch}
        className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 rounded-2xl font-bold shadow-lg shadow-blue-500/30 hover:scale-105 transition-all"
      >
        Search
      </button>
    </div>
  );
}
