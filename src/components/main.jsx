import { useEffect, useState } from "react";
import SongBox from "./songbox";
import SongColumn from "./songcolumn";
import { Link } from "react-router";
import {Audio} from 'react-loader-spinner'
function Main({setName,setSetName,sets})
{
    const set=setName;
    let setIndex=0;
    sets.forEach((element,index) => {
        if(element===set)
            setIndex=index;
    });
    const songjson=JSON.parse(localStorage.getItem('song')) ;
    
   // console.log(songjson)
    const [currentSong,setCurrentSong]=useState(songjson);
    const [data,setData]=useState(null);
    const [isLoading,setIsLoading]=useState(true);
    useEffect(()=>{
        async function getData(set) {

        try{
            setIsLoading(true)
            // console.log('fetching')
            const response=await fetch(`http://localhost:5201/allData/${set}`);
          // console.log(response)
            const data1=await response.json();
          //  console.log(data1)
            setData(data1);
            // if(!currentSong)
            // setCurrentSong(data1[0])
        }
        catch(e)
        {
            console.log(e)
        }
        finally{
            // console.log('fin ')
            setIsLoading(false)
        }
    }
    getData(set);
    },[set]);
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
                            <div className="flex text-3xl font-bold justify-center ">
                                <div onClick={()=>{
                                    if(setIndex!==0)
                                        setSetName(sets[setIndex-1]);
                                    else
                                        setSetName(sets[sets.length-1]);
                                }}  className="flex cursor-pointer justify-center items-center border-2 size-8 rounded-full  mr-2" 
                                >
                                {'<'}
                                </div>
                            <div >
                                {set.toUpperCase()}
                            </div>
                            <div onClick={()=>{
                                    if(setIndex+1===sets.length)
                                        setSetName(sets[0]);
                                    else
                                        setSetName(sets[setIndex+1]);
                                }} 
                                className="flex cursor-pointer justify-center items-center border-2 size-8 rounded-full  ml-2"  
                                >
                             {'>'}
                            </div>
                            </div>
                            <div className="">
                                {
                                    data.map(e=>(
                                <SongColumn key={e.index} song={e} setCurrentSong={setCurrentSong}/>
                                    )
                                    )
                                }
                            </div>
                        </div>
                        
                        <SongBox  currentSong={currentSong} setCurrentSong={setCurrentSong} data={data} set={set}/>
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