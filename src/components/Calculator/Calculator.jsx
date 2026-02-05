import { useState } from "react";

function Calculator() {
  const [expression, setExpression] = useState("");

  const handleClick = (value) => {
    setExpression(expression + value);
  };

  const clearDisplay = () => {
    setExpression("");
  };

  const calculateResult = () => {
    try {
      const result = eval(expression);
      setExpression(result.toString());
    } catch {
      setExpression("Error");
    }
  };

  return (
    <div className="container" style={styles.container}>
      <h2>Calculator</h2>

      <div style={styles.display}>
        {expression || "0"}
      </div>

      <div style={styles.buttons}>
        <button onClick={clearDisplay}>C</button>
        <button onClick={() => handleClick("/")}>÷</button>
        <button onClick={() => handleClick("*")}>×</button>
        <button onClick={() => handleClick("-")}>−</button>

        <button onClick={() => handleClick("7")}>7</button>
        <button onClick={() => handleClick("8")}>8</button>
        <button onClick={() => handleClick("9")}>9</button>
        <button onClick={() => handleClick("+")}>+</button>

        <button onClick={() => handleClick("4")}>4</button>
        <button onClick={() => handleClick("5")}>5</button>
        <button onClick={() => handleClick("6")}>6</button>
        <button onClick={calculateResult} style={styles.equal}>=</button>

        <button onClick={() => handleClick("1")}>1</button>
        <button onClick={() => handleClick("2")}>2</button>
        <button onClick={() => handleClick("3")}>3</button>
        <button onClick={() => handleClick("0")} style={styles.zero}>0</button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    width: "260px",
    margin: "20px auto",
    padding: "15px",
    border: "2px solid #333",
    borderRadius: "8px",
    textAlign: "center"
  },
  display: {
    height: "50px",
    marginBottom: "10px",
    padding: "10px",
    fontSize: "20px",
    border: "1px solid #999",
    textAlign: "right",
    overflowX: "auto"
  },
  buttons: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "8px"
  },
  equal: {
    gridRow: "span 2",
    backgroundColor: "#4CAF50",
    color: "white"
  },
  zero: {
    gridColumn: "span 2"
  }
};

export default Calculator;
