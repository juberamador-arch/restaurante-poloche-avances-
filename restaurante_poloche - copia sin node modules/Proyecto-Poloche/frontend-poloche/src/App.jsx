import { useState } from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import CarritoPage from './pages/CarritoPage'

function App() {
  const [mostrarLogin, setMostrarLogin] = useState(false)
  const [carrito, setCarrito] = useState([])
   const [mostrarDashboard, setMostrarDashboard] = useState(false)

  const agregarAlCarrito = (producto) => {
    setCarrito(anterior => {
      const existe = anterior.find(item => item.id === producto.id)
      if (existe) {
        return anterior.map(item =>
          item.id === producto.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        )
      }
      return [...anterior, { ...producto, cantidad: 1 }]
    })
  }

  return (
    <>
      <Navbar alIniciarSesion={() => setMostrarLogin(true)} carrito={carrito} />

      {mostrarDashboard ? (
        <Dashboard />
      ) : mostrarLogin ? (
        <div style={{ padding: '20px' }}>
          <button onClick={() => setMostrarLogin(false)} style={{ marginBottom: '20px' }}>← Volver al Inicio</button>
          <Login setMostrarDashboard={setMostrarDashboard} setMostrarLogin={setMostrarLogin} />
        </div>
      ) : (
        <>
          <Home agregarAlCarrito={agregarAlCarrito} />
          <CarritoPage carrito={carrito} setCarrito={setCarrito} />
        </>
      )}
    </>
  )
}

export default App

