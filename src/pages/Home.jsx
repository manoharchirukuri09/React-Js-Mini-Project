function Home({ setCurrentPage }) {
  return (
    <div>
      <h2>Select a Project</h2>

      <button onClick={() => setCurrentPage("calculator")}>
        Calculator
      </button>

      <br /><br />

      <button onClick={() => setCurrentPage("weather")}>
        Weather Forecast
      </button>

      <br /><br />

      <button onClick={() => setCurrentPage("student")}>
        Student Administration
      </button>
    </div>
  );
}

export default Home;
