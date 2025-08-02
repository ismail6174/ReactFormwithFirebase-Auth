import React from 'react'
import LogIn from './Screens/LogIn'
import { Route, Routes } from 'react-router-dom'
import SignUp from './Screens/SignUp'
import Footer from './Screens/Footer'

const App = () => {
  return (
    <>
 <Routes>
  <Route path='/' element={<SignUp/>}/>
  <Route path="/login" element={<LogIn/>}/>

 </Routes>
 <Footer/>
    </>
  )
}

export default App
