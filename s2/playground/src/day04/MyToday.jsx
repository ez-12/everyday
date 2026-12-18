import { useState } from "react";

const JOBS = ["청소", "숙제", "운동",]


function MyToday()
{
    const [todos, setTodos] = useState([]);
    const [nextId, setNextId] = useState(1);
    const [doneIds, setDoneIds] = useState([]);

    function handleToday(title)
    {
        if (todos.find((list) => list.text === title))return;
        setTodos([...todos, { id: nextId, text: title}]);
        setNextId((prev) => prev + 1);
    }

    function handleComplete(arr)
    {
        setDoneIds((prev) => [...prev, arr])
    }

    return (
        <div>
            {
                JOBS
                .map
                (
                    (c) =>
                    (
                        <button key={c} onClick={() => handleToday(c)}>
                            {c} 추가
                        </button>
                    )
                )
            }
            <p>
                남은일 : 개 / 전체 : {todos.length}개
            </p>
            <ul>
                {
                    todos
                    .map
                    (
                        (c) =>
                        (
                            <li key={c}>
                                {c.text}{doneIds ? "(완료)" : "" }<button onClick={() => handleComplete(c.id)}>{doneIds ? "취소" : "완료"}</button><button>삭제</button>
                            </li>
                        )
                    )
                }
            </ul>
        </div>
    )
}

export default MyToday;