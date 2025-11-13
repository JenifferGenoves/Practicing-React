import React, { useEffect, useState } from "react";

const Clock = () => {
    const [time, setTime] = useState(new Date());
    
    useEffect (() => {
        const timerId = setInterval(() => {
            // Llamamos al setTime(state modifier) cada segundo
            setTime(new Date());
        }, 1000);
        // Función de limpieza para borrar el intervalo cuando se desmonmta el componente
        return () => clearInterval(timerId);
    }, [])

    return <h4>It is: {time.toString()}</h4>
}

export default Clock;