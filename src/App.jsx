import { useState } from "react";

import Home from "./pages/Home";
import Calculator from "./components/Calculator/Calculator";
import Weather from "./components/Weather/Weather";
import StudentAdmin from "./components/StudentAdmin/StudentAdmin";

function App() {
  const [currentPage, setCurrentPage] = useState("home");

  return (
    <>
      {/* HEADER NAV */}
      <header style={styles.header}>
        <div style={styles.nav}>
          <button onClick={() => setCurrentPage("home")}>Home</button>
          <button onClick={() => setCurrentPage("calculator")}>Calculator</button>
          <button onClick={() => setCurrentPage("weather")}>Weather</button>
          <button onClick={() => setCurrentPage("student")}>Student Admin</button>
        </div>
      </header>

      {/* PAGE CONTENT */}
      <main style={styles.page}>
        {currentPage === "home" && <Home />}
        {currentPage === "calculator" && <Calculator />}
        {currentPage === "weather" && <Weather />}
        {currentPage === "student" && <StudentAdmin />}
      </main>
    </>
  );
}

const styles = {
  header: {
    backgroundColor: "#1976d2",
    padding: "15px 0",
    width: "100%"
  },

  nav: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "15px",
    textAlign: "center",        // 👈 this fixes the “left-aligned feel”
    margin: "0 auto"
  },

  page: {
    display: "flex",
    justifyContent: "center",
    paddingTop: "20px"
  }
};

export default App;
