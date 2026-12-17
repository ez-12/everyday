import { useState } from "react";
import UserList from "./UserList";
import UserDetail from "./UserDetail";

const users =
[
    { id: 1, name: "김철수", age: 20 },
    { id: 2, name: "이영희", age: 21 },
    { id: 3, name: "박민수", age: 22 },
];

function Members()
{
    const [selected, setSelected] = useState(null);

    function handleSelect(user)
    {
        setSelected(user);
    }
    return (
        <div>
            <h2>회원 목록</h2>
            <UserList users={users} selectedId={selected?.id} onSelect={handleSelect}/>
            <h2>회원 상세</h2>
            <UserDetail user={selected}/>
        </div>
    )
}

export default Members;