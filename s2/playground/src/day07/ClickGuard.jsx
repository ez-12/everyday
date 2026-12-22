import { useRef, useState } from "react";

function ClickGuard()
{
    const [warning, setWarning] = useState(false);
    const countRef = useRef(0);
    const lastRef = useRef(0);
    console.log("ClickGuard 그린다");

    function handleClick()
    {
        const now = Date.now();

        if (now -lastRef.current < 500)
        {
            countRef.current += 1;
        }
        else
        {
            countRef.current = 1;
        }
        lastRef.current = now;
        console.log(`이어서 ${countRef.current}번`);
        setWarning(countRef.current >= 5);
    }

    return (
        <div>
            <button onClick={handleClick}>신청</button>
            {warning && <p>너무 빠르게 눌렀습니다. 천천히 눌러 주세요</p>}
        </div>
    )
}

export default ClickGuard;