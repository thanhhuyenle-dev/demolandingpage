"use client";
import {useEffect,useState,useRef} from "react";
import {hero,url} from "@/data/homepage";
import {Arrow} from "./Icons";
function VimeoBackground(){
  const [videoReady,setVideoReady]=useState(false);
  const videoFrame=useRef<HTMLIFrameElement>(null);
  // Vimeo may restrict embeds by domain. Only reveal the player when it is
  // actually playing; the original poster remains underneath on any error.
  useEffect(()=>{
    if(!videoFrame.current)return;
    let active=true;
    let dispose: (()=>void)|undefined;
    const frame=videoFrame.current;
    void import("@vimeo/player").then(({default:Player})=>{
      if(!active)return;
      const player=new Player(frame);
      const onPlaying=()=>{if(active)setVideoReady(true)};
      const onError=()=>{if(active)setVideoReady(false)};
      player.on("playing",onPlaying);
      player.on("error",onError);
      void player.ready().then(()=>player.play()).catch(onError);
      dispose=()=>{player.off("playing",onPlaying);player.off("error",onError)};
    }).catch(()=>{if(active)setVideoReady(false)});
    return()=>{active=false;dispose?.()};
  },[]);
  return <iframe ref={videoFrame} className={`hero-video-frame ${videoReady?"is-playing":""}`} title="Turner & Townsend background film" src={hero.video} allow="autoplay; fullscreen; picture-in-picture" tabIndex={-1} />;
}
export function Hero({motion}:{motion:boolean}){
  const [word,setWord]=useState(0);
  useEffect(()=>{
    if(!motion||hero.words.length<2)return;
    const timer=window.setInterval(()=>setWord(previous=>(previous+1)%hero.words.length),4200);
    return()=>window.clearInterval(timer);
  },[motion]);
  return <section className="hero" id="top" aria-labelledby="hero-title">
    <div className="hero-media" aria-hidden="true">
      <div className="hero-poster" style={{backgroundImage:`url("${hero.poster}")`}}/>
      {motion&&(hero.localVideo?<video className="hero-video" autoPlay muted loop playsInline poster={hero.poster} src={hero.localVideo}/>:<VimeoBackground/>)}
    </div>
    <div className="hero-overlay"/>
    <div className="hero-inner">
      <h1 id="hero-title" className="hero-title"><span>{hero.prefix}</span><span key={word} className="hero-word">{hero.words[word]}</span><span>{hero.suffix}</span></h1>
      <div className="hero-bottom">
        <div className="hero-intro"><p>{hero.description}</p><a className="white-button" href={url(hero.cta.href)}>{hero.cta.label}</a></div>
        <div className="hero-links">{hero.links.map(link=><a key={link.href} className="hero-card" href={url(link.href)}><h2>{link.label}</h2><Arrow/></a>)}</div>
      </div>
    </div>
  </section>
}
