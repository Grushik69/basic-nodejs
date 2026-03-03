import { readFile } from 'fs/promises';
import { existsSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const filePath = path.join(__dirname, 'files', 'fileToRead.txt');

const read = async () => {
    if(!existsSync(filePath)){
        throw new Error('FS operation failed');
    }
    
    const content = await readFile(filePath, 'utf-8');
    console.log(content);
};

await read();