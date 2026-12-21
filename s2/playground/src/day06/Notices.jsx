import { useEffect } from "react";

function Notices({ notices, onSelected, readIds = []})
{
    useEffect
    (
        () =>
        {
            localStorage.setItem("notices", JSON.stringify(readIds));
        }, [readIds]
    );

    const count = notices.filter((c) => !readIds.includes(c.id)).length;

    return (
    <div>
        <p>안 읽은 공지 {count}개</p>
        <ul>
            {
                notices
                .map
                (
                    (c) =>
                    {
                        const isRead = readIds.includes(c.id);

                        return(
                            <li key={c.id} onClick={() => onSelected(c.id)}>[{c.date}] {c.title}{isRead && "(읽음)"}</li>
                        );
                    }
                )
            }
        </ul>
    </div>    
    )
}

export default Notices;