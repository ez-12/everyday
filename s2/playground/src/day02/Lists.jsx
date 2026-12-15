const ftuits = ["사과", "바나나", "포도"]
const users =
[
    { id: 1, name: "김철수", age: 20 },
    { id: 2, name: "이영희", age: 21 },
    { id: 3, name: "박민수", age: 22 },
]

function Lists()
{
    return (
        <>
            <h2>과일 목록</h2>
            <ol>
                {ftuits.map((f) => <li key={f}>{f}</li>)}
            </ol>
            <h2>회원 목록</h2>
            <ul>
                {
                    users
                    .map
                    (
                        (u) =>
                        (
                            <li key={u.id}>
                                {u.name} ({u.age}세)
                            </li>
                        )
                    )
                }
            </ul>
            <h2>21세 이상</h2>
            <ul>
                {
                    users
                    .filter
                    (
                        (u) => 
                            u.age >= 21
                    )
                    .map
                    (
                        (u) =>
                            <li key={u.id}>{u.name}</li>
                    )
                }
            </ul>
        </>
    );
}

export default Lists;