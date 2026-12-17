import { useState } from "react";

function Snapshot()
{
    console.log("Snapshot 그린다");
    const [count, setCount] = useState(0);

    function handlePlus3()
    {
        setCount((prev) => prev + 1);
        setCount((prev) => prev + 1);
        setCount((prev) => prev + 1);
        console.log("handlePlus3 안의 count:", count);
    }

    return (
        <div>
            <p>count : {count}</p>
            <button onClick={handlePlus3}>+3</button>
        </div>
    )
}

export default Snapshot;