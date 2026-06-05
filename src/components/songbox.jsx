import { useCallback, useEffect, useRef, useState } from 'react';
import useTitleChange from './useTitleChange';
import playbtn from '../assets/playButton.png'
import pausebtn from '../assets/pauseButton.png'
import nextbtn from '../assets/next.png'
import ElectricBorder from './ElectricBorder';
function SongBox({currentSong,set={},setCurrentSong={},data=[]}){
    const audioUrl=`http://localhost:5201/song/${set}/${currentSong.fileName}`;
    const imageUrl=`http://localhost:5201/image/${set}/${currentSong.fileName}`;
    //  console.log(imageUrl)
const [currentTime,setCurrentTime]=useState(0);
const [Duration,setDuration]=useState(0);
const audioElement=useRef(null);
const [buffered,setBuffered]=useState(0);
const [playedPercent,setPlayedPercent]=useState(0);
const [playPauseImg,setplayPauseImg]=useState(pausebtn)
useTitleChange(currentSong?.songname);
const onEnd=useCallback(()=>{
       if(currentSong?.index!==data.length)
        setCurrentSong(data[currentSong?.index])
        else
            setCurrentSong(data[0])
    } , [currentSong,data,setCurrentSong])
const prevSong=useCallback(()=>
{   if(currentSong?.index!==1)
    setCurrentSong(data[currentSong?.index-2])
    else
        setCurrentSong(data[data.length-1])
},[currentSong,data,setCurrentSong]);
useEffect(()=>{
    const handleKeyDown=(event)=>{
        if(event.code==='Space')
            {
                event.preventDefault();
                const el=audioElement.current;
            if(el)
            {
                if(el?.paused)
                {
                    setplayPauseImg(pausebtn)
                    el?.play();
                }
                else{
                    el?.pause();
                    setplayPauseImg(playbtn)
                }
            }
        }
          else if(event.code==='ArrowLeft')
        {   
            prevSong();
        }
        else if(event.code==='ArrowRight')
        {
            onEnd();
        }
    };
    window.addEventListener('keydown', handleKeyDown);
    return ()=>{window.removeEventListener('keydown', handleKeyDown)}
},[onEnd,prevSong]);
  if(!data || data.length==0)return <></>
    function formatTime(seconds)
    {
        const min=Math.floor(seconds/60);
        seconds=Math.floor(seconds%60)
        if(seconds<10)
            return min+':0'+seconds
        return min+":"+seconds;
    }
    function onMetaDataLoaded()
    {
        if(audioElement.current)
        {
            setDuration(audioElement.current?.duration)
        }
    }
    

    function onSeek(e)
    {
        if(audioElement.current)
            {
            audioElement.current.currentTime=parseFloat(e.target.value);
            setCurrentTime(audioElement.current?.currentTime);

        }
    }
    function updateBuffer()
    {
        const el=audioElement.current;
        
            if(el?.buffered.length>0 && el?.duration)
            {
                const bufferedEnd=el?.buffered.end(el?.buffered.length-1);
                const perc=(bufferedEnd/el?.duration)*100;
                setBuffered(perc);
            }
    }
    function updateProgress()
    {
        if(audioElement.current)
        {

            setCurrentTime(audioElement.current?.currentTime);
            setPlayedPercent(currentTime/Duration*100);
        }
    }
    function togglePlay()
    {
        const el=audioElement.current;
        if(el)
        {
            if(el?.paused)
            {
                setplayPauseImg(pausebtn)
                el?.play();
            }
            else{
                el?.pause();
                setplayPauseImg(playbtn)
            }
        }
    }
    function randomize()
    {
        const randind=Math.floor(Math.random()*(data.length));
        setCurrentSong(data[randind]);
    }
    return( <>
        
  <div className="fixed w-screen bottom-0 max-h-40 md:right-0 md:top-0 md:max-w-90 md:h-screen bg-black z-1 " >
        <ElectricBorder
            color="#7df9ff"
            speed={0.5}
            chaos={0.02}
            thickness={3}
            style={{ borderRadius: 16 }}
            
            >
            <div className='flex md:flex-col space-x-2  md:max-w-90 md:h-screen items-center justify-center md:justify-none md:items-stretch bg-black'>
                <a href={`#song${currentSong.index}`}>
                    <div className="hidden md:block cursor-pointer text-4xl font-extrabold">Now Playing</div>
                </a>
                <img src={imageUrl} alt="album art" className="h-30 w-30 rounded-full md:h-auto md:w-auto md:rounded-none"/>
                <div className='flex flex-col space-y-2'>

                    <div className="text-2xl overflow-hidden">{currentSong?.songname}</div>
                    <div className="hidden md:block text-md ">{currentSong?.artist}</div>
                    <div className="flex space-x-1">
                        <span>{formatTime(currentTime)}</span>
                        <div className="relative h-1.5 w-full rounded-b-sm bg-transparent z-2 cursor-pointer">
                            <div className="bg-bulu z-4 top-2 left-0 h-full absolute rounded-sm transition-all duration-200 ease cursor-pointer" style={{width:playedPercent+'%'}}>
        
                            </div>
                            <div className=" cursor-pointer" style={{width:buffered+'%'}}>

                            </div>
                            <input type="range" step="0.1"
                            min={0} max={Duration}
                            value={currentTime}
                            onInput={(e)=>onSeek(e)}
                            className='bg-none cursor-pointer h-full w-full  appearance-none absolute z-10 m-0 top-2'
                            /> 
                        </div>
                        <span>{formatTime(Duration)}</span>
                    </div>
                    
                    
                    <div className="flex justify-between">
                        <audio id='player' autoPlay onEnded={onEnd}
                        src={audioUrl}
                        onTimeUpdate={updateProgress}
                        onProgress={updateBuffer}
                        onLoadedMetadata={onMetaDataLoaded}
                        ref={audioElement}
                        crossOrigin='anonymous'
                            >
                        Playback error
                        </audio>
                        <div className="flex justify-center items-center relative group w-14 h-14">
                            <div className='absolute left-3 rounded-full bg-bulu w-14 h-14 opacity-0 group-hover:opacity-85 group-hover:blur-md transition-all duration-800 ease'></div>
                            <button  id="prevBtn" onClick={prevSong} className="rounded-full relative">
                                <img src={nextbtn} alt="prev" className="relative cursor-pointer rounded-full w-11 ml-5 rotate-180 hover:w-13 hover:h-13 transition-all duration-300 ease-in-out  "/>
                            </button>
                        </div>
                        <div className="flex justify-center items-center relative group w-14 h-14">
                                <div className='absolute left-0 rounded-full bg-bulu w-14 h-14 opacity-0 group-hover:opacity-85 group-hover:blur-md transition-all duration-800 ease'></div>
                                <button id="playBtn"  onClick={togglePlay}>
                                    <img src={playPauseImg} className="relative cursor-pointer rounded-full  w-11 hover:w-13 hover:h-13 transition-all duration-300 ease-in-out" alt="play"/>
                                </button>
                        </div>
                        <div className="flex justify-center items-center relative group w-14 h-14">
                            <div className='absolute -left-1.5 rounded-full bg-bulu w-14 h-14 opacity-0 group-hover:opacity-85 group-hover:blur-md transition-all duration-800 ease'></div>
                            <button id="nextBtn" onClick={onEnd} >
                                <img src={nextbtn} alt="next" className="relative cursor-pointer rounded-full w-11 mr-5 hover:w-13 hover:h-13 transition-all duration-300 ease-in-out"/>
                            </button>
                        </div>    
                    </div> 
                </div>
                <div className="flex justify-center items-center">
                    <button className='md:pill cursor-pointer hidden md:block mb-2' onClick={randomize}>Randomizer</button>
                </div>
            </div>
    </ElectricBorder>
</div>

    </>)
}
export default SongBox