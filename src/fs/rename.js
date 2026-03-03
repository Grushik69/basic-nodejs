import { rename as fsRename } from 'fs/promises';
import { existsSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const oldPath = path.join(__dirname, 'files', 'wrongFilename.txt');
const newPath = path.join(__dirname, 'files', 'properFilename.md');

const rename = async () => {
    if (!existsSync(oldPath) || existsSync(newPath)){
        throw new Error('FS operation failed');
    }

    await fsRename(oldPath, newPath);
};

await rename();