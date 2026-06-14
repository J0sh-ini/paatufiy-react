import pg from 'pg';
import * as mm from 'music-metadata';
import {promises as fsp} from 'fs';
// import fs from 'fs';
import path from 'path';

const {Client}=pg;
const dbconfig={
    user:'postgres',
    host : 'localhost',
    database : 'PaatufiyDB',
    password: 'amaliksk',
    port :5432
};

async function storeData(folderpath) {
    const client=new Client(dbconfig);
    try{
        await client.connect();
        console.log("Connected to pg");
        const allFiles=await fsp.readdir(folderpath);
        console.log("Read files");
        let index=0;
        for(const file of allFiles){
            const filepath=path.join(folderpath,file);
            const metadata=await mm.parseFile(filepath);
            index++;
            const nameend=file.indexOf('-'),songstart=nameend+2,songend=file.indexOf('.mp3');
            const artist=String(metadata.common.artists) || String(metadata.common.artist) || 'noName in file';
            const songname=String(metadata.common.title) || file.substring(songstart,songend);
            const data=[index,artist,songname,file];
            console.log('processed song ',index);
            const query=`INSERT INTO metadata (index,artist,songname,filename) VALUES($1,$2,$3,$4)`;
            try{

                await client.query(query,data);
            }
            catch(e)
            {
                console.log(e);
            }
            console.log('Successfully inserted into the database. ' +index);

        }
    }
    catch(err)
    {
        console.log("Error: ",err);
    }
    finally{
        await client.end();
        console.log("disconnected");
    }
    
    
}
storeData("E:/paatufiy/database")