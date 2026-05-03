
import heroImg from './assets/hero.png'
import './App.css'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import MyIntroduce from './MyIntroduce'

function App() {

  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<MyIntroduce/>}/>
    </Routes>
    </BrowserRouter>
 )
}

export default App
