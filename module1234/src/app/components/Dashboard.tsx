import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import StatCard from "./StatCard";

export default function Dashboard() {
  return (
    <div className="app-container">
      <Sidebar />

      <main className="main-content">
        <Navbar />

        <div className="page-header">
          <div>
            <h1 className="page-title">
              Dashboard
            </h1>
            <p className="page-description">
              Manage your equipment and assets.
            </p>
          </div>
        </div>

        <div className="stats-grid">
          <StatCard title="Total Equipment" value={48} />
          <StatCard title="Available" value={32} />
          <StatCard title="Checked Out" value={10} />
          <StatCard title="Maintenance" value={6} />
        </div>
      </main>
    </div>
  );
}