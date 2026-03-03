import { createGunzip } from 'zlib';
import { createReadStream, createWriteStream } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { pipeline } from 'stream/promises';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const sourcePath = path.join(__dirname, 'files', 'archive.gz');
const destPath = path.join(__dirname, 'files', 'fileToCompress.txt');

const decompress = async () => {
    const gunzip = createGunzip();
    const source = createReadStream(sourcePath);
    const destination = createWriteStream(destPath);
    
    await pipeline(source, gunzip, destination);
};

await decompress();