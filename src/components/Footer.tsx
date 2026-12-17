import Image from "next/image";
import {brand,footer,legal,url} from "@/data/homepage";
export function Footer(){return <footer className="site-footer"><div className="container">
  <div className="footer-links">{footer.map(group=><div key={group.heading}><h2>{group.heading}</h2>{group.links.map(link=><a key={link.href} href={url(link.href)}>{link.label}</a>)}</div>)}</div>
  <div className="social-links"><a href="https://www.linkedin.com/company/turner-&-townsend/">LinkedIn</a><a href="https://www.instagram.com/ourturnerandtownsend/">Instagram</a></div>
  <p className="footer-heading">We <span>transform</span> together.</p>
  <a href="#top"><Image src={brand.whiteLogo} alt={brand.name} width={280} height={40} unoptimized/></a>
  <div className="footer-bottom"><span>©2026 {brand.name}</span><div>{legal.map(link=><a key={link.href} href={url(link.href)}>{link.label}</a>)}</div></div>
</div></footer>}
