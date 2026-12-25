import {PrismaClient} from '../generated/client/client.ts';
import {PrismaBetterSqlite3} from '@prisma/adapter-better-sqlite3';
import {demoProperties} from '../../frontend/src/demo.js';
const db=new PrismaClient({adapter:new PrismaBetterSqlite3({url:'file:./portal.db'})});
const users=[
 {id:1,name:'Portal Admin',email:'admin@example.test',role:'admin'},
 {id:2,name:'Aye Aye',email:'aye@example.test',role:'owner'},
 {id:3,name:'Min Thant',email:'min@example.test',role:'owner'},
 {id:4,name:'Su Myat',email:'su@example.test',role:'owner'},
 {id:5,name:'Demo Guest',email:'guest@example.test',role:'guest'}
];
try {
 for(const u of users) await db.user.upsert({where:{id:u.id},update:u,create:u});
 for(const p of demoProperties){
  const {owner,images,createdAt,...fields}=p;
  await db.property.upsert({where:{id:p.id},update:{...fields,images:{deleteMany:{},create:images}},create:{...fields,createdAt:new Date(createdAt),images:{create:images}}});
 }
} finally {await db.$disconnect()}
