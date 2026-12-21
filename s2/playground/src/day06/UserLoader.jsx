import { useEffect, useState } from "react";

function UserLoader()
{
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect
    (
        () =>
        {
            async function load()
            {
                try
                {
                    const response = await fetch("data/users.json");

                    if (!response.ok)
                    {
                        throw new Error(`상태 코드 ${response.status}`);
                    }

                    const data = await response.json();

                    setUsers(data);
                }
                catch (err)
                {
                    setError(`불러오지 못했습니다 (${err.message})`);
                }
                finally
                {
                    setLoading(false)
                }
            }
            load();
        }, []
    );
    
    if (loading) return <p>불러오는 중...</p>
    if (error) return <p>{error}</p>

    return (
        <ul>
            {
                users
                .map
                (
                    (u) =>
                    (
                        <li key={u.id}>
                            {u.name} ({u.city})
                        </li>
                    )
                )
            }
        </ul>
    )
}

export default UserLoader;