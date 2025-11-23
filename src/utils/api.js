const BASE_URL = "https://api.github.com";

export const searchRepositories = async (query = "", filter = "stars-desc") => {
  let q = "stars:>1";
  if (query.trim()) q = `${encodeURIComponent(query.trim())}+stars:>1`;

  const langMap = {
    "lang-javascript": "javascript",
    "lang-typescript": "typescript",
    "lang-python": "python",
    "lang-java": "java",
    "lang-go": "go",
    "lang-rust": "rust",
    "lang-cpp": "c++",
    "lang-ruby": "ruby",
  };

  if (langMap[filter]) q += `+language:${langMap[filter]}`;

  let sort = "stars",
    order = "desc";
  if (filter === "stars-asc") order = "asc";
  else if (filter === "updated-desc") {
    sort = "updated";
    order = "desc";
  } else if (filter === "updated-asc") {
    sort = "updated";
    order = "asc";
  }

  const response = await fetch(
    `${BASE_URL}/search/repositories?q=${q}&sort=${sort}&order=${order}`
  );
  return response.json();
};

export const getRepoStats = async (owner, repo) => {
  try {
    const [contributors, commits, issues] = await Promise.all([
      fetch(`${BASE_URL}/repos/${owner}/${repo}/contributors?per_page=5`).then(
        (r) => r.json()
      ),
      fetch(`${BASE_URL}/repos/${owner}/${repo}/commits?per_page=10`).then(
        (r) => r.json()
      ),
      fetch(
        `${BASE_URL}/repos/${owner}/${repo}/issues?state=all&per_page=100`
      ).then((r) => r.json()),
    ]);

    const openIssues = issues.filter((i) => i.state === "open").length;
    const closedIssues = issues.filter((i) => i.state === "closed").length;

    return { contributors, commits, openIssues, closedIssues };
  } catch (error) {
    console.error("Stats error:", error);
    return null;
  }
};
