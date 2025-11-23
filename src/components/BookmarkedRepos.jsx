import RepositoryCard from "./RepositoryCard";

export default function BookmarkedRepos({
  bookmarks,
  notes,
  onToggleBookmark,
  onUpdateNote,
}) {
  if (bookmarks.length === 0) {
    return (
      <div className="text-center py-20">
        <div className="text-6xl mb-4">📚</div>
        <div className="text-2xl text-gray-300 mb-2">No bookmarks yet</div>
        <div className="text-gray-500">
          Start bookmarking repositories to see them here
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {bookmarks.map((repo) => (
        <RepositoryCard
          key={repo.id}
          repo={repo}
          isBookmarked={true}
          note={notes[repo.id] || ""}
          onToggleBookmark={onToggleBookmark}
          onUpdateNote={onUpdateNote}
        />
      ))}
    </div>
  );
}
