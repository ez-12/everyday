function Profile({ user })
{
  return (
    <p>{user.name}({user.age})</p>
  )
}

export default Profile;