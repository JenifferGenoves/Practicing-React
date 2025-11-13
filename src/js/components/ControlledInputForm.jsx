import React, { useEffect, useState } from "react";

const ControlledInputForm = (props) => {
 //     mantiene el valor de la entrada
 const [currentValue, setValue] = useState("");
 return (
   <div>
     <h2>Your name is: {currentValue ? currentValue : "Not defined"}</h2>

     {/* 
      Esta es una entrada controlada porque su valor está sincronizado
      con la variable indicada currentValue 
    */}
     <input
       type="text"
       onChange={(e) => setValue(e.target.value)}
       value={currentValue}
       placeholder="Please type your name"
     />
   </div>
 );
};

export default ControlledInputForm;