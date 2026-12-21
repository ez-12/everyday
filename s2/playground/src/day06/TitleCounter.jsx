import { useState, useEffect } from "react";

function TitleCounter()
{
    const [count, setCount] = useState(0);
    const [name, setName] = useState("");

    console.log("TitleCounter 그린다");

    useEffect
    (
        () =>
        {
            console.log("effect 실행:", count);
            document.title = `클릭 ${count}번`;
        }, [count]
    );

    return (
    <div>
        <button onClick={() => setCount((prev) => prev + 1)}>
            클릭 {count}
        </button>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="이름" />
    </div>
    )
}



export default TitleCounter;