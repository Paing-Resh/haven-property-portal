const photos = [
 '1600607687939-ce8a6c25118c','1600566753086-00f18fb6b3ea',
 '1600607687920-4e2a09cf159d','1600210492486-724fe5c67fb0',
 '1600607688969-a5bfcd646154','1600047509807-ba8f99d2cdde',
 '1600566753190-17f0baa2a6c3','1600607687644-c7171b42498f',
 '1600566752355-35792bedcfea','1600210491892-03d54c0aaf87',
 '1600047509782-20d39509f26d','1600607688960-e095ff83135c'
];
const districts = [
 ['Bahan','Mayangone','Sanchaung','Yankin','Kamayut','Hlaing'],
 ['Chanayethazan','Chanmyathazi','Aungmyethazan','Amarapura','Pyigyidagun','Mahaaungmyay']
];
const names = ['Garden View Residence','Modern City Apartment','Skyline Condo','Contemporary Family House','Bright Corner Residence','Quiet Garden Home'];
export const demoProperties = Array.from({length:30},(_,i)=>{
 const city=i%2, purpose=Math.floor(i/2)%2?'rent':'sale';
 const type=['condo','apartment','house','apartment','land','condo'][Math.floor(i/2)%6];
 const township=districts[city][Math.floor(i/2)%6];
 const image='https://images.unsplash.com/photo-'+photos[i%photos.length]+'?auto=format&fit=crop&w=1100&q=85';
 return {id:i+1,title:names[Math.floor(i/2)%6]+' in '+township,city:city?'Mandalay':'Yangon',township,
 address:township+', '+(city?'Mandalay':'Yangon'),purpose,type,
 price:purpose==='sale'?(180000000+Math.floor(i/2)*23000000+city*15000000):(850000+Math.floor(i/2)*120000+city*50000),
 area:850+Math.floor(i/2)*135,bedrooms:type==='land'?null:2+Math.floor(i/4)%3,bathrooms:type==='land'?null:2,
 description:'A thoughtfully designed '+type+' in the heart of '+township+'. Enjoy generous living spaces, natural light and convenient access to neighborhood shops and everyday amenities.',
 status:i<24?'published':['draft','pending','rejected','sold','rented','pending'][i-24],
 ownerId:2+i%3,owner:{name:['Aye Aye','Min Thant','Su Myat'][i%3],email:['aye@example.test','min@example.test','su@example.test'][i%3]},
 images:[{url:image},{url:'https://images.unsplash.com/photo-'+photos[(i+3)%photos.length]+'?auto=format&fit=crop&w=1100&q=85'},{url:'https://images.unsplash.com/photo-'+photos[(i+6)%photos.length]+'?auto=format&fit=crop&w=1100&q=85'}],createdAt:'2026-12-'+String(20-Math.floor(i/3)).padStart(2,'0')+'T10:00:00Z'};
});
