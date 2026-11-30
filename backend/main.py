import io
import base64
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from qiskit import QuantumCircuit, transpile
from qiskit_aer import AerSimulator
from qiskit.visualization import plot_histogram,plot_bloch_multivector

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

state = {
    "n": 2,
    "qc": QuantumCircuit(2, 2),
    "is_measured": False,
}

class QubitSetup(BaseModel):
    n: int

class GateRequest(BaseModel):
    gate: str

class CircuitRequest(BaseModel):
    gates: list[str]    

@app.post("/setup")
async def setup_circuit(data: QubitSetup):
    n = max(1, min(data.n, 5))
    state["n"] = n
    state["qc"] = QuantumCircuit(n, n)
    state["is_measured"] = False
    return {
        "message": f"Created circuit with {n} qubits",
        "circuit": str(state["qc"].draw(output="text")),
    }

@app.post("/gate")
async def apply_gate(data: GateRequest):
    qc = state["qc"]
    n = state["n"]

    if state["is_measured"]:
        return {
            "message": "Already measured! Clear circuit to add more gates.",
            "circuit": str(qc.draw(output="text")),
        }

    if data.gate == "X":
        qc.x(0)
    elif data.gate == "Y":
        qc.y(0)
    elif data.gate == "Z":
        qc.z(0)
    elif data.gate == "H":
        qc.h(0)
    elif data.gate == "CNOT" and n >= 2:
        qc.cx(0, 1)
    elif data.gate == "Measure":
        qc.measure(list(range(n)), list(range(n)))
        state["is_measured"] = True

    return {
        "message": f"{data.gate} applied",
        "circuit": str(qc.draw(output="text")),
    }

@app.post("/run")
async def run_circuit():
    qc = state["qc"]
    n = state["n"]

    if not state["is_measured"]:
        qc.measure(list(range(n)), list(range(n)))
        state["is_measured"] = True

    simulator = AerSimulator()
    compiled_qc = transpile(qc, simulator)
    job = simulator.run(compiled_qc, shots=1000)
    counts = job.result().get_counts()

    fig = plot_histogram(counts, title="Measurement Counts (1000 shots)")
    buf = io.BytesIO()
    fig.savefig(buf, format="png", bbox_inches="tight")
    plt.close(fig)
    img_base64 = base64.b64encode(buf.getvalue()).decode("utf-8")

    return {
        "counts": counts,
        "circuit": str(qc.draw(output="text")),
        "histogram": f"data:image/png;base64,{img_base64}",
    }

@app.post("/bloch-state")
async def get_bloch_coordinates(state: np.ndarray) -> dict:
    alpha,beta=state[0],state[1]
    overlap = np.conj(alpha)*beta

    X=float(2*np.real(overlap))
    Y=float(2*np.imag(overlap))
    Z=float(np.abs(alpha)**2 - np.abs(beta)**2)
    return{
        "X": round(X,6),
        "Y": round(Y,6),
        "Z": round(Z,6),
        "probabilities":{
            "0":round(float(np.abs(alpha)**2),6),
            "1":round(float(np.abs(beta)**2),6),
        }
    }

@app.post("/simulate-bloch")
async def simulate_bloch(req: CircuitRequest):
    state = np.array([1.0+0j, 0.0+0j])

    for gate_name in req.gates:
        if gate_name in GATES:
            state = apply_gate(state, GATES[gate_name])

    coords = state_to_bloch(state[0], state[1])
    return {"coordinates": coords}        

@app.post("/clear")
async def clear_circuit():
    n = state["n"]
    state["qc"] = QuantumCircuit(n, n)
    state["is_measured"] = False
    return {
        "message": "Circuit cleared",
        "circuit": str(state["qc"].draw(output="text")),
    }
