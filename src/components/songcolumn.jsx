import playbtn from '../assets/playButton.png';
function SongColumn({song,setCurrentSong})
{
    const imageUrl=`http://localhost:5201/image/${song.filename}`;
    
    
    
    return( <>
    
       
    <div className="relative md:grid md:grid-cols-2 flex justify-space-between hover:border-bulu hover:border-2 hover:translate-x-4 transtion-all duration-100 " id={`song${song.index}`} >
        <div className="flex h-23 space-y-4">
    <div className='p-4'>
        {song?.index}
    </div>
    <img src={imageUrl} className="rounded-full hover:rounded-3xl transition-all duration-400 ease-in-out" alt="album art"
    loading='lazy'/>
    <div className="flex flex-col space-y-1.5 pl-4" >
        <div className="font-bold text-lg overflow-hidden">
            {song?.songname}
        </div>
        <div className="text-sm" >
            {song?.artist}
        </div>
    </div>
    
    
</div>
<div className="relative group flex items-center justify-center h-14 w-14 mt-3.5">
<div className="absolute -inset-1  h-14 w-14 rounded-full bg-bulu opacity-0 group-hover:opacity-75 group-hover:blur-sm transition-all duration-700 ease"></div>
<button onClick={()=>{
    setCurrentSong(song)
}}  className="relative">
        <img src={playbtn} className="relative cursor-pointer rounded-full h-11 w-11 hover:w-13 hover:h-13 transition-all duration-300 ease-in-out" alt="play"
        /></button>
    </div>
        </div>
    
       
    </>)
}
export default SongColumn