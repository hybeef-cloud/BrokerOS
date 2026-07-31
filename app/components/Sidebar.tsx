export default function Sidebar() {
  const menuItems = [
    "📊 Dashboard",
    "👥 Clients",
    "📄 Policies",
    "📅 Renewals",
    "⚠️ Claims",
    "📈 Reports",
    "⚙️ Settings",
  ];

  return (
    <aside
      style={{
        width: "210px",
        background: "#0F172A",
        color: "white",
        minHeight: "100vh",
        padding: "24px",
        boxSizing: "border-box",
      }}
    >
      <h2
        style={{
          marginTop: 0,
          marginBottom: "40px",
          fontSize: "28px",
        }}
      >
        🚀 BrokerOS
      </h2>

      {menuItems.map((item, index) => (
        <div
          key={index}
          style={{
            padding: "14px 16px",
            marginBottom: "10px",
            borderRadius: "10px",
            cursor: "pointer",
            background:
              item === "📊 Dashboard" ? "#1E3A8A" : "transparent",
            transition: "0.2s",
            fontWeight: 500,
          }}
        >
          {item}
        </div>
      ))}
    </aside>
  );
}