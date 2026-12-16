function NameList({users})
{
    return(
        <ul>
            {
                users
                .map
                (
                    (u) =>
                        <li key={u.id}>NAME : {u.name} ({u.age})</li>
                )
            }
        </ul>
    )
}

export default NameList;