
#                                         #BLOCHSPHERE

# from fastapi import FastAPI
# from fastapi.middleware.cors import CORSMiddleware

# import tkinter as tk
# from matplotlib.backends.backend_tkagg import FigureCanvasTkAgg
# import matplotlib.pyplot as plt
# from qiskit import QuantumCircuit, transpile
# from qiskit.quantum_info import Statevector
# from qiskit_aer import AerSimulator
# from qiskit.visualization import plot_bloch_multivector

# app= FastAPI()

# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["*"],
#     allow_methods=["*"],
#     allow_headers=["*"],
# )

# n = int(input("Enter number of qubits: "))

# # Create a quantum circuit
# #@app.get("/simulate")
# qc = QuantumCircuit(n, n)
# is_measured = False
# bloch_canvas = None

# # Create window
# root = tk.Tk()
# root.title("Educational Game Using Quantum Concepts")
# root.geometry("950x680")

# heading = tk.Label(root, text="Quantum Gate Simulator", font=("Arial", 20, "bold"))
# heading.pack(pady=10)

# # Split the window into left (controls) and right (Bloch Sphere)
# main_frame = tk.Frame(root)
# main_frame.pack(fill=tk.BOTH, expand=True, padx=10, pady=5)

# left_frame = tk.Frame(main_frame)
# left_frame.pack(side=tk.LEFT, fill=tk.BOTH, expand=True)

# right_frame = tk.Frame(main_frame)
# right_frame.pack(side=tk.LEFT, fill=tk.BOTH, expand=True)

# # Display output inside left_frame
# output = tk.Label(left_frame, text="Apply quantum gate", font=("Courier", 11))
# output.pack(pady=10)

# # Function to draw or update the 3D Bloch Sphere
# def update_bloch():
#     global bloch_canvas
#     if bloch_canvas is not None:
#         bloch_canvas.get_tk_widget().destroy()

#     # Strip measurements temporarily so Statevector can be computed
#     qc_no_meas = qc.remove_final_measurements(inplace=False)
#     state = Statevector.from_instruction(qc_no_meas)

#     # Create Qiskit 3D Bloch Sphere figure and embed it in right_frame
#     fig = plot_bloch_multivector(state)
#     fig.set_size_inches(4.5, 4.5)

#     bloch_canvas = FigureCanvasTkAgg(fig, master=right_frame)
#     bloch_canvas.draw()
#     bloch_canvas.get_tk_widget().pack(fill=tk.BOTH, expand=True)
#     plt.close(fig)

# # Gate functions
# def apply_x():
#     if not is_measured:
#         qc.x(0)
#         output.config(text="X gate applied to qubit 0")
#         update_bloch()

# def apply_h():
#     if not is_measured:
#         qc.h(0)
#         output.config(text="H gate applied to qubit 0")
#         update_bloch()

# def apply_y():
#     if not is_measured:
#         qc.y(0)
#         output.config(text="Y gate applied to qubit 0")
#         update_bloch()

# def apply_z():
#     if not is_measured:
#         qc.z(0)
#         output.config(text="Z gate applied to qubit 0")
#         update_bloch()

# def apply_cx():
#     if n < 2:
#         output.config(text="Error: CX gate needs at least 2 qubits")
#         return
#     if not is_measured:
#         qc.cx(0, 1)
#         output.config(text="CX gate applied to qubits 0 and 1")
#         update_bloch()

# # Function to add measurement of all qubits
# def apply_measure():
#     global is_measured
#     if not is_measured:
#         qc.measure(list(range(n)), list(range(n)))
#         is_measured = True
#         output.config(text="Measurement added to all qubits")

# # Function to run circuit
# def run_circuit():
#     if not is_measured:
#         apply_measure()

#     simulator = AerSimulator()
#     compiled_qc = transpile(qc, simulator)
#     job = simulator.run(compiled_qc, shots=1000)
#     counts = job.result().get_counts()

#     probabilities_lines = "\n".join(
#         [f"State |{bitstring}>: {count} shots ({count/1000:.2f})" for bitstring, count in sorted(counts.items())]
#     )

#     result = f"Quantum Circuit:\n{qc.draw()}\n\nMeasurement Results (1000 shots):\n{probabilities_lines}"
#     output.config(text=result)
#     update_bloch()

# # Clear the measure, circuit, and reset Bloch sphere
# def clear_circuit():
#     global qc, is_measured
#     qc = QuantumCircuit(n, n)
#     is_measured = False
#     output.config(text="Circuit cleared. Apply a quantum gate")
#     update_bloch()

# # Exit the application
# def exit_app():
#     plt.close("all")
#     root.quit()
#     root.destroy()

# # Gate buttons
# tk.Label(left_frame, text="Select quantum gate", font=("Arial", 14)).pack()
# tk.Button(left_frame, text="X Gate", width=15,bg="lightpink",command=apply_x).pack(pady=4)
# tk.Button(left_frame, text="H Gate", width=15,bg="pink", command=apply_h).pack(pady=4)
# tk.Button(left_frame, text="Y Gate", width=15,bg="lightpink", command=apply_y).pack(pady=4)
# tk.Button(left_frame, text="Z Gate", width=15,bg="lightpink", command=apply_z).pack(pady=4)
# tk.Button(left_frame, text="CX Gate", width=15,bg="lightpink", command=apply_cx).pack(pady=4)

