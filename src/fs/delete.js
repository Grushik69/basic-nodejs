import { unlink } from 'fs/promises';
import { existsSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const oldPath = path.join(__dirname, 'files', 'fileToRemove.txt');

const remove = async () => {
    if (!existsSync(oldPath)) {
        throw new Error('FS operation failed');
    }

    await unlink(oldPath);
};

await remove();