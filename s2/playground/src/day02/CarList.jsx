const carList =
[
    { id: 1, color: "red", brand: "람보르기니" },
    { id: 2, color: "gray", brand: "포르쉐" },
    { id: 3, color: "black", brand: "마쉐라티" },
]

function CarList()
{
    return(
        <table>
            <tbody>
                    {
                        carList
                        .map
                        (
                            (u) =>
                            (
                                <tr key={u.id}>
                                    <td>{u.id}</td>
                                    <td>{u.color}</td>
                                    <td>{u.color === "red" ? <b>{u.brand}</b> : <>{u.brand}</>}</td>
                                </tr>
                            )
                        )
                    }
            </tbody>
        </table>
    );
}

export default CarList;