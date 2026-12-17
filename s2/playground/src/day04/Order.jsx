import { useState } from "react";

function Order()
{
    const [menu, setMenu] = useState("아메리카노");
    const [count, setCount] = useState(1);
    const [hot, setHot] = useState(true);

    return (
        <div>
            <p>{menu} {count}잔 ({hot ? "따뜻하게" : "차갑게"})</p>
            <button onClick={() => setMenu("라떼")}>라떼로</button>
            <button onClick={() => setCount(count + 1)}>한 잔 더</button>
            <button onClick={() => setHot(!hot)}>온도 바꾸기</button>
        </div>
    )
}

export default Order;