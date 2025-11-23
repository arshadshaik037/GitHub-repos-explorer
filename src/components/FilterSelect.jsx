export default function FilterSelect({ value, onChange }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:ring-4 focus:ring-purple-500/30 backdrop-blur-xl cursor-pointer"
    >
      <option value="stars-desc" className="bg-gray-900">
        ⭐ Most Stars
      </option>
      <option value="stars-asc" className="bg-gray-900">
        ⭐ Least Stars
      </option>
      <option value="updated-desc" className="bg-gray-900">
        🕒 Recently Updated
      </option>
      <option value="lang-all" className="bg-gray-900">
        🌐 All Languages
      </option>
      <option value="lang-javascript" className="bg-gray-900">
        📜 JavaScript
      </option>
      <option value="lang-python" className="bg-gray-900">
        🐍 Python
      </option>
      <option value="lang-typescript" className="bg-gray-900">
        📘 TypeScript
      </option>
      <option value="lang-rust" className="bg-gray-900">
        🦀 Rust
      </option>
    </select>
  );
}
