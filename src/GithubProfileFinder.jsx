import React, { useState, useEffect, useCallback, useMemo } from "react";
import {
  Search,
  MapPin,
  Globe,
  Twitter,
  Building,
  Users,
  BookOpen,
  Code,
  Star,
  GitFork,
  Eye,
  Heart,
  Trash2,
  ChevronDown,
  Zap,
  Moon,
  Sun,
  ExternalLink,
  Github,
  Clock,
} from "lucide-react";

const GithubProfileFinder = () => {
  // State
  const [searchTerm, setSearchTerm] = useState("");
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [darkMode, setDarkMode] = useState(true);
  const [favorites, setFavorites] = useState([]);
  const [searchHistory, setSearchHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);
  const [showFavorites, setShowFavorites] = useState(false);
  const [sortBy, setSortBy] = useState("stars");
  const [filterLanguage, setFilterLanguage] = useState("all");

  // Load favorites and history from localStorage
  useEffect(() => {
    const savedFavorites = JSON.parse(
      localStorage.getItem("githubFavorites") || "[]",
    );
    const savedHistory = JSON.parse(
      localStorage.getItem("githubHistory") || "[]",
    );
    setFavorites(savedFavorites);
    setSearchHistory(savedHistory);
    setDarkMode(localStorage.getItem("githubDarkMode") !== "false");
  }, []);

  // Save favorites and history to localStorage
  useEffect(() => {
    localStorage.setItem("githubFavorites", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem("githubHistory", JSON.stringify(searchHistory));
  }, [searchHistory]);

  useEffect(() => {
    localStorage.setItem("githubDarkMode", darkMode);
  }, [darkMode]);

  // Fetch user data
  const fetchUser = useCallback(
    async (username) => {
      if (!username.trim()) {
        setError("Please enter a username");
        return;
      }

      setLoading(true);
      setError("");
      setUser(null);
      setRepos([]);

      try {
        // Fetch user data
        const userResponse = await fetch(
          `https://api.github.com/users/${username}`,
        );
        if (!userResponse.ok) {
          throw new Error("User not found");
        }
        const userData = await userResponse.json();
        setUser(userData);

        // Fetch user repos
        const reposResponse = await fetch(
          `https://api.github.com/users/${username}/repos?sort=updated&per_page=100`,
        );
        if (reposResponse.ok) {
          const reposData = await reposResponse.json();
          setRepos(reposData);
        }

        // Add to search history
        if (!searchHistory.includes(username)) {
          setSearchHistory([username, ...searchHistory.slice(0, 9)]);
        }
      } catch (err) {
        setError(err.message);
        setUser(null);
        setRepos([]);
      } finally {
        setLoading(false);
      }
    },
    [searchHistory],
  );

  // Handle search
  const handleSearch = (e) => {
    e.preventDefault();
    fetchUser(searchTerm);
  };

  // Toggle favorite
  const toggleFavorite = (username) => {
    if (favorites.includes(username)) {
      setFavorites(favorites.filter((fav) => fav !== username));
    } else {
      setFavorites([...favorites, username]);
    }
  };

  // Clear history
  const clearHistory = () => {
    setSearchHistory([]);
  };

  // Sort and filter repos
  const processedRepos = useMemo(() => {
    let filtered = repos;

    // Filter by language
    if (filterLanguage !== "all") {
      filtered = filtered.filter((repo) => repo.language === filterLanguage);
    }

    // Sort repos
    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "stars":
          return (b.stargazers_count || 0) - (a.stargazers_count || 0);
        case "forks":
          return (b.forks_count || 0) - (a.forks_count || 0);
        case "recent":
          return new Date(b.updated_at) - new Date(a.updated_at);
        case "name":
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });

    return sorted;
  }, [repos, sortBy, filterLanguage]);

  // Get unique languages
  const languages = useMemo(() => {
    const langs = repos
      .map((repo) => repo.language)
      .filter((lang) => lang !== null);
    return ["all", ...new Set(langs)].sort();
  }, [repos]);

  // Get stats
  const stats = useMemo(() => {
    if (!user) return null;
    return {
      totalRepos: user.public_repos,
      followers: user.followers,
      following: user.following,
      totalStars: repos.reduce(
        (sum, repo) => sum + (repo.stargazers_count || 0),
        0,
      ),
      totalForks: repos.reduce((sum, repo) => sum + (repo.forks_count || 0), 0),
    };
  }, [user, repos]);

  return (
    <div
      className={`min-h-screen transition-colors ${darkMode ? "bg-gray-900 text-white" : "bg-gray-50 text-gray-900"}`}
    >
      {/* Navigation */}
      <nav
        className={`sticky top-0 z-50 backdrop-blur-md ${darkMode ? "bg-gray-900/80 border-gray-800" : "bg-white/80 border-gray-200"} border-b`}
      >
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Github size={28} className="text-blue-500" />
            <h1 className="text-2xl font-bold">GitHub Finder</h1>
          </div>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-lg transition ${darkMode ? "bg-gray-800 hover:bg-gray-700" : "bg-gray-200 hover:bg-gray-300"}`}
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
        {/* Search Section */}
        <div className="space-y-4">
          <form onSubmit={handleSearch} className="relative">
            <div
              className={`p-1 rounded-2xl ${darkMode ? "bg-gradient-to-r from-blue-600 to-purple-600" : "bg-gradient-to-r from-blue-500 to-purple-500"}`}
            >
              <div
                className={`flex items-center gap-3 px-6 py-3 rounded-xl ${darkMode ? "bg-gray-800" : "bg-white"}`}
              >
                <Search size={24} className="text-blue-500 flex-shrink-0" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search GitHub users..."
                  className={`flex-1 bg-transparent outline-none text-lg placeholder-gray-500`}
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition disabled:opacity-50"
                >
                  {loading ? "Searching..." : "Search"}
                </button>
              </div>
            </div>
          </form>

          {/* History & Favorites */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <button
                onClick={() => setShowHistory(!showHistory)}
                className={`w-full flex items-center gap-2 px-4 py-2 rounded-lg transition ${darkMode ? "bg-gray-800 hover:bg-gray-700" : "bg-gray-200 hover:bg-gray-300"}`}
              >
                <Clock size={18} />
                <span>Search History</span>
                <ChevronDown
                  size={18}
                  className={`ml-auto transition ${showHistory ? "rotate-180" : ""}`}
                />
              </button>
              {showHistory && searchHistory.length > 0 && (
                <div
                  className={`absolute top-full left-0 right-0 mt-2 p-3 rounded-lg ${darkMode ? "bg-gray-800" : "bg-white"} border ${darkMode ? "border-gray-700" : "border-gray-200"} space-y-2 z-10`}
                >
                  <div className="flex flex-wrap gap-2">
                    {searchHistory.map((term) => (
                      <button
                        key={term}
                        onClick={() => {
                          setSearchTerm(term);
                          setShowHistory(false);
                          fetchUser(term);
                        }}
                        className="px-3 py-1 rounded-full text-sm bg-blue-600 hover:bg-blue-700 transition"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={clearHistory}
                    className="text-sm text-red-500 hover:text-red-600 flex items-center gap-1"
                  >
                    <Trash2 size={14} />
                    Clear History
                  </button>
                </div>
              )}
            </div>

            <div className="relative flex-1">
              <button
                onClick={() => setShowFavorites(!showFavorites)}
                className={`w-full flex items-center gap-2 px-4 py-2 rounded-lg transition ${darkMode ? "bg-gray-800 hover:bg-gray-700" : "bg-gray-200 hover:bg-gray-300"}`}
              >
                <Heart
                  size={18}
                  className={
                    favorites.includes(user?.login)
                      ? "fill-current text-red-500"
                      : ""
                  }
                />
                <span>Favorites ({favorites.length})</span>
                <ChevronDown
                  size={18}
                  className={`ml-auto transition ${showFavorites ? "rotate-180" : ""}`}
                />
              </button>
              {showFavorites && favorites.length > 0 && (
                <div
                  className={`absolute top-full right-0 w-full sm:w-80 mt-2 p-3 rounded-lg ${darkMode ? "bg-gray-800" : "bg-white"} border ${darkMode ? "border-gray-700" : "border-gray-200"} space-y-2 z-10`}
                >
                  {favorites.map((fav) => (
                    <button
                      key={fav}
                      onClick={() => {
                        setSearchTerm(fav);
                        setShowFavorites(false);
                        fetchUser(fav);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-lg transition ${darkMode ? "hover:bg-gray-700" : "hover:bg-gray-100"}`}
                    >
                      {fav}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="p-4 rounded-lg bg-red-500/20 border border-red-500 text-red-300">
            <p className="font-semibold">Error: {error}</p>
          </div>
        )}

        {/* Loading Skeleton */}
        {loading && (
          <div className="space-y-8">
            <div
              className={`p-6 rounded-xl ${darkMode ? "bg-gray-800" : "bg-white"} border ${darkMode ? "border-gray-700" : "border-gray-200"}`}
            >
              <div className="flex gap-6 animate-pulse">
                <div className="w-32 h-32 rounded-full bg-gray-700"></div>
                <div className="flex-1 space-y-4">
                  <div className="h-8 bg-gray-700 rounded w-1/3"></div>
                  <div className="h-4 bg-gray-700 rounded w-1/2"></div>
                  <div className="grid grid-cols-3 gap-4">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="h-12 bg-gray-700 rounded"></div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* User Profile */}
        {user && !loading && (
          <>
            {/* Profile Header */}
            <div
              className={`p-8 rounded-2xl ${darkMode ? "bg-gradient-to-br from-gray-800 to-gray-900" : "bg-gradient-to-br from-white to-gray-50"} border ${darkMode ? "border-gray-700" : "border-gray-200"}`}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {/* Avatar & Basic Info */}
                <div className="flex flex-col items-center sm:items-start gap-6">
                  <img
                    src={user.avatar_url}
                    alt={user.name}
                    className="w-32 h-32 rounded-full border-4 border-blue-500 shadow-lg"
                  />
                  <div className="w-full">
                    <h2 className="text-2xl font-bold">
                      {user.name || user.login}
                    </h2>
                    <p className="text-gray-400">@{user.login}</p>
                    {user.bio && (
                      <p className="text-gray-300 mt-2">{user.bio}</p>
                    )}
                    <button
                      onClick={() => toggleFavorite(user.login)}
                      className={`mt-4 w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg transition ${
                        favorites.includes(user.login)
                          ? "bg-red-600 hover:bg-red-700"
                          : `${darkMode ? "bg-gray-700 hover:bg-gray-600" : "bg-gray-300 hover:bg-gray-400"}`
                      }`}
                    >
                      <Heart
                        size={18}
                        fill={
                          favorites.includes(user.login)
                            ? "currentColor"
                            : "none"
                        }
                      />
                      {favorites.includes(user.login)
                        ? "Favorited"
                        : "Add to Favorites"}
                    </button>
                  </div>
                </div>

                {/* Contact Info */}
                <div className="space-y-3">
                  <h3 className="text-lg font-semibold mb-4">Contact & Info</h3>
                  {user.location && (
                    <div className="flex items-center gap-3">
                      <MapPin size={18} className="text-blue-400" />
                      <span>{user.location}</span>
                    </div>
                  )}
                  {user.blog && (
                    <div className="flex items-center gap-3">
                      <Globe size={18} className="text-blue-400" />
                      <a
                        href={user.blog}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-400 hover:underline flex items-center gap-1"
                      >
                        Website <ExternalLink size={14} />
                      </a>
                    </div>
                  )}
                  {user.twitter_username && (
                    <div className="flex items-center gap-3">
                      <Twitter size={18} className="text-blue-400" />
                      <a
                        href={`https://twitter.com/${user.twitter_username}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-400 hover:underline flex items-center gap-1"
                      >
                        @{user.twitter_username} <ExternalLink size={14} />
                      </a>
                    </div>
                  )}
                  {user.company && (
                    <div className="flex items-center gap-3">
                      <Building size={18} className="text-blue-400" />
                      <span>{user.company}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-3 pt-4 border-t border-gray-700">
                    <a
                      href={user.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition"
                    >
                      View on GitHub <ExternalLink size={16} />
                    </a>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-3">
                  <StatCard
                    icon={<Users size={20} />}
                    label="Followers"
                    value={stats.followers}
                    darkMode={darkMode}
                  />
                  <StatCard
                    icon={<Users size={20} />}
                    label="Following"
                    value={stats.following}
                    darkMode={darkMode}
                  />
                  <StatCard
                    icon={<Code size={20} />}
                    label="Repositories"
                    value={stats.totalRepos}
                    darkMode={darkMode}
                  />
                  <StatCard
                    icon={<Star size={20} />}
                    label="Total Stars"
                    value={stats.totalStars}
                    darkMode={darkMode}
                  />
                  <StatCard
                    icon={<GitFork size={20} />}
                    label="Total Forks"
                    value={stats.totalForks}
                    darkMode={darkMode}
                  />
                  <StatCard
                    icon={<Eye size={20} />}
                    label="Watchers"
                    value={user.watchers_count}
                    darkMode={darkMode}
                  />
                </div>
              </div>
            </div>

            {/* Repositories Section */}
            {repos.length > 0 && (
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                  <h2 className="text-2xl font-bold flex items-center gap-2">
                    <Zap size={24} className="text-yellow-400" />
                    Top Repositories ({repos.length})
                  </h2>
                  <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className={`px-4 py-2 rounded-lg outline-none ${darkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-300"} border transition`}
                    >
                      <option value="stars">⭐ Most Stars</option>
                      <option value="forks">🔀 Most Forks</option>
                      <option value="recent">⏰ Recently Updated</option>
                      <option value="name">📝 Name (A-Z)</option>
                    </select>

                    {languages.length > 1 && (
                      <select
                        value={filterLanguage}
                        onChange={(e) => setFilterLanguage(e.target.value)}
                        className={`px-4 py-2 rounded-lg outline-none ${darkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-300"} border transition`}
                      >
                        {languages.map((lang) => (
                          <option key={lang} value={lang}>
                            {lang === "all" ? "🌐 All Languages" : lang}
                          </option>
                        ))}
                      </select>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {processedRepos.slice(0, 12).map((repo) => (
                    <RepositoryCard
                      key={repo.id}
                      repo={repo}
                      darkMode={darkMode}
                    />
                  ))}
                </div>

                {processedRepos.length === 0 && filterLanguage !== "all" && (
                  <div className="text-center py-8 text-gray-400">
                    <p>No repositories found in {filterLanguage}</p>
                  </div>
                )}
              </div>
            )}

            {repos.length === 0 && !loading && (
              <div className="text-center py-12 text-gray-400">
                <BookOpen size={48} className="mx-auto mb-4 opacity-50" />
                <p>No public repositories found</p>
              </div>
            )}
          </>
        )}

        {/* Empty State */}
        {!user && !loading && !error && (
          <div className="text-center py-16">
            <Github size={64} className="mx-auto mb-4 text-gray-600" />
            <h2 className="text-2xl font-bold mb-2">Find GitHub Profiles</h2>
            <p className="text-gray-400">
              Search for any GitHub user to see their profile, repositories, and
              statistics
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

// Stat Card Component
const StatCard = ({ icon, label, value, darkMode }) => (
  <div
    className={`p-4 rounded-lg ${darkMode ? "bg-gray-700/50" : "bg-gray-200"} border ${darkMode ? "border-gray-600" : "border-gray-300"}`}
  >
    <div className="flex items-center gap-2 mb-1">
      {icon}
      <span className="text-xs text-gray-400">{label}</span>
    </div>
    <p className="text-2xl font-bold">{(value || 0).toLocaleString()}</p>
  </div>
);
// Repository Card Component
const RepositoryCard = ({ repo, darkMode }) => {
  const getLanguageColor = (language) => {
    const colors = {
      JavaScript: "bg-yellow-500",
      TypeScript: "bg-blue-600",
      Python: "bg-blue-400",
      Java: "bg-red-500",
      "C++": "bg-pink-500",
      "C#": "bg-purple-500",
      Go: "bg-cyan-500",
      Rust: "bg-orange-600",
      PHP: "bg-indigo-600",
      Ruby: "bg-red-600",
      HTML: "bg-orange-500",
      CSS: "bg-blue-500",
    };
    return colors[language] || "bg-gray-500";
  };

  return (
    <a
      href={repo.html_url}
      target="_blank"
      rel="noopener noreferrer"
      className={`p-6 rounded-xl border transition hover:scale-105 hover:shadow-lg ${
        darkMode
          ? "bg-gray-800 border-gray-700 hover:border-blue-500"
          : "bg-white border-gray-200 hover:border-blue-500"
      } group`}
    >
      <div className="flex items-start justify-between mb-3">
        <h3 className="font-bold text-lg group-hover:text-blue-400 transition line-clamp-2">
          {repo.name}
        </h3>
        {repo.private && (
          <span className="text-xs bg-gray-600 px-2 py-1 rounded">Private</span>
        )}
      </div>

      {repo.description && (
        <p className="text-sm text-gray-400 mb-3 line-clamp-2">
          {repo.description}
        </p>
      )}

      <div className="space-y-3">
        {repo.language && (
          <div className="flex items-center gap-2">
            <div
              className={`w-3 h-3 rounded-full ${getLanguageColor(repo.language)}`}
            ></div>
            <span className="text-sm text-gray-300">{repo.language}</span>
          </div>
        )}

        <div className="flex items-center gap-4 flex-wrap">
          {repo.stargazers_count > 0 && (
            <div className="flex items-center gap-1 text-sm">
              <Star size={16} className="text-yellow-400" />
              <span>{repo.stargazers_count.toLocaleString()}</span>
            </div>
          )}
          {repo.forks_count > 0 && (
            <div className="flex items-center gap-1 text-sm">
              <GitFork size={16} />
              <span>{repo.forks_count.toLocaleString()}</span>
            </div>
          )}
          {repo.watchers_count > 0 && (
            <div className="flex items-center gap-1 text-sm">
              <Eye size={16} />
              <span>{repo.watchers_count.toLocaleString()}</span>
            </div>
          )}
        </div>

        <p className="text-xs text-gray-500 pt-2 border-t border-gray-700">
          Updated {new Date(repo.updated_at).toLocaleDateString()}
        </p>
      </div>
    </a>
  );
};

export default GithubProfileFinder;
