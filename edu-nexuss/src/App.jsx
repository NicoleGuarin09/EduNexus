import { useState } from 'react'
import{BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import Inicio  from './Páginas/Inicio'
import Contacto from './Páginas/Contacto'
import Registro from './Páginas/Registro'

function App() {
  return (
    <Router>
      <Routes>
        <Route path='/Inicio' element={<Inicio/>} />
        <Route path='/Contacto' element={<Contacto/>} />
        <Route path='/Registro' element={<Registro/>} />
      </Routes>
    </Router>
   
  )
  
       
}

export default App
