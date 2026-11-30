import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.jsx'
// import Fz from './folder/f.jsx'
// import Fm from './folder/f1.jsx'
// import New from './new.jsx'
import Logic from './folder/logic.jsx'
import Welcome from './practice/basic.jsx'
// import App from './practice/components/app.jsx'
import Exit from './practice/exit.jsx'
import Drag from './folder/drag.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    {/* <Fz /> */}
    {/* <Fm /> */}
    {/* <New /> */}
    <Logic />
    {/* <Welcome /> */}
    {/* <App /> */}
    {/* <Fm /> */}
    {/* <Exit /> */}
  {/* <Drag /> */}
  </StrictMode>,
)

