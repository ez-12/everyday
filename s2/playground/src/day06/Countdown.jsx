import { useEffect, useState } from "react";

function Countdown()
{
    const [left, setLeft] = useState(10);

    useEffect
    (
        () =>
        {
            console.log("타이머 시작");

            const id = setInterval
            (
                () =>
                {
                    setLeft((prev) => (prev > 0 ? prev - 1 : 0));
                }, 1000
            );

            return () =>
            {
                console.log("타이머 정리");
                clearInterval(id);
            };
        }, []
    );

    return <p>{left > 0 ? `시작까지 ${left}초` : "시작!"}</p>
}

export default Countdown;