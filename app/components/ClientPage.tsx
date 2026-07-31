"use client";

import { useState } from "react";
export default function ClientPage() {const [clients, setClients] = useState(0);
  return (
    <div
      style={{
        marginTop: "40px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "25px",
        }}
      >
        <div>
          <h2
            style={{
              margin: 0,
              color: "#0F172A",
            }}
          >
            Clients
          </h2>

          <p
            style={{
              color: "#64748B",
              marginTop: "8px",
            }}
          >
            Manage all your corporate clients.
          </p>
        </div>

        <button
          style={{
            background: "#2563EB",
            color: "white",
            border: "none",
            padding: "12px 22px",
            borderRadius: "10px",
            cursor: "pointer",
            fontSize: "16px",
            fontWeight: "600",
          }}
        >
          + New Client
        </button>
      </div>
    </div>
  );
}