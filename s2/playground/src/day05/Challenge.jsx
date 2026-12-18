import { useState } from "react";

function Challenge()
{
    const [form, setForm] = useState({ name: "", text: "", open: true })
    const [sent, setSent] = useState(false);
    const [posts, setPosts] = useState([]);
    const [nextId, setNextId] = useState(1);
    const [message, setMessage] = useState("");

    function handleRemove(list)
    {
        setPosts((prev) => prev.filter((c)=> c.id !== list));
    }

    function handleSubmit(e)
    {
        e.preventDefault();

        if (form.name === "" || form.text === "" )
        {
            setMessage("이름과 내용을 쓰세요");
            return;
        }
        setMessage("");
        setPosts((prev) => [...prev, {...form, id: nextId}]);
        setNextId((prev) => prev + 1);
        setSent(true);
    }

    return (
        <>
        <form onSubmit={handleSubmit}>
            <label>
                <input placeholder="이름" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value})}/>
                <input placeholder="내용" value={form.text} onChange={(e) => setForm({ ...form, text: e.target.value})}/>
                <input type="checkbox" checked={form.open} onChange={(e) => setForm({...form, open: e.target.checked})}/>공개
                <button type="submit" disabled={form.text.length > 20}>등록</button>
            </label>
                {
                    message &&
                    <p>{message}</p>
                }
            <p>{form.text.length} / 20</p>
            <ul>
                {
                    posts
                    .map
                    (
                        (c) =>
                        sent &&
                        (
                            <li key={c.id}>{c.name} : {c.text} {c.open ? "(공개)" : "(비공개)"}<button onClick={() => handleRemove(c.id)}>삭제</button></li>
                        )
                    )
                    
                }
            </ul>
        </form>
       
        </>
    )
}

export default Challenge;
