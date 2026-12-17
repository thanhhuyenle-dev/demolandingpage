"use client";
import {useEffect,useRef,useState} from "react";
import Image from "next/image";
import {brand,navigation,stories,url} from "@/data/homepage";
import {Icon} from "./Icons";

type Panel = string | null;
export function Header(){
  const [scrolled,setScrolled]=useState(false);
  const [panel,setPanel]=useState<Panel>(null);
  const [query,setQuery]=useState("");
  const ref=useRef<HTMLElement>(null);
  const search=useRef<HTMLInputElement>(null);
  useEffect(()=>{
    const onScroll=()=>setScrolled(window.scrollY>50);
    onScroll();window.addEventListener("scroll",onScroll,{passive:true});
    return()=>window.removeEventListener("scroll",onScroll);
  },[]);
  useEffect(()=>{
    if(panel==="search") search.current?.focus();
    const close=(event:KeyboardEvent)=>{if(event.key==="Escape")setPanel(null)};
    const outside=(event:PointerEvent)=>{if(!ref.current?.contains(event.target as Node))setPanel(null)};
    document.addEventListener("keydown",close);document.addEventListener("pointerdown",outside);
    return()=>{document.removeEventListener("keydown",close);document.removeEventListener("pointerdown",outside)};
  },[panel]);
  const toggle=(name:string)=>setPanel(previous=>previous===name?null:name);
  const group=navigation.find(item=>item.label===panel);
  const light=scrolled||panel!==null;
  const searchIndex=[...navigation.flatMap(item=>[{label:item.label,href:item.href},...item.children]),...Object.values(stories).filter(item=>"title" in item).map(item=>({label:"title" in item?item.title:"",href:item.href}))];
  const results=searchIndex.filter(item=>item.label.toLowerCase().includes(query.trim().toLowerCase()));
  return <header ref={ref} className={`site-header ${light?"header-solid":""} ${scrolled?"header-scrolled":""}`}>
    <div className="header-inner">
      <a href="#top" className="brand" aria-label={brand.name+" homepage"} onClick={()=>setPanel(null)}>
        <Image src={light?brand.blueLogo:brand.whiteLogo} alt={brand.name} width={280} height={40} priority unoptimized/>
      </a>
      <nav className="navigation" aria-label="Main navigation">
        <div className="nav-links">
          {navigation.map(item=>item.children.length?<button key={item.label} className="nav-link" aria-expanded={panel===item.label} aria-controls="nav-panel" onClick={()=>toggle(item.label)}>{item.label}<Icon name="down" width={16} height={16}/></button>:<a key={item.label} className="nav-link" href={url(item.href)}>{item.label}</a>)}
        </div>
        <div className="nav-actions">
          <button className="nav-action locale" aria-label="Choose location" aria-expanded={panel==="locale"} onClick={()=>toggle("locale")}><Icon name="globe"/><span>GLOBAL-EN</span></button>
          <button className="nav-action" aria-label="Search" aria-expanded={panel==="search"} onClick={()=>toggle("search")}><Icon name={panel==="search"?"close":"search"}/></button>
          <button className="nav-action" aria-label={panel==="menu"?"Close menu":"Open menu"} aria-expanded={panel==="menu"} onClick={()=>toggle("menu")}><Icon name={panel==="menu"?"close":"menu"}/></button>
        </div>
      </nav>
    </div>
    {panel&&<div id="nav-panel" className="nav-panel">
      <button className="panel-close" aria-label="Close panel" onClick={()=>setPanel(null)}><Icon name="close"/></button>
      {group&&<><h2><a href={url(group.href)}>{group.label}</a></h2><div className="menu-list">{group.children.map(link=><a key={link.href} href={url(link.href)}>{link.label}<Icon name="chevron"/></a>)}</div></>}
      {panel==="menu"&&<><div className="drawer-grid">{navigation.map(item=><div key={item.href}><h2><a href={url(item.href)}>{item.label}</a></h2>{item.children.map(link=><a key={link.href} href={url(link.href)}>{link.label}</a>)}</div>)}</div></>}
      {panel==="locale"&&<><h2>Choose location</h2><div className="menu-list"><button onClick={()=>setPanel(null)}>Global – English <Icon name="chevron"/></button><a href={url("/locations/")}>Locations <Icon name="chevron"/></a></div></>}
      {panel==="search"&&<><label className="search-label" htmlFor="site-search">Search</label><div className="search-input"><input ref={search} id="site-search" type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search"/><Icon name="search"/></div>{query.trim()&&<div className="menu-list">{results.length?results.map((entry,index)=><a key={entry.href+index} href={url(entry.href)}>{entry.label}<Icon name="chevron"/></a>):<p>No results found.</p>}</div>}</>}
    </div>}
  </header>
}
