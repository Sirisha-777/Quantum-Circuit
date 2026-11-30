import './f.css'
import React, { useState } from 'react'

const API = 'http://localhost:8000'

function Logic() {
    const [status, setStatus] = useState('click or drag a gate to start')
    const [circuitText, setCircuitText] = useState('Empty circuit')
    const [selectedQubit, setSelectedQubit] = useState(0)
    const [counts, setCounts] = useState({})
    const [isExited, setIsExited] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [blochImage, setBlochImage] = useState(null)
    const [histogramImage, setHistogramImage] = useState(null)

    const applyGate = async (gateName, targetQubit = selectedQubit) => {
        setIsLoading(true)
        try {
            const res = await fetch(`${API}/gate`, {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({ gate: gateName, qubit: targetQubit }),
            })
            const data = await res.json()
            if (!res.ok) {
                setStatus(data.detail || 'Error applying gate')
                return
            }
            setStatus(data.message)
            setCircuitText(data.circuit)
            setCounts({})
            setHistogramImage(null)
            if (data.bloch_image) {
                setBlochImage(data.bloch_image)
            }
        } catch (err) {
            setStatus('Error connecting to backend')
        } finally {
            setIsLoading(false)
        }
    }

    const handleDragStart = (e, gateName) => {
        e.dataTransfer.setData('gate', gateName)
    }

    const handleDragOver = (e) => {
        e.preventDefault()
    }

    const handleDrop = (e, targetQubit) => {
        e.preventDefault()
        if (isExited || isLoading) return

        const gateName = e.dataTransfer.getData('gate')
        if (gateName) {
            setSelectedQubit(targetQubit)
            applyGate(gateName, targetQubit)
        }
    }

    const handleMeasure = async () => {
        setIsLoading(true)
        try {
            const res = await fetch(`${API}/measure`, {method: 'POST'})
            const data = await res.json()
            setStatus(data.message)
            setCircuitText(data.circuit)  
        } catch(err) {
            setStatus('Error measuring circuit')
        } finally {
            setIsLoading(false)
        }
    }
       
    const handleRun = async () => {
        setIsLoading(true)
        try {
            const res = await fetch(`${API}/run`, {method: 'POST'})
            const data = await res.json()
            setStatus(data.message)
            setCircuitText(data.circuit)
            setCounts(data.counts || {})
            if (data.histogram_image) {
                setHistogramImage(data.histogram_image)
            } 
        } catch (err) {
            setStatus('Error running circuit')
        }  finally {
             setIsLoading(false)
        }
    }

    const handleClear = async () => {
        setIsLoading(true)
        try {
            const res = await fetch(`${API}/clear`, {method: 'POST'})
            const data = await res.json()
            setStatus(data.message)
            setCircuitText(data.circuit)
            setCounts({})
            setBlochImage(data.bloch_image || null)
            setHistogramImage(null)
            setIsExited(false)
        } catch (err) {
            setStatus('Error clearing circuit')
        } finally {
            setIsLoading(false)
        }
    }

    const handleExit = async () => {
        setIsLoading(true)
        try { 
            //window.location.replace('https://google.com')
            const res = await fetch(`${API}/exit`, {method: 'POST'})
            const data = await res.json()
            setStatus(data.message)
            setCircuitText(data.circuit)
            setCounts(data.counts || {})
            setBlochImage(null)
            setHistogramImage(null)
            setIsExited(true)
        } catch (err) {
            setStatus('Error exiting')
        } finally {
            setIsLoading(false)
        }
    }

    // const buttonGroupStyle = {
    //     display: 'flex',
    //     flexDirection: 'column',
    //     gap: '25px',
    //     padding: '20px',
    //     width: 'auto',
    //     fontStyle: 'italic',

    const rowStyle = {
        display: 'flex',
        flexWrap: 'wrap',
        gap: '12px',
        marginBottom: '16px',
        borderRadius: 'none',
    }

    const dropZoneStyle = {
        border: '2px dashed #64748b',
        borderRadius: '8px',
        padding: '14px 18px',
        marginBottom: '10px',
        backgroundColor: '#f8fafc',
        cursor: 'copy',
    }
// function VerticalButtons(){
// }
return(
    <div style={{padding: '24px', fontFamily: 'sans-serif', maxWidth: '900px' }}>
        <h1 >Quantum logic Gates</h1>
        <p>
            <strong>Status:</strong> {status}
        </p>

        <div style={{ marginBottom: '16px' }}>
            <strong>Target Qubit: </strong>
            <label style={{ marginRight: '12px' }}>
                <input 
                    type='radio' value={0} checked={selectedQubit === 0}
                    onChange={() => setSelectedQubit(0)} disabled={isExited || isLoading}
                />
                q0
            </label>
            <label>
                <input type='radio' value={1} checked={selectedQubit === 1}
                    onChange={() => setSelectedQubit(1)} disabled={isExited || isLoading}
                />
                q1
            </label>
        </div>

        <div style={rowStyle}>
            <button 
                draggable={!isExited && !isLoading} onDragStart={(e) => handleDragStart(e, 'X')}
                 onClick={()=> applyGate('X')} disabled={isExited || isLoading} style={{ cursor: 'grab'}}>X Gate (q{selectedQubit})</button>
            <button 
                draggable={!isExited && !isLoading} onDragStart={(e) => handleDragStart(e, 'H')}
                onClick={()=> applyGate('H')} disabled={isExited || isLoading} style={{ cursor: 'grab'}}>H Gate (q{selectedQubit})</button>
            <button 
                draggable={!isExited && !isLoading} onDragStart={(e) => handleDragStart(e, 'CNOT')}
                onClick={()=> applyGate('CNOT')} disabled={isExited || isLoading} style={{ cursor: 'grab'}}>
                CNOT Gate (q{selectedQubit}  q{selectedQubit === 0 ? 1 : 0})</button>
            <button
                 draggable={!isExited && !isLoading} onDragStart={(e) => handleDragStart(e, 'RESET')}
                 onClick={()=> applyGate('RESET')} disabled={isExited || isLoading} style={{ cursor: 'grab' }} >Reset</button>
        </div> 
       
        <div style={rowStyle}>
            <button onClick={handleMeasure} disabled={isExited || isLoading}>Measure</button>
            <button onClick={handleRun} disabled={isExited || isLoading}>Run Circuit</button>
            <button onClick={handleClear} disabled={isLoading}>Clear</button>
            <button onClick={handleExit} disabled={isLoading}>Exit</button>
        </div> 

        <div style={{ margin: '20px 0' }}>
            <h3>Drag & Drop Gates onto Qubit Wires:</h3>
            <div 
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, 0)}
                style={dropZoneStyle}
            >
                <strong>q0 Wire:</strong> Drop a gate here to apply to Qubit 0
            </div>
            <div
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e,1)}
                style={dropZoneStyle} 
            >
                <strong>q1 Wire:</strong> Drop a gate here to apply to qubit 1
            </div>
        </div>

        <h2>Circuit Diagram:</h2>
        <pre style={{ background: 'lightgray', padding: '12px', borderRadius: '6px', overflowX: 'auto' }}>
            {circuitText}
        </pre>

        {/* <h2>Measurement Outcomes</h2> */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px', marginTop: '20px' }}>
            {blochImage && (
                <div>
                    <h3>Bloch Sphere Visualization:</h3>
                    <img src={blochImage} alt='Bloch Sphere' style={{ maxWidth: '450px', border: '1px solid #ddd', borderRadius: '8px'}} />
                </div>
            )}

            {histogramImage && (
                <div>
                    <h3>Measurement Histogram:</h3>
                    <img src={histogramImage} alt='Measurement Histogram' style={{ maxWidth: '450px', border: '1px solid lightgray', borderRadius: '8px' }} />
                </div>
            )}
        </div>
        
        {counts && Object.keys(counts).length > 0 && (
            <div style={{ marginTop: '20px' }}>
                <h3>Simulation Results (1000 Shots):</h3>
                <ul>
                    {Object.entries(counts).map(([state, count]) => (
                        <li key={state}>
                            State <strong>|{state}&gt;</strong>: {count} ({(count /10).toFixed(1)}%)
                        </li>
                    ))}
                </ul>
            </div>
         )}
    </div>
    )
}

export default Logic
