"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import { Tags, Building2, Users, Laptop, ArrowUpRight, Settings } from "lucide-react";

const dashboardLinks = [
  {
    title: "Total Categories",
    value: "04",
    
    href: "/categories",
    icon: Tags,
    iconClass: "icon-red",
  },
  {
    title: "Total Departments",
    value: "04",
    
    href: "/departments",
    icon: Building2,
    iconClass: "icon-green",
  },
  {
    title: "Total Staff",
    value: "05",
    
    href: "/staff",
    icon: Users,
    iconClass: "icon-orange",
  },
  {
    title: "Total Equipment",
    value: "04",
    
    href: "/equipment",
    icon: Laptop,
    iconClass: "icon-maintenance",
  },
   {
    title: "Total Maintenance",
    value: "05",
    
    href: "/maintenance",
    icon: Settings,
    iconClass: "icon-Settings",
  },
];

export default function Dashboard() {
  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content">
        <Navbar />
        <div className="dashboard-page">
          <div className="breadcrumb">
            <span>Dashboard</span>
            <span>/</span>
            <span>Overview</span>
          </div>

          <div className="dashboard-heading">
            <h1>Dashboard</h1>
            <p>Choose a section below to manage your equipment assets.</p>
          </div>

          <div className="dashboard-stats">
            {dashboardLinks.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="dashboard-card dashboard-card-link"
                  aria-label={`Open ${item.title}`}
                >
                  <div className={`dashboard-icon ${item.iconClass}`}>
                    <Icon size={24} />
                  </div>
                  <div className="dashboard-card-copy">
                    <p>{item.title}</p>
                    <h2>{item.value}</h2>
                  
                  </div>
                  <ArrowUpRight className="dashboard-card-arrow" size={18} />
                </Link>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}
