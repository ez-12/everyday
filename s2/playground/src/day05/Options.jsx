import { useState } from "react"

function Options()
{
    const [popcorn, setPopcrn] = useState(false);
    const [time, setTime] = useState("14:00");

    return (
        <div>
            <label>
                <input type="checkbox" checked={popcorn} onChange={(e) => setPopcrn(e.target.checked)} />
                팝콘 추가
            </label>
            <select value={time} onChange={(e) => setTime(e.target.value)}>
                <option>10:00</option>
                <option>14:00</option>
                <option>19:00</option>
            </select>
            <p>
                {time} 상영 예매{popcorn && " (팝콘 추가)"}
            </p>
        </div>
    )
}

export default Options;