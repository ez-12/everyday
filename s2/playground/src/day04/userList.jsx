function UserList({ users, selectedId, onSelect })
{

    return (
        <ul>
            {
                users
                .map
                (
                    (u) =>
                    (
                        <li key={u.id} onClick={() => onSelect(u)}>
                            {u.name}{u.id === selectedId && "(선택)"}
                        </li>
                    )
                )
            }
        </ul>
    )
}

export default UserList;