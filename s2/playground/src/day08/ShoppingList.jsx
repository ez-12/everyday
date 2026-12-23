import { useState } from "react";
import ShoppingItem from "./ShoppingItem";

function ShoppingList()
{
    const [items, setItems] = useState([]);
    const [nextId, setNextId] = useState(1);
    const [name, setName] = useState("");
    const [editForm, setEditForm] = useState({ id: null, name: "" });

    const left = items.filter((c) => (!c.bought));

    function handleSubmit(e)
    {
        e.preventDefault()
        if (!name.trim()) return;

        setItems
        (
            (prev) => [...prev, {id: nextId, name: name.trim(), count: 1, bought: false}]
        );
        setNextId((prev) => prev + 1);
        setName("");
    }

    function handleChange(id)
    {
        setItems
        (
            (prev) => prev.map
            (
                (p) => p.id === id ? {...p, bought: !p.bought} : p,
            )
        )
    }

    function handleSum(id, total)
    {
        setItems
        (
            (prev) => prev.map
            (
                (p) => p.id === id ? {...p, count: Math.max(1, p.count + total)} : p
            )
        )
    }

    function handleRemove(list)
    {
        setItems((prev) => prev.filter((c) => c.id !== list))
    }

    function handleEdit(it)
    {
        setEditForm({id: it.id, name: it.name, count: it.count,})
    }

    function handleEditChange(e)
    {
        const { name, value } = e.target;
        setEditForm((prev) => ({ ...prev, [name]: value }));
    }

    function handleSave(e)
    {
        e.preventDefault();
        if (!editForm.name.trim()) return;
        setItems
        (
            (prev) => prev.map
            (
                (p) => p.id === editForm.id ? { ...p, name: editForm.name } : p,
            )
        )
        setEditForm({ id: null, name: "" });
    }

    function handleCancel()
        {
            setEditForm({ id: null, name: "" });
        }

    return(
        <div>
            <form onSubmit={handleSubmit}>
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="살 것"/>
                <button type="submit">추가</button>
            </form>
            <p> 남은 것 {left.length}개 / 전체 {items.length}개</p>
            <ul>
                {
                    items.map
                    (
                        (c) =>
                        (
                            <li key={c.id}>
                                <input type="checkbox" onChange={() => handleChange(c.id)} checked={c.bought}/>
                                {c.name}
                                {" "}x{" "}
                                {c.count}
                                {" "}
                                {c.bought ? "(샀음)" : ""}
                                {" "}
                                <button onClick={() => handleSum(c.id, -1)}>-</button>
                                <button onClick={() => handleSum(c.id, 1)}>+</button>
                                <button onClick={() => handleEdit(c)}>수정</button>
                                <button onClick={() => handleRemove(c.id)}>삭제</button>
                            </li>
                        )
                    )
                }
            </ul>
            <ShoppingItem editForm={editForm} onEditChange={handleEditChange} onSave={handleSave} onCancel={handleCancel} />
        </div>
    )
}

export default ShoppingList;