import { Link } from "react-router";
function Home({setSetName,sets})
{

    return (
       <div className="flex  items-center justify-center mt-5"> 
        <Link to={'/main'} >
            <div className="flex flex-col space-y-10">
              {
                sets.map(set => {
                  return <div className="pill cursor-pointer" onClick={()=>{
                          setSetName(set);
                          localStorage.setItem('set', set)
                          }  
                          }>
                            {set}
                        </div>
                })
              }
            </div> 
                        
      </Link>
        </div>
    )
}

export default Home
