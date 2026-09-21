import fs from 'fs/promise'

async function readFileContent(filename){
    const data = await fs.readFile (filename , "utf8")
    console.log(data);
}