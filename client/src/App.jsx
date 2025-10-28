import React, { useContext } from 'react'
// import { Route } from 'react-router-dom'
import { Navigate, Route,Router,Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import Loginpage from './pages/Loginpage'
import Profilepage from './pages/Profilepage'
import {Toaster} from"react-hot-toast"
import { AuthContext } from '../context/Authcontext'
const App = () => {
  const {authUser}=useContext(AuthContext)
  return (
    
    <div className="bg-[url('./src/assets/bgImage.svg')] bg-contain">
      <Toaster/>
      <Routes>
        <Route path='/' element={authUser ? <HomePage/> : <Navigate to="/login"/>}/>
         <Route path='/login' element={!authUser ?<HomePage/>:<Navigate to="/"/>}/>
          <Route path='/profile' element={authUser ? <Profilepage/> : <Navigate to="/login"/>}/>
      </Routes>
    </div>
  )
}

export default App
