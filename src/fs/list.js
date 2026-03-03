import { readdir } from 'fs/promises';
import { existsSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dirPath = path.join(__dirname, 'files');

const list = async () => {
    if(!existsSync(dirPath)){
        throw new Error('FS operation failed');
    } 

    const files = await readdir(dirPath);
    console.log(files);
};

await list();