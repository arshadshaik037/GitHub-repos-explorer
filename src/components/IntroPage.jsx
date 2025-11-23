export default function IntroPage({ onGetStarted }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white flex items-center justify-center relative overflow-hidden">
      {/* Floating Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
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

      <div className="relative z-10 container mx-auto px-4 py-8 max-w-4xl text-center">
        {/* Main Title */}
        <h1 className="text-7xl md:text-8xl font-black mb-6 bg-gradient-to-r from-white via-blue-200 to-purple-300 bg-clip-text text-transparent animate-fade-in">
          GitHub Explorer
        </h1>

        {/* Introduction Content */}
        <div className="space-y-6 mb-12 animate-fade-in-delay">
          <p className="text-2xl md:text-3xl text-gray-300 font-light">
            Discover, Analyze, and Organize GitHub Repositories
          </p>
          
          <div className="mt-12 space-y-4 text-left max-w-2xl mx-auto">
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
              <h2 className="text-xl font-bold mb-3 text-blue-300 flex items-center gap-2">
                <span className="text-2xl">🔍</span>
                Smart Search
              </h2>
              <p className="text-gray-400">
                Search through millions of GitHub repositories with powerful filtering options. 
                Find exactly what you're looking for with our intuitive search interface.
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
              <h2 className="text-xl font-bold mb-3 text-purple-300 flex items-center gap-2">
                <span className="text-2xl">📊</span>
                Detailed Analytics
              </h2>
              <p className="text-gray-400">
                Get comprehensive insights into repository statistics including top contributors, 
                issue distribution, and more. Visualize data with beautiful charts and graphs.
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
              <h2 className="text-xl font-bold mb-3 text-emerald-300 flex items-center gap-2">
                <span className="text-2xl">📚</span>
                Bookmarks & Notes
              </h2>
              <p className="text-gray-400">
                Save your favorite repositories for quick access and add personal notes to 
                remember why they matter to you. All stored locally in your browser.
              </p>
            </div>
          </div>
        </div>

        {/* Get Started Button */}
        <button
          onClick={onGetStarted}
          className="px-12 py-5 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 rounded-2xl font-bold text-xl shadow-2xl shadow-blue-500/50 hover:scale-105 transition-all transform animate-pulse-slow"
        >
          Get Started 🚀
        </button>
      </div>
    </div>
  );
}

