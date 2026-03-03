import { createWriteStream } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const filePath = path.join(__dirname, 'files', 'fileToWrite.txt');

const write = async () => {
    const stream = createWriteStream(filePath);
    process.stdin.pipe(stream);
    
    return new Promise((resolve) => {
        process.stdin.on('end', resolve);
    });
};

await write();