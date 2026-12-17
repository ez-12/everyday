function UserDetail({ user })
{
    if (!user) return <p>회원을 선택하세요</p>

    return (
        <p>
            ID : {user.id} / NAME : {user.name} / AGE : {user.age}
        </p>
    )
}

export default UserDetail;