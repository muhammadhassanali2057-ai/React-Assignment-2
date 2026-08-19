import "./App.css";
import StudentCard from "./components/StudentCard";

function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>React Assignment</h1>
        <p>React Concepts & Practical Implementation</p>
      </header>

      <main className="container">
        <h2>Student Details</h2>

        <div className="students-grid">
          <StudentCard
            name="Muhammad Hassan Ali"
            course="React JS"
            isActive={true}
            hasCertificate={true}
          />

          <StudentCard
            name="Ahmed Khan"
            course="JavaScript"
            isActive={false}
            hasCertificate={false}
          />

          <StudentCard
            name="Ali Raza"
            course="HTML & CSS"
            isActive={true}
            hasCertificate={false}
          />
        </div>
      </main>

      <footer>
        <p>React Assignment</p>
      </footer>
    </div>
  );
}

export default App;