import React,{useState,useEffect,useLayoutEffect} from 'react';
import {Sun,Moon} from 'lucide-react';
import {useLanguage} from './i18n.jsx';

function savedTheme(){
 try{
  const value=localStorage.getItem('haven-theme');
  return value==='light'||value==='dark'?value:null;
 }catch{return null}
}
function systemTheme(){
 return window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';
}
export default function ThemeToggle(){
 const {t}=useLanguage();
 const [preference,setPreference]=useState(savedTheme);
 const [theme,setTheme]=useState(()=>savedTheme()||systemTheme());
 useLayoutEffect(()=>{
  document.documentElement.dataset.theme=theme;
  document.documentElement.style.colorScheme=theme;
 },[theme]);
 useEffect(()=>{
  if(preference)return;
  const media=window.matchMedia('(prefers-color-scheme: dark)');
  const change=()=>setTheme(media.matches?'dark':'light');
  media.addEventListener('change',change);
  return()=>media.removeEventListener('change',change);
 },[preference]);
 function toggle(){
  const next=theme==='dark'?'light':'dark';
  setTheme(next);setPreference(next);
  try{localStorage.setItem('haven-theme',next)}catch{}
 }
 const label=t(theme==='dark'?'Switch to light mode':'Switch to dark mode');
 return <button className="themetoggle" type="button" onClick={toggle} aria-label={label} title={label}>
  {theme==='dark'?<Sun size={18}/>:<Moon size={18}/>}
 </button>;
}
