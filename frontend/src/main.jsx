import React,{useState,useEffect,useRef} from 'react';
import {createRoot} from 'react-dom/client';
import {Search,MapPin,ChevronDown,ArrowUpRight,ArrowRight,Building2,BedDouble,Bath,Maximize,Menu,X,SlidersHorizontal,House,Mail} from 'lucide-react';
import {demoProperties} from './demo.js';
import {filterProperties} from './search.js';
import {localizeProperty} from './localizedProperty.js';
import './index.css';
import './style.css';
import {Button} from './components/ui/button';
import Workspace from './Workspace.jsx';
import Login from './Login.jsx';
import ThemeToggle from './ThemeToggle.jsx';
import './theme.css';
import {LanguageProvider,LanguageSwitch,useLanguage} from './i18n.jsx';

const money=n=>new Intl.NumberFormat('en-US').format(n);
const price=(p,t)=>t('MMK')+' '+money(p.price)+(p.purpose==='rent'?' '+t('/ mo'):'');
const cities=['Yangon','Mandalay'];
const types=['apartment','condo','house','land'];
const cap=s=>s?s[0].toUpperCase()+s.slice(1):'';
function currentRoute(){
 const [path,query='']=window.location.hash.replace(/^#\/?/,'').split('?');
 const parts=path.split('/'),params=new URLSearchParams(query);
 if(parts[0]==='property'&&/^\d+$/.test(parts[1]||''))return {view:'detail',id:Number(parts[1])};
 if(parts[0]==='results')return {
  view:'results',purpose:['sale','rent','all'].includes(parts[1])?parts[1]:'all',
  city:params.get('city')||'',keyword:params.get('q')||'',type:params.get('type')||'',
  township:params.get('township')||'',min:params.get('min')||'',max:params.get('max')||'',
  sort:['recent','low','high'].includes(params.get('sort'))?params.get('sort'):'recent',
  page:Math.max(1,Math.floor(Number(params.get('page'))||1))
 };
 if(parts[0]==='workspace')return {view:'workspace',role:parts[1]==='admin'?'admin':'owner',ownerId:Number(parts[2])||2};
 if(parts[0]==='login')return {view:'login'};
 return {view:'home'};
}
function resultHash({purpose,city,keyword,type,township,min,max,sort,page}){
 const params=new URLSearchParams();
 for(const [key,value] of Object.entries({city,q:keyword,type,township,min,max}))if(value)params.set(key,value);
 if(sort!=='recent')params.set('sort',sort);
 if(page>1)params.set('page',String(page));
 return '#/results/'+purpose+(params.size?'?'+params.toString():'');
}
const fallbackImage='/property-placeholder.svg';
function imageFallback(event){if(!event.currentTarget.src.endsWith(fallbackImage))event.currentTarget.src=fallbackImage}
function App(){
 const {t,lang}=useLanguage();
 const initialRoute=useRef(currentRoute()).current;
 const [view,setView]=useState(initialRoute.view),[demoRole,setDemoRole]=useState(initialRoute.role||'owner'),[demoOwnerId,setDemoOwnerId]=useState(initialRoute.ownerId||2),[city,setCity]=useState(initialRoute.city||''),[purpose,setPurpose]=useState(initialRoute.purpose||'sale'),[keyword,setKeyword]=useState(initialRoute.keyword||''),[type,setType]=useState(initialRoute.type||''),[township,setTownship]=useState(initialRoute.township||''),[min,setMin]=useState(initialRoute.min||''),[max,setMax]=useState(initialRoute.max||''),[sort,setSort]=useState(initialRoute.sort||'recent'),[page,setPage]=useState(initialRoute.page||1),[selectedId,setSelectedId]=useState(initialRoute.id||null),[imageIndex,setImageIndex]=useState(0),[menu,setMenu]=useState(false),[filters,setFilters]=useState(false);
 const [records,setRecords]=useState(demoProperties),[connected,setConnected]=useState(null),[users,setUsers]=useState([]);
 useEffect(()=>{
  let cancelled=false;
  async function load(){
   try{
    const response=await fetch('/api/demo/workspace');
    if(!response.ok||!response.headers.get('content-type')?.includes('application/json'))throw Error();
    const data=await response.json();
    if(!cancelled){setRecords(data.properties);setUsers(data.users);setConnected(true)}
   }catch{
    if(cancelled)return;
    let local=demoProperties;
    try{local=JSON.parse(localStorage.getItem('haven-demo-records'))||demoProperties}catch{}
    try{
     const response=await fetch('/api/properties');
     if(!response.ok||!response.headers.get('content-type')?.includes('application/json'))throw Error();
     const first=await response.json();let items=first.items;
     for(let n=2;n<=Math.ceil(first.total/first.limit);n++){
      const r=await fetch('/api/properties?page='+n);if(!r.ok)throw Error();items=items.concat((await r.json()).items);
     }
     const ids=new Set(items.map(p=>p.id));
     local=[...items,...local.filter(p=>p.status!=='published'&&!ids.has(p.id))];
    }catch{}
    if(!cancelled){setRecords(local);setConnected(false)}
   }
  }
  load();return()=>{cancelled=true};
 },[]);
 useEffect(()=>{if(connected===false)localStorage.setItem('haven-demo-records',JSON.stringify(records))},[records,connected]);
 async function persistProperty(id,patch){
  let saved;
  if(connected){
   const response=await fetch('/api/demo/properties'+(id==='new'?'':'/'+id),{method:id==='new'?'POST':'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(patch)});
   const data=await response.json();if(!response.ok)throw Error(data.error||'Unable to save listing.');saved=data;
  }else{
   const previous=records.find(p=>p.id===id);
   saved={...previous,...patch,id:id==='new'?Date.now():id};
  }
  setRecords(old=>id==='new'?[saved,...old]:old.map(p=>p.id===id?saved:p));
  return saved;
 }
 async function persistUser(id,name){
  if(!connected)throw Error('Start the local demonstration API to edit users.');
  const response=await fetch('/api/demo/users/'+id,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({name})});
  const data=await response.json();if(!response.ok)throw Error(data.error||'Unable to save user.');
  setUsers(old=>old.map(u=>u.id===id?data:u));
 }
 const properties=records.filter(p=>p.status==='published');
 const selected=properties.find(p=>p.id===selectedId);
 function navigate(next,extra={}){
  const hash=next==='detail'?'#/property/'+extra.id:next==='results'?'#/results/'+(extra.purpose||'sale'):next==='workspace'?'#/workspace'+(extra.role?'/'+extra.role+(extra.ownerId?'/'+extra.ownerId:''):''):next==='login'?'#/login':'#/';
  if(window.location.hash!==hash)window.history.pushState(null,'',hash);
  setView(next);if(next==='workspace'){setDemoRole(extra.role||'owner');setDemoOwnerId(extra.ownerId||2)}setMenu(false);window.scrollTo(0,0);
 }
 useEffect(()=>{
  const restore=()=>{
   const route=currentRoute();setView(route.view);setMenu(false);
   if(route.id)setSelectedId(route.id);
   if(route.purpose){
    setPurpose(route.purpose);setCity(route.city);setKeyword(route.keyword);setType(route.type);
    setTownship(route.township);setMin(route.min);setMax(route.max);setSort(route.sort);setPage(route.page);
   }
   window.scrollTo(0,0);
  };
  window.addEventListener('popstate',restore);
  window.addEventListener('hashchange',restore);
  return()=>{window.removeEventListener('popstate',restore);window.removeEventListener('hashchange',restore)};
 },[]);

 useEffect(()=>{
  if(view==='results'){
   const hash=resultHash({purpose,city,keyword,type,township,min,max,sort,page});
   if(window.location.hash!==hash)window.history.replaceState(null,'',hash);
  }
 },[view,purpose,city,keyword,type,township,min,max,sort,page]);


 const browse=(p=purpose,c=city)=>{setPurpose(p);setCity(c);setPage(1);navigate('results',{purpose:p})};
 const home=()=>navigate('home');
 const detail=p=>{setSelectedId(p.id);setImageIndex(0);navigate('detail',{id:p.id})};
 const reset=()=>{setCity('');setType('');setTownship('');setKeyword('');setMin('');setMax('');setPage(1)};
 const searchable=lang==='my'?properties.map(p=>({...p,localizedTownship:localizeProperty(p,lang).township,searchText:Object.values(localizeProperty(p,lang)).filter(v=>typeof v==='string').join(' ')})):properties;
 const results=filterProperties(searchable,{purpose,city,type,township,keyword,min,max,sort});
 const pageCount=Math.max(1,Math.ceil(results.length/12));
 useEffect(()=>{if(connected!==null&&page>pageCount)setPage(pageCount)},[connected,page,pageCount]);

 const card=p=><button className="card" key={p.id} onClick={()=>detail(p)}>
  <div className="photo"><img src={p.images?.[0]?.url||fallbackImage} onError={imageFallback} alt="" loading="lazy"/><span className="tag">{lang==='en'?'For ':''}{t(cap(p.purpose))}</span><span className="arrow"><ArrowUpRight size={18}/></span></div>
  <div className="cardbody"><div className="eyebrow">{t(cap(p.type))} <span> / </span> {t(p.city)}</div><h3>{localizeProperty(p,lang).title}</h3><div className="location"><MapPin size={15}/>{localizeProperty(p,lang).township}, {t(p.city)}</div><div className="cardfoot"><strong>{price(p,t)}</strong><span><Maximize size={15}/> {money(p.area)} {t('sqft')}</span></div></div>
 </button>;
 const searchbar=<form className="searchbar" onSubmit={e=>{e.preventDefault();browse()}}>
  <label><span>{t("Looking to")}</span><select value={purpose} onChange={e=>setPurpose(e.target.value)}><option value="sale">{t("Buy a property")}</option><option value="rent">{t("Rent a property")}</option><option value="all">{t("All purposes")}</option></select></label>
  <label><span>{t("City")}</span><select value={city} onChange={e=>setCity(e.target.value)}><option value="">{t("All cities")}</option>{cities.map(c=><option key={c}>{t(c)}</option>)}</select></label>
  <label className="keyword"><span>{t("Keyword")}</span><input value={keyword} onChange={e=>setKeyword(e.target.value)} placeholder={t("Township or property name")}/></label>
  <Button className="primary" type="submit"><Search size={19}/> Search</Button>
 </form>;
 return <><header><div className="nav wrap"><button className="brand" onClick={home}><span className="logo"><House size={23} strokeWidth={2.5}/></span> Haven<span className="branddot">.</span></button>
 <button className="hamb" onClick={()=>setMenu(!menu)} aria-label="Toggle navigation">{menu?<X/>:<Menu/>}</button>
 <nav className={menu?'open':''}><button className={view==='home'?'active':''} onClick={home}>{t("Home")}</button><button onClick={()=>{reset();browse('sale','')}}>{t("Buy")}</button><button onClick={()=>{reset();browse('rent','')}}>{t("Rent")}</button><button onClick={()=>{reset();browse('all','')}}>{t("Explore")}</button></nav>
 <div className="navactions"><LanguageSwitch/><ThemeToggle/><button className="navnote" onClick={()=>navigate('workspace')}><Building2 size={16}/> {t("Demo workspace")}</button><Button className="primary signinbtn" onClick={()=>navigate('login')}>{t("Sign in")}</Button></div></div></header>
 {view==='login'&&<Login onHome={home} onGuest={()=>browse('all','')} onWorkspace={(role,ownerId)=>navigate('workspace',{role,ownerId})}/>}
 {view==='workspace'&&<Workspace key={demoRole+':'+demoOwnerId} initialRole={demoRole} initialOwnerId={demoOwnerId} records={records} persistProperty={persistProperty} users={users} persistUser={persistUser} connected={connected} onClose={home}/>}
 {view==='home'&&<><section className="hero"><div className="herooverlay"/><div className="wrap herocontent"><div className="kicker"><span/> {t('MYANMAR PROPERTY PORTAL')}</div><h1>{t('Find a place to')}<br/>{t('call')} <em>{t('home.')}</em></h1><p>{t("Discover properties for sale and rent in Yangon and Mandalay.")}</p>{searchbar}</div></section>
 <section className="wrap section"><div className="sectionhead"><div><div className="eyebrow accent">{t("CURATED FOR YOU")}</div><h2>{t("Featured properties")}</h2><p>{t("Explore a selection of homes across Myanmar.")}</p></div><button className="outline" onClick={()=>{reset();browse('all','')}}>{t("View all properties")} <ArrowRight size={17}/></button></div>
 <div className="grid">{properties.slice(0,6).map(card)}</div></section>
 <section className="wrap section cities"><div className="eyebrow accent">{t("EXPLORE BY LOCATION")}</div><h2>{t("Discover the cities")}</h2><div className="citygrid">{cities.map(c=><button key={c} onClick={()=>{reset();browse('all',c)}}><MapPin size={20}/> {t(c)}<ArrowRight size={18}/></button>)}</div></section></>}
 {view==='results'&&<main className="wrap section"><div className="eyebrow accent">{t("PROPERTY EXPLORER")}</div><h2>{t(purpose==='all'?'Properties for sale and rent':purpose==='sale'?'Properties for sale':'Properties for rent')}</h2>{searchbar}
 <div className="toolbar"><button className="outline" aria-expanded={filters} onClick={()=>setFilters(!filters)}><SlidersHorizontal size={17}/> {t("Filters")}</button><button className="textbtn" onClick={reset}>{t("Clear filters")}</button><label className="sort">{t("Sort")} <select value={sort} onChange={e=>{setSort(e.target.value);setPage(1)}}><option value="recent">{t("Recent")}</option><option value="low">{t("Price: low to high")}</option><option value="high">{t("Price: high to low")}</option></select></label></div>
 {filters&&<div className="filterpanel"><label>{t("Property type")}<select value={type} onChange={e=>{setType(e.target.value);setPage(1)}}><option value="">{t("All types")}</option>{types.map(value=><option value={value} key={value}>{t(cap(value))}</option>)}</select></label><label>{t("Township")}<input value={township} onChange={e=>{setTownship(e.target.value);setPage(1)}} placeholder={t('Township')}/></label><label>{t("Min price (MMK)")}<input type="number" min="0" value={min} onChange={e=>{setMin(e.target.value);setPage(1)}}/></label><label>{t("Max price (MMK)")}<input type="number" min="0" value={max} onChange={e=>{setMax(e.target.value);setPage(1)}}/></label></div>}
 <p className="muted" role="status">{lang==='my'?results.length+' ခု တွေ့ရှိသည်':results.length+' properties found'}</p><div className="grid">{results.slice((page-1)*12,page*12).map(card)}</div>{!results.length&&<p className="empty">{t("No properties match your search. Try adjusting your filters.")}</p>}
 <div className="pagination"><button disabled={page===1} onClick={()=>setPage(page-1)}>{t("Previous")}</button><span>{lang==='my'?'စာမျက်နှာ '+page+' / '+pageCount:'Page '+page+' of '+pageCount}</span><button disabled={page*12>=results.length} onClick={()=>setPage(page+1)}>{t("Next")}</button></div></main>}
 {view==='detail'&&!selected&&<main className="wrap section"><h2>{t(connected===null?'Loading property…':'Property not found')}</h2><button className="outline" onClick={()=>browse()}>{t("Browse properties")}</button></main>}
 {view==='detail'&&selected&&<main className="wrap section detail"><button className="textbtn" onClick={()=>browse()}>{t("← Back to results")}</button><img className="detailphoto" src={selected.images?.[imageIndex]?.url||fallbackImage} onError={imageFallback} alt={selected.title}/>{selected.images.length>1&&<div className="thumbs">{selected.images.map((im,i)=><button key={i} className={i===imageIndex?'chosen':''} onClick={()=>setImageIndex(i)} aria-label={'Show property image '+(i+1)}><img src={im.url} onError={imageFallback} alt=""/></button>)}</div>}<div className="detailcols"><div><div className="eyebrow accent">{t(cap(selected.type))} · {lang==='en'?'For ':''}{t(cap(selected.purpose))}</div><h2>{localizeProperty(selected,lang).title}</h2><div className="location"><MapPin size={17}/>{localizeProperty(selected,lang).address}</div><div className="facts"><span><Maximize/> {money(selected.area)} {t('sqft')}</span>{selected.bedrooms!=null&&<span><BedDouble/> {selected.bedrooms} {t('beds')}</span>}{selected.bathrooms!=null&&<span><Bath/> {selected.bathrooms} {t('baths')}</span>}</div><h3>{t("About this property")}</h3><p>{localizeProperty(selected,lang).description}</p></div><aside><div className="eyebrow">{t("ASKING PRICE")}</div><h3>{price(selected,t)}</h3><p>{lang==='my'?'တင်သူ':'Listed by'} {selected.owner?.name}</p><a className="primary" href={'mailto:'+selected.owner?.email}><Mail size={17}/> {t("Contact owner")}</a></aside></div></main>}
 <footer><div className="wrap"><strong>Haven.</strong><span>{t("Myanmar Property Portal")}</span></div></footer></>;
}
createRoot(document.getElementById('root')).render(<LanguageProvider><App/></LanguageProvider>);
