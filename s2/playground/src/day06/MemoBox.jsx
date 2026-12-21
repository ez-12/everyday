import { useEffect, useState } from "react";

function MemoBox()
{
    const [memo, setMemo] = useState(() => localStorage.getItem("memo") ?? "",);

    useEffect
    (
        () =>
        {
            localStorage.setItem("memo", memo);
        },[memo]
    );

    return (
        <div>
            <input value={memo} onChange={(e) => setMemo(e.target.value)} placeholder="메모" />
            <p>저장된 메모 : {memo}</p>
        </div>
    )
}

export default MemoBox;