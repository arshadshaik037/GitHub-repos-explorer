import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import FilterSelect from "./components/FilterSelect";
import RepositoryCard from "./components/RepositoryCard";
import BookmarkedRepos from "./components/BookmarkedRepos";
import IntroPage from "./components/IntroPage";
import DarkVeil from "./components/DarkVeil";
import { searchRepositories } from "./utils/api";
import { useLocalStorage } from "./hooks/useLocalStorage";

export default function App() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState("stars-desc");
  const [bookmarks, setBookmarks] = useLocalStorage("bookmarks", []);
  const [notes, setNotes] = useLocalStorage("notes", {});
  const [showBookmarks, setShowBookmarks] = useState(false);
  const [hasSeenIntro, setHasSeenIntro] = useLocalStorage(
    "hasSeenIntro",
    false
  );

  useEffect(() => {
    fetchRepos();
  }, []);

  const fetchRepos = async (query = searchQuery, filterValue = filter) => {
    setLoading(true);
    try {
      const data = await searchRepositories(query, filterValue);
      setRepos(data.items ? data.items.slice(0, 10) : []);
    } catch (error) {
      console.error("Error fetching repos:", error);
      setRepos([]);
    }
    setLoading(false);
  };

  const toggleBookmark = (repo) => {
    setBookmarks((prev) => {
      const exists = prev.find((b) => b.id === repo.id);
      return exists ? prev.filter((b) => b.id !== repo.id) : [...prev, repo];
    });
  };

  const updateNote = (repoId, note) => {
    setNotes((prev) => ({ ...prev, [repoId]: note }));
  };

  const handleGetStarted = () => {
    setHasSeenIntro(true);
  };

  if (!hasSeenIntro) {
    return <IntroPage onGetStarted={handleGetStarted} />;
  }

  return (
    <div className="min-h-screen text-white relative">
      {/* DarkVeil Background */}
      <div className="fixed inset-0 w-screen h-screen" style={{ zIndex: 0 }}>
        <DarkVeil />
      </div>

      {/* Floating Orbs */}
      <div
        className="fixed inset-0 overflow-hidden pointer-events-none"
        style={{ zIndex: 1 }}
      >
        <div className="absolute top-20 left-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-20 right-20 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        />
        <div
          className="absolute top-1/2 left-1/2 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "4s" }}
        />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-6xl md:text-7xl font-black mb-4 bg-gradient-to-r from-white via-blue-200 to-purple-300 bg-clip-text text-transparent">
            GitHub Explorer
          </h1>
          <p className="text-xl text-gray-400">
            🚀 Analytics • Bookmarks • Notes
          </p>
        </div>

        {/* Toggle View */}
        <div className="flex justify-center gap-4 mb-8">
          <button
            onClick={() => setShowBookmarks(false)}
            className={`px-6 py-3 rounded-xl font-bold transition-all ${
              !showBookmarks
                ? "bg-blue-600 shadow-lg shadow-blue-500/50"
                : "bg-white/5 hover:bg-white/10"
            }`}
          >
            🔍 Explore
          </button>
          <button
            onClick={() => setShowBookmarks(true)}
            className={`px-6 py-3 rounded-xl font-bold transition-all ${
              showBookmarks
                ? "bg-purple-600 shadow-lg shadow-purple-500/50"
                : "bg-white/5 hover:bg-white/10"
            }`}
          >
            📚 Bookmarks ({bookmarks.length})
          </button>
        </div>

        {!showBookmarks ? (
          <>
            {/* Search & Filter */}
            <div className="flex flex-col md:flex-row gap-4 mb-12">
              <SearchBar
                value={searchQuery}
                onChange={setSearchQuery}
                onSearch={() => fetchRepos()}
              />
              <FilterSelect
                value={filter}
                onChange={(val) => {
                  setFilter(val);
                  fetchRepos(searchQuery, val);
                }}
              />
            </div>

            {/* Repository List */}
            {loading ? (
              <div className="text-center py-20">
                <div className="text-6xl mb-4 animate-bounce">🔍</div>
                <div className="text-xl text-gray-400">
                  Loading repositories...
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {repos.length === 0 ? (
                  <div className="text-center py-20 text-gray-400">
                    No repositories found. Try searching!
                  </div>
                ) : (
                  repos.map((repo) => (
                    <RepositoryCard
                      key={repo.id}
                      repo={repo}
                      isBookmarked={bookmarks.some((b) => b.id === repo.id)}
                      note={notes[repo.id] || ""}
                      onToggleBookmark={toggleBookmark}
                      onUpdateNote={updateNote}
                    />
                  ))
                )}
              </div>
            )}
          </>
        ) : (
          <BookmarkedRepos
            bookmarks={bookmarks}
            notes={notes}
            onToggleBookmark={toggleBookmark}
            onUpdateNote={updateNote}
          />
        )}
      </div>
    </div>
  );
}
