import { useState } from "react";

function Counter()
{
    console.log("Counter 그린다");
    const [count, setCount] = useState(0);

    function handleClick()
    {
        setCount(count + 1);
    }
    
    return(
        <>
        <p>누른 횟수: {count}</p>
        <button onClick={handleClick}>+1</button>
       </>
    );
}

export default Counter;