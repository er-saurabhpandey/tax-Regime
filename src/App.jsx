
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import Page4 from './components/Page4'
import Page3 from './components/Page3'
import Page2 from './components/Page2'
import Page1 from './components/Page1'
function App() {
  

  return (
    <BrowserRouter>
      
       <Routes>
          <Route path='/' element={<Page1/>} />
          <Route path='page2' element={<Page2/>} />
          <Route path='page3' element={<Page3/>} />
          <Route path='page4' element={<Page4/>} />
       </Routes>
    </BrowserRouter>
  )
}

export default App
