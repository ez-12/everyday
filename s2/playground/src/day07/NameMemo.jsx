import useLocalStorage from "../useLocalStorage";


function NameMemo()
{
    const [name, setName] = useLocalStorage("name", "");
    const [memo, setMemo] = useLocalStorage("memo2", "");

    return (
        <div>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="이름" />
            <input value={memo} onChange={(e) => setMemo(e.target.value)} placeholder="메모" />
            <p>
                {name} : {memo}
            </p>
        </div>
    )
}

export default NameMemo;