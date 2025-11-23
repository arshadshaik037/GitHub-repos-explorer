export default function BookmarkButton({ isBookmarked, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`p-3 rounded-xl transition-all ${
        isBookmarked
          ? "bg-yellow-500/20 text-yellow-300"
          : "bg-white/5 text-gray-400"
      } hover:bg-white/10`}
    >
      {isBookmarked ? "⭐" : "☆"}
    </button>
  );
}
