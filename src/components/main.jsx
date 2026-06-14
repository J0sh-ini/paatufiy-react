import { useEffect, useState } from "react";
import SongBox from "./songbox";
import SongColumn from "./songcolumn";
import { Link } from "react-router";
import {Audio} from 'react-loader-spinner'
function Main()
{
    
    const songjson=JSON.parse(localStorage.getItem('song')) ;
    
   // console.log(songjson)
    const [currentSong,setCurrentSong]=useState(songjson);
    const [data,setData]=useState(null);
    const [isLoading,setIsLoading]=useState(true);
    useEffect(()=>{
        async function getData() {

        try{
            setIsLoading(true)
            const response=await fetch(`http://localhost:5201/allData`);
            const data1=await response.json();
            setData(data1);
        }
        catch(e)
        {
            console.log(e)
        }
        finally{
            setIsLoading(false)
        }
    }
    getData();
    },[]);
    useEffect(()=>{
        if(currentSong)
        localStorage.setItem('song',JSON.stringify(currentSong))
    },[currentSong])
   
    return (
        <>
                
       { !isLoading &&
                     <div className="flex ">
                        <div className="">
                            <Link to="/" className="bg-bulu cursor-pointer text-black text-shadow-2xs font-extrabold text-2xl p-4 rounded-tr-full rounded-bl-full hover:rounded-tr-none hover:rounded-bl-none hover:rounded-br-full hover:rounded-tl-full transition-all duration-150 ease ">Paatufiy </Link>
                            <div className="">
                                {
                                    data.map(e=>(
                                <SongColumn key={e.index} song={e} setCurrentSong={setCurrentSong} />
                                    )
                                    )
                                }
                            </div>
                        </div>
                        
                        <SongBox  currentSong={currentSong} setCurrentSong={setCurrentSong} data={data}/>
                    </div>
        
       }
       {
        isLoading && <div className="flex justify-center items-center"><Audio
height="100"
width="100"
color="#35ccbd"
ariaLabel="audio-loading"
wrapperStyle={{marginTop:'300px'}}
wrapperClass="wrapper-class"
visible={true}
/></div>
       }
        </>
    )
}

export default Main