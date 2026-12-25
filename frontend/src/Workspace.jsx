import {useLanguage} from './i18n.jsx';
import React,{useState} from 'react';
import {Plus,ArrowLeft} from 'lucide-react';
import {Button} from './components/ui/button';
const blank={title:'',description:'',city:'Yangon',township:'',address:'',purpose:'sale',type:'apartment',price:'',area:'',bedrooms:'',bathrooms:'',image:''};
const owners=[{id:2,name:'Aye Aye'},{id:3,name:'Min Thant'},{id:4,name:'Su Myat'}];
export default function Workspace({records,persistProperty,users,persistUser,connected,initialRole='owner',initialOwnerId=2,onClose}){
 const {t}=useLanguage();
 const [role,setRole]=useState(initialRole),[ownerId,setOwnerId]=useState(initialOwnerId),[editing,setEditing]=useState(null),[form,setForm]=useState(blank),[reason,setReason]=useState(''),[review,setReview]=useState(null),[notice,setNotice]=useState(''),[statusFilter,setStatusFilter]=useState('all'),[userEdit,setUserEdit]=useState(null),[userName,setUserName]=useState('');
 const update=async(id,patch)=>{
  try{await persistProperty(id,patch);setNotice('Listing saved.');return true}
  catch(error){setNotice(error.message);return false}
 };
 const start=p=>{setEditing(p?.id??'new');setForm(p?{...p,image:p.images?.map(i=>i.url).join('\n')||''}:blank);setNotice('')};
 const save=async status=>{
  if(status!=='draft'&&(!form.title.trim()||!form.description.trim()||!form.township.trim()||!form.address.trim()||!(Number(form.price)>0)||!(Number(form.area)>0))){setNotice('Complete the required fields with a positive price and area.');return}
  const p={...form,id:editing==='new'?Date.now():editing,price:Number(form.price),area:Number(form.area),bedrooms:form.bedrooms===''?null:Number(form.bedrooms),bathrooms:form.bathrooms===''?null:Number(form.bathrooms),status:editing!=='new'&&form.status==='published'?'pending':status,ownerId:form.ownerId||ownerId,owner:form.owner||{name:users.find(u=>u.id===ownerId)?.name||owners.find(u=>u.id===ownerId)?.name||'Aye Aye',email:users.find(u=>u.id===ownerId)?.email||'aye@example.test'},images:(form.image.trim()?form.image.trim().split(/\s+/):['https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1100&q=85']).map(url=>({url}))};
  if(await update(editing,p))setEditing(null);
 };
 const field=(key,label,kind='text')=><label>{t(label)}<input type={kind} min={kind==='number'?'0':undefined} value={form[key]??''} onChange={e=>setForm({...form,[key]:e.target.value})}/></label>;
 const select=(key,label,values)=><label>{t(label)}<select value={form[key]} onChange={e=>setForm({...form,[key]:e.target.value})}>{values.map(v=><option key={v} value={v}>{t(v)}</option>)}</select></label>;
 const scope=role==='admin'?records:records.filter(p=>p.ownerId===ownerId);
 const visible=scope.filter(p=>statusFilter==='all'||p.status===statusFilter);
 return <main className="wrap section workspace"><button className="textbtn" onClick={onClose}><ArrowLeft size={16}/> Back to portal</button>
 <div className="eyebrow accent">{t("LOCAL DEMONSTRATION")}</div><h2>{t("Listing workspace")}</h2><p className="muted">{connected?t('Changes are saved to the local SQLite database.'):t('Changes are saved in this browser while the demo API is unavailable.')} {t('Choose a demo view to explore the workflow.')}</p>
 <div className="toolbar"><label>{t("Demo view")} <select value={role} onChange={e=>{setRole(e.target.value);setEditing(null);setReview(null);setStatusFilter('all')}}><option value="owner">{t("Owner")}</option><option value="admin">{t("Administrator")}</option></select></label>{role==='owner'&&<label>{t("Demo owner")} <select value={ownerId} onChange={e=>{setOwnerId(Number(e.target.value));setEditing(null);setStatusFilter('all')}}>{(users.length?users.filter(u=>u.role==='owner'):owners).map(u=><option key={u.id} value={u.id}>{u.name}</option>)}</select></label>}{role==='owner'&&<Button className="primary"  onClick={()=>start(null)}><Plus size={18}/> {t("New listing")}</Button>}</div>
 <div className="statsgrid">{['pending','published','rejected','draft'].map(status=><button key={status} className={statusFilter===status?'stat selected':'stat'} onClick={()=>setStatusFilter(statusFilter===status?'all':status)}><span>{t(status)}</span><strong>{scope.filter(p=>p.status===status).length}</strong></button>)}</div>
 {statusFilter!=='all'&&<button className="textbtn" onClick={()=>setStatusFilter('all')}>{t("Show all listings")}</button>}
 {notice&&<p role="status" className="muted">{t(notice)}</p>}
 {editing!==null?<form className="editor" onSubmit={e=>{e.preventDefault();save('pending')}}>
 <h3>{t(editing==='new'?'New listing':'Edit listing')}</h3><div className="editorgrid">
 {field('title','Title')}{select('city','City',['Yangon','Mandalay'])}{field('township','Township')}{field('address','Address')}
 {select('purpose','Purpose',['sale','rent'])}{select('type','Property type',['apartment','condo','house','land'])}
 {field('price','Price (MMK)','number')}{field('area','Area (sqft)','number')}{field('bedrooms','Bedrooms','number')}{field('bathrooms','Bathrooms','number')}<label>{t("Image URLs (one per line)")}<textarea value={form.image} onChange={e=>setForm({...form,image:e.target.value})}/></label>
 <label>{t("Description")}<textarea value={form.description} onChange={e=>setForm({...form,description:e.target.value})}/></label></div>
 <div className="toolbar"><button type="button" className="outline" onClick={()=>save('draft')}>{t("Save draft")}</button><Button className="primary" type="submit">{t("Submit for review")}</Button><button type="button" className="textbtn" onClick={()=>setEditing(null)}>{t("Cancel")}</button></div>
 </form>:<div className="listingrows">{visible.map(p=><div className="listingrow" key={p.id}><div><strong>{p.title}</strong><div className="muted">{t(p.city)} · {t(p.status)}{p.reviewReason?' · '+p.reviewReason:''}</div></div>
 {role==='owner'?<div className="rowactions"><button className="outline" onClick={()=>start(p)}>{t("Edit")}</button>{p.status==='published'&&<button className="outline" onClick={()=>update(p.id,{status:p.purpose==='rent'?'rented':'sold'})}>{t(p.purpose==='rent'?'Mark rented':'Mark sold')}</button>}{['draft','rejected'].includes(p.status)&&<button className="outline" onClick={()=>update(p.id,{status:'pending',reviewReason:null})}>{t("Submit")}</button>}</div>:
 <div className="rowactions"><button className="outline" onClick={()=>start(p)}>{t("Edit")}</button>{p.status==='published'&&<button className="outline" onClick={()=>update(p.id,{status:p.purpose==='rent'?'rented':'sold'})}>{t(p.purpose==='rent'?'Mark rented':'Mark sold')}</button>}{p.status==='pending'&&<><button className="outline" onClick={()=>update(p.id,{status:'published',reviewReason:null})}>{t("Approve")}</button><button className="outline" onClick={()=>{setReview(p.id);setReason('')}}>{t("Reject")}</button></>}</div>}
 {review===p.id&&<form className="reviewform" onSubmit={async e=>{e.preventDefault();if(await update(p.id,{status:'rejected',reviewReason:reason}))setReview(null)}}><label>{t("Reason")} <input required value={reason} onChange={e=>setReason(e.target.value)}/></label><button className="primary">{t("Confirm rejection")}</button></form>}
 </div>)}</div>}
 {!visible.length&&<p className="empty">{t("No listings in this category.")}</p>}
 {role==='admin'&&<section className="userlist"><h3>{t("User directory")}</h3>
 {(users.length?users:owners).map(u=><div className="listingrow" key={u.id}><div><strong>{u.name}</strong><div className="muted">{u.email||'Demo owner'} · {u.role||'owner'}</div></div>
 {userEdit===u.id?<form className="reviewform" onSubmit={async e=>{e.preventDefault();try{await persistUser(u.id,userName);setUserEdit(null);setNotice('User updated.')}catch(error){setNotice(error.message)}}}><label>{t("Name")} <input required value={userName} onChange={e=>setUserName(e.target.value)}/></label><button className="primary">{t("Save")}</button><button type="button" className="textbtn" onClick={()=>setUserEdit(null)}>{t("Cancel")}</button></form>:<button className="outline" disabled={!connected} onClick={()=>{setUserEdit(u.id);setUserName(u.name)}}>{t("Edit name")}</button>}
 </div>)}</section>}
 </main>
}
