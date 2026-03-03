import { mkdir, readdir, copyFile } from 'fs/promises';
import { existsSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const sourceDir = path.join(__dirname, 'files');
const destDir = path.join(__dirname, 'files_copy');

const copy = async () => {
    if (!existsSync(sourceDir) || existsSync(destDir)){
        throw new Error('FS operation failed');
    }

    await mkdir(destDir);
    const files = await readdir(sourceDir);

    await Promise.all(files.map(file =>
        copyFile(
            path.join(sourceDir, file),
            path.join(destDir, file)
        )
    ));
};

await copy();
