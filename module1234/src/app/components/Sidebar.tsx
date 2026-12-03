
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const menuItems = [
  { name: "Dashboard", path: "/", icon: "▦" },
  { name: "Categories", path: "/categories", icon: "▤" },
  { name: "Departments", path: "/departments", icon: "♙" },
  { name: "Staff / Borrowers", path: "/staff", icon: "♧" },
  { name: "Equipment & Loans", path: "/equipment", icon: "▣" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <h2 style={{lineHeight:'25px',fontSize:'21px',}}>Equipment & Asset Checkout System</h2>
    
      </div>

      <nav className="sidebar-menu">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            href={item.path}
            className={
              pathname === item.path
                ? "active"
                : ""
            }
          >
            <span>{item.icon}</span>
            {item.name}
          </Link>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <Link href="/logout">⇥ Logout</Link>
      </div>
    </aside>
  );
}
