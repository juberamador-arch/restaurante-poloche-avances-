import { useState } from 'react'

// Componentes de cada sección

function Resumen() {
  // Datos para los gráficos
  const datosVentas = [
    { dia: 'Lun', monto: 45000 },
    { dia: 'Mar', monto: 62000 },
    { dia: 'Mié', monto: 38000 },
    { dia: 'Jue', monto: 75000 },
    { dia: 'Vie', monto: 90000 },
    { dia: 'Sáb', monto: 127000 },
    { dia: 'Dom', monto: 0 },
  ]

  const totalSemana = datosVentas.reduce((s, d) => s + d.monto, 0)
  const maxMonto = Math.max(...datosVentas.map(d => d.monto))

  return (
    <div>
      <h2>📊 Resumen General</h2>
      <p style={{ marginBottom: '25px', color: '#666' }}>Vista rápida del rendimiento de Poloché</p>

      {/* Tarjetas principales */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '20px', marginBottom: '35px' }}>
        <div style={{ padding: '20px', background: '#e8f8f5', borderRadius: '8px', textAlign: 'center' }}>
          <h4 style={{ margin: '0 0 8px 0', color: '#16a085' }}>Ventas Hoy</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#16a085', margin: 0 }}>$127.000</p>
        </div>
        <div style={{ padding: '20px', background: '#fef9e7', borderRadius: '8px', textAlign: 'center' }}>
          <h4 style={{ margin: '0 0 8px 0', color: '#f39c12' }}>Pedidos</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#f39c12', margin: 0 }}>3</p>
        </div>
        <div style={{ padding: '20px', background: '#eaf2f8', borderRadius: '8px', textAlign: 'center' }}>
          <h4 style={{ margin: '0 0 8px 0', color: '#3498db' }}>Productos</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#3498db', margin: 0 }}>3</p>
        </div>
        <div style={{ padding: '20px', background: '#f4ecf7', borderRadius: '8px', textAlign: 'center' }}>
          <h4 style={{ margin: '0 0 8px 0', color: '#9b59b6' }}>Total Semana</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#9b59b6', margin: 0 }}>${totalSemana.toLocaleString()}</p>
        </div>
      </div>

      {/* Gráfico de barras */}
      <div style={{ background: 'white', padding: '25px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
        <h3 style={{ marginTop: 0, marginBottom: '20px' }}>📈 Ventas de la última semana</h3>
        
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', height: '220px', padding: '0 10px' }}>
          {datosVentas.map((d, i) => (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '12%' }}>
              <div style={{ fontSize: '11px', color: '#666', marginBottom: '6px' }}>
                ${d.monto > 0 ? `${(d.monto/1000).toFixed(0)}k` : '-'}
              </div>
              <div style={{
                width: '100%',
                background: d.dia === 'Sáb' ? '#27ae60' : '#3498db',
                height: maxMonto > 0 ? `${(d.monto / maxMonto) * 150}px` : '0px',
                minHeight: d.monto > 0 ? '4px' : '0px',
                borderRadius: '4px 4px 0 0',
                transition: 'height 0.3s ease'
              }} />
              <div style={{ fontSize: '13px', marginTop: '8px', fontWeight: '500' }}>{d.dia}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}



function Pedidos() {
  const [pedidos, setPedidos] = useState([
    { id: 1, cliente: 'María López', productos: ['Hamburguesa', 'Refresco'], total: 25000, estado: 'Pendiente' },
    { id: 2, cliente: 'Juan Pérez', productos: ['Pizza', 'Ensalada'], total: 42000, estado: 'En preparación' },
    { id: 3, cliente: 'Ana Gómez', productos: ['Burritos', 'Refresco'], total: 18000, estado: 'Entregado' },
  ])

  const cambiarEstado = (id, nuevoEstado) => {
    setPedidos(pedidos.map(pedido => 
      pedido.id === id ? { ...pedido, estado: nuevoEstado } : pedido
    ))
  }

  const eliminarPedido = (id) => {
    if (confirm('¿Seguro que quieres eliminar este pedido?')) {
      setPedidos(pedidos.filter(pedido => pedido.id !== id))
    }
  }

  return (
    <div>
      <h2>🛒 Gestión de Pedidos</h2>
      <p style={{ marginBottom: '20px', color: '#666' }}>Administra todos los pedidos de tu restaurante</p>
      
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', background: 'white', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
          <thead>
            <tr style={{ background: '#2c3e50', color: 'white' }}>
              <th style={{ padding: '14px', textAlign: 'left' }}>#</th>
              <th style={{ padding: '14px', textAlign: 'left' }}>Cliente</th>
              <th style={{ padding: '14px', textAlign: 'left' }}>Productos</th>
              <th style={{ padding: '14px', textAlign: 'left' }}>Total</th>
              <th style={{ padding: '14px', textAlign: 'left' }}>Estado</th>
              <th style={{ padding: '14px', textAlign: 'center' }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {pedidos.map(pedido => (
              <tr key={pedido.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '14px' }}><strong>#{pedido.id}</strong></td>
                <td style={{ padding: '14px' }}>{pedido.cliente}</td>
                <td style={{ padding: '14px' }}>{pedido.productos.join(', ')}</td>
                <td style={{ padding: '14px', fontWeight: 'bold' }}>${pedido.total.toLocaleString()}</td>
                <td style={{ padding: '14px' }}>
                  <select
                    value={pedido.estado}
                    onChange={(e) => cambiarEstado(pedido.id, e.target.value)}
                    style={{
                      padding: '6px 10px',
                      borderRadius: '4px',
                      border: '1px solid #ddd',
                      fontWeight: pedido.estado === 'Pendiente' ? 'bold' : 'normal',
                      color: pedido.estado === 'Pendiente' ? '#e67e22' : 
                             pedido.estado === 'En preparación' ? '#3498db' : '#27ae60'
                    }}
                  >
                    <option value="Pendiente">⏳ Pendiente</option>
                    <option value="En preparación">🍳 En preparación</option>
                    <option value="Entregado">✅ Entregado</option>
                  </select>
                </td>
                <td style={{ padding: '14px', textAlign: 'center' }}>
                  <button
                    onClick={() => eliminarPedido(pedido.id)}
                    style={{
                      padding: '6px 12px',
                      background: '#e74c3c',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}
                  >
                    🗑️ Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {pedidos.length === 0 && (
        <div style={{ textAlign: 'center', padding: '40px', color: '#888' }}>
          <p style={{ fontSize: '18px' }}>📭 No hay pedidos registrados aún</p>
        </div>
      )}
    </div>
  )
}


function Productos() {
  const [productos, setProductos] = useState([
    { id: 1, nombre: 'Hamburguesa Poloché', descripcion: 'Carne, queso, lechuga y tomate', precio: 18000 },
    { id: 2, nombre: 'Pizza Artesanal', descripcion: 'Masa crujiente con queso mozzarella', precio: 32000 },
    { id: 3, nombre: 'Burritos', descripcion: 'Tortilla con frijoles y carne', precio: 15000 },
  ])

  const [mostrarFormulario, setMostrarFormulario] = useState(false)
  const [nuevoNombre, setNuevoNombre] = useState('')
  const [nuevaDescripcion, setNuevaDescripcion] = useState('')
  const [nuevoPrecio, setNuevoPrecio] = useState('')

  const agregarProducto = () => {
    if (!nuevoNombre || !nuevoPrecio) {
      alert('Escribe el nombre y el precio')
      return
    }
    const producto = {
      id: Date.now(),
      nombre: nuevoNombre,
      descripcion: nuevaDescripcion,
      precio: Number(nuevoPrecio)
    }
    setProductos([producto, ...productos])
    setNuevoNombre('')
    setNuevaDescripcion('')
    setNuevoPrecio('')
    setMostrarFormulario(false)
  }

  return (
    <div>
      <h2>📦 Gestión de Productos</h2>
      <p style={{ marginBottom: '20px', color: '#666' }}>Tu menú de productos</p>

      {/* Botón Nuevo */}
      <button
        onClick={() => setMostrarFormulario(true)}
        style={{
          padding: '10px 20px',
          background: '#27ae60',
          color: 'white',
          border: 'none',
          borderRadius: '6px',
          fontSize: '16px',
          cursor: 'pointer',
          marginBottom: '20px'
        }}
      >
        ➕ Nuevo Producto
      </button>

      {/* Formulario */}
      {mostrarFormulario && (
        <div style={{
          background: 'white',
          padding: '20px',
          borderRadius: '8px',
          marginBottom: '20px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
        }}>
          <h3 style={{ marginTop: 0, marginBottom: '15px' }}>📝 Agregar Producto</h3>
          
          <div style={{ marginBottom: '12px' }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>Nombre</label>
            <input
              type="text"
              value={nuevoNombre}
              onChange={(e) => setNuevoNombre(e.target.value)}
              placeholder="Nombre del plato"
              style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
            />
          </div>
          
          <div style={{ marginBottom: '12px' }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>Descripción</label>
            <input
              type="text"
              value={nuevaDescripcion}
              onChange={(e) => setNuevaDescripcion(e.target.value)}
              placeholder="Breve descripción"
              style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
            />
          </div>
          
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>Precio ($)</label>
            <input
              type="number"
              value={nuevoPrecio}
              onChange={(e) => setNuevoPrecio(e.target.value)}
              placeholder="0"
              style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
            />
          </div>
          
          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              onClick={agregarProducto}
              style={{
                padding: '8px 16px',
                background: '#3498db',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              ✅ Guardar
            </button>
            <button
              onClick={() => setMostrarFormulario(false)}
              style={{
                padding: '8px 16px',
                background: '#95a5a6',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              ❌ Cancelar
            </button>
          </div>
        </div>
      )}

      {/* Tabla */}
      <table style={{ width: '100%', background: 'white', borderRadius: '8px' }}>
        <thead>
          <tr style={{ background: '#2c3e50', color: 'white' }}>
            <th style={{ padding: '12px', textAlign: 'left' }}>Producto</th>
            <th style={{ padding: '12px', textAlign: 'left' }}>Descripción</th>
            <th style={{ padding: '12px', textAlign: 'left' }}>Precio</th>
          </tr>
        </thead>
        <tbody>
          {productos.map(p => (
            <tr key={p.id} style={{ borderBottom: '1px solid #eee' }}>
              <td style={{ padding: '12px', fontWeight: 'bold' }}>{p.nombre}</td>
              <td style={{ padding: '12px', color: '#666' }}>{p.descripcion}</td>
              <td style={{ padding: '12px', fontWeight: 'bold' }}>${p.precio.toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}


function Ventas() {
  const [ventas, setVentas] = useState([
    { id: 1, fecha: 'Hoy, 10:30 AM', cliente: 'María', total: 50000 },
    { id: 2, fecha: 'Hoy, 11:15 AM', cliente: 'Juan', total: 32000 },
    { id: 3, fecha: 'Ayer', cliente: 'Ana', total: 45000 },
  ])

  // Calcular totales
  const totalDelDia = ventas.reduce((suma, v) => suma + v.total, 0)

  return (
    <div>
      <h2>💰 Registro de Ventas</h2>
      <p style={{ marginBottom: '25px', color: '#666' }}>Historial de ventas de tu restaurante</p>

      {/* Tarjetas de resumen */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '30px' }}>
        <div style={{ padding: '20px', background: '#e8f8f5', borderRadius: '8px', textAlign: 'center' }}>
          <h4 style={{ margin: '0 0 8px 0', color: '#16a085' }}>Ventas del Día</h4>
          <p style={{ fontSize: '26px', fontWeight: 'bold', color: '#16a085', margin: 0 }}>${totalDelDia.toLocaleString()}</p>
        </div>
        <div style={{ padding: '20px', background: '#fef9e7', borderRadius: '8px', textAlign: 'center' }}>
          <h4 style={{ margin: '0 0 8px 0', color: '#f39c12' }}>Total de Ventas</h4>
          <p style={{ fontSize: '26px', fontWeight: 'bold', color: '#f39c12', margin: 0 }}>{ventas.length}</p>
        </div>
      </div>

      {/* Tabla de historial */}
      <table style={{ width: '100%', background: 'white', borderRadius: '8px' }}>
        <thead>
          <tr style={{ background: '#2c3e50', color: 'white' }}>
            <th style={{ padding: '12px', textAlign: 'left' }}>Fecha</th>
            <th style={{ padding: '12px', textAlign: 'left' }}>Cliente</th>
            <th style={{ padding: '12px', textAlign: 'left' }}>Total</th>
          </tr>
        </thead>
        <tbody>
          {ventas.map(v => (
            <tr key={v.id} style={{ borderBottom: '1px solid #eee' }}>
              <td style={{ padding: '12px' }}>{v.fecha}</td>
              <td style={{ padding: '12px' }}>{v.cliente}</td>
              <td style={{ padding: '12px', fontWeight: 'bold' }}>${v.total.toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}




export default function Dashboard() {
  const [seccionActiva, setSeccionActiva] = useState('resumen')

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Menú Lateral */}
      <aside style={{ 
        width: '250px', 
        background: '#2c3e50', 
        color: 'white',
        padding: '20px'
      }}>
        <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>🍽️ Poloché</h2>
        
        <nav>
          <button 
            onClick={() => setSeccionActiva('resumen')}
            style={{ 
              width: '100%',
              padding: '12px',
              marginBottom: '8px',
              background: seccionActiva === 'resumen' ? '#e67e22' : 'transparent',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              textAlign: 'left',
              cursor: 'pointer',
              fontSize: '16px'
            }}
          >
            📊 Resumen
          </button>
          
          <button 
            onClick={() => setSeccionActiva('pedidos')}
            style={{ 
              width: '100%',
              padding: '12px',
              marginBottom: '8px',
              background: seccionActiva === 'pedidos' ? '#e67e22' : 'transparent',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              textAlign: 'left',
              cursor: 'pointer',
              fontSize: '16px'
            }}
          >
            🛒 Pedidos
          </button>
          
          <button 
            onClick={() => setSeccionActiva('productos')}
            style={{ 
              width: '100%',
              padding: '12px',
              marginBottom: '8px',
              background: seccionActiva === 'productos' ? '#e67e22' : 'transparent',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              textAlign: 'left',
              cursor: 'pointer',
              fontSize: '16px'
            }}
          >
            📦 Productos
          </button>
          
          <button 
            onClick={() => setSeccionActiva('ventas')}
            style={{ 
              width: '100%',
              padding: '12px',
              marginBottom: '8px',
              background: seccionActiva === 'ventas' ? '#e67e22' : 'transparent',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              textAlign: 'left',
              cursor: 'pointer',
              fontSize: '16px'
            }}
          >
            🧾 Ventas
          </button>
        </nav>
      </aside>

      {/* Contenido Principal */}
      <main style={{ flex: 1, padding: '30px', background: '#f8f9fa' }}>
        {seccionActiva === 'resumen' && <Resumen />}
        {seccionActiva === 'pedidos' && <Pedidos />}
        {seccionActiva === 'productos' && <Productos />}
        {seccionActiva === 'ventas' && <Ventas />}
      </main>
    </div>
  )
}
