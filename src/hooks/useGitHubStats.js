import { useState, useEffect } from "react";
import { getRepoStats } from "../utils/api";

export const useGitHubStats = (owner, repo) => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (owner && repo) {
      setLoading(true);
      getRepoStats(owner, repo).then((data) => {
        setStats(data);
        setLoading(false);
      });
    }
  }, [owner, repo]);

  return { stats, loading };
};
