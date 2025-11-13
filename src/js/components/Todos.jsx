import React, { useState, useEffect } from "react";

const Todos = (props) => {
 
  const [tasks, setTasks] = useState([]); 
  const [loading, setLoading] = useState(true); // Estado de carga explícito
  const [inputValue, setInputValue] = useState(""); // Estado para controlar el input

  // ... (fetchList permanece igual, pero añade setLoading(false) al final)
  const fetchList = async () => {
    const endpoint = "https://playground.4geeks.com/todo/users/demo";
    let response = await fetch(endpoint);
    if (response.ok) {
      let data = await response.json();
      setTasks(data.todos);
    }
    if (response.status == 404) {
      let newList = await fetch(endpoint, { method: "POST" });
      if (newList.ok) setTasks([]);
    }
    setLoading(false); // La carga ha terminado
  };

  useEffect(() => {
    fetchList();
  }, []); 

  const handleAddTask = (e) => {
    if (e.keyCode === 13 && inputValue.trim() !== "") {
        // 1. Añade la nueva tarea al array de tareas
        const newTask = { label: inputValue.trim(), done: false };
        setTasks(tasks.concat(newTask));
        // 2. Limpia el input
        setInputValue(""); 
    }
  };

  return (
    <div>
      <input
        value={inputValue} // Hacemos el input un componente controlado
        onChange={(e) => setInputValue(e.target.value)} // Capturamos cada cambio
        onKeyUp={handleAddTask} // Usamos la función de manejo
        placeholder="¿Qué necesitas hacer?"
      />
      <ul>
        {loading
          ? "Cargando..." // Muestra 'Cargando...' mientras loading es true
          : tasks.map((t, index) => (
              // Usamos index como key si no hay ID único
              <li key={t.id || index}> 
                {t.label} ({t.done ? "hecho" : "pendiente"})
              </li>
            ))}
      </ul>
    </div>
  );
};

export default Todos;