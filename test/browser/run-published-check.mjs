import {spawnSync} from 'node:child_process';
import {setTimeout as delay} from 'node:timers/promises';
import {retryMarker} from './public-http.mjs';

const command=process.argv.slice(2);
for(const attempt of [1,2]){
 const result=spawnSync(process.execPath,command,{encoding:'utf8',stdio:['ignore','inherit','pipe']});
 if(result.error)throw result.error;
 process.stderr.write(result.stderr);
 process.exitCode=result.status??1;
 // Rerun the same assertions in a fresh browser only after a recorded transient HTTP response.
 if(result.status===0||attempt===2||!result.stderr.split('\n').includes(retryMarker))break;
 await delay(2500);
}
