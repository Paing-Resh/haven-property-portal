import {app,db} from './server.js';
import express from 'express';
import {pathToFileURL} from 'node:url';
app.use(express.json({limit:'128kb'}));
const include={images:true,owner:{select:{name:true,email:true}}};
const cities=['Yangon','Mandalay'],purposes=['sale','rent'],types=['apartment','condo','house','land'];
const fail=(res,message,status=400)=>res.status(status).json({error:message});
const find=id=>db.property.findUnique({where:{id},include});
function listing(body,partial=false){
 const text={};
 for(const key of ['title','description','township','address']){
  if(typeof body[key]!=='string'||!body[key].trim()){
   if(!partial)throw Error('Complete all listing details.');
   text[key]=key==='title'?'Untitled draft':'';
  }else text[key]=body[key].trim();
 }
 if(!cities.includes(body.city)||!purposes.includes(body.purpose)||!types.includes(body.type))throw Error('Choose a valid city, purpose and property type.');
 const price=Number(body.price),area=Number(body.area);
 if(!Number.isFinite(price)||!Number.isSafeInteger(area)||price<0||area<0||(!partial&&(price<=0||area<=0)))throw Error('Price and area must be positive. Area must be a whole number.');
 const counts={};
 for(const key of ['bedrooms','bathrooms']){
  const value=body[key]==null||body[key]===''?null:Number(body[key]);
  if(value!==null&&(!Number.isSafeInteger(value)||value<0))throw Error('Room counts must be nonnegative whole numbers.');
  counts[key]=value;
 }
 const urls=Array.isArray(body.images)?body.images.map(i=>i.url).filter(u=>typeof u==='string'&&/^https?:\/\//.test(u)):[];
 return {...text,...counts,city:body.city,purpose:body.purpose,type:body.type,price,area,images:urls.map(url=>({url}))};
}
app.get('/api/demo/workspace',async(req,res)=>{
 const [properties,users]=await Promise.all([db.property.findMany({include,orderBy:{createdAt:'desc'}}),db.user.findMany({orderBy:{id:'asc'}})]);
 res.json({properties,users});
});
app.post('/api/demo/properties',async(req,res)=>{
 let data;try{data=listing(req.body||{},req.body?.status==='draft')}catch(e){return fail(res,e.message)}
 const {images,...fields}=data;
 const status=req.body.status==='draft'?'draft':'pending';
 const ownerId=Number(req.body.ownerId)||2;
 const owner=await db.user.findUnique({where:{id:ownerId}});if(!owner||owner.role!=='owner')return fail(res,'Choose a demo owner.');
 const property=await db.property.create({data:{...fields,status,ownerId,images:{create:images}},include});
 res.status(201).json(property);
});
app.put('/api/demo/properties/:id',async(req,res)=>{
 const id=Number(req.params.id);if(!Number.isSafeInteger(id))return fail(res,'Invalid listing ID');
 const existing=await find(id);if(!existing)return fail(res,'Listing not found',404);
 const body=req.body||{};
 let data;
 if(body.title!==undefined){
  try{data=listing(body,body.status==='draft')}catch(e){return fail(res,e.message)}
  data.status=existing.status==='published'?'pending':body.status==='draft'?'draft':'pending';
  data.reviewReason=null;
 }else{
  const status=body.status;
  const allowed=existing.status==='pending'?['published','rejected']:existing.status==='published'?[existing.purpose==='rent'?'rented':'sold']:['draft','rejected'].includes(existing.status)?['pending']:[];
  if(!allowed.includes(status))return fail(res,'This status change is unavailable.');
  if(status==='pending'){try{listing(existing)}catch(e){return fail(res,e.message)}}
  if(status==='rejected'&&(typeof body.reviewReason!=='string'||!body.reviewReason.trim()))return fail(res,'A rejection reason is required.');
  data={status,reviewReason:status==='rejected'?body.reviewReason.trim():null};
 }
 const {images,...fields}=data;
 const property=await db.property.update({where:{id},data:{...fields,...(images?{images:{deleteMany:{},create:images}}:{})},include});
 res.json(property);
});
app.put('/api/demo/users/:id',async(req,res)=>{
 const id=Number(req.params.id),name=req.body?.name;
 if(!Number.isSafeInteger(id)||typeof name!=='string'||!name.trim())return fail(res,'A valid user ID and name are required.');
 const user=await db.user.findUnique({where:{id}});if(!user)return fail(res,'User not found',404);
 res.json(await db.user.update({where:{id},data:{name:name.trim()}}));
});
app.use((err,req,res,next)=>{console.error(err);res.status(500).json({error:'Unable to complete the request'});});
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href) app.listen(process.env.PORT||3001,'127.0.0.1',()=>console.log('Local demonstration API listening on port '+(process.env.PORT||3001)));

export {app};
