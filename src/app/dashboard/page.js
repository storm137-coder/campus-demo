import Link from "next/link";

const stats = [
  { label: "Total Resources", value: "2,480", icon: "📚" },
  { label: "Your Uploads", value: "12", icon: "⬆️" },
  { label: "Your Downloads", value: "47", icon: "📥" },
  { label: "Your Reviews", value: "18", icon: "⭐" },
];

const myResources = [
  {
    id: 1,
    title: "DSA — Final Exam 2025",
    category: "Past Papers",
    downloads: 342,
    rating: 4.8,
    date: "Feb 10, 2026",
  },
  {
    id: 2,
    title: "OS — Complete Lecture Notes",
    category: "Class Notes",
    downloads: 518,
    rating: 4.9,
    date: "Feb 8, 2026",
  },
  {
    id: 3,
    title: "DBMS — ER Diagram Cheat Sheet",
    category: "Study Materials",
    downloads: 125,
    rating: 4.3,
    date: "Jan 20, 2026",
  },
  {
    id: 4,
    title: "CN — Mid-Sem Solved Paper",
    category: "Past Papers",
    downloads: 211,
    rating: 4.3,
    date: "Jan 15, 2026",
  },
];

const topContributors = [
  { name: "Priya Sharma", dept: "Computer Science", uploads: 34 },
  { name: "Arjun Mehta", dept: "Computer Science", uploads: 28 },
  { name: "Sneha Tiwari", dept: "Electrical Eng.", uploads: 22 },
  { name: "Rahul Kumar", dept: "Mathematics", uploads: 19 },
  { name: "Anita Rao", dept: "Computer Science", uploads: 17 },
];

const badgeMap = {
  "Past Papers": "badge-papers",
  "Class Notes": "badge-notes",
  "Study Materials": "badge-materials",
  "Reference Books": "badge-books",
  "Project Reports": "badge-projects",
  "Assignment Solutions": "badge-assignments",
};

export default function DashboardPage() {
  return (
    <div className="container">
      <div className="dash-header">
        <h1>📊 Dashboard</h1>
        <p>
          Welcome back! Here&apos;s an overview of your activity and platform
          stats.
        </p>
      </div>

      <div className="grid grid-4" style={{ marginBottom: "2.5rem" }}>
        {stats.map((s) => (
          <div key={s.label} className="stat-card">
            <div style={{ fontSize: "1.75rem", marginBottom: ".25rem" }}>
              {s.icon}
            </div>
            <div className="stat-number">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: "1.5rem",
        }}
      >
        <div
          style={{
            background: "white",
            borderRadius: "var(--radius)",
            border: "1px solid var(--gray-200)",
            padding: "1.5rem",
            boxShadow: "var(--shadow)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "1rem",
            }}
          >
            <h2 style={{ fontSize: "1.15rem" }}>My Uploads</h2>
            <Link href="/upload" className="btn btn-primary btn-sm">
              + New Upload
            </Link>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Downloads</th>
                  <th>Rating</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {myResources.map((r) => (
                  <tr key={r.id}>
                    <td>
                      <Link
                        href={`/resources/${r.id}`}
                        style={{ fontWeight: 600 }}
                      >
                        {r.title}
                      </Link>
                    </td>
                    <td>
                      <span className={`badge ${badgeMap[r.category]}`}>
                        {r.category}
                      </span>
                    </td>
                    <td>{r.downloads}</td>
                    <td>⭐ {r.rating}</td>
                    <td
                      style={{ color: "var(--gray-400)", fontSize: ".85rem" }}
                    >
                      {r.date}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div
          style={{
            background: "white",
            borderRadius: "var(--radius)",
            border: "1px solid var(--gray-200)",
            padding: "1.5rem",
            boxShadow: "var(--shadow)",
          }}
        >
          <h2 style={{ fontSize: "1.15rem", marginBottom: "1rem" }}>
            🏆 Top Contributors
          </h2>
          {topContributors.map((c, i) => (
            <div
              key={c.name}
              style={{
                display: "flex",
                alignItems: "center",
                gap: ".75rem",
                padding: ".75rem 0",
                borderBottom:
                  i < topContributors.length - 1
                    ? "1px solid var(--gray-100)"
                    : "none",
              }}
            >
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: "50%",
                  background: `hsl(${i * 60 + 200}, 70%, 60%)`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "white",
                  fontWeight: 700,
                  fontSize: ".8rem",
                }}
              >
                {i + 1}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: ".9rem" }}>
                  {c.name}
                </div>
                <div style={{ fontSize: ".78rem", color: "var(--gray-400)" }}>
                  {c.dept}
                </div>
              </div>
              <div
                style={{
                  fontWeight: 700,
                  color: "var(--primary)",
                  fontSize: ".9rem",
                }}
              >
                {c.uploads} uploads
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
