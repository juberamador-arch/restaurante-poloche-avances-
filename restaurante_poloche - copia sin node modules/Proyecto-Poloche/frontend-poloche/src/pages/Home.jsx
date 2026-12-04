import { useState, useEffect } from 'react'
import PlatoCard from '../components/PlatoCard'

function Home({ agregarAlCarrito }) {
  const [platos, setPlatos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)
  const [categoriaActiva, setCategoriaActiva] = useState('todas')

  useEffect(() => {
    const cargarPlatos = async () => {
      try {
        const respuesta = await fetch('http://localhost:3000/api/productos')
        if (!respuesta.ok) throw new Error('No se pudo conectar al servidor')
        const datos = await respuesta.json()
const conImagen = (datos.productos || datos).map(p => {
  let img = '/imagenes/salchipapas-personal.jpeg'
  const nom = p.nombre.toLowerCase()
    let categoria = 'otros'
  if (nom.includes('salchipapas') || nom.includes('hamburguesa') || nom.includes('burrito') || nom.includes('costillita') || nom.includes('tabla mixta') || nom.includes('carne asada')) {
    categoria = 'comidas-rapidas'
  }

  
  if (nom.includes('salchipapas')) img = '/imagenes/salchipapas-personal.jpeg'
  else if (nom.includes('tabla mixta')) img = '/imagenes/tabla mixta.jpeg'
  else if (nom.includes('burritos')) img = '/imagenes/burritos.jpeg'
  else if (nom.includes('carne asada')) img = '/imagenes/carne asada.jpeg'
  else if (nom.includes('costillitas')) img = '/imagenes/costillitas-bbq.jpeg'
  else if (nom.includes('platano') ) img = '/imagenes/platano.jpeg'
  
  else if (nom.includes('hamburguesa')) img = '/imagenes/hamburguesa-poloche.jpg'
  
return { ...p, imagen: img, categoria: categoria }

})
setPlatos(conImagen)




      } catch (err) {
        console.log('Error cargando platos:', err)
        setError('No se pudo cargar el menú. ¿El backend está corriendo?')
        // 📸 Tus platos con tus imágenes reales
        setPlatos([
          { id: 1, nombre: 'Bandeja Paisa', precio: 25000, imagen: '/imagenes/platano.jpeg' },
          { id: 2, nombre: 'Sopa de Pollo', precio: 12000, imagen: '/imagenes/salchipapas-personal.jpg' },
          { id: 3, nombre: 'Arroz con Pollo', precio: 18000, imagen: '/imagenes/tabla-mixta.jpeg' },
          { id: 4, nombre: 'Salchipapas', precio: 15000, imagen: '/imagenes/salchipapas-personal.jpg' },
          { id: 5, nombre: 'Plátano con Queso', precio: 8000, imagen: '/imagenes/platano.jpeg' },
          { id: 6, nombre: 'Tabla Mixta', precio: 32000, imagen: '/imagenes/tabla-mixta.jpeg' }
        ])
      } finally {
        setCargando(false)
      }
    }
    cargarPlatos()
  }, [])
const platosAMostrar = categoriaActiva === 'todas'
  ? platos
  : platos.filter(plato => plato.categoria === categoriaActiva)

  return (
    <div>
      {/* 🌟 Banner Principal */}
      <section style={{
        height: 'calc(100vh - 72px)',
        minHeight: '500px',
        background: 'linear-gradient(135deg, rgba(92, 43, 7, 0.78), rgba(61, 28, 6, 0.85)), url("https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1400&q=80")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        textAlign: 'center',
        padding: '0 24px'
      }}>
        <div>
          <p style={{ fontSize: '18px', color: '#ffd4a3', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '2px' }}>Bienvenidos a</p>
          <h1 style={{ fontSize: 'clamp(2.5rem, 6vw, 4rem)', margin: '0 0 16px 0', fontWeight: 800 }}>Restaurante Poloché</h1>
          <p style={{ fontSize: '1.1rem', maxWidth: '550px', margin: '0 auto 32px', color: '#f8e9d8', lineHeight: '1.6' }}>
            Sabores caseros preparados con amor y tradición. Descubre los platos que hacen de cada visita una experiencia inolvidable.
          </p>
          <a href="#menu">
            <button style={{
              padding: '14px 36px',
              border: 'none',
              borderRadius: '50px',
              backgroundColor: '#ff9f43',
              color: 'white',
              fontWeight: 700,
              fontSize: '16px',
              cursor: 'pointer',
              boxShadow: '0 4px 15px rgba(255, 159, 67, 0.35)'
            }}>
              Explorar el Menú
            </button>
          </a>
        </div>
      </section>

      {/* 📂 Categorías */}
      <section style={{ padding: '70px 24px', backgroundColor: '#fef9f3' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
          <span style={{ fontSize: '15px', color: '#c07830', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1.5px' }}>Lo que tenemos para ti</span>
          <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', color: '#5c2b07', margin: '10px 0 14px', fontWeight: 700 }}>Nuestras Categorías</h2>
          <p style={{ color: '#866d54', maxWidth: '600px', margin: '0 auto 40px', fontSize: '16px', lineHeight: '1.6' }}>
            Explora nuestra variedad de platos, desde entradas refrescantes hasta postres irresistibles.
          </p>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '24px'
          }}>
            {[
           
{ nombre: 'Entradas', emoji: '🥗', valor: 'entradas' },
{ nombre: 'Platos Principales', emoji: '🍖', valor: 'principales' },
{ nombre: 'Bebidas', emoji: '🥤', valor: 'bebidas' },
{ nombre: 'Postres', emoji: '🍰', valor: 'postres' },
{ nombre: 'Almuerzos', emoji: '🍚', valor: 'almuerzos' },
{ nombre: 'Comidas Rápidas', emoji: '🍟', valor: 'comidas-rapidas' },
{ nombre: 'Ver Todo', emoji: '📋', valor: 'todas' }
  
            ].map((cat, i) => (
              <div key={i} style={{
                backgroundColor: 'white',
                borderRadius: '16px',
                padding: '30px 20px',
                textAlign: 'center',
                boxShadow: '0 6px 20px rgba(92, 43, 7, 0.06)',
                cursor: 'pointer',
                transition: 'transform 0.3s ease'
              }}
              onClick={() => setCategoriaActiva(cat.valor)}
              onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-8px)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <div style={{ fontSize: '48px', marginBottom: '12px' }}>{cat.emoji}</div>
                <h3 style={{ color: '#5c2b07', fontSize: '18px', fontWeight: 600 }}>{cat.nombre}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 🍽️ Menú de Platos */}
      <section id="menu" style={{ padding: '70px 24px', backgroundColor: 'white' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <span style={{ fontSize: '15px', color: '#c07830', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1.5px' }}>Lo más delicioso</span>
            <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', color: '#5c2b07', margin: '10px 0 14px', fontWeight: 700 }}>Menú Poloché</h2>
            <p style={{ color: '#866d54', fontSize: '16px', lineHeight: '1.6' }}>
              Elaborados con ingredientes frescos y recetas que pasan de generación en generación.
            </p>
          </div>
          
          {cargando ? (
            <p style={{ textAlign: 'center', padding: '40px', color: '#866d54' }}>Cargando menú...</p>
          ) : error ? (
            <p style={{ textAlign: 'center', padding: '40px', color: '#e74c3c' }}>{error}</p>
          ) : (
            <div style={{ display: 'grid', gap: '20px' }}>
              {platosAMostrar.map(plato => (
                <PlatoCard key={plato.id} plato={plato} agregarAlCarrito={agregarAlCarrito} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 🦶 Pie de página */}
      <footer style={{
        padding: '40px 24px',
        backgroundColor: '#8b4513',
        color: 'white',
        textAlign: 'center'
      }}>
        <h3 style={{ fontSize: '1.4rem', marginBottom: '16px', color: '#ffb07c' }}>🍽️ Restaurante Poloché</h3>
        <p style={{ margin: '6px 0' }}>📍 Dirección: Calle 34 Sur #93-68, Frente a Gerona del Porvenir</p>
        <p style={{ margin: '6px 0' }}>🕐 Horario: Lunes a Viernes — 8:00 a.m. a 5:00 p.m. | Sábados — 8:00 a.m. a 9:00 p.m.</p>
        <p style={{ margin: '6px 0' }}>📞 Contacto: +57 312 3151018</p>
        <p style={{ marginTop: '20px', fontSize: '14px', color: '#ffd9b3' }}>
          © 2026 Restaurante Poloché — Sabores caseros para toda la familia ❤️
        </p>
      </footer>
    </div>
  )
}

export default Home
