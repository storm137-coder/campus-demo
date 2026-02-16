export default function UploadPage() {
  return (
    <div className="container" style={{ maxWidth: 720, margin: "2rem auto" }}>
      <h1 style={{ fontSize: "1.75rem", marginBottom: ".25rem" }}>
        Upload Resource
      </h1>
      <p style={{ color: "var(--gray-500)", marginBottom: "2rem" }}>
        Share your academic materials with the campus community
      </p>

      <div
        style={{
          background: "white",
          borderRadius: "var(--radius)",
          border: "1px solid var(--gray-200)",
          boxShadow: "var(--shadow)",
          padding: "2rem",
        }}
      >
        <form>
          <div className="form-group">
            <label>Title *</label>
            <input
              type="text"
              className="form-control"
              placeholder="e.g. Data Structures — Final Exam 2025"
            />
          </div>

          <div className="form-group">
            <label>Description *</label>
            <textarea
              className="form-control"
              rows={4}
              placeholder="Describe what this resource contains, topics covered, etc."
            />
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "1rem",
            }}
          >
            <div className="form-group">
              <label>Category *</label>
              <select className="form-control">
                <option value="">Select Category</option>
                <option>Past Papers</option>
                <option>Class Notes</option>
                <option>Study Materials</option>
                <option>Reference Books</option>
                <option>Project Reports</option>
                <option>Assignment Solutions</option>
              </select>
            </div>
            <div className="form-group">
              <label>Subject *</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. Data Structures"
              />
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "1rem",
            }}
          >
            <div className="form-group">
              <label>Semester *</label>
              <select className="form-control">
                <option value="">Select Semester</option>
                {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
                  <option key={s} value={s}>
                    Semester {s}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Year</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. 2025"
              />
            </div>
          </div>

          <div className="form-group">
            <label>Upload File *</label>
            <div className="upload-area">
              <div className="upload-icon">📁</div>
              <p
                style={{
                  fontWeight: 600,
                  color: "var(--gray-700)",
                  marginBottom: ".25rem",
                }}
              >
                Drag & drop your file here, or click to browse
              </p>
              <p style={{ fontSize: ".82rem", color: "var(--gray-400)" }}>
                PDF, DOC, DOCX, PPT, PPTX, XLS, XLSX, images — Max 25 MB
              </p>
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-lg"
            style={{ width: "100%" }}
          >
            ⬆️ Upload Resource
          </button>
        </form>
      </div>
    </div>
  );
}
