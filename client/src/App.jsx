import React from 'react'
// import { Route } from 'react-router-dom'
import { Route,Router,Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import Loginpage from './pages/Loginpage'
import Profilepage from './pages/Profilepage'
const App = () => {
  return (
    <div className="bg-[url('./src/assets/bgImage.svg')] bg-contain">
      <Routes>
        <Route path='/' element={<HomePage/>}/>
         <Route path='/login' element={<Loginpage/>}/>
          <Route path='/profile' element={<Profilepage/>}/>
      </Routes>
    </div>
  )
}

export default App
