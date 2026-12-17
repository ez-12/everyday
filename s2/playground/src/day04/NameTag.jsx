import { useState } from "react";

function NameTag()
{
    const [name, setName] = useState("손님");
    return (
        <div>
        <p>{name}님 반갑습니다</p>
        <button onClick={() => setName("홍길동")}>홍길동</button>
        <button onClick={() => setName("김철수")}>김철수</button>
        </div>
    )
}

export default NameTag;