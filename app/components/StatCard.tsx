type StatCardProps = {
  icon: string;
  title: string;
  value: number;
  color: string;
};

export default function StatCard({
  icon,
  title,
  value,
  color,
}: StatCardProps) {
  return (
    <div
      style={{
        background: "#FFFFFF",
        borderRadius: "16px",
        overflow: "hidden",
        width: "220px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
        transition: "0.2s",
      }}
    >
      {/* Accent Line */}
      <div
        style={{
          height: "6px",
          background: color,
        }}
      />

      <div
        style={{
          padding: "24px",
        }}
      >
        <div
          style={{
            fontSize: "36px",
            marginBottom: "15px",
          }}
        >
          {icon}
        </div>

        <h3
          style={{
            color: "#334155",
            margin: 0,
            fontSize: "18px",
          }}
        >
          {title}
        </h3>

        <p
          style={{
            marginTop: "15px",
            marginBottom: 0,
            fontSize: "42px",
            fontWeight: "700",
            color: "#1E3A8A",
          }}
        >
          {value}
        </p>
      </div>
    </div>
  );
}