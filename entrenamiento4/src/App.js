import { useState } from 'react';

function BotonHijo({ sumarContador }) {
  return (
    <div style={{ border: '2px solid blue', padding: '15px', margin: '10px' }}>
      <h3>HIJO</h3>
      <button onClick={sumarContador} style={{ padding: '10px' }}>
        Incrementar
      </button>
    </div>
  );
}

function App() {
  const [contador, setContador] = useState(0);
  
  function incrementar() {
    setContador(contador + 1);
  }
  
  return (
    <div style={{ border: '2px solid green', padding: '20px' }}>
      <h2>PADRE</h2>
      <p style={{ fontSize: '24px' }}>Contador: {contador}</p>
      
      <BotonHijo sumarContador={incrementar} />
    </div>
  );
}

export default App;