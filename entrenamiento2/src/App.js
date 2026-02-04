import { useState } from 'react';

function ListaTareas() {
  const [tareas, setTareas] = useState([]);
  const [textoTarea, setTextoTarea] = useState('');
  
  function agregarTarea() {
    if (textoTarea.trim() === '') return;
    
    const nuevaTarea = {
      id: Date.now(),
      texto: textoTarea,
      completada: false
    };
    
    setTareas([...tareas, nuevaTarea]);
    setTextoTarea('');
  }
  
  function toggleCompletada(id) {
    setTareas(
      tareas.map(tarea => 
        tarea.id === id 
          ? { ...tarea, completada: !tarea.completada }
          : tarea
      )
    );
  }
  
  return (
    <div style={{ padding: '20px', maxWidth: '400px' }}>
      <h2>Lista de Tareas</h2>
      
      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          value={textoTarea}
          onChange={(e) => setTextoTarea(e.target.value)}
          placeholder="Escribe una tarea..."
          style={{ padding: '8px', width: '70%' }}
        />
        <button onClick={agregarTarea} style={{ marginLeft: '10px', padding: '8px' }}>
          Añadir
        </button>
      </div>
      
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {tareas.map(tarea => (
          <li 
            key={tarea.id}
            style={{
              padding: '10px',
              marginBottom: '8px',
              backgroundColor: '#f5f5f5',
              borderRadius: '4px'
            }}
          >
            <span 
              style={{ 
                textDecoration: tarea.completada ? 'line-through' : 'none',
                marginRight: '10px'
              }}
            >
              {tarea.texto}
            </span>
            <button onClick={() => toggleCompletada(tarea.id)}>
              {tarea.completada ? 'la tarea esta completada, ¿quieres desmarcarla?↩️' : '✅ marcar como completada'}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function App() {
  return <ListaTareas />;
}

export default App;
//Crear un componente que gestione una lista sencilla de tareas. Debe tener un input controlado
//para escribir el texto de la tarea y un botón para añadirla a un array en el estado. Mostrar la lista
//con map e incluir un botón para marcar tareas como completadas