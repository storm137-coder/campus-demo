import Link from "next/link";

const categories = [
  { name: "Past Papers", icon: "📝", desc: "Previous exam question papers" },
  { name: "Class Notes", icon: "📒", desc: "Lecture & class notes" },
  {
    name: "Study Materials",
    icon: "📖",
    desc: "Guides, summaries & references",
  },
  { name: "Reference Books", icon: "📕", desc: "Textbooks & e-books" },
  {
    name: "Project Reports",
    icon: "📊",
    desc: "Project documentation & reports",
  },
  {
    name: "Assignment Solutions",
    icon: "✅",
    desc: "Solved assignments & homework",
  },
];

const features = [
  {
    icon: "🔍",
    title: "Smart Search",
    desc: "Find resources by subject, semester, category or keyword in seconds.",
  },
  {
    icon: "⬆️",
    title: "Easy Upload",
    desc: "Share your notes and papers with a simple drag & drop interface.",
  },
  {
    icon: "⭐",
    title: "Ratings & Reviews",
    desc: "Community-driven quality — rate and review every resource.",
  },
  {
    icon: "📊",
    title: "Personal Dashboard",
    desc: "Track your uploads, downloads, and contributions at a glance.",
  },
  {
    icon: "🔒",
    title: "Secure Access",
    desc: "Campus-only accounts keep resources within your student community.",
  },
  {
    icon: "📱",
    title: "Works Everywhere",
    desc: "Fully responsive — access from your laptop, tablet, or phone.",
  },
];

const sampleResources = [
  {
    id: 1,
    title: "Data Structures & Algorithms — Final Exam 2025",
    desc: "Complete past paper with solutions for the DSA final examination.",
    category: "Past Papers",
    user: "Arjun M.",
    downloads: 342,
    rating: 4.8,
    reviews: 45,
    date: "Feb 10, 2026",
  },
  {
    id: 2,
    title: "Operating Systems — Complete Lecture Notes",
    desc: "Comprehensive notes covering processes, threads, memory management, and file systems.",
    category: "Class Notes",
    user: "Priya S.",
    downloads: 518,
    rating: 4.9,
    reviews: 72,
    date: "Feb 8, 2026",
  },
  {
    id: 3,
    title: "Machine Learning — Study Guide & Cheat Sheet",
    desc: "Quick reference guide for ML algorithms, formulas, and Python implementations.",
    category: "Study Materials",
    user: "Rahul K.",
    downloads: 276,
    rating: 4.6,
    reviews: 38,
    date: "Feb 5, 2026",
  },
  {
    id: 4,
    title: "Database Management Systems — Reference Book PDF",
    desc: "Navathe DBMS textbook key chapters summarized with diagrams.",
    category: "Reference Books",
    user: "Sneha T.",
    downloads: 189,
    rating: 4.5,
    reviews: 29,
    date: "Jan 30, 2026",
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

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <h1>
          Share Knowledge,
          <br />
          Empower Learning
        </h1>
        <p>
          Access past papers, class notes, study materials and more — all shared
          by your fellow students. Contribute and make a difference.
        </p>
        <div className="hero-buttons">
          <Link
            href="/resources"
            className="btn btn-lg"
            style={{ background: "white", color: "var(--primary)" }}
          >
            Browse Resources
          </Link>
          <Link
            href="/upload"
            className="btn btn-lg btn-outline"
            style={{ borderColor: "white", color: "white" }}
          >
            Share a Resource
          </Link>
        </div>
        <div className="hero-stats">
          <div className="hero-stat">
            <div className="num">2,480+</div>
            <div className="label">Resources Shared</div>
          </div>
          <div className="hero-stat">
            <div className="num">1,250+</div>
            <div className="label">Active Students</div>
          </div>
          <div className="hero-stat">
            <div className="num">18,400+</div>
            <div className="label">Downloads</div>
          </div>
        </div>
      </section>

      <section style={{ padding: "4rem 2rem" }}>
        <h2 className="section-title">Browse by Category</h2>
        <p className="section-subtitle">
          Find exactly what you need for your studies
        </p>
        <div className="container" style={{ paddingTop: 0 }}>
          <div className="grid grid-3">
            {categories.map((cat) => (
              <Link
                key={cat.name}
                href={`/resources?category=${encodeURIComponent(cat.name)}`}
                style={{ textDecoration: "none" }}
              >
                <div className="category-card">
                  <div className="icon">{cat.icon}</div>
                  <h3>{cat.name}</h3>
                  <p>{cat.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "1.5rem",
          }}
        >
          <h2>Recently Added</h2>
          <Link href="/resources" className="btn btn-outline btn-sm">
            View All →
          </Link>
        </div>
        <div className="grid grid-4">
          {sampleResources.map((r) => (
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
                    <span
                      style={{ fontSize: ".8rem", color: "var(--gray-400)" }}
                    >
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
      </section>

      <section className="features" style={{ marginTop: "3rem" }}>
        <h2 className="section-title">Why CampusShare?</h2>
        <p className="section-subtitle">
          Everything you need for collaborative learning
        </p>
        <div className="container" style={{ paddingTop: 0 }}>
          <div className="grid grid-3">
            {features.map((f) => (
              <div key={f.title} className="feature-card">
                <div className="feature-icon">{f.icon}</div>
                <div>
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container">
        <div className="cta-section">
          <h2>Ready to Contribute?</h2>
          <p>
            Help your fellow students by sharing your notes, past papers and
            study materials. Together we learn better.
          </p>
          <Link href="/register" className="btn btn-primary btn-lg">
            Get Started — It&apos;s Free
          </Link>
        </div>
      </section>
    </>
  );
}
