export function filterProperties(properties,{purpose='all',city='',type='',township='',keyword='',min='',max='',sort='recent'}={}){
 const normalize=value=>String(value??'').trim().toLowerCase();
 const district=normalize(township),query=normalize(keyword);
 const results=properties.filter(p=>
  (purpose==='all'||p.purpose===purpose)&&
  (!city||p.city===city)&&(!type||p.type===type)&&
  (!district||[p.township,p.localizedTownship].some(value=>normalize(value).includes(district)))&&
  (!query||[p.title,p.city,p.township,p.address,p.description,p.searchText].some(value=>normalize(value).includes(query)))&&
  (!min||p.price>=Number(min))&&(!max||p.price<=Number(max))
 );
 if(sort==='low')results.sort((a,b)=>a.price-b.price);
 else if(sort==='high')results.sort((a,b)=>b.price-a.price);
 else results.sort((a,b)=>(Date.parse(b.createdAt)||0)-(Date.parse(a.createdAt)||0));
 return results;
}
