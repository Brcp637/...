import REACT from 'react'
import REACTDOM from 'react-dom/client'
import APP from "./App.jsx"
import {BrowserRouter} from "REACT-ROUTER-DOM"

createRoot(document.getElementById('root')).render(
<React.StrictMode>
    <BrowserRouter>
    <APP />
    </BrowserRouter>
</React.StrictMode>
  
)
