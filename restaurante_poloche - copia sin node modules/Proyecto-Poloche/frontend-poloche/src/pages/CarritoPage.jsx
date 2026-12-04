function CarritoPage({ carrito, setCarrito }) {
  const total = carrito.reduce((sum, item) => sum + item.precio * item.cantidad, 0)

  const eliminar = (id) => {
    setCarrito(anterior => anterior.filter(item => item.id !== id))
  }

  return (
    <div style={{ padding: '40px 24px', background: '#f3e9dc', marginTop: '40px' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <h2 style={{ marginBottom: '20px' }}>🛒 Tu Carrito</h2>
        {carrito.length === 0 ? (
          <p>Tu carrito está vacío</p>
        ) : (
          <>
            {carrito.map((item, i) => (
              <div key={i} style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '10px 0',
                borderBottom: '1px solid #ddd'
              }}>
                <span>{item.nombre} × {item.cantidad}</span>
                <div>
                  <span style={{ marginRight: '12px' }}>${(item.precio * item.cantidad).toLocaleString()}</span>
                  <button onClick={() => eliminar(item.id)} style={{
                    background: '#e74c3c',
                    color: 'white',
                    border: 'none',
                    padding: '4px 10px',
                    borderRadius: '4px',
                    fontSize: '12px'
                  }}>X</button>
                </div>
              </div>
            ))}
            <h3 style={{ marginTop: '20px', textAlign: 'right' }}>Total: ${total.toLocaleString()}</h3>
          </>
        )}
      </div>
    </div>
  )
}

export default CarritoPage
