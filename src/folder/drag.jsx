// import { useState } from "react"

// function Drag () {
//     const [result, setResult] = useState('Drop here')

//     function handleDragStart (e, itemName) {
//         e.dataTransfer.setData('item', itemName)
//     }
//     function handleDragOver (e) {
//         e.preventDefault()
//     }
//     function handleDrop (e) {
//         e.preventDefault()
//         const droppedItem = e.dataTransfer.getData('item')
//         setResult(`You dropped: ${droppedItem}`)
//     }
//     return (
//         <div style={{ padding: '20px' }}>
//             <button 
//                 draggable
//                 onDragOver={(e) => handleDragStart(e, 'X Gate')}
//                 >
//                     Drag Me
//             </button>
//             <div 
//                 onDragOver={handleDragOver}
//                 onDrop={handleDrop}
//                 style={{
//                     marginTop: '20px',
//                     width: '200px',
//                     height: '80px',
//                     border: '2px dashed gray',
//                     display: 'flex',
//                     alignItems: 'center',
//                     justifyContent: 'center',
//                 }}
//                 >
//                 {result}
//             </div>

//         </div>
//     )
// }
// export default Drag


import { useState } from "react"

function Drag() {
    // 1. List of available gates (add more here anytime)
    const gates = ["X Gate", "H Gate", "Z Gate", "CNOT Gate"]

    // 2. Store all dropped gates in an array
    const [droppedGates, setDroppedGates] = useState([])

    function handleDragStart(e, itemName) {
        e.dataTransfer.setData('item', itemName)
    }

    function handleDragOver(e) {
        e.preventDefault()
    }

    function handleDrop(e) {
        e.preventDefault()
        const droppedItem = e.dataTransfer.getData('item')
        if (droppedItem) {
            setDroppedGates((prev) => [...prev, droppedItem]) // Append new gate
        }
    }

    return (
        <div style={{ padding: '20px' }}>
            {/* Render all gate buttons dynamically */}
            <div style={{ display: 'flex', gap: '10px' }}>
                {gates.map((gate) => (
                    <button
                        key={gate}
                        draggable
                        onDragStart={(e) => handleDragStart(e, gate)}
                        style={{ padding: '8px 14px', cursor: 'grab' }}
                    >
                        {gate}
                    </button>
                ))}
            </div>

            {/* Drop Box */}
            <div
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                style={{
                    marginTop: '20px',
                    minHeight: '80px',
                    width: '350px',
                    padding: '12px',
                    border: '2px dashed gray',
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '8px',
                    alignItems: 'center',
                }}
            >
                {droppedGates.length === 0 ? (
                    <span>Drop gates here</span>
                ) : (
                    droppedGates.map((gate, index) => (
                        <span
                            key={index}
                            style={{
                                padding: '6px 10px',
                                background: '#e2e8f0',
                                borderRadius: '4px',
                                fontWeight: 'bold',
                            }}
                        >
                            {gate}
                        </span>
                    ))
                )}
            </div>

            {/* Optional Clear Button */}
            {droppedGates.length > 0 && (
                <button
                    onClick={() => setDroppedGates([])}
                    style={{ marginTop: '10px' }}
                >
                    Clear Gates
                </button>
            )}
        </div>
    )
}

export default Drag
