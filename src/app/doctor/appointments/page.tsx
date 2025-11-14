"use client";

import type { CSSProperties } from "react";
import Sidebar from "@/components/DoctorSidebar";

export default function AppointmentList() {
  const data = [
    {
      number: "749133529",
      name: "maithilee shinde",
      email: "n@gmail.com",
      date: "2025-15-10",
      time: "15:05",
      status: "Completed",
    },
  ];

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar />

      <div
        style={{
          flex: 1,
          padding: "30px",
        }}
      >
        <h2
          style={{
            fontSize: "26px",
            fontWeight: "bold",
            marginBottom: "20px",
            color: "#0f172a",
          }}
        >
          Appointments Lists
        </h2>

        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "12px",
            boxShadow: "0 4px 15px rgba(0, 0, 0, 0.08)",
          }}
        >
          <table
            style={{
              width: "100%",
              marginTop: "10px",
              borderCollapse: "collapse",
              borderRadius: "8px",
              overflow: "hidden",
            }}
          >
            <thead>
              <tr style={{ background: "#e2e8f0" }}>
                <th style={th}>Number</th>
                <th style={th}>Name</th>
                <th style={th}>Email</th>
                <th style={th}>Date</th>
                <th style={th}>Time</th>
                <th style={th}>Status</th>
                <th style={th}>Action</th>
              </tr>
            </thead>

            <tbody>
              {data.map((appointment) => (
                <tr
                  key={appointment.number}
                  style={{ ...tr, transition: "0.2s" }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "#f8fafc")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "#fff")}
                >
                  <td style={td}>{appointment.number}</td>
                  <td style={td}>{appointment.name}</td>
                  <td style={td}>{appointment.email}</td>
                  <td style={td}>{appointment.date}</td>
                  <td style={td}>{appointment.time}</td>
                  <td style={{ ...td, fontWeight: "bold", color: "#16a34a" }}>
                    {appointment.status}
                  </td>
                  <td style={td}>
                    <a
                      href={`/doctor/appointments/${appointment.number}`}
                      style={{
                        color: "#0284c7",
                        fontWeight: "bold",
                        textDecoration: "none",
                      }}
                    >
                      View
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

const th: CSSProperties = {
  padding: "14px",
  textAlign: "left",
  fontSize: "15px",
  fontWeight: 600,
  color: "#334155",
};

const td: CSSProperties = {
  padding: "14px",
  borderBottom: "1px solid #e2e8f0",
  fontSize: "14px",
  color: "#475569",
};

const tr: CSSProperties = {
  background: "#fff",
};