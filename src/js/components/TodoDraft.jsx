import React, { useState, useEffect } from "react";
import ReactDOM from "react-dom";

const Todos = (props) => {
  //initialize the tasks variable to an empty array and hook it to setTasks function
  const [tasks, setTasks] = useState(null);
  // This function encapsulates the logic of fetching the todo list
  // and creating a new one if the list doesn't exists
  const fetchList = async () => {
    const endpoint = "https://playground.4geeks.com/todo/users/demo";
    let response = await fetch(endpoint);
    if (response.ok) {
      // If the list is fetched, the task gets loaded with the todos
      let data = await response.json();
      setTasks(data.todos);
      return response.status;
    }
    if (response.status == 404) {
      // If the list is not found, it must be created with a POST request
      let newList = await fetch(endpoint, { method: "POST" });
      if (newList.ok) setTaks([]);
    }
  };

  //this function useEffect will run only one time, when the component is finally lodaded the first time.
  useEffect(
    () => {
      // here i fetch my todos from the API
      fetchList();
    },
    [] // <---- thanks to this empty array the use effect will be called only once
  );
  return (
    <div>
      uso?
      <ul>
        {tasks === null
          ? "Loading..."
          : tasks.map((t) => (
              <li>
                {t.label} ({t.done ? "done" : "not done"})
              </li>
            ))}
      </ul>
    </div>
  );
};



const Todos = (props) => {
    // Inicializa la variable "tasks" como un array vacío y conéctalo a la función setTasks
    const [ tasks, setTasks ] = useState([]);

  // Ésta función encapsula la lógica de traer la lista de todos de la api
  // asi como crear una nueva lista si ésta no existe.
  const fetchList = async () => {
    const endpoint = "https://playground.4geeks.com/todo/users/demo";
    let response = await fetch(endpoint);
    if (response.ok) {
      // Sila lista se recibe, las task son cargadas con los todos
      let data = await response.json();
      setTasks(data.todos);// Aquí se actualiza la variable "tasks" con los datos entrantes
      return response.status;
    }
    if (response.status == 404) {
      // Si la lista no se encuentra, debe ser creada con una petición POST
      let newList = await fetch(endpoint, { method: "POST" });
      if (newList.ok) setTaks([]);
    }
  };

  // Esta función useEffect se ejecutará solo una vez, cuando el componente finalmente se cargue por primera vez
  useEffect(() => {
      // here I fetch my todos from the API
      fetchList();
    },[] // <---- thanks to this empty array the use effect will be called only once
  );
      return <ul>{tasks.map((t, index) => <li key={index}>{t.label}</li>)}</ul>;
}
    