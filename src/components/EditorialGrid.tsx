import Image from "next/image";
import {stories,url} from "@/data/homepage";
import {Arrow} from "./Icons";

type Story = { type:string;title:string;kicker?:string;description?:string;date?:string;duration?:string;image?:string;alt?:string;href:string };
function Card({story,variant}:{story:Story;variant:string}){
  return <a className={`story-card ${variant}`} href={url(story.href)}>
    <div className="story-copy">
      <span className="eyebrow">{story.type}</span>
      <h2>{story.kicker&&<><em>{story.kicker}</em><br/></>}{story.title}</h2>
      {story.description&&<p>{story.description}</p>}
      <div className="story-bottom"><span>{[story.date,story.duration].filter(Boolean).join("  ·  ")}</span>{variant==="early-card"&&<strong>Find out how to apply</strong>}<Arrow/></div>
    </div>
    {story.image&&<div className="story-image"><Image src={story.image} alt={story.alt||""} fill sizes="(max-width: 760px) 100vw, 50vw" unoptimized/></div>}
  </a>
}
export function EditorialGrid(){return <section className="content-grid container" aria-label="Latest insights, news and projects">
  <Card story={stories.insight} variant="insight-card"/>
  <Card story={stories.news} variant="news-card"/>
  <Card story={stories.metro} variant="project-card metro-card"/>
  <a className="story-card join-card" href={url(stories.jobs.href)}><span className="eyebrow">{stories.jobs.type}</span><div className="jobs-count">{stories.jobs.count} live jobs<br/>in {stories.jobs.locations} locations</div><div className="story-bottom"><strong>Find a job</strong><Arrow/></div></a>
  <Card story={stories.lego} variant="project-card lego-card"/>
  <Card story={stories.report} variant="report-card"/>
  <Card story={stories.early} variant="early-card"/>
</section>}
