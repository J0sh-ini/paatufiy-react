import express from 'express';
import {promises as fsp} from 'fs';
import fs from 'fs';
import path from 'path';
import * as mm from 'music-metadata';
import sharp from 'sharp';
import cors from 'cors'
const app = express();
const corsOptions = {
  origin: 'http://localhost:5173',
  methods: ['GET', 'POST', 'OPTIONS'],
  credentials: true,
};
app.use(cors(corsOptions));

const port=5200;
app.get('/allData/:folder',async (req,res)=>{
  const add=String(req.params.folder);
  const data=await fsp.readdir(path.join('E:','paatufiy','database',add));
  let resdata=[];
  let nameend,songstart,songend,index=1;
 // console.log(data[0])
  for(const e of data){
    const filepath=path.join('E:','paatufiy','database',add,e);
    const metadata=await mm.parseFile(filepath);
    const picture=metadata.common.picture?.[0];
    const buffer= picture?await sharp(picture.data)
    .resize(200, 200, { fit: 'cover' }) 
    .jpeg({ quality: 60 })              
    .toBuffer():'null';
    nameend=e.indexOf('-')-1;
    songstart=nameend+2;
    songend=e.indexOf('.mp3');
    resdata.push({
      index:index,
      artist:e.substring(0,nameend),
      songname:e.substring(songstart,songend),
      image:picture?`data:${picture.format};base64,${buffer.toString('base64')}`:''
    });
    index++;
    
  }
  res.send(resdata);
});
app.get('/song/:set/:filename',(req,res)=>{
  const set = decodeURIComponent(String(req.params.set));
  const fname = decodeURIComponent(String(req.params.filename));
  const filepath=path.join('E:','paatufiy','database',set,fname);
  // console.log('recieved req',filepath)
  if(!fs.existsSync(filepath.normalize('NFC')))
     {
    
      res.status(404).send('file not found');
     }
    else{
 const stat=fs.statSync(filepath);
  res.writeHead(200,{
    'Content-Type':'audio/mpeg',
    'Content-Length':stat.size,
    'Accept-Ranges': 'bytes'
  });
  const readStream=fs.createReadStream(filepath);
  // console.log('sending data')
  readStream.pipe(res);
    }
 
});
  app.listen(port, (error) => {
    if (error) {
      throw error;
    }

    console.log(`Node Express server listening on http://localhost:${port}`);
  });


