import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  // Placeholder data (Later, this will come from your MySQL database!)
  const assignments = [
    { id: "csc101-intro", title: "Python Basics: Variables & Loops" },
    { id: "csc101-arrays", title: "Data Structures: Lists" },
    { id: "csc101-functions", title: "Creating Functions" },
  ];

  return (
    <div
      style={{
        padding: "2rem",
        fontFamily: "sans-serif",
        maxWidth: "800px",
        margin: "0 auto",
      }}
    >
      <h2>Student Dashboard</h2>
      <p>Select an assignment to open the Virtual Programming Lab.</p>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          marginTop: "20px",
        }}
      >
        {assignments.map((assignment) => (
          <div
            key={assignment.id}
            style={{
              padding: "1rem",
              border: "1px solid #ccc",
              borderRadius: "5px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span style={{ fontWeight: "bold" }}>{assignment.title}</span>
            <button
              onClick={() => navigate(`/lab/${assignment.id}`)}
              style={{
                padding: "8px 16px",
                background: "#4CAF50",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Open Lab
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
