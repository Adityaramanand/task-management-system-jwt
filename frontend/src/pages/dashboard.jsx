import { useState, useEffect, useRef, useContext } from "react";
import Navbar from "../components/navbar";
import API from "../services/api";
import ProgressBar from "../components/progressBar";
import { Chart, registerables } from "chart.js";
import UserDropdown from "../components/UserDropdown";
import { AuthContext } from "../context/authContext";

Chart.register(...registerables);

function Dashboard() {

  const { user } = useContext(AuthContext);
  const [selectedUserId, setSelectedUserId] = useState(null);

  const [stats, setStats] = useState({
    total: 0,
    completed: 0,
    pending: 0,
    in_progress: 0,
    not_started: 0,
  });

  const [priorityStats, setPriorityStats] = useState({
    low:    { not_started: 0, pending: 0, in_progress: 0, completed: 0 },
    medium: { not_started: 0, pending: 0, in_progress: 0, completed: 0 },
    high:   { not_started: 0, pending: 0, in_progress: 0, completed: 0 },
  });

  const chartRef         = useRef(null);
  const chartInstanceRef = useRef(null);

  useEffect(() => {
    const params = selectedUserId ? { selected_user_id: selectedUserId } : {};
    API.get("/analytics/", { params }).then((res) => {
      const data = res.data;
      setStats({
        total:       data.total_tasks,
        completed:   data.completed,
        pending:     data.pending,
        in_progress: data.in_progress ?? 0,
        not_started: data.not_started ?? 0,
      });
      if (data.priority_breakdown) {
        setPriorityStats(data.priority_breakdown);
      }
    });
  }, [selectedUserId]);

  useEffect(() => {
    if (!chartRef.current) return;
    if (chartInstanceRef.current) chartInstanceRef.current.destroy();

    const ctx = chartRef.current.getContext("2d");

    chartInstanceRef.current = new Chart(ctx, {
      type: "bar",
      data: {
        labels: ["Not Started", "Pending", "In Progress", "Completed"],
        datasets: [
          {
            label: "Low",
            data: [
              priorityStats.low.not_started,
              priorityStats.low.pending,
              priorityStats.low.in_progress,
              priorityStats.low.completed,
            ],
            backgroundColor: "rgba(34, 211, 238, 0.85)",
            borderRadius: 6,
            barThickness: 40,
          },
          {
            label: "Medium",
            data: [
              priorityStats.medium.not_started,
              priorityStats.medium.pending,
              priorityStats.medium.in_progress,
              priorityStats.medium.completed,
            ],
            backgroundColor: "rgba(111, 112, 193, 0.85)",
            borderRadius: 6,
            barThickness: 40,
          },
          {
            label: "High",
            data: [
              priorityStats.high.not_started,
              priorityStats.high.pending,
              priorityStats.high.in_progress,
              priorityStats.high.completed,
            ],
            backgroundColor: "rgba(239, 68, 68, 0.85)",
            borderRadius: 6,
            barThickness: 40,
          },
        ],
      },
      options: {
        responsive: true,
        categoryPercentage: 0.6,
        datasetPercentage: 0.7,
        plugins: {
          legend: {
            position: "top",
            labels: { color: "#fff", font: { size: 13 }, padding: 20 },
          },
          title: {
            display: true,
            text: "Tasks by Status & Priority",
            color: "#fff",
            font: { size: 16, weight: "bold" },
            padding: { bottom: 16 },
          },
        },
        scales: {
          x: {
            ticks: { color: "#fff", font: { size: 12 } },
            grid:  { color: "rgba(255,255,255,0.1)" },
          },
          y: {
            beginAtZero: true,
            ticks: { color: "#fff", stepSize: 1, font: { size: 12 } },
            grid:  { color: "rgba(255,255,255,0.15)" },
          },
        },
      },
    });

    return () => {
      if (chartInstanceRef.current) chartInstanceRef.current.destroy();
    };
  }, [priorityStats]);

  const statCards = [
    { label: "Total Tasks",  value: stats.total,       color: "#e39e9e", icon: "📋" },
    { label: "Not Started",  value: stats.not_started, color: "#94a3b8", icon: "🔘" },
    { label: "Pending",      value: stats.pending,     color: "#f59e0b", icon: "⏳" },
    { label: "In Progress",  value: stats.in_progress, color: "#22D3EE", icon: "🔄" },
    { label: "Completed",    value: stats.completed,   color: "#22c55e", icon: "✅" },
  ];

  return (
    <div
      className="min-vh-100"
      style={{ background: "linear-gradient(135deg, #6f70c1, #22D3EE)" }}
    >
      <Navbar />

      <div className="container mt-5 text-white pb-5">
        <h2 className="mb-4">Dashboard</h2>

        <UserDropdown
          onChange={(val) => setSelectedUserId(val === "all" ? null : Number(val))}
        />

        {/* 5 Stat Cards */}
        <div className="row g-3">
          {statCards.map((card) => (
            <div className="col-md" key={card.label}>
              <div
                className="card p-3 h-100"
                style={{ borderTop: `4px solid ${card.color}`, borderRadius: "10px" }}
              >
                <h6 className="text-muted mb-1">{card.icon} {card.label}</h6>
                <h3 className="fw-bold mb-0" style={{ color: card.color }}>
                  {card.value}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* Progress Bar */}
        <div className="mt-4">
          <h5>Progress</h5>
          <ProgressBar completed={stats.completed} total={stats.total} />
        </div>

        {/* Bar Chart */}
        <div
          className="mt-4 p-4"
          style={{
            background: "rgba(255,255,255,0.1)",
            borderRadius: "12px",
            backdropFilter: "blur(8px)",
          }}
        >
          <canvas ref={chartRef} height={100} />
        </div>

      </div>
    </div>
  );
}

export default Dashboard;