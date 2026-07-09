/**
 * ============================================================
 * components/Sidebar.jsx  — Standalone Accounting build
 * Accounting section expanded (no dropdown) + search box
 * ============================================================
 */

import "../styles/Sidebar.css";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Landmark, Search } from "lucide-react";

const ACCOUNTING_CHILDREN = [
  { label: "Dashboard",             path: "/accounting?tab=dashboard" },
  { label: "General Ledger",        path: "/accounting?tab=gl" },
  { label: "Accounts Receivable",   path: "/accounting?tab=ar" },
  { label: "Accounts Payable",      path: "/accounting?tab=ap" },
  { label: "Cash & Bank",           path: "/accounting?tab=cashbank" },
  { label: "GST & Tax",             path: "/accounting?tab=gst" },
  { label: "Fixed Assets",          path: "/accounting?tab=assets" },
  { label: "Cost Center & Costing", path: "/accounting?tab=costcenter" },
  { label: "Financial Statements",  path: "/accounting?tab=statements" },
  { label: "Budget & Expenses",     path: "/accounting?tab=budget" },
];

function childMatches(child, pathname, search) {
  const [cPath, cQuery] = child.path.split("?");
  if (pathname !== cPath) return false;
  if (!cQuery) return true;
  const params = new URLSearchParams(cQuery);
  const cur    = new URLSearchParams(search);
  return params.get("tab") === cur.get("tab");
}

export default function Sidebar() {
  const location = useLocation();
  const [search, setSearch] = useState("");

  const q = search.toLowerCase().trim();
  const filteredChildren = q
    ? ACCOUNTING_CHILDREN.filter((c) => c.label.toLowerCase().includes(q))
    : ACCOUNTING_CHILDREN;

  const isDashboardDefault =
    location.pathname === "/accounting" && !location.search;

  return (
    <aside className="sidebar">

      {/* Logo */}
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M12 2C8.2 2 5 4.8 5 9c0 5.8 7 13 7 13s7-7.2 7-13c0-4.2-3.2-7-7-7z" fill="white" opacity="0.9"/>
            <circle cx="12" cy="9" r="2.5" fill="rgba(26,61,43,0.7)"/>
          </svg>
        </div>
        <div>
          <div className="sidebar-logo-text">Manod ERP</div>
          <div className="sidebar-logo-sub">Accounting</div>
        </div>
      </div>

      {/* Search */}
      <div className="sidebar-search">
        <span className="sidebar-search-icon"><Search size={14} /></span>
        <input
          className="sidebar-search-input"
          placeholder="Search menu..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Plan badge */}
      <div style={{
        margin: "0 14px 10px", padding: "6px 12px", borderRadius: 8,
        background: "#e8f5e9", color: "#2e7d32", fontSize: 11, fontWeight: 800,
        textTransform: "uppercase", letterSpacing: "0.6px", textAlign: "center",
      }}>Pro Plan</div>

      {/* Nav — Accounting section header (non-clickable, non-dropdown) + always-visible children */}
      <nav className="sidebar-nav">
        <div className="sidebar-item-wrapper">
          <div className="sidebar-item active" style={{ cursor: "default" }}>
            <span className="sidebar-item-icon">
              <Landmark size={16} strokeWidth={1.8} />
            </span>
            <span className="sidebar-item-label">Accounting</span>
          </div>

          <div className="sidebar-submenu">
            {filteredChildren.map((child) => {
              const isActive =
                childMatches(child, location.pathname, location.search) ||
                (child.label === "Dashboard" && isDashboardDefault);
              return (
                <Link
                  key={child.label}
                  to={child.path}
                  className={`sidebar-subitem${isActive ? " active" : ""}`}
                >
                  <span className="sidebar-subitem-dot" />
                  {child.label}
                </Link>
              );
            })}
            {filteredChildren.length === 0 && (
              <div style={{ padding: "8px 16px", fontSize: 12, color: "#9ca3af" }}>
                No matches
              </div>
            )}
          </div>
        </div>
      </nav>

    </aside>
  );
}