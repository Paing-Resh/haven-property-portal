import {spawn} from 'node:child_process';

const npm=process.platform==='win32'?'npm.cmd':'npm';
const services=[
 {name:'api',args:['run','dev','--prefix','backend']},
 {name:'web',args:['run','dev','--prefix','frontend']}
];
const children=[];
let stopping=false;

function stopAll(code=0){
 if(stopping)return;
 stopping=true;
 for(const child of children)if(child.exitCode===null)child.kill('SIGTERM');
 setTimeout(()=>process.exit(code),300);
}
for(const service of services){
 const child=spawn(npm,service.args,{stdio:'inherit',shell:process.platform==='win32'});
 children.push(child);
 child.on('error',error=>{console.error(service.name+' failed to start:',error.message);stopAll(1)});
 child.on('exit',(code,signal)=>{
  if(!stopping){
   console.error(service.name+' stopped'+(signal?' ('+signal+')':'')+'.');
   stopAll(code||1);
  }
 });
}
process.on('SIGINT',()=>stopAll(0));
process.on('SIGTERM',()=>stopAll(0));
