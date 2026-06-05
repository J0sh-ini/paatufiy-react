import { useState } from 'react'
import Home from './components/home'
import {BrowserRouter,Link,Route,Routes} from 'react-router'
import Main from './components/main'
import LightRays from './components/LightRays'
function App() {
  const tempSet=localStorage.getItem('set') || 'set 2';
  const [setName,setSetName]=useState(tempSet);
  const sets=['set 1','set 2','set 3','set 4','set 5']
  return (
    <>
      <BrowserRouter>
     

      <Routes>
        <Route path="/" element={<Home  setSetName={setSetName} sets={sets}/> } />
        <Route path="/main" element={<Main setName={setName} setSetName={setSetName} sets={sets}/>} />
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
