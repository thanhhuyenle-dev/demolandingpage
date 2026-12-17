import {facts,url} from "@/data/homepage";
import {Arrow} from "./Icons";
export function KeyFacts(){return <section className="key-facts" aria-labelledby="key-facts-title"><div className="container">
  <h2 id="key-facts-title" className="eyebrow">KEY FACTS</h2>
  <div className="facts-grid">{facts.map(fact=><a key={fact.label} className="fact" href={url(fact.href)}><strong style={{color:fact.color}}>{fact.value}<br/>{fact.label}</strong><p>{fact.detail}</p><Arrow/></a>)}</div>
</div></section>}
