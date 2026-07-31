import Header from "./Header";
import Sidebar from "./Sidebar";
import StatCard from "./StatCard";
import ClientPage from "./ClientPage";

export default function Dashboard() {
  return (
    <div
      style={{
        display: "flex",
        background: "#F8FAFC",
        minHeight: "100vh",
      }}
    >
      <Sidebar />

      <main
        style={{
          flex: 1,
          padding: "40px",
        }}
      >
        <Header />

        <h2
          style={{
            color: "#0F172A",
            marginBottom: "30px",
          }}
        >
          Good Morning, Bukola 👋
        </h2>

        <div
          style={{
            display: "flex",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >
          <StatCard
            icon="👥"
            title="Clients"
            value={0}
            color="#2563EB"
          />

          <StatCard
            icon="📄"
            title="Policies"
            value={0}
            color="#16A34A"
          />

          <StatCard
            icon="📅"
            title="Renewals Due"
            value={0}
            color="#EA580C"
          />

          <StatCard
            icon="⚠️"
            title="Claims"
            value={0}
            color="#DC2626"
          />
        </div> <ClientPage />
      </main>
    </div>
  );
  }