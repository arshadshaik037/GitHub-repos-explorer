import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";
import { Bar, Doughnut } from "react-chartjs-2";
import { useGitHubStats } from "../hooks/useGitHubStats";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

export default function RepositoryChart({ repo }) {
  const [owner, name] = repo.full_name.split("/");
  const { stats, loading } = useGitHubStats(owner, name);

  if (loading)
    return (
      <div className="text-center py-8 text-gray-400">Loading analytics...</div>
    );
  if (!stats)
    return (
      <div className="text-center py-8 text-gray-400">Unable to load stats</div>
    );

  const contributorData = {
    labels: stats.contributors.slice(0, 5).map((c) => c.login),
    datasets: [
      {
        label: "Contributions",
        data: stats.contributors.slice(0, 5).map((c) => c.contributions),
        backgroundColor: "rgba(59, 130, 246, 0.6)",
        borderColor: "rgba(59, 130, 246, 1)",
        borderWidth: 2,
      },
    ],
  };

  const issueData = {
    labels: ["Open Issues", "Closed Issues"],
    datasets: [
      {
        data: [stats.openIssues, stats.closedIssues],
        backgroundColor: ["rgba(239, 68, 68, 0.6)", "rgba(34, 197, 94, 0.6)"],
        borderColor: ["rgba(239, 68, 68, 1)", "rgba(34, 197, 94, 1)"],
        borderWidth: 2,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: { legend: { labels: { color: "#e5e7eb" } } },
    scales: {
      y: {
        ticks: { color: "#9ca3af" },
        grid: { color: "rgba(255,255,255,0.1)" },
      },
      x: {
        ticks: { color: "#9ca3af" },
        grid: { color: "rgba(255,255,255,0.1)" },
      },
    },
  };

  return (
    <div className="grid md:grid-cols-2 gap-6 mt-6 p-6 bg-black/20 rounded-2xl border border-white/5">
      <div>
        <h3 className="text-lg font-bold mb-4 text-blue-300">
          Top Contributors
        </h3>
        <Bar data={contributorData} options={chartOptions} />
      </div>
      <div>
        <h3 className="text-lg font-bold mb-4 text-purple-300">
          Issues Distribution
        </h3>
        <Doughnut
          data={issueData}
          options={{ plugins: { legend: { labels: { color: "#e5e7eb" } } } }}
        />
      </div>
    </div>
  );
}
