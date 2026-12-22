import { useEffect, useState } from "react";


const FRUITS = ["사과", "바나나", "포도", "사과주스"];

function SearchBox()
{
    const [query, setQuery] = useState("");
    const [result, setResult] = useState(FRUITS);

    useEffect
    (
        () =>
        {
            const id = setTimeout
            (
                () =>
                {
                    console.log("찾기:", query);
                    setResult(FRUITS.filter((f) => f.includes(query.trim())),);
                }, 400
            );
            return () => clearTimeout(id);
        }, [query]
    );

    return (
        <div>
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="과일 찾기" />
            <p>{result.join(", ")}</p>
        </div>
    )
}

export default SearchBox;