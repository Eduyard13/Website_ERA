import assert from 'node:assert/strict';
import {setTimeout as delay} from 'node:timers/promises';

const transientStatuses=new Set([429,502,503,504]);
export const retryMarker='Temporary HTTP failure on GitHub Pages';

export async function fetchPublished(url,options={}){
 for(const pause of [1000,2500,5000,0]){
  const response=await fetch(url,{signal:AbortSignal.timeout(25000),...options});
  if(!pause||!transientStatuses.has(response.status))return response;
  console.warn(`HTTP ${response.status} for ${url}; retry in ${pause} ms`);
  await response.body?.cancel();
  await delay(pause);
 }
}

export function assertPublishedResponses(responses,runtimeErrors=[],label='Published page HTTP errors'){
 if(!runtimeErrors.length&&responses.length&&responses.every(item=>transientStatuses.has(item.status)))console.error(retryMarker);
 assert.deepEqual(responses,[],label);
}
