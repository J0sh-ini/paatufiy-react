import { Link } from "react-router";
function Home({setSetName})
{

    return (
       <div className="flex  items-center justify-center mt-5"> 
        <Link to={'/main'} >
            <div className="flex flex-col space-y-10">
<div className="pill " onClick={()=>{
        setSetName('set 1');
        localStorage.setItem('set', 'set 1')
        }  
        }>
          set 1
        </div>
      
      <div className="pill"onClick={()=>{
        setSetName('set 2');
        localStorage.setItem('set', 'set 2');
      }}>
        set 2
      </div>
      <div className="pill" onClick={()=>{
        setSetName('set 3');
        localStorage.setItem('set', 'set 3')
      }}>
        set 3
      </div>
      <div className="pill" onClick={()=>{
        setSetName('set 4');
        localStorage.setItem('set', 'set 4')
      }}>
        set 4
      </div>
      <div className="pill" onClick={()=>{
        setSetName('set 5');
        localStorage.setItem('set', 'set 6')
      }}>
        set 5
      </div>
            </div>
                        
      </Link>
        </div>
    )
}

export default Home
