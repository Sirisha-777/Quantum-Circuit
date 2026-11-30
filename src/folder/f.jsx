// import "./f.css"
// function Fr (){

// //     function x(){ }
// //     function y() {}
// //     function Z () {}
// //     function H () {}
// //     function CX () {}
// return (

//          <div className="container">
//             <h1>Quantum Computing</h1>        
//             <h2>Logic Gates</h2>
//               <div className="horizontal-gates">
//                 <button>x gate</button><br />
//                  <button>Y gate</button><br />
//                  <button>Z gate</button><br />
//                  <button>H gate</button><br />
//                  <button>CNOT gate</button><br />
//                  <button>Measure All</button><br />
//                  <button>Reset</button>
//                  <button>Exit</button>
//        </div>
//      </div>    
// );
// }
// export default Fr ;

import "./f.css";
import { useState } from "react";

const API = "http://localhost:8000";

function Fr() {
  const [qubits, setQubits] = useState(2);
  const [status, setStatus] = useState("Apply a quantum gate");
  const [circuitText, setCircuitText] = useState("");
  const [counts, setCounts] = useState(null);
  const [histogramImg, setHistogramImg] = useState(null);
  const [blochsphereImg, setBlochSphereImg] = useState(null);
  // const [isExited, setIsExited] = useState(false);
  // const [blochsphere, setBlochSphere] = useState(null)

  const setupQubits = async () => {
    const res = await fetch(`${API}/setup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ n: Number(qubits) }),
    });
    const data = await res.json();
    setStatus(data.message);
    setCircuitText(data.circuit);
    setCounts(null);
    setHistogramImg(null);
  };

  const applyGate = async (gateName) => {
    const res = await fetch(`${API}/gate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ gate: gateName }),
    });
    const data = await res.json();
    setStatus(data.message);
    setCircuitText(data.circuit);
  };

  const runSimulation = async () => {
    const res = await fetch(`${API}/run`, { method: "POST" });
    const data = await res.json();
    setCounts(data.counts);
    setCircuitText(data.circuit);
    setHistogramImg(data.histogram);
  };

  const clearAll = async () => {
    const res = await fetch(`${API}/clear`, { method: "POST" });
    const data = await res.json();
    setStatus(data.message);
    setCircuitText(data.circuit);
    setCounts(null);
    setHistogramImg(null);
  };

  const handleExit = async () => {
    await clearAll();
    setIsExited(true);
  };
  if (isExited){
    return (
      <div className="container">
        <h2>Session Ended</h2>
        <button onClick={() => setIsExited(false)}>Restart Simulator</button>
      </div>
    ); 
  }

  return (
    <div className="container">
      <h1>Quantum Computing</h1>

      {/* Qubit Count Input */}
      <div style={{ marginBottom: "15px" }}>
        <label>Number of Qubits: </label>
        <input
          type="number"
          min="1"
          max="5"
          value={qubits}
          onChange={(e) => setQubits(e.target.value)}
          style={{ width: "50px", marginRight: "8px" }}
        />
        <button onClick={setupQubits}>Set Qubits</button>
      </div>

      <h2>Logic Gates</h2>
      <div className="horizontal-gates">
        <button onClick={() => applyGate("X")}>X gate</button>
        <button onClick={() => applyGate("Y")}>Y gate</button>
        <button onClick={() => applyGate("Z")}>Z gate</button>
        <button onClick={() => applyGate("H")}>H gate</button>
        <button onClick={() => applyGate("CNOT")}>CNOT gate</button>
        {/* <button onClick={() => applyGate("Measure")}>Measure</button> */}
       
      </div>

      {/* Run & Clear Controls */}
      <div className="horizontal-gates" style={{ marginTop: "15px" }}>
        <button onClick={runSimulation} style={{ backgroundColor: "orange" }}>
          Run Circuit
        </button>
        <button onClick={clearAll}>Clear Circuit</button>
        <button onClick={handleExit} style={{backgroundColor:"red"}}>Exit App</button>
        {/* <button onClick ="window.location.href='/goodbye'">Exit</button> */}
        {/* <button onClick={Exit}>Exit</button> */}
      </div>

      <p><strong>Status:</strong> {status}</p>

      {/* Live ASCII Circuit Diagram */}
      {circuitText && (
        <pre style={{ display: "inline-block", textAlign: "left", background: "#f4f4f4", padding: "10px" }}>
          {circuitText}
        </pre>
      )}

      {/* Measurement Results & Histogram */}
      {counts && (
        <div>
          <h3>Measurement Counts (1000 shots)</h3>
          <p>{JSON.stringify(counts)}</p>
        </div>
      )}
      {histogramImg && (
        <img src={histogramImg} alt="Quantum Measurement Histogram" style={{ maxWidth: "450px", marginTop: "10px" }} />
      )}
      {blochsphereImg && (
        <img src={blochsphereImg} alt="Quantum Measurement BlochSphere" style={{}}/>
      )}
    </div>
  );
}

export default Fr;



