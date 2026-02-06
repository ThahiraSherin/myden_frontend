import { useEffect, useState } from "react";
import API from "../services/api";
import Sidebar from "../components/Sidebar";
import StatCard from "../components/StatCard";
import Topbar from "../components/Topbar";

const Dashboard = () =>  {
  const [stats, setStats] = useState([]);
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await API.get("/auth/dashboard-data");
        setStats(res.data.stats);
        setRows(res.data.rows);
      } catch (err) {
        console.error("Failed to load dashboard", err);
         alert("Failed to load dashboard data. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) return <div className="p-6">Loading dashboard...</div>;


  return (
    <div className="flex bg-gray-100 min-h-screen">
      <Sidebar />

      <div className="flex-1">
        <Topbar />

        <div className="p-6 space-y-6">
         
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {stats.map((s, i) => (
              <StatCard key={i} title={s.title} value={s.value} />
            ))}
          </div>

          
          <div className="bg-white p-4 rounded-lg shadow">
            <div className="flex justify-between mb-4">
              <select className="border p-2 rounded text-sm">
                <option>10</option>
                <option>25</option>
                <option>50</option>
              </select>

              <input
                type="text"
                placeholder="Search..."
                className="border p-2 rounded text-sm"
              />
            </div>

            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="text-left border-b">
                  <th className="p-2">Sl No</th>
                  <th className="p-2">Date</th>
                  <th className="p-2">Policies</th>
                  <th className="p-2">Corporates</th>
                  <th className="p-2">Active Members</th>
                  <th className="p-2">Inactive Members</th>
                  <th className="p-2">Total Members</th>
                  <th className="p-2">Total Lives</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={i} className="border-b hover:bg-gray-50">
                    <td className="p-2">{i + 1}</td>
                    <td className="p-2">{r.date}</td>
                    <td className="p-2">{r.policies}</td>
                    <td className="p-2">{r.corporates}</td>
                    <td className="p-2">{r.active}</td>
                    <td className="p-2">{r.inactive}</td>
                    <td className="p-2">{r.total}</td>
                    <td className="p-2">{r.lives}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
