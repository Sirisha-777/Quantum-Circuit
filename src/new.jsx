import { useState } from "react"

function New (props){
    const [straberryCount, setStraberryCount]=useState(0)
function handleClick(){
    setStraberryCount (prev => prev +1);
}
    return (
    <div>
       <h1>Welcome to my New App!</h1>
       {/* <New mood="happy"/>
       <New mood="sad"/>
       <New mood="Excited"/>  */}
       <p>There are {straberryCount} straberries we are feeling {props.mood}</p>
       <button onClick={handleClick}>Increase straberry count</button>
    </div>
)
}
export default New 