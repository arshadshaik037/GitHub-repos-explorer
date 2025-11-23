import { useState } from "react";
import RepositoryChart from "./RepositoryChart";
import BookmarkButton from "./BookmarkButton";
import NoteModal from "./NoteModal";

export default function RepositoryCard({
  repo,
  isBookmarked,
  note,
  onToggleBookmark,
  onUpdateNote,
}) {
  const [showChart, setShowChart] = useState(false);
  const [showNote, setShowNote] = useState(false);

  return (
    <div className="group bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl border border-white/10 rounded-3xl p-8 hover:border-blue-500/50 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-500 hover:-translate-y-2">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <a
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-2xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent hover:from-blue-400 hover:to-purple-400 transition-all"
          >
            {repo.full_name}
          </a>
          <div className="flex gap-3 mt-3">
            <span className="px-4 py-1 bg-yellow-500/20 border border-yellow-500/30 rounded-full text-yellow-300 text-sm font-bold">
              ⭐ {repo.stargazers_count.toLocaleString()}
            </span>
            {repo.language && (
              <span className="px-3 py-1 bg-blue-500/10 border border-blue-500/30 rounded-full text-blue-300 text-sm">
                {repo.language}
              </span>
            )}
          </div>
        </div>
        <div className="flex gap-2">
          <BookmarkButton
            isBookmarked={isBookmarked}
            onClick={() => onToggleBookmark(repo)}
          />
          <button
            onClick={() => setShowNote(true)}
            className={`p-3 rounded-xl transition-all ${
              note
                ? "bg-green-500/20 text-green-300"
                : "bg-white/5 text-gray-400"
            } hover:bg-white/10`}
          >
            📝
          </button>
          <button
            onClick={() => setShowChart(!showChart)}
            className="p-3 bg-purple-500/20 text-purple-300 rounded-xl hover:bg-purple-500/30 transition-all"
          >
            📊
          </button>
        </div>
      </div>

      <p className="text-gray-400 mb-4">
        {repo.description || "No description available."}
      </p>

      {showChart && <RepositoryChart repo={repo} />}
      {showNote && (
        <NoteModal
          repo={repo}
          note={note}
          onSave={(text) => {
            onUpdateNote(repo.id, text);
            setShowNote(false);
          }}
          onClose={() => setShowNote(false)}
        />
      )}
    </div>
  );
}
