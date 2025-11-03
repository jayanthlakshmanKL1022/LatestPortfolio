
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import Home from './Home'
import Contacts from './Contact'
import ExperienceCard from './Experience'

function App() {


  return (
    <>
     <BrowserRouter>
   

      <Routes>
    
       <Route path="/" element={<Home/>} />
       <Route path="/contact" element={<Contacts/>}/>
       <Route path="/experience" element={<ExperienceCard/>}/>
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
