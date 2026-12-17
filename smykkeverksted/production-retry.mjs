// Bounded, whole-manifest retry: never combine successes from different rounds.
export const productionRetryDelays=[10000,20000,30000,45000,60000];

export async function verifyPublishedManifest({files,checkFile,sleep,report=()=>{},delays=productionRetryDelays}){
  if(!Array.isArray(files)||!files.length||new Set(files.map(f=>f.path)).size!==files.length)
    throw new Error('Invalid or empty manifest');
  if(delays.some(d=>!Number.isFinite(d)||d<0))throw new Error('Invalid retry delays');
  for(let attempt=1;attempt<=delays.length+1;attempt++){
    const results=await Promise.all(files.map(async file=>{
      try{
        const result=await checkFile(file,attempt);
        return {...result,path:file.path,match:result?.match===true};
      }catch(error){return {path:file.path,match:false,error:String(error?.message??error)};}
    }));
    const matchingFiles=results.filter(r=>r.match).length;
    const outcome={attempt,publicFiles:files.length,matchingFiles,results,ok:matchingFiles===files.length};
    await report(outcome);
    if(outcome.ok||attempt===delays.length+1)return outcome;
    await sleep(delays[attempt-1]);
  }
}
