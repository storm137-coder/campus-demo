import "./globals.css";

export const metadata = {
  title: "CampusShare — Academic Resource Sharing Platform",
  description:
    "Share and discover academic resources with your campus community.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <nav className="navbar">
          <div className="navbar-inner">
            <a href="/" className="navbar-logo">
              📚 CampusShare
            </a>
            <div className="navbar-links">
              <a href="/">Home</a>
              <a href="/resources">Browse</a>
              <a href="/upload">Upload</a>
              <a href="/dashboard">Dashboard</a>
              <a href="/login" className="btn btn-outline btn-sm">
                Login
              </a>
              <a href="/register" className="btn btn-primary btn-sm">
                Sign Up
              </a>
            </div>
          </div>
        </nav>

        <main>{children}</main>

        <footer className="footer">
          <div className="footer-inner">
            <div>
              <h3>📚 CampusShare</h3>
              <p>
                A collaborative platform for students to share and access
                academic resources. Learn together, grow together.
              </p>
            </div>
            <div>
              <h3>Resources</h3>
              <a href="/resources?category=Past+Papers">Past Papers</a>
              <a href="/resources?category=Class+Notes">Class Notes</a>
              <a href="/resources?category=Study+Materials">Study Materials</a>
              <a href="/resources?category=Reference+Books">Reference Books</a>
            </div>
            <div>
              <h3>Quick Links</h3>
              <a href="/upload">Upload Resource</a>
              <a href="/dashboard">Dashboard</a>
              <a href="/register">Create Account</a>
            </div>
            <div>
              <h3>Contact</h3>
              <a href="mailto:support@campusshare.edu">
                support@campusshare.edu
              </a>
              <a href="#">Help Center</a>
            </div>
          </div>
          <div className="footer-bottom">
            © 2026 CampusShare. Built for students, by students.
          </div>
        </footer>
      </body>
    </html>
  );
}
