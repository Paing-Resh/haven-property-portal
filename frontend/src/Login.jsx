import {useLanguage} from './i18n.jsx';
import React,{useState} from 'react';
import {House,Mail,LockKeyhole,ArrowRight,ArrowLeft,UserRound,Building2,ShieldCheck} from 'lucide-react';
import {Button} from './components/ui/button';
export default function Login({onHome,onWorkspace,onGuest}){
 const {t}=useLanguage();
 const [notice,setNotice]=useState('');
 return <main className="loginpage wrap">
  <button className="textbtn loginback" onClick={onHome}><ArrowLeft size={16}/> Back to home</button>
  <div className="loginlayout">
   <section className="loginintro">
    <div className="kicker"><span/> HAVEN PROPERTY PORTAL</div>
    <h1>{t("Welcome")} <em>{t("back.")}</em></h1>
    <p>{t("Explore your property workspace in Yangon and Mandalay.")}</p>
   </section>
   <section className="logincard">
    <div className="loginicon"><House size={24}/></div>
    <div className="eyebrow accent">{t("ACCOUNT ACCESS")}</div>
    <h2>{t("Sign in")}</h2>
    <p className="muted">{t("Enter your account details to continue.")}</p>
    <form onSubmit={e=>{e.preventDefault();setNotice('Account sign-in is not available in this local demo. Open the demo workspace to explore the portal.')}}>
     <label>{t("Email address")}<div className="logininput"><Mail size={18}/><input type="email" placeholder="you@example.com" required autoComplete="email"/></div></label>
     <label>{t("Password")}<div className="logininput"><LockKeyhole size={18}/><input type="password" placeholder={t("Enter your password")} required autoComplete="current-password"/></div></label>
     <Button type="submit" className="primary">{t("Sign in")} <ArrowRight size={17}/></Button>
    </form>
    {notice&&<p className="loginnotice" role="status">{t(notice)}</p>}
    <div className="rolequick">
     <div className="eyebrow accent">{t("QUICK DEMO ACCESS")}</div>
     <p>{t("Choose a role to explore the matching demo experience.")}</p>
     <button onClick={onGuest}><span className="quickicon"><UserRound size={18}/></span><span><strong>{t("Continue as Guest")}</strong><small>{t("Browse published properties")}</small></span><ArrowRight size={17}/></button>
     <button onClick={()=>onWorkspace('owner',2)}><span className="quickicon"><Building2 size={18}/></span><span><strong>{t("Continue as Owner")}</strong><small>{t("Create and manage listings")}</small></span><ArrowRight size={17}/></button>
     <button onClick={()=>onWorkspace('admin')}><span className="quickicon"><ShieldCheck size={18}/></span><span><strong>{t("Continue as Admin")}</strong><small>{t("Review listings and users")}</small></span><ArrowRight size={17}/></button>
    </div>
   </section>
  </div>
 </main>
}
