import { useState, useEffect, useContext } from "react";
import Navbar from "../components/navbar";
import API from "../services/api";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";
import { Bar, Pie } from "react-chartjs-2";
import UserDropdown from "../components/UserDropdown";
import { AuthContext } from "../context/authContext";

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend);

function Analytics() {

  const { user } = useContext(AuthContext);
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [data, setData] = useState(null);

  useEffect(() => {
    const params = selectedUserId ? { selected_user_id: selectedUserId } : {};
    API.get("/analytics/", { params }).then(res => setData(res.data));
  }, [selectedUserId]);

  if (!data || !data.tasks_per_day) {
    return (
      <div
        className="min-vh-100 d-flex align-items-center justify-content-center"
        style={{ background: "linear-gradient(135deg, #6f70c1, #22D3EE)" }}
      >
        <p className="text-white fs-4">Loading analytics...</p>
      </div>
    );
  }

  const statusData = {
    labels: ["Not Started", "Pending", "In Progress", "Completed"],
    datasets: [{
      data: [
        data.not_started ?? 0,
        data.pending     ?? 0,
        data.in_progress ?? 0,
        data.completed   ?? 0,
      ],
      backgroundColor: [
        "rgba(148, 163, 184, 0.9)",
        "rgba(245, 158,  11, 0.9)",
        "rgba( 34, 211, 238, 0.9)",
        "rgba( 34, 197,  94, 0.9)",
      ],
      borderColor: ["#94a3b8", "#f59e0b", "#22D3EE", "#22c55e"],
      borderWidth: 2,
    }]
  };

  const dailyData = {
    labels: Object.keys(data.tasks_per_day),
    datasets: [{
      label: "Tasks Created",
      data: Object.values(data.tasks_per_day),
      backgroundColor: "rgba(111, 112, 193, 0.85)",
      borderColor: "#6f70c1",
      borderWidth: 2,
      borderRadius: 6,
    }]
  };

  const barOptions = {
    responsive: true,
    plugins: {
      legend: { labels: { color: "#333", font: { size: 12 } } }
    },
    scales: {
      x: { ticks: { color: "#333" }, grid: { color: "rgba(0,0,0,0.05)" } },
      y: { beginAtZero: true, ticks: { color: "#333", stepSize: 1 } }
    }
  };

  return (
    <div
      className="min-vh-100"
      style={{ background: "linear-gradient(135deg, #6f70c1, #22D3EE)" }}
    >
      <Navbar />

      <div className="container mt-5 text-white pb-5">
        <h2 className="mb-4">Analytics</h2>

        <UserDropdown
          onChange={(val) => setSelectedUserId(val === "all" ? null : Number(val))}
        />

        <div className="row mt-4 g-4">

          {/* Pie Chart */}
          <div className="col-md-5 bg-white text-dark p-4 rounded shadow">
            <h5 className="mb-3 fw-bold">Task Status Breakdown</h5>
            <Pie data={statusData} />
          </div>

          {/* Bar Chart */}
          <div className="col-md-7 bg-white text-dark p-4 rounded shadow">
            <h5 className="mb-3 fw-bold">Tasks Created Per Day</h5>
            <Bar data={dailyData} options={barOptions} />
          </div>

        </div>
      </div>
    </div>
  );
}

export default Analytics;