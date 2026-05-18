import { useState } from "react";
import usePopulationData from "./hooks/usePopulationData";
import LineChartComp from "./components/LineChartComp";
import PieChartComp from "./components/PieChartComp";
import "./App.css";

const YEARS = [2012, 2013, 2014, 2015, 2016];

const App = () => {
  const [startYear, setStartYear] = useState(2012);
  const [endYear, setEndYear] = useState(2016);
  const { data, loading, error } = usePopulationData(startYear, endYear);

  return (
    <div className="container">
      <h1>US Population Chart</h1>

      <div className="filter">
        <label>
          From:
          <select value={startYear} onChange={(e) => setStartYear(+e.target.value)}>  //membuat select untuk memilih tahun awal
            {YEARS.map((y) => <option key={y}>{y}</option>)}
          </select>
        </label>
        <label>
          To:
          <select value={endYear} onChange={(e) => setEndYear(+e.target.value)}>   //membuat select untuk memilih tahun akhir
            {YEARS.map((y) => <option key={y}>{y}</option>)}
          </select>
        </label>
      </div>

      {loading && <p className="loading">⏳ Loading data...</p>}
      {error && <p className="error">{error}</p>}

      {!loading && !error && (
        <div className="chart-grid">
          <div className="chart-box">
            <h2> Line Chart</h2>
            <LineChartComp data={data} />
          </div>
          <div className="chart-box">
            <h2> Pie Chart</h2>
            <PieChartComp data={data} />
          </div>
        </div>
      )}
    </div>
  );
};

export default App;