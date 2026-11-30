// import React from 'react'

// function Exit(){
//     const handleCloseWindow = () => {
//         window.close()
//     }
//     return ( <button onClick={handleCloseWindow}>Exit</button>)
// }
// export default Exit

// function Exit (){
//     const handleClick=()=>{
//         window.location.replace('https://google.com')
//     }
//     return(
//         <button onClick={handleClick}>Exit</button>
//     )
// }
// export default Exit


// import React, {useState} from "react";
// // 1. Add state inside App()

// function Exit(){
//     const [blochImage, setBlochImage] = useState(null);
//     return(
// // 2. Inside applyGate and handleClear, after `const data = await res.json();`:
//     if (data.bloch_image) {
//         setBlochImage(data.bloch_image);
//     }

// // 3. Inside your JSX return (below the Circuit Diagram):
// {blochImage && (
//   <div style={{ marginTop: "20px" }}>
//     <h3>Bloch Sphere Visualization:</h3>
//     <img src={blochImage} alt="Bloch Sphere" style={{ maxWidth: "450px", border: "1px solid #ddd", borderRadius: "8px" }} />
//   </div>)})
// }

// export default Exit




// import { useState, useEffect, useRef } from 'react';

// function Exit(){
//     const [isOpen, setIsOpen] = useState(false);
//     const dropdownRef = useRef(null);
//     useEffect(() => {
//         const handleClickOutside = (event) => {
//             if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//                 setIsOpen(false)
//             }
//         };
//         document.addEventListener('mousedown', handleClickOutside)
//         return () => document.removeEventListener('mousedown', handleClickOutside)
//     }, []);
//     const menuStyle = {
//         position: 'absolute',
//         top: '100px',
//     };
//     const itemStyle = {
//         display: 'block',
//         padding: '8px 12px',
//         textDecoration: 'none',
//     }
//     return (
//         <div>
//             <button onClick={() => setIsOpen(!isOpen)}>
//                 Options {isOpen ? '▲' : '▼'}
//             </button>
//             {isOpen && (
//                 <div style={menuStyle}>
//                     <a href="#x gate" style={itemStyle}>X gate</a>
//                     <a href="#h gate" style={itemStyle}>H gate</a>
//                     <a href="#cx gate" style={itemStyle}>CX gate</a>
//                 </div>/
//             )}
//         </div>
//     );
// }
// export default Exit;





// import React, { useState } from 'react';

// function Exit(){
//     const [droppedText, setDroppedText] = useState('Drop the button here');

//     return(
//         <div style={{ padding: '20px' }}>
//             {/* 1. Draggable Button */}
//             <button 
//                 draggable 
//                 onDragStart={(e) => e.dataTransfer.setData('text', 'H Gate')}
//                 style={{ padding: '10px 20px', cursor: 'grab', marginBottom: '20px'}}
//             >
//                 Drag Me
//             </button>
//             <div 
//                 onDragOver={(e) => e.preventDefault()}
//                 onDrop={(e) => {
//                     const data = e.dataTransfer.getData('text');
//                     setDroppedText(`Dropped: ${data}`);
//                 }}
//                 style={{
//                     width: '250px',
//                     height: '100px',
//                     border: '2px dashed black',
//                     display: 'flex',
//                     alignItems: 'center',
//                     justifyContent: 'center',
//                 }}
//             >
//                 {droppedText}
//             </div>
//         </div>
//     )
// }
// export default Exit;


import { useState } from 'react';

function Dragg () {
    const [droppedText, setDroppedText] = useState('Drop the button ')
    const [items, setItem] = useState([{id:1, text: 'X Gate'},
        {id: 2, text: 'H Gate'},
        {id: 3, text: 'CX Gate'},
        // {id: 4, text: 'droppedText'}
    ])
    const handleDelete = (idToDelete) => {
        const updatedItems = items.filter((item) => item.id !== idToDelete)
        setItems(updatedItems)
    }
    // const [gates] = useState('x Gate', 'H Gate', 'CX Gate')
    return(
        <div>
            <div style={{display: 'flex', gap: '50px', justifyContent: 'center'}}>
                 <button 
                draggable
                onDragStart={(e) => e.dataTransfer.setData('text', 'X Gate')}
                style={{ padding: '10px 20px', cursor: 'grab', marginBottom: '100px', borderRadius: '8px', backgroundColor: 'lightgreen'}}
            >
               X Gate
            </button>
            <button draggable
                onDragStart={(e) => e.dataTransfer.setData('text', 'H Gate')}
                style={{ padding: '10px 20px', cursor: 'grab', marginBottom : '100px', borderRadius: '8px',backgroundColor: 'lightblue' }}
             >
                H Gate
            </button>
            <button draggable
                onDragStart={(e) => e.dataTransfer.setData('text', 'CX Gate')}
                style={{ padding: '10px 20px',cursor: 'grab', marginBottom: '100px',borderRadius: '8px', backgroundColor: 'lightpink'}}
            >
                CX Gate
            </button>
            </div>
           
            <div
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                    const data = e.dataTransfer.getData('text')
                    setDroppedText(`Dropped: ${data}`)
                }}
            >
                {droppedText}
            </div>
            <button style={{padding: '10px 20px', borderRadius: '8px', backgroundColor: 'red',marginTop: '100px'}}>Delete</button>
        </div>
    )
}
export default Dragg;
