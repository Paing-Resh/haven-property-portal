import React,{createContext,useContext,useState,useEffect} from 'react';
import translations from './locales/my.json';
const Context=createContext({lang:'en',t:s=>s,setLang:()=>{}});
export function LanguageProvider({children}){
 const [lang,setLang]=useState(()=>{try{return localStorage.getItem('haven-language')==='my'?'my':'en'}catch{return 'en'}});
 useEffect(()=>{document.documentElement.lang=lang;try{localStorage.setItem('haven-language',lang)}catch{}},[lang]);
 const t=(s)=>lang==='my'?(translations.ui[s]??translations.cities[s]??s):s;
 return <Context.Provider value={{lang,setLang,t}}>{children}</Context.Provider>;
}
export const useLanguage=()=>useContext(Context);
export function LanguageSwitch(){
 const {lang,setLang,t}=useLanguage();
 return <select className="languageswitch" aria-label={t('Language')} value={lang} onChange={e=>setLang(e.target.value)}><option value="en">English</option><option value="my">မြန်မာ</option></select>;
}
