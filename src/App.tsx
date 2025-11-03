
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import Home from './Home'
import Contacts from './Contact'
import ExperienceCard from './Experience'
import About from './About'
import Projects from './Projects'

function App() {
  return (
    <>
     <BrowserRouter>
      <Routes>
    
       <Route path="/contact" element={<Contacts/>}/>
       <Route path="/experience" element={<ExperienceCard/>}/>
       <Route path="/about" element={<About/>}/>
       <Route path="/" element={<Projects/>}/>
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
