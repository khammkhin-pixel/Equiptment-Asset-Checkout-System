
"use client";

import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import {
  Laptop,
  Check,
  TrendingUp,
  Wrench,
} from "lucide-react";

export default function Dashboard() {
  return (
    <div className="app-container">
      <Sidebar />

      <main className="main-content">
        <Navbar />

        <div className="dashboard-page">
          {/* Breadcrumb */}
          <div className="breadcrumb">
            <span>Dashboard</span>
            <span>/</span>
            <span>Overview</span>
          </div>

          {/* Page Heading */}
          <div className="dashboard-heading">
            <h1>Dashboard</h1>
            <p>Manage your equipment inventory and assets.</p>
          </div>

          {/* Statistics Cards */}
          <div className="dashboard-stats">

            <div className="dashboard-card">
              <div className="dashboard-icon icon-red">
                <Laptop size={24} />
              </div>
              <div>
                <p>Total Equipment</p>
                <h2>48</h2>
              </div>
            </div>

            <div className="dashboard-card">
              <div className="dashboard-icon icon-green">
                <Check size={25} />
              </div>
              <div>
                <p>Available</p>
                <h2>32</h2>
              </div>
            </div>

            <div className="dashboard-card">
              <div className="dashboard-icon icon-orange">
                <TrendingUp size={24} />
              </div>
              <div>
                <p>Checked Out</p>
                <h2>10</h2>
              </div>
            </div>
            <div className="dashboard-card">
              <div className="dashboard-icon icon-maintenance">
                <Wrench size={24} />
              </div>
              <div>
                <p>Maintenance</p>
                <h2>6</h2>
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}
