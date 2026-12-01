import { Routes, Route } from 'react-router-dom'
import Myprofile from './Components/Home'
import Skill from './Components/Skill'
import Project from './Components/Project'
import Contact from './Components/Contact'

function App() {
  return (
    <Routes>
      <Route path='/' element={<Myprofile/>}/>
      <Route path='/Skill' element={<Skill/>}/>
      <Route path='/Project' element={<Project/>}/>
      <Route path='/Contact' element={<Contact/>}/>
    </Routes>
  );
}

export default App;
