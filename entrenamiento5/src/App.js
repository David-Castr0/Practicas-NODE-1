import { useState } from 'react';

function App() {
  const productos = [
    { id: 1, nombre: 'Ratón', precio: 15 },
    { id: 2, nombre: 'Teclado', precio: 45 },
    { id: 3, nombre: 'Monitor', precio: 200 },
    { id: 4, nombre: 'Auriculares', precio: 30 },
    { id: 5, nombre: 'Webcam', precio: 60 },
    { id: 6, nombre: 'Micrófono', precio: 80 }
  ];
  
  const [filtroNombre, setFiltroNombre] = useState('');
  const [filtroPrecio, setFiltroPrecio] = useState('');
  
  return (
    <div style={{ padding: '20px' }}>
      <h2>Lista de Productos</h2>
      
      <div style={{ marginBottom: '20px' }}>
        <div>
          <label>Buscar:</label><br/>
          <input 
            type="text"
            value={filtroNombre}
            onChange={(e) => setFiltroNombre(e.target.value)}
            style={{ padding: '5px' }}
          />
        </div>
        
        <div style={{ marginTop: '10px' }}>
          <label>Precio máximo:</label><br/>
          <input 
            type="number"
            value={filtroPrecio}
            onChange={(e) => setFiltroPrecio(e.target.value)}
            style={{ padding: '5px' }}
          />
        </div>
      </div>
      
      <div>
        {productos
          .filter(producto => {
            
            if (filtroNombre !== '' && !producto.nombre.toLowerCase().includes(filtroNombre.toLowerCase())) {
              return false;
            }

            if (filtroPrecio !== '' && producto.precio > Number(filtroPrecio)) {
              return false;
            }
            return true;
          })
          .map(producto => (
            <div 
              key={producto.id}
              style={{ 
                border: '1px solid black', 
                padding: '10px', 
                marginBottom: '10px' 
              }}
            >
              <p><strong>{producto.nombre}</strong> - {producto.precio}€</p>
            </div>
          ))
        }
      </div>
    </div>
  );
}

export default App;