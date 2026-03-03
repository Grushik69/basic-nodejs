import { spawn } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const scriptPath = path.join(__dirname, 'files', 'script.js');

const spawnChildProcess = async (args) => {
    const childProcess = spawn('node', [scriptPath, ...args], {
        stdio: ['pipe', 'pipe', 'pipe', 'ipc']
    });
    
    process.stdin.pipe(childProcess.stdin);
    childProcess.stdout.pipe(process.stdout);
    
    return new Promise((resolve) => {
        childProcess.on('close', resolve);
    });
};

await spawnChildProcess(process.argv.slice(2));
