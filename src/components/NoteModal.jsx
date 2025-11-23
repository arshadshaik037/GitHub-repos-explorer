import { useState } from "react";

export default function NoteModal({ repo, note, onSave, onClose }) {
  const [text, setText] = useState(note);

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-white/20 rounded-3xl p-8 max-w-2xl w-full shadow-2xl">
        <h3 className="text-2xl font-bold mb-4">📝 Notes for {repo.name}</h3>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add your notes here..."
          className="w-full h-40 p-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-blue-500/30 resize-none"
        />
        <div className="flex gap-4 mt-6">
          <button
            onClick={() => onSave(text)}
            className="flex-1 py-3 bg-gradient-to-r from-blue-600 to-blue-500 rounded-xl font-bold hover:scale-105 transition-all"
          >
            Save Note
          </button>
          <button
            onClick={onClose}
            className="px-6 py-3 bg-white/5 hover:bg-white/10 rounded-xl font-bold transition-all"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