# # Measure, run, clear, and exit buttons
# tk.Button(left_frame, text="Measure All", width=15, bg="lightgreen", command=apply_measure).pack(pady=6)
# tk.Button(left_frame, text="Run Circuit", width=15, bg="orange", command=run_circuit).pack(pady=6)
# tk.Button(left_frame, text="Clear Circuit", width=15, bg="gray", fg="white", command=clear_circuit).pack(pady=6)
# tk.Button(left_frame, text="Exit", width=15, bg="red", fg="white", command=exit_app).pack(pady=6)

# # Show initial |0> Bloch sphere when the app starts
# update_bloch()

# root.protocol("WM_DELETE_WINDOW", exit_app)
# root.mainloop()


import io
import base64
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

# import numpy as np
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from qiskit import QuantumCircuit
from qiskit.quantum_info import Statevector
from qiskit.visualization import plot_bloch_multivector, plot_histogram
from qiskit_aer import AerSimulator

app=FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

simulator = AerSimulator()
qc=QuantumCircuit(2)
# is_measured = False

class GateRequest(BaseModel):
    gate: str
    qubit: int = 0

def fig_to_base64(fig) -> str:
    buf = io.BytesIO()
    fig.savefig(buf, format="png", bbox_inches="tight")
    plt.close(fig)
    buf.seek(0)
    img_base64 = base64.b64encode(buf.read()).decode("utf-8")
    return f"data:image/png;base64,{img_base64}"

def get_bloch_image(circuit: QuantumCircuit) -> str:
    clean_qc = circuit.remove_final_measurements(inplace=False)
    sv = Statevector.from_instruction(clean_qc)
    fig = plot_bloch_multivector(sv)
    return fig_to_base64(fig)

def get_histogram_img(counts: dict) -> str:
    fig = plot_histogram(counts, title="Measurement Probabilities")
    return fig_to_base64(fig)

def strip_measurements(circuit: QuantumCircuit) -> QuantumCircuit: 
    """Remove existing measurements so new gates dont become mid-circuit operations."""
    if any(inst.operation.name == "measure" for inst in circuit.data):
        clean_qc = circuit.remove_final_measurements(inplace=False)
        clean_qc.cregs.clear()
        return clean_qc
    return circuit

@app.post("/gate")
async def apply_gate(req: GateRequest):
    global qc
    g = req.gate.upper()
    q = req.qubit 

    if q not in (0, 1):
        raise HTTPException(status_code=400, detail='Qubit index must be 0 or 1')

    if g == "RESET":
        qc = QuantumCircuit(2)
        msg = "circuit reset"
    else:
        qc = strip_measurements(qc)
        if g == "X":
            qc.x(q)
            msg = f"Applied X gate on q{q}"
        elif g == "H":
             qc.h(q)
             msg = f"Applied H gate on q{q}"
        elif g in ["CNOT", "CX"]:
            target = 1 if q == 0 else 0
            qc.cx(q, target)
            msg = f"Applied CNOT gate (q{q} -> q{target})"
        else:
             raise HTTPException(status_code=400, detail=f"Unknown gate: {g}")
    return{
        "message": msg,
        "circuit": str(qc.draw(output="text")),
        "counts": {},
        "bloch_image": get_bloch_image(qc),
    }

@app.post("/measure")
async def measure_circuit():
    if not any(inst.operation.name == "measure" for inst in qc.data):
        qc.measure_all()
    return{
        "message": "Added measurement to all qubits",
        "circuit": str(qc.draw(output="text")),
        # "bloch_image": get_bloch_image(qc),
    }

@app.post("/run")
async def run_circuit():
    run_qc = qc.copy()
    if not any(inst.operation.name == "measure" for inst in qc.data):
        run_qc.measure_all()

    result = simulator.run(run_qc, shots=1000).result()
    counts = result.get_counts(run_qc)
  
#return JSON data to react
    return {
        "message": "Simulation compleate (1000 shots)",
        "circuit": str(qc.draw(output="text")),
        "counts": counts,
        "histogram_image": get_histogram_img(counts),
        # "bloch_image": get_bloch_image(qc),
    }

@app.post("/clear")
async def clear_circuit():
    global qc
    qc = QuantumCircuit(2)
    # qc.cregs.clear()
    return{
        "message": "circuit cleared",
        "circuit": str(qc.draw(output="text")),
        "counts": {},
        "bloch_image": get_bloch_image(qc),

    }
@app.post("/exit")
async def exit():
    global qc
    qc = QuantumCircuit(2)
    # qc.data.clear()
    # qc.cregs.clear()
    return {
        "message": "Session exited and circuit cleared",
        "circuit": "Session closed.click clear to start a new circuit.",
        "counts": {},
        "bloch_image": None,  # get_bloch_image(qc),
    }



