import { useState } from 'react';

function App() {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [error, setError] = useState('');
  
  function enviarFormulario(e) {
    e.preventDefault();
    
    if (nombre === '') {
      setError('Debes escribir un nombre');
      return;
    }
    
    if (!correo.includes('@')) {
      setError('El correo debe tener @');
      return;
    }
    
    if (contrasena.length < 6) {
      setError('La contraseña debe tener mínimo 6 caracteres');
      return;
    }
    
    setError('');
    console.log('Nombre:', nombre);
    console.log('Correo:', correo);
    console.log('Contraseña:', contrasena);
    alert('Registro completado');
    
    setNombre('');
    setCorreo('');
    setContrasena('');
  }
  
  return (
    <div style={{ padding: '20px' }}>
      <h2>Registro de Usuario</h2>
      
      <form onSubmit={enviarFormulario}>
        
        <div style={{ marginBottom: '10px' }}>
          <label>Nombre:</label><br/>
          <input 
            type="text" 
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            style={{ padding: '5px', width: '250px' }}
          />
        </div>
        
        <div style={{ marginBottom: '10px' }}>
          <label>Correo:</label><br/>
          <input 
            type="email" 
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            style={{ padding: '5px', width: '250px' }}
          />
        </div>
        
        <div style={{ marginBottom: '10px' }}>
          <label>Contraseña:</label><br/>
          <input 
            type="password" 
            value={contrasena}
            onChange={(e) => setContrasena(e.target.value)}
            style={{ padding: '5px', width: '250px' }}
          />
        </div>
        
        {error && <p style={{ color: 'red' }}>{error}</p>}
        
        <button type="submit" style={{ padding: '8px 20px', marginTop: '10px' }}>
          Registrar
        </button>
        
      </form>
    </div>
  );
}

export default App;