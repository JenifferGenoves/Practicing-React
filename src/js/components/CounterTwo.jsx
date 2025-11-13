import React, { useState } from "react";

const CounterTwo = () => {
    // Inicializar una variable de "count" en 0, la función setCount se utilizará para restablecer el valor de "count"
    const [count, setCount] = useState(0);
    return (
        <div>
            <h2>{count} likes</h2>
            {/* Restablecer "count" a su valor anterior + 1 */}
            <span onClick={() => setCount(count + 1)}>👍🏽</span>
            {/* Restablecer "count" a su valor anterior - 1 */}
            <span onClick={() => setCount(count - 1)}>👎🏽</span>
            <h3>Like or dislike to increase/decrease</h3>

        </div>
    );
};

export default CounterTwo;
