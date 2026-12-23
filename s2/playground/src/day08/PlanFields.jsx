import { EMPTY } from "./PlanList";

function PlanFields({setPlans, editForm, setEditForm})
{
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

export default PlanFields;