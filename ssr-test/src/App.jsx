

import { Routes, Route} from 'react-router-dom'
import MyIntroduce from './MyIntroduce'
import Notfound from './NotFound'
import Home from './Home'
import Detail from './Detail'
import Nav from './Nav'

function App({ serverData }) {

  return (
    <>
      <Nav/>
    <Routes>
      <Route path='/' element={<MyIntroduce serverData={serverData}/>}/>
      <Route path='/detail' element={<Detail/>}/>
      <Route path='/home' element={<Home/>}/>
      <Route path='*' element={<Notfound/>}/>
    </Routes>
    </>
    
 )
}

export default App
