import { useState } from "react"
import Carrusel from "./components/Carrusel"
import "./App.css"

function App() {
  const [count, setCount] = useState(0)
  const [name, setName] = useState("PACHECO")
  const [mostrarCarrusel, setMostrarCarrusel] = useState(false)

  return (
    <div className="container">

      {!mostrarCarrusel ? (
        <>
          <h1>Mi primera app en React </h1>

          <p>Hola {name}</p>

          <button onClick={() => setCount(count + 1)}>
            Me has dado click {count} veces
          </button>

          <button onClick={() => setName("BRAIAN")}>
            Cambiar nombre
          </button>

          <button onClick={() => setMostrarCarrusel(true)}>
            Ir al Carrusel 
          </button>
        </>
      ) : (
        <>
          <button onClick={() => setMostrarCarrusel(false)}>
             Volver al Inicio
          </button>

          <Carrusel />
        </>
      )}

    </div>
  )
}

