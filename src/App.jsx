import { useState } from 'react'
import Home from './components/home'
import {BrowserRouter,Link,Route,Routes} from 'react-router'
import Main from './components/main'
function App() {
  const tempSet=localStorage.getItem('set') || 'set 2';
  const [setName,setSetName]=useState(tempSet);

  return (
    <>
    
      <BrowserRouter>
     

      <Routes>
        <Route path="/" element={<Home  setSetName={setSetName}/> } />
        <Route path="/main" element={<Main setName={setName} />} />
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
