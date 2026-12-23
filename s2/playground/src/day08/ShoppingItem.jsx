function ShoppingItem({editForm, onEditChange, onSave, onCancel})
{
    return (
        <div>
            <h3>이름 수정</h3>
            <form onSubmit={onSave}>
                <input name="name" value={editForm.name} onChange={onEditChange}/>
                <button type="submit" disabled={editForm.id === null}>저장</button>
                <button type="button" onClick={onCancel}>취소</button>
            </form>
        </div>
    )
}

export default ShoppingItem;