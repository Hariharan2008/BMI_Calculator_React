import { BrowserRouter, Routes, Route, Link, useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import "./App.css";

function Home() {
  return (
    <div className="container">
      <div className="card">
        <h1>BMI Calculator</h1>
        <p>Calculate your Body Mass Index easily.</p>

        <Link to="/bmi">
          <button>Start Calculator</button>
        </Link>
      </div>
    </div>
  );
}

function BMI() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const calculateBMI = (e) => {
    e.preventDefault();

    if (!height || !weight || height <= 0 || weight <= 0) {
      setError("Please enter valid height and weight.");
      return;
    }

    setError("");

    navigate(`/result?height=${height}&weight=${weight}`);
  };

  return (
    <div className="container">
      <div className="card">
        <h1>BMI Calculator</h1>

        <form onSubmit={calculateBMI}>
          <label>Height (cm)</label>
          <input
            type="number"
            placeholder="Enter height"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
          />

          <label>Weight (kg)</label>
          <input
            type="number"
            placeholder="Enter weight"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
          />

          {error && <p className="error">{error}</p>}

          <button type="submit">Calculate BMI</button>
        </form>
      </div>
    </div>
  );
}

function Result() {
  const location = useLocation();

  const params = new URLSearchParams(location.search);

  const height = parseFloat(params.get("height"));
  const weight = parseFloat(params.get("weight"));

  const heightInMeters = height / 100;
  const bmi = weight / (heightInMeters * heightInMeters);

  let category = "";

  if (bmi < 18.5) {
    category = "Underweight";
  } else if (bmi < 25) {
    category = "Normal";
  } else if (bmi < 30) {
    category = "Overweight";
  } else {
    category = "Obese";
  }

  return (
    <div className="container">
      <div className="card">
        <h1>BMI Result</h1>

        <div className="result">
          <h2>{bmi.toFixed(2)}</h2>
          <p>Your BMI Category:</p>
          <h3>{category}</h3>
        </div>

        <Link to="/bmi">
          <button>Calculate Again</button>
        </Link>

        <br />

        <Link to="/">
          <button className="secondary">Home</button>
        </Link>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/bmi" element={<BMI />} />
        <Route path="/result" element={<Result />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;