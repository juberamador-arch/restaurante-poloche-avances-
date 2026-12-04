// src/services/api.js
const API_URL = 'http://localhost:3000/api';

// Obtener todas las categorías
export const obtenerCategorias = async () => {
  try {
    const respuesta = await fetch(`${API_URL}/categorias`);
    if (!respuesta.ok) throw new Error('Error al cargar categorías');
    return await respuesta.json();
  } catch (error) {
    console.error('Error:', error);
    return [];
  }
};

// Obtener todos los productos
export const obtenerProductos = async () => {
  try {
    const respuesta = await fetch(`${API_URL}/productos`);
    if (!respuesta.ok) throw new Error('Error al cargar productos');
    return await respuesta.json();
  } catch (error) {
    console.error('Error:', error);
    return [];
  }
  };
  // Iniciar sesión
export const iniciarSesion = async (datos) => {
  try {
    const respuesta = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(datos)
    });
    
    if (!respuesta.ok) throw new Error('Error al iniciar sesión');
    return await respuesta.json();
  } catch (error) {
    console.error('Error:', error);
    return { error: error.message };
  }
};


