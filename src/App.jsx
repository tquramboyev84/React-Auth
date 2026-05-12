import { useState } from 'react'
import { BrowserRouter,Route,Routes } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Regitratsiya from './pages/Regitratsiya'
import PublicRute from './routes/PublicRute'
function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/login' element={<Login/>}/>
          <Route path='/registratsiya' element={<Regitratsiya/>} />
          <Route path='/' element={
            <PublicRute>
              <Home/>
            </PublicRute>
          }/>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
