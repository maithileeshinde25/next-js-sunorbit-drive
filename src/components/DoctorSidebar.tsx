"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  CalendarCheck,
  CheckCircle,
  FileText,
  Clock,
  UserCog,
} from "lucide-react";

export default function DoctorSidebar() {
  const pathname = usePathname();

  const menuItems = [
    { label: "Dashboard", href: "/doctor/dashboard", icon: <LayoutDashboard size={18} /> },
    { label: "Appointments", href: "/doctor/appointments", icon: <CalendarCheck size={18} /> },
    { label: "Reports", href: "/doctor/report", icon: <FileText size={18} /> },
    { label: "Slots", href: "/doctor/slots", icon: <Clock size={18} /> },
    { label: "Profile", href: "/doctor/profile", icon: <UserCog size={18} /> },
  ];

  return (
    <div
      style={{
        width: "250px",
        padding: "25px 20px",
        background: "#ffffff",
        borderRight: "1px solid #e2e8f0",
        minHeight: "100vh",
      
        display: "flex",
        flexDirection: "column",
      }}
    >
     
      <div style={{ textAlign: "center", marginBottom: 30 }}>
        <h2
          style={{
            fontSize: "28px",
            fontWeight: "800",
            color: "#00415fff",
            margin: 0,
          }}
        >
           Doctor Panel
        </h2>
       
      </div>

      {/* SECTION TITLE */}
      <p
        style={{
          fontSize: "12px",
          fontWeight: "700",
          color: "#94a3b8",
          marginBottom: 12,
          textTransform: "uppercase",
          letterSpacing: "0.7px",
        }}
      >
        Navigation
      </p>

      {/* MENU ITEMS */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {menuItems.map((item) => (
          <SidebarItem
            key={item.href}
            href={item.href}
            label={item.label}
            icon={item.icon}
            active={pathname === item.href}
          />
        ))}
      </div>
    </div>
  );
}

function SidebarItem({ label, href, icon, active }: any) {
  return (
    <Link
      href={href}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 14,
        padding: "12px 14px",
        borderRadius: 12,
        fontSize: "15px",
        fontWeight: 500,
        textDecoration: "none",
        background: active ? "#0ea5e9" : "#f8fafc",
        color: active ? "white" : "#334155",
        border: active ? "none" : "1px solid #e2e8f0",
        transition: "0.25s ease",
      }}
      onMouseEnter={(e) => {
        if (!active) e.currentTarget.style.background = "#f1f5f9";
      }}
      onMouseLeave={(e) => {
        if (!active) e.currentTarget.style.background = "#f8fafc";
      }}
    >
      <span style={{ opacity: active ? 1 : 0.8 }}>{icon}</span>
      <span>{label}</span>
    </Link>
  );
}