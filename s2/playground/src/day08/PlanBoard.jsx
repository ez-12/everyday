import { useReducer, useState } from "react";
import plansReducer from "./plansReducer.jsx";
import { PLANS } from "./plans.js"

function PlanBoard()
{
    const [plans, dispatch] = useReducer(plansReducer, PLANS);
    const [content, setContent] = useState("");
    const [nextId, setNextId] = useState(4);

    function handleAdd()
    {
        if (!content.trim()) return;
        dispatch({type: "added", id: nextId, content: content.trim(),});
        setNextId((prev) => prev + 1);
        setContent("");
    }

    return (
        <div>
            <h3>일정 목록 (useReducer)</h3>
            <input value={content} onChange={(e) => setContent(e.target.value)} placeholder="내용" />
            <button onClick={handleAdd}>추가</button>
            <ul>
                {
                    plans.map(
                        (p) =>
                        (
                            <li key={p.id}>
                                {p.content}
                                {p.done && " (완료)"}{" "}
                                <button onClick={() => dispatch({ type: "toggled", id: p.id })}>
                                    완료 바꾸기
                                </button>
                                <button onClick={() => dispatch({ type: "removed", id: p.id })}>
                                    삭제
                                </button>
                            </li>
                        )
                    )
                }
            </ul>
        </div>
    )
}

export default PlanBoard;