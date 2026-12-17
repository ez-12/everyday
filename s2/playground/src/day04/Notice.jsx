import { useState } from "react";

function Notice()
{
    const [open, setOpen] = useState(false);

    return (
        <div>
            <button onClick={() => setOpen(!open)}>
                {open ? "공지 닫기" : "공지 열기"}
            </button>
            {open && <p>내일은 5일차 수업이 있습니다.</p>}
        </div>
    )
}

export default Notice;