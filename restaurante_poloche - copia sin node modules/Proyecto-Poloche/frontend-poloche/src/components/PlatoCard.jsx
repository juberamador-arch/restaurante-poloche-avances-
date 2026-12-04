function PlatoCard({ plato, agregarAlCarrito }) {
  return (
    <div style={{
      padding: '20px',
      background: 'white',
      borderRadius: '12px',
      display: 'flex',
      alignItems: 'center',
      gap: '20px',
      boxShadow: '0 2px 8px rgba(92, 43, 7, 0.08)'
    }}>
      {/* 🖼️ Aquí va la imagen */}
      <img 
        src={plato.imagen} 
        alt={plato.nombre}
        style={{
          width: '100px',
          height: '100px',
          objectFit: 'cover',
          borderRadius: '8px'
        }}
      />
      
      <div style={{ flex: 1 }}>
        <h3 style={{ fontSize: '18px', color: '#5c2b07', margin: '0 0 6px 0' }}>{plato.nombre}</h3>
        <p style={{ fontSize: '16px', color: '#c07830', fontWeight: 600, margin: 0 }}>${plato.precio?.toLocaleString()}</p>
      </div>
      
      <button onClick={() => agregarAlCarrito(plato)} style={{
        background: '#ff9f43',
        color: 'white',
        border: 'none',
        padding: '10px 22px',
        borderRadius: '8px',
        fontSize: '15px',
        fontWeight: 600
      }}>
        Agregar
      </button>
    </div>
  )
}

export default PlatoCard
