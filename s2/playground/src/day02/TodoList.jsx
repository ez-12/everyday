const todos = ["빨래"]

function TodoList()
{
    return(
        <>
            {
                todos.length === 0 ?
                <p>할 일이 없습니다</p> :
                <ul>
                   {
                    todos
                    .map
                    (
                        (u) => <li key={u}>{u}</li>
                    )
                   }
                </ul>
            }
        </>
    );
}

export default TodoList;