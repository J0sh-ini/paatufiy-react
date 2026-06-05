import express from 'express';
import {promises as fsp} from 'fs';
import fs from 'fs';
import path from 'path';
import * as mm from 'music-metadata';
import sharp from 'sharp';
import cors from 'cors'
const app = express();
app.use(cors());

const port=5201;
app.get('/allData/:folder',async (req,res)=>{
  const add=String(req.params.folder);
  const data=await fsp.readdir(path.join('E:','paatufiy','database',add));
  let resdata=[];
  let nameend,songstart,songend,index=1;
  for(const e of data){
    const filepath=path.join('E:','paatufiy','database',add,e);
    const metadata=await mm.parseFile(filepath);
    
    const picture=metadata.common.picture?.[0];
    const buffer= picture?await sharp(picture.data)
    .resize(200, 200, { fit: 'cover' }) 
    .jpeg({ quality: 60 })              
    .toBuffer():'null';
    songstart=nameend+2;
    songend=e.indexOf('.mp3');
    // console.log(metadata.common.artist)
    resdata.push({
      index:index,
      artist:String(metadata.common.artists) || String(metadata.common.artist) || 'noName in file',
      songname:metadata.common.title || e.substring(songstart,songend),
      fileName:e,
      image:picture?`data:${picture.format};base64,${buffer.toString('base64')}`:''
    });
    index++;
    
  }
  res.send(resdata);
});
app.get('/image/:set/:filename',async(req,res)=>{
   const set = decodeURIComponent(String(req.params.set));
  const fname = decodeURIComponent(String(req.params.filename));
  const filepath=path.join('E:','paatufiy','database',set,fname);
  // console.log('recieved req',filepath)
  if(!fs.existsSync(filepath.normalize('NFC')))
     {
    
      res.status(404).send('file not found');
     }
    else{
          const metadata=await mm.parseFile(filepath);
          const picture=metadata.common.picture?.[0];

//  const stat=fs.statSync(filepath);
  res.set(
    'Content-Type',picture.format
  );
  res.send(picture.data);
  // const readStream=fs.createReadStream(filepath);
  // // console.log('sending data')
  // readStream.pipe(res);
    }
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


