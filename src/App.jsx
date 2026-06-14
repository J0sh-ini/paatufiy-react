import {BrowserRouter,Link,Route,Routes} from 'react-router'
import Main from './components/main'
import LightRays from './components/LightRays'
function App() {
  return (
    <>
      <BrowserRouter>
     

      <Routes>
        
        <Route path="/" element={<Main />} />
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
