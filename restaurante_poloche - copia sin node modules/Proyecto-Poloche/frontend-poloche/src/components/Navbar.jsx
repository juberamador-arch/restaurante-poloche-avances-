function Navbar({ alIniciarSesion, carrito }) {
  return (
    <nav style={{
      background: '#5c2b07',
      color: 'white',
      padding: '16px 24px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }}>
      <span style={{ fontSize: '20px', fontWeight: 'bold' }}>🍽️ Poloché</span>
      <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
        <button onClick={alIniciarSesion} style={{
          background: '#ff9f43',
          color: 'white',
          border: 'none',
          padding: '8px 16px',
          borderRadius: '6px'
        }}>Iniciar Sesión</button>
        <span>🛒 {carrito.length}</span>
      </div>
    </nav>
  )
}

export default Navbar
