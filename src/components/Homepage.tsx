"use client";
import {useEffect,useState} from "react";
import {Header} from "./Header";
import {Hero} from "./Hero";
import {KeyFacts} from "./KeyFacts";
import {EditorialGrid} from "./EditorialGrid";
import {Footer} from "./Footer";
import {Icon} from "./Icons";
export default function Homepage(){
  const [motion,setMotion]=useState(true);
  const [preferences,setPreferences]=useState(false);
  useEffect(()=>{const media=window.matchMedia("(prefers-reduced-motion: reduce)");const handle=()=>setMotion(!media.matches);handle();media.addEventListener("change",handle);return()=>media.removeEventListener("change",handle)},[]);
  useEffect(()=>{if(!preferences)return;const handler=(event:KeyboardEvent)=>{if(event.key==="Escape")setPreferences(false)};window.addEventListener("keydown",handler);return()=>window.removeEventListener("keydown",handler)},[preferences]);
  return <>
    <Header/>
    <main><Hero motion={motion}/><KeyFacts/><EditorialGrid/></main>
    <Footer/>
    <button className="cookie-button" aria-label="Open display preferences" onClick={()=>setPreferences(true)}><Icon name="settings"/></button>
    {preferences&&<div className="modal-backdrop" onClick={()=>setPreferences(false)}><section className="preferences" role="dialog" aria-modal="true" aria-labelledby="preferences-heading" onClick={e=>e.stopPropagation()}><button className="panel-close" aria-label="Close preferences" onClick={()=>setPreferences(false)}><Icon name="close"/></button><h2 id="preferences-heading">Display preferences</h2><label><input type="checkbox" checked={motion} onChange={e=>setMotion(e.target.checked)}/> Play background video and text animation</label><button className="save-preferences" onClick={()=>setPreferences(false)}>Save preferences</button></section></div>}
  </>
}
