import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import {promises as fsp} from 'fs';
import fs from 'fs';
import path from 'path';
import pg from 'pg';
import * as mm from 'music-metadata';
import cors from 'cors';
const databaseUser=process.env.DATABASE_USER;
const databaseHost=process.env.DATABASE_HOST;
const database=process.env.DATABASE_NAME;
const databasePort=process.env.DATABASE_PORT;
const databasePassword=process.env.DATABASE_PASSWORD;
const songsFilePath=process.env.SONGS_DATA_PATH;
const port=process.env.SERVER_PORT;


const {Client} =pg;
const app = express();
app.use(cors());
app.use(express.json());

const dbconfig={
  user:databaseUser,
  host: databaseHost,
  database: database,
  password: databasePassword,
  port:databasePort
};

let allData=[];

async function fetchMetaData()
{
  const client=new Client(dbconfig);
  try{
    await client.connect();
    const query='select * from metadata order by index';
    const res=await client.query(query);
    console.log("Received ",res.rowCount," rows");
    return res.rows;

  }
  catch(e)
  {
    console.log("db error",e);
  }
  return [];
}
app.get('/allData',async (req,res)=>{
  res.send(allData);
});


app.get('/image/:filename',async(req,res)=>{
  const fname = decodeURIComponent(String(req.params.filename));
  const filepath=path.join(songsFilePath,fname);
  if(!fs.existsSync(filepath.normalize('NFC')))
     {
    
      res.status(404).send('file not found');
     }
    else{
          const metadata=await mm.parseFile(filepath);
          const picture=metadata.common.picture?.[0];
  res.set(
    'Content-Type',picture.format
  );
  res.send(picture.data);
    }
});

app.get('/song/:filename',async (req,res)=>{
  const fname = decodeURIComponent(String(req.params.filename));
  const filepath=path.join(songsFilePath,fname);

  try{
    await fsp.access(filepath);
    const stat=await fsp.stat(filepath);
    res.writeHead(200,{
      'Content-Type':'audio/mpeg',
      'Content-Length':stat.size,
      'Accept-Ranges': 'bytes'
    });
  }
  catch{
    return res.status(404).send('file not found');
  }
  const readStream=fs.createReadStream(filepath);
  readStream.pipe(res);
    }
 
);

app.listen(port, async (error) => {
  if (error) {
    throw error;
  }

  console.log(`Node Express server listening on http://localhost:${port}`);
  allData = await fetchMetaData();
});