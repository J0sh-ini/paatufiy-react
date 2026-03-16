import { useEffect, useRef, useState } from 'react';
import useTitleChange from './useTitleChange';
import playbtn from '../assets/playButton.png'
import pausebtn from '../assets/pauseButton.png'
import nextbtn from '../assets/next.png'
function SongBox({currentSong,set={},setCurrentSong={},data=[]}){
    // console.log(currentSong)
    const song=currentSong;
    const songname=`${song.artist} -${song.songname}.mp3`
    const audioUrl=`http://localhost:5200/song/${set}/${songname}`;
const [currentTime,setCurrentTime]=useState(0);
const [Duration,setDuration]=useState(0);
const audioElement=useRef(null);
const [buffered,setBuffered]=useState(0);
const [playedPercent,setPlayedPercent]=useState(0);
const [playPauseImg,setplayPauseImg]=useState(pausebtn)
useTitleChange(currentSong.songname);
useEffect(()=>{
    const handleKeyDown=(event)=>{
        if(event.code==='Space')
            {
                event.preventDefault();
                const el=audioElement.current;
            if(el)
            {
                if(el.paused)
                {
                    setplayPauseImg(pausebtn)
                    el.play();
                }
                else{
                    el.pause();
                    setplayPauseImg(playbtn)
                }
            }
        }
    };
    window.addEventListener('keydown', handleKeyDown);
    return ()=>{window.removeEventListener('keydown', handleKeyDown)}
},[])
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
            setDuration(audioElement.current.duration)
        }
    }
    

    function onSeek(e)
    {
        if(audioElement.current)
            {
            audioElement.current.currentTime=parseFloat(e.target.value);
            setCurrentTime(audioElement.current.currentTime);

        }
    }
    function updateBuffer()
    {
        const el=audioElement.current;
        
            if(el.buffered.length>0 && el.duration)
            {
                const bufferedEnd=el.buffered.end(el.buffered.length-1);
                const perc=(bufferedEnd/el.duration)*100;
                setBuffered(perc);
            }
    }
    function updateProgress()
    {
        if(audioElement.current)
        {

            setCurrentTime(audioElement.current.currentTime);
            setPlayedPercent(currentTime/Duration*100);
        }
    }
    function onEnd()
    {   if(currentSong.index+1!==data.length)
        setCurrentSong(data[currentSong.index+1])
        else
            setCurrentSong(data[0])
    }
    function prevSong()
    {   if(currentSong.index!==0)
        setCurrentSong(data[currentSong.index-1])
        else
            setCurrentSong(data[data.length-1])
    }
    function togglePlay()
    {
        const el=audioElement.current;
        if(el)
        {
            if(el.paused)
            {
                setplayPauseImg(pausebtn)
                el.play();
            }
            else{
                el.pause();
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
    <div className="fixed right-0 top-0 flex flex-col space-y-2  max-w-90 h-screen bg-black z-1 " >
    <div className="text-4xl font-extrabold">Now Playing</div>
    <img src={currentSong.image} alt="album art" className=""/>
    <div className="text-2xl">{currentSong.songname}</div>
    <div className="text-md">{currentSong.artist}</div>
    <div className="flex space-x-1">
        <span>{formatTime(currentTime)}</span>
        <div className="relative h-1.5 w-full rounded-b-sm bg-black z-2">
            <div className="bg-bulu z-4 top-2 left-0 h-full absolute rounded-sm transition-all duration-200 ease" style={{width:playedPercent+'%'}}></div>
        <div className="bg-darkbulu z-3 top-2 left-0 h-full absolute rounded-sm transition-all duration-200 ease" style={{width:buffered+'%'}}></div>
        <input type="range" step="0.1"
        min={0} max={Duration}
        value={currentTime}
        onInput={(e)=>onSeek(e)}
        // (input)="onSeek($event)" 
            className='bg-none h-full w-full  appearance-none absolute z-10 m-0 top-2'/> 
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
        <img src={nextbtn} alt="prev" className="relative rounded-full w-11 ml-5 rotate-180 hover:w-13 hover:h-13 transition-all duration-300 ease-in-out  "/>
    </button>
    </div>
    <div className="flex justify-center items-center relative group w-14 h-14">
        <div className='absolute left-0 rounded-full bg-bulu w-14 h-14 opacity-0 group-hover:opacity-85 group-hover:blur-md transition-all duration-800 ease'></div>
     <button id="playBtn"  onClick={togglePlay}>
        <img src={playPauseImg} className="relative rounded-full  w-11 hover:w-13 hover:h-13 transition-all duration-300 ease-in-out" alt="play"/>
    </button>
    </div>
    <div className="flex justify-center items-center relative group w-14 h-14">
        <div className='absolute -left-1.5 rounded-full bg-bulu w-14 h-14 opacity-0 group-hover:opacity-85 group-hover:blur-md transition-all duration-800 ease'></div>
    <button id="nextBtn" onClick={onEnd} >
        <img src={nextbtn} alt="next" className="relative rounded-full w-11 mr-5 hover:w-13 hover:h-13 transition-all duration-300 ease-in-out"/>
    </button>
    </div>
   
    
    </div> 
    <button className='pill ml-2.5 mt-10 ' onClick={randomize}>Randomizer</button>
</div>

    </>)
}
export default SongBox