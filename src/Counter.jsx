import { useState } from "react";

const Counter=()=>{

    const [count,setCounter]=useState(0)

    function handleCounter(){
        setCounter(count+1);
    }

    return(
        <div>
            <h1>counter : { count }</h1>
            <button onClick={handleCounter}> Click Me</button>
        </div>
    )
}

export default Counter;