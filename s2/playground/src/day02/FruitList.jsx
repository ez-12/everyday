function FruitList()
{
    const fruits = ["사과", "바나나", "포도", "수박"];

    return (
        <ol>
            {
                fruits
                .map
                (
                    (u) =>
                    <li key={u}>{u}</li>
                )
            }
        </ol>
    );
}

export default FruitList;