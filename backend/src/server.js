import express from 'express';
import {PrismaClient} from '../generated/client/client.ts';
import {PrismaBetterSqlite3} from '@prisma/adapter-better-sqlite3';
export const db=new PrismaClient({adapter:new PrismaBetterSqlite3({url:'file:./portal.db'})});
export const app=express();
app.get('/api/properties',async(req,res)=>{
 const {city,township,purpose,type,keyword,min,max,sort}=req.query;
 const page=Math.max(1,Math.floor(Number(req.query.page)||1));
 const limit=12;
 const where={status:'published'};
 for(const [k,v] of Object.entries({city,township,purpose,type})) if(typeof v==='string'&&v) where[k]=v;
 if(typeof keyword==='string'&&keyword) where.OR=['title','description','township','address'].map(k=>({[k]:{contains:keyword}}));
 if((min!==undefined&&(!Number.isFinite(Number(min))||Number(min)<0))||(max!==undefined&&(!Number.isFinite(Number(max))||Number(max)<0))) return res.status(400).json({error:'Invalid price range'});
 if(min!==undefined||max!==undefined) where.price={...(min!==undefined?{gte:Number(min)}:{}),...(max!==undefined?{lte:Number(max)}:{})};
 const orderBy=sort==='price-asc'?{price:'asc'}:sort==='price-desc'?{price:'desc'}:{createdAt:'desc'};
 const [items,total]=await Promise.all([db.property.findMany({where,include:{images:true,owner:{select:{name:true,email:true}}},orderBy,skip:(page-1)*limit,take:limit}),db.property.count({where})]);
 res.json({items,total,page,limit});
});
app.get('/api/properties/:id',async(req,res)=>{
 const id=Number(req.params.id);
 if(!Number.isSafeInteger(id)) return res.status(400).json({error:'Invalid property ID'});
 const property=await db.property.findFirst({where:{id,status:'published'},include:{images:true,owner:{select:{name:true,email:true}}}});
 if(!property) return res.status(404).json({error:'Property not found'});
 res.json(property);
});

