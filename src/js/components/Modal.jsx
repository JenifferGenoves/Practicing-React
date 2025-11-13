import React, { useState } from "react";
import ReactDOM from "react-dom";


const Modal = () => {
  {/**
   *  Usando el hook useState, debes prestar atención a 3 elementos:
   * - opened: una variable que cambiará con el tiempo (puede tener cualquier nombre)
   * - setOpened: una función que restablece el valor "opened" (debería tener la palabra "set" antes del nombre de variable que escogiste)
   * - useState: este es el hook, tiene que ser useState y recibe el valor inicial para "opened"
   */}
  const [opened, setOpened] = useState(true);

  {/* si es opened === true, muestro el modal, de lo contrario, muestro el botón para abrir el modal */}
  return opened ? (
    <div>
      <h1>Hello BreatheCode</h1>
      <button type="button" onClick={() => setOpened(false)}>
        Close
      </button>
    </div>
  ) : (
    <button type="button" onClick={() => setOpened(true)}>
      Open
    </button>
  );
};

export default Modal;