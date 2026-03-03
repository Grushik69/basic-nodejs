import { writeFile } from 'fs/promises';
import { existsSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const filePath = path.join(__dirname, 'files', 'fresh.txt');

const create = async () => {
    if (existsSync(filePath)){
        throw new Error('FS operation failed');
    }

    await writeFile(filePath, 'I am fresh and young');
};

await create();