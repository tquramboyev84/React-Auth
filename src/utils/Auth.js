import { v4 as uuidv4, v4 } from 'uuid';
// isAuntificated
export const isAuntificated = () =>{
    return localStorage.getItem("token") !== null
}

// Registratsiya
export const registr=(name,emil,password)=>{
    const users=JSON.parse(localStorage.getItem("users")) || []
    const new_user={
        name:name,
        emil:emil,
        password:password,
        id:uuidv4()
    }
    users.push(new_user)
    localStorage.setItem("users",JSON.stringify(users))

}
// Login

export const login=(username,password)=>{
    const users=JSON.parse(localStorage.getItem("users")) || []
    const user = users.find((u)=>{
        return u.name===username && u.password===password 
    })
    
    
    if(user){
        localStorage.setItem("token",user.id)
        localStorage.setItem("currentUser",JSON.stringify(user))
        window.location.href="/"
    }
}