import Link from "next/link";

const allResources = [
  {
    id: 1,
    title: "Data Structures & Algorithms — Final Exam 2025",
    desc: "Complete past paper with answer key.",
    category: "Past Papers",
    subject: "DSA",
    semester: "3",
    user: "Arjun M.",
    downloads: 342,
    rating: 4.8,
    reviews: 45,
    date: "Feb 10, 2026",
  },
  {
    id: 2,
    title: "Operating Systems — Complete Lecture Notes",
    desc: "Processes, threads, memory management, file systems.",
    category: "Class Notes",
    subject: "OS",
    semester: "4",
    user: "Priya S.",
    downloads: 518,
    rating: 4.9,
    reviews: 72,
    date: "Feb 8, 2026",
  },
  {
    id: 3,
    title: "Machine Learning — Study Guide & Cheat Sheet",
    desc: "Quick reference for ML algorithms and Python code.",
    category: "Study Materials",
    subject: "ML",
    semester: "6",
    user: "Rahul K.",
    downloads: 276,
    rating: 4.6,
    reviews: 38,
    date: "Feb 5, 2026",
  },
  {
    id: 4,
    title: "DBMS — Navathe Key Chapters Summary",
    desc: "Summarized chapters with ER diagrams and normalization.",
    category: "Reference Books",
    subject: "DBMS",
    semester: "4",
    user: "Sneha T.",
    downloads: 189,
    rating: 4.5,
    reviews: 29,
    date: "Jan 30, 2026",
  },
  {
    id: 5,
    title: "Computer Networks — Mid-Sem Paper 2025",
    desc: "Midterm paper covering OSI, TCP/IP, routing.",
    category: "Past Papers",
    subject: "CN",
    semester: "5",
    user: "Vikram D.",
    downloads: 211,
    rating: 4.3,
    reviews: 19,
    date: "Jan 25, 2026",
  },
  {
    id: 6,
    title: "Web Development — React & Next.js Notes",
    desc: "Full-stack web dev notes with code examples.",
    category: "Class Notes",
    subject: "Web Dev",
    semester: "5",
    user: "Anita R.",
    downloads: 430,
    rating: 4.7,
    reviews: 56,
    date: "Jan 22, 2026",
  },
  {
    id: 7,
    title: "AI Project Report — Chatbot using NLP",
    desc: "Complete project report with code, diagrams, and results.",
    category: "Project Reports",
    subject: "AI",
    semester: "7",
    user: "Karan P.",
    downloads: 157,
    rating: 4.4,
    reviews: 22,
    date: "Jan 18, 2026",
  },
  {
    id: 8,
    title: "Discrete Mathematics — Assignment 3 Solutions",
    desc: "Solved problems on graph theory and combinatorics.",
    category: "Assignment Solutions",
    subject: "Maths",
    semester: "2",
    user: "Meera J.",
    downloads: 298,
    rating: 4.2,
    reviews: 31,
    date: "Jan 15, 2026",
  },
  {
    id: 9,
    title: "Software Engineering — UML Diagrams Collection",
    desc: "Use case, class, sequence diagrams for SE course.",
    category: "Study Materials",
    subject: "SE",
    semester: "5",
    user: "Rohan V.",
    downloads: 165,
    rating: 4.1,
    reviews: 14,
    date: "Jan 12, 2026",
  },
];

const badgeMap = {
  "Past Papers": "badge-papers",
  "Class Notes": "badge-notes",
  "Study Materials": "badge-materials",
  "Reference Books": "badge-books",
  "Project Reports": "badge-projects",
  "Assignment Solutions": "badge-assignments",
};

function Stars({ rating }) {
  return (
    <span className="stars">
      {[1, 2, 3, 4, 5].map((i) => (
        <span
          key={i}
          className={`star ${i <= Math.round(rating) ? "filled" : ""}`}
        >
          ★
        </span>
      ))}
    </span>
  );
}

export default function ResourcesPage() {
  return (
    <div className="container">
      <h1 style={{ fontSize: "1.75rem", marginBottom: ".25rem" }}>
        Browse Resources
      </h1>
      <p style={{ color: "var(--gray-500)", marginBottom: "1.5rem" }}>
        Discover academic resources shared by students across campus
      </p>

      <div className="search-bar">
        <div className="search-input-wrap">
          <span className="icon">🔍</span>
          <input
            type="text"
            placeholder="Search by title, subject or keyword..."
          />
        </div>
        <select className="filter-select">
          <option value="">All Categories</option>
          <option>Past Papers</option>
          <option>Class Notes</option>
          <option>Study Materials</option>
          <option>Reference Books</option>
          <option>Project Reports</option>
          <option>Assignment Solutions</option>
        </select>
        <select className="filter-select">
          <option value="">All Semesters</option>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
            <option key={s} value={s}>
              Semester {s}
            </option>
          ))}
        </select>
        <select className="filter-select">
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="most-downloaded">Most Downloaded</option>
          <option value="highest-rated">Highest Rated</option>
        </select>
      </div>

      <p
        style={{
          fontSize: ".9rem",
          color: "var(--gray-500)",
          marginBottom: "1rem",
        }}
      >
        Showing <strong>{allResources.length}</strong> resources
      </p>

      <div className="grid grid-3">
        {allResources.map((r) => (
          <Link
            key={r.id}
            href={`/resources/${r.id}`}
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <div className="card resource-card">
              <div className="card-body">
                <span className={`badge ${badgeMap[r.category]}`}>
                  {r.category}
                </span>
                <h3>{r.title}</h3>
                <p className="desc">{r.desc}</p>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: ".4rem",
                    marginBottom: ".6rem",
                  }}
                >
                  <Stars rating={r.rating} />
                  <span style={{ fontSize: ".8rem", color: "var(--gray-400)" }}>
                    {r.rating} ({r.reviews})
                  </span>
                </div>
                <div className="resource-meta">
                  <span>👤 {r.user}</span>
                  <span>📥 {r.downloads}</span>
                  <span>📅 {r.date}</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="pagination">
        <button disabled>← Prev</button>
        <button className="active">1</button>
        <button>2</button>
        <button>3</button>
        <button>Next →</button>
      </div>
    </div>
  );
}
