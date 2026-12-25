import {test} from 'node:test';
import assert from 'node:assert/strict';
import {app} from '../src/demo-server.js';
import {db} from '../src/server.js';

test('local listing workflow persists and publishes a property',async()=>{
 const server=app.listen(0,'127.0.0.1');
 await new Promise((resolve,reject)=>{server.once('listening',resolve);server.once('error',reject)});
 const base='http://127.0.0.1:'+server.address().port;
 let id;
 const request=async(path,method='GET',body)=>{
  const response=await fetch(base+path,{method,headers:{'Content-Type':'application/json'},...(body?{body:JSON.stringify(body)}:{})});
  return {status:response.status,data:await response.json()};
 };
 try{
  const input={title:'Workflow test',description:'Temporary test property',city:'Yangon',township:'Bahan',address:'Test address',purpose:'sale',type:'house',price:200000000,area:1200,bedrooms:2,bathrooms:1,images:[{url:'https://example.test/house.jpg'}],status:'draft'};
  let result=await request('/api/demo/properties','POST',{...input,title:'',description:'',price:0,area:0,ownerId:3});
  assert.equal(result.status,201);id=result.data.id;assert.equal(result.data.status,'draft');
  result=await request('/api/demo/properties/'+id,'PUT',{status:'pending'});assert.equal(result.status,400);
  result=await request('/api/demo/properties/'+id,'PUT',{...input,status:'pending'});assert.equal(result.data.status,'pending');
  result=await request('/api/demo/properties/'+id,'PUT',{status:'rejected',reviewReason:'Please update the description.'});assert.equal(result.data.status,'rejected');
  result=await request('/api/demo/properties/'+id,'PUT',{status:'pending'});assert.equal(result.data.status,'pending');
  result=await request('/api/demo/properties/'+id,'PUT',{status:'published'});assert.equal(result.data.status,'published');
  result=await request('/api/properties/'+id);assert.equal(result.status,200);assert.equal(result.data.title,input.title);
  result=await request('/api/demo/properties/'+id,'PUT',{...input,title:'Updated test property'});assert.equal(result.data.status,'pending');
  result=await request('/api/properties/'+id);assert.equal(result.status,404);
 }finally{
  if(id)await db.property.delete({where:{id}});
  await new Promise(resolve=>server.close(resolve));await db.$disconnect();
 }
});
