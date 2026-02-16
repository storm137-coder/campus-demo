import Link from "next/link";

const resource = {
  id: 1,
  title: "Data Structures & Algorithms — Final Exam 2025",
  description:
    "Complete past paper for the Data Structures and Algorithms final examination held in December 2025. Includes all sections — MCQs, short answers, and programming problems. Solutions and answer key are provided for self-assessment.\n\nTopics covered: Arrays, Linked Lists, Stacks, Queues, Trees, Binary Search Trees, AVL Trees, Heaps, Graphs (BFS/DFS), Sorting Algorithms, Dynamic Programming, Greedy Algorithms, and Time/Space Complexity Analysis.",
  category: "Past Papers",
  subject: "Data Structures & Algorithms",
  semester: "3",
  year: "2025",
  fileName: "DSA_Final_Exam_2025.pdf",
  fileSize: "2.4 MB",
  fileType: "PDF",
  downloads: 342,
  rating: 4.8,
  reviewCount: 45,
  user: { name: "Arjun Mehta", department: "Computer Science" },
  createdAt: "February 10, 2026",
};

const reviews = [
  {
    id: 1,
    user: "Priya Sharma",
    rating: 5,
    comment:
      "Extremely helpful! The solutions are well-explained. Used this to prepare for my final and scored well.",
    date: "Feb 14, 2026",
  },
  {
    id: 2,
    user: "Rahul Kumar",
    rating: 5,
    comment:
      "Great resource. Covers all important topics. The answer key is accurate.",
    date: "Feb 12, 2026",
  },
  {
    id: 3,
    user: "Sneha Tiwari",
    rating: 4,
    comment:
      "Very useful paper. Wish it had more dynamic programming questions, but overall excellent.",
    date: "Feb 11, 2026",
  },
  {
    id: 4,
    user: "Vikram Das",
    rating: 5,
    comment: "Lifesaver before exams! Thank you for sharing.",
    date: "Feb 10, 2026",
  },
];

function Stars({ rating, size = "1rem" }) {
  return (
    <span className="stars">
      {[1, 2, 3, 4, 5].map((i) => (
        <span
          key={i}
          className={`star ${i <= Math.round(rating) ? "filled" : ""}`}
          style={{ fontSize: size }}
        >
          ★
        </span>
      ))}
    </span>
  );
}

export default function ResourceDetailPage() {
  return (
    <div className="detail-container">
      <Link
        href="/resources"
        style={{
          fontSize: ".9rem",
          color: "var(--gray-500)",
          display: "inline-block",
          marginBottom: "1rem",
        }}
      >
        ← Back to Resources
      </Link>

      <div className="detail-card">
        <span className="badge badge-papers">{resource.category}</span>
        <h1>{resource.title}</h1>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1rem",
            margin: ".75rem 0",
            flexWrap: "wrap",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: ".4rem" }}>
            <Stars rating={resource.rating} size="1.1rem" />
            <span style={{ fontWeight: 700 }}>{resource.rating}</span>
            <span style={{ color: "var(--gray-400)", fontSize: ".9rem" }}>
              ({resource.reviewCount} reviews)
            </span>
          </div>
          <span style={{ color: "var(--gray-300)" }}>|</span>
          <span style={{ color: "var(--gray-500)", fontSize: ".9rem" }}>
            👤 Shared by <strong>{resource.user.name}</strong> —{" "}
            {resource.user.department}
          </span>
        </div>

        <p className="desc" style={{ whiteSpace: "pre-line" }}>
          {resource.description}
        </p>

        <div className="detail-grid">
          <div className="detail-item">
            <div className="label">Subject</div>
            <div className="value">{resource.subject}</div>
          </div>
          <div className="detail-item">
            <div className="label">Semester</div>
            <div className="value">{resource.semester}</div>
          </div>
          <div className="detail-item">
            <div className="label">Year</div>
            <div className="value">{resource.year}</div>
          </div>
          <div className="detail-item">
            <div className="label">File Type</div>
            <div className="value">{resource.fileType}</div>
          </div>
          <div className="detail-item">
            <div className="label">File Size</div>
            <div className="value">{resource.fileSize}</div>
          </div>
          <div className="detail-item">
            <div className="label">Downloads</div>
            <div className="value">{resource.downloads}</div>
          </div>
        </div>

        <div className="detail-actions">
          <button className="btn btn-primary btn-lg">
            📥 Download Resource
          </button>
          <button className="btn btn-outline btn-lg">🔗 Copy Link</button>
        </div>

        <p
          style={{
            fontSize: ".82rem",
            color: "var(--gray-400)",
            marginTop: "1rem",
          }}
        >
          📅 Uploaded on {resource.createdAt}
        </p>
      </div>

      <div className="reviews-card">
        <h2 style={{ marginBottom: ".25rem" }}>Reviews & Ratings</h2>
        <p
          style={{
            color: "var(--gray-500)",
            fontSize: ".9rem",
            marginBottom: "1.5rem",
          }}
        >
          {resource.reviewCount} reviews from students
        </p>

        <div
          style={{
            background: "var(--gray-50)",
            borderRadius: "var(--radius)",
            padding: "1.25rem",
            marginBottom: "1.5rem",
          }}
        >
          <h3 style={{ fontSize: "1rem", marginBottom: ".75rem" }}>
            Write a Review
          </h3>
          <div
            style={{ display: "flex", gap: ".25rem", marginBottom: ".75rem" }}
          >
            {[1, 2, 3, 4, 5].map((i) => (
              <span
                key={i}
                className="star"
                style={{ fontSize: "1.5rem", cursor: "pointer" }}
              >
                ★
              </span>
            ))}
          </div>
          <textarea
            className="form-control"
            rows={3}
            placeholder="Share your experience with this resource..."
            style={{ marginBottom: ".75rem" }}
          />
          <button className="btn btn-primary btn-sm">Submit Review</button>
        </div>

        {reviews.map((rev) => (
          <div key={rev.id} className="review-item">
            <div className="review-header">
              <div>
                <span className="review-author">{rev.user}</span>
                <div style={{ marginTop: ".2rem" }}>
                  <Stars rating={rev.rating} size=".85rem" />
                </div>
              </div>
              <span className="review-date">{rev.date}</span>
            </div>
            <p style={{ color: "var(--gray-600)", fontSize: ".9rem" }}>
              {rev.comment}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
