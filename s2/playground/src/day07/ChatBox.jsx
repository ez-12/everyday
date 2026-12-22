import { useEffect, useRef, useState } from "react";

function ChatBox()
{      
    const [messages, setMessages] = useState([]);
    const [nextId, setNextId] = useState(1);
    const [text, setText] = useState("");
    const inputRef = useRef(null);
    const listRef = useRef(null);
    
    useEffect
    (
        () =>
        {
            inputRef.current.focus();
        }, []
    )
    useEffect
    (
        () =>
        {
            listRef.current.scrollTop = listRef.current.scrollHeight;
        }, [messages]
    )

    function handleSubmit(e)
    {
        e.preventDefault();
        if (!text.trim()) return;
        setMessages((prev) => [...prev, {id: nextId, text}]);
        setNextId((prev) => prev + 1);
        setText("")
    }

    return (
        <div>
            <ul ref={listRef} className="chat-list">
                {
                    messages
                    .map
                    (
                        (c) =>
                        (
                            <li key={c.id}>{c.text}</li>
                        )
                    )
                }
            </ul>
            <form onSubmit={handleSubmit}>
                <input ref={inputRef} value={text} onChange={(e) => setText(e.target.value)} placeholder="보낼 말" />
                <button type="submit">보내기</button>
            </form>
        </div>
    )
}

export default ChatBox;