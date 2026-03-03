import { Worker } from 'worker_threads';
import { cpus } from 'os';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const workerPath = path.join(__dirname, 'worker.js');

const performCalculations = async () => {
    const cpuCount = cpus().length;
    const workers = [];
    const results = [];
    
    for (let i = 0; i < cpuCount; i++) {
        const worker = new Worker(workerPath, {
            workerData: 10 + i
        });
        
        workers.push(new Promise((resolve) => {
            worker.on('message', (result) => {
                results[i] = result;
                resolve();
            });
            
            worker.on('error', () => {
                results[i] = { status: 'error', data: null };
                resolve();
            });
        }));
    }
    
    await Promise.all(workers);
    console.log(results);
};

await performCalculations();