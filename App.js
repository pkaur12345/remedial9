import React from "react";
import { Mail, Phone, MapPin, Github, Linkedin } from "lucide-react";

function App() {
  const styles = {
    container: {
      fontFamily: "'Poppins', sans-serif",
      backgroundColor: "#f5f7fb",
      minHeight: "100vh",
      margin: 0,
      padding: 0,
    },
    coverSection: {
      width: "100%",
      height: "180px",
      background: "linear-gradient(135deg, #007BFF, #4FACFE)",
      position: "relative",
    },
    profileCard: {
      display: "flex",
      background: "white",
      borderRadius: "12px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
      margin: "-40px auto 30px auto",
      padding: "24px",
      maxWidth: "900px",
      alignItems: "center",
      gap: "32px",
      flexWrap: "wrap",
    },
    avatar: {
      width: "140px",
      height: "140px",
      borderRadius: "50%",
      objectFit: "cover",
      border: "4px solid white",
      boxShadow: "0 0 8px rgba(0,0,0,0.1)",
    },
    info: {
      flex: 1,
      minWidth: "250px",
    },
    name: {
      fontSize: "1.8rem",
      fontWeight: 600,
      margin: "4px 0",
      color: "#333",
    },
    title: {
      fontSize: "1.1rem",
      color: "#555",
      marginBottom: "12px",
    },
    contactList: {
      listStyle: "none",
      padding: 0,
      margin: 0,
    },
    contactItem: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
      marginBottom: "8px",
      color: "#444",
      fontSize: "0.95rem",
    },
    icon: { color: "#007BFF", width: "18px", height: "18px" },
    section: {
      background: "white",
      borderRadius: "12px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
      padding: "20px",
      margin: "0 auto 24px auto",
      maxWidth: "900px",
    },
    sectionTitle: {
      fontSize: "1.4rem",
      fontWeight: 600,
      color: "#333",
      marginBottom: "12px",
      borderBottom: "2px solid #007BFF",
      display: "inline-block",
      paddingBottom: "4px",
    },
    skills: {
      display: "flex",
      flexWrap: "wrap",
      gap: "10px",
    },
    skillChip: {
      background: "#007BFF",
      color: "white",
      padding: "6px 14px",
      borderRadius: "20px",
      fontSize: "0.9rem",
      fontWeight: 500,
    },
    footer: {
      textAlign: "center",
      padding: "16px",
      color: "#666",
      fontSize: "0.9rem",
    },
    socialLinks: {
      display: "flex",
      justifyContent: "center",
      gap: "16px",
      marginTop: "8px",
    },
    socialIcon: {
      color: "#007BFF",
      width: "22px",
      height: "22px",
    },
  };

  return (
    <div style={styles.container}>
      {/* Header / Cover */}
      <div style={styles.coverSection}></div>

      {/* Profile Card */}
      <div style={styles.profileCard}>
        <img
          src="https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=500&q=80"
          alt="Profile"
          style={styles.avatar}
        />
        <div style={styles.info}>
          <h1 style={styles.name}>Isha Bhatia</h1>
          <p style={styles.title}>Front-End Developer | UI/UX Enthusiast</p>
          <ul style={styles.contactList}>
            <li style={styles.contactItem}>
              <Mail style={styles.icon} /> ishabhatia@example.com
            </li>
            <li style={styles.contactItem}>
              <Phone style={styles.icon} /> +91 98765 43210
            </li>
            <li style={styles.contactItem}>
              <MapPin style={styles.icon} /> New Delhi, India
            </li>
          </ul>
        </div>
      </div>

      {/* About Section */}
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>About Me</h2>
        <p style={{ color: "#555", lineHeight: 1.6 }}>
          I’m a passionate front-end developer with experience in building
          modern, responsive, and user-friendly web applications using React.js,
          Tailwind CSS, and JavaScript. I love turning ideas into interactive
          designs that make an impact.
        </p>
      </div>

      {/* Skills Section */}
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Skills</h2>
        <div style={styles.skills}>
          {["React", "JavaScript", "Tailwind", "HTML", "CSS", "Figma"].map(
            (skill) => (
              <span key={skill} style={styles.skillChip}>
                {skill}
              </span>
            )
          )}
        </div>
      </div>

      {/* Footer */}
      <footer style={styles.footer}>
        <p>Connect with me:</p>
        <div style={styles.socialLinks}>
          <a href="https://github.com/" target="_blank" rel="noreferrer">
            <Github style={styles.socialIcon} />
          </a>
          <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
            <Linkedin style={styles.socialIcon} />
          </a>
        </div>
        <p style={{ marginTop: "10px" }}>© 2025 Isha Bhatia. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;
