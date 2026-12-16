function Name({users})
{
    return (
        <>
        <p>
            홍길동님 반갑습니다.
        </p>
        <p>
            {users[0].name}님 반갑습니다.
        </p>
        </>
    );
}

export default Name;