import io
import base64
import matplotlib
matplotlib.use("Agg")  # Use non-GUI backend for server rendering
import matplotlib.pyplot as plt

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from qiskit import QuantumCircuit
from qiskit.quantum_info import Statevector
from qiskit.visualization import plot_bloch_multivector
from qiskit_aer import AerSimulator

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

qc = QuantumCircuit(2)

class GateRequest(BaseModel):
    gate: str

def get_bloch_image(circuit: QuantumCircuit) -> str:
    # 1. Strip measurements so Statevector can read the pure quantum state
    clean_qc = circuit.remove_final_measurements(inplace=False)
    sv = Statevector.from_instruction(clean_qc)

    # 2. Generate Qiskit's multi-qubit Bloch sphere figure
    fig = plot_bloch_multivector(sv)

    # 3. Save figure to memory buffer and convert to Base64 string
    buf = io.BytesIO()
    fig.savefig(buf, format="png", bbox_inches="tight")
    plt.close(fig)  # Free memory
    buf.seek(0)
    img_base64 = base64.b64encode(buf.read()).decode("utf-8")
    return f"data:image/png;base64,{img_base64}"

@app.post("/gate")
def apply_gate(req: GateRequest):
    g = req.gate.upper()
    if g == "X":
        qc.x(0)
    elif g == "H":
        qc.h(0)
    elif g in ["CNOT", "CX"]:
        qc.cx(0, 1)

    return {
        "message": f"Applied {g} gate",
        "circuit": str(qc.draw(output="text")),
        "bloch_image": get_bloch_image(qc),
    }

@app.post("/clear")
def clear_circuit():
    qc.data.clear()
    qc.cregs.clear()
    return {
        "message": "Circuit cleared",
        "circuit": str(qc.draw(output="text")),
        "counts": {},
        "bloch_image": get_bloch_image(qc),
    }
