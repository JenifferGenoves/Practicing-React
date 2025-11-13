import React, { useState } from "react";

const Counter = () => {

    // Función para mantener y establecer el conteo actual
    const [count,setCount] = useState(0);

    // Función para incrementar el contador
    const incrementHandler = () => {
        setCount(count + 1);
    };

    return (
        <div>
            <h1>Conteo: {count}</h1>
            <button onClick={incrementHandler}>Incrementar</button>
        </div>
    );

}

export default Counter;