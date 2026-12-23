import { useState } from "react";

const EMPTY = { content: "", time: "", place: "" };

function PlanList({PLANS})
{
    const [plans, setPlans] = useState(PLANS);
    const [nextId, setNextId] = useState(4);
    const [addForm, setAddForm] = useState(EMPTY);
    const [editForm, setEditForm] = useState({id: null, ...EMPTY,});

    function handleToggle(id)
    {
        setPlans
        (
            (prev) =>
            prev.map
            (
                (p) => p.id === id ? {...p, done : ! p.done} : p,
            ),
        );
    }

    function handleAddChange(e)
    {
        const {name ,value} = e.target;
        setAddForm((prev) => ({...prev, [name]: value}));
    }

    function handleAdd(e)
    {
        e.preventDefault();
        if (!addForm.content.trim()) return;
        setPlans
        (
            (prev) =>
            [...prev, {id : nextId, ...addForm, done: false},]
        );
        setNextId((prev) => prev + 1);
        setAddForm(EMPTY);
    }

    function handleEdit(plan)
    {
        setEditForm({id: plan.id, content: plan.content, time: plan.time, place: plan.place,});
    }
 
    function handleEditChange(e)
    {
        const { name, value } = e.target;
        setEditForm((prev) => ({ ...prev, [name]: value }));
    }

    function handleSave(e)
    {
        e.preventDefault();
        if (!editForm.content.trim()) return;
        setPlans
        (
            (prev) => prev.map
            (
                (p) => p.id === editForm.id ? { ...p, ...editForm } : p,
            )
        )
        setEditForm({ id: null, ...EMPTY });
    }

    function handleCancel()
    {
        setEditForm({ id: null, ...EMPTY });
    }

    return (
        <div>
            <h3>일정 추가</h3>
            <form onSubmit={handleAdd}>
                <input name="content" value={addForm.content} onChange={handleAddChange} placeholder="내용" />
                <input name="time" value={addForm.time} onChange={handleAddChange} placeholder="시간" />
                <input name="place" value={addForm.place} onChange={handleAddChange} placeholder="장소" />
                <button type="submit">추가</button>
            </form>
            <h3>일정 목록</h3>
            <ul>
                {
                    plans.map
                    (
                        (p) =>
                        (
                            <li key={p.id}>
                                {p.content} · {p.time} · {p.place}
                                {p.done && " (완료)"}{" "}
                                <button onClick={() => handleToggle(p.id)}>
                                    {p.done ? "완료 취소" : "완료"}
                                </button>
                                <button onClick={() => handleEdit(p)}>수정</button>
                            </li>
                        )
                    )
                }
            </ul>
            <h3>일정 수정</h3>
            <form onSubmit={handleSave}>
                <input name="content" value={editForm.content} onChange={handleEditChange} placeholder="내용" />
                <input name="time" value={editForm.time} onChange={handleEditChange} placeholder="시간" />
                <input name="place" value={editForm.place} onChange={handleEditChange} placeholder="장소" />
                <button type="submit" disabled={editForm.id === null}>
                    저장
                </button>
                <button type="button" onClick={handleCancel}>
                    취소
                </button>
            </form>
        </div>
    )
}

export default PlanList;