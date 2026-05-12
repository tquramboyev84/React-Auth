import React from 'react'

function Home() {
  const user_name=JSON.parse(localStorage.getItem("currentUser"))
  return (
    <div>
      <h1>Home</h1>
      <h1>{user_name.name}</h1>
      <button onClick={()=>{
        localStorage.removeItem("currentUser")
        window.location.reload()
        localStorage.removeItem("token")
      }}>Log out</button>
    </div>
  )
}

export default Home