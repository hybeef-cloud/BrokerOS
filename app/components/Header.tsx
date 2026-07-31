export default function Header() {
  return (
    <header
      style={{
        background: "#0F172A",
        color: "white",
        padding: "20px 30px",
        borderRadius: "12px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "40px",
      }}
    >
      <div>
        <h1 style={{ margin: 0 }}>🚀 BrokerOS</h1>

        <p
          style={{
            margin: "5px 0 0",
            opacity: 0.8,
          }}
        >
          Insurance Management Platform
        </p>
      </div>

      <div
        style={{
          fontWeight: "bold",
          fontSize: "18px",
        }}
      >
        👤 Bukola
      </div>
    </header>
  );
}