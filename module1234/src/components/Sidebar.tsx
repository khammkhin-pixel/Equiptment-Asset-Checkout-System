
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Tags,
  Building2,
  Users,
  Laptop,
  Settings,
  LogOut,
  Boxes,
} from "lucide-react";

const menuItems = [
  {
    name: "Dashboard",
    path: "/",
    icon: LayoutDashboard,
  },
  {
    name: "Categories",
    path: "/categories",
    icon: Tags,
  },
  {
    name: "Departments",
    path: "/departments",
    icon: Building2,
  },
  {
    name: "Staff / Borrowers",
    path: "/staff",
    icon: Users,
  },
  {
    name: "Equipment & Loans",
    path: "/equipment",
    icon: Laptop,
  },
  {
    name: "Maintenance",
    path: "/maintenance",
    icon: Settings,
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sidebar">
      {/* Logo */}
      <div className="sidebar-logo">
        <h2>
          <Boxes size={25} strokeWidth={2}style={{marginBottom:'-37px'}} />
           &nbsp;&nbsp; &nbsp;&nbsp;Equipment & Asset
          <br />
         &nbsp;&nbsp; &nbsp;&nbsp; Checkout System
        </h2>
      </div>

      {/* Navigation */}
      <nav className="sidebar-menu">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.path}
              href={item.path}
              className={pathname === item.path ? "active" : ""}
            >
              <Icon size={19} strokeWidth={1.8} />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Bottom Menu */}
      <div className="sidebar-bottom">
       
        <Link href="/logout">
          <LogOut size={19} />
          <span>Logout</span>
        </Link>
      </div>
    </aside>
  );
}
