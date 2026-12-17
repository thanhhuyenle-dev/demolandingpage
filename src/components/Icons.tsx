import type { SVGProps } from "react";
type Name = "chevron" | "down" | "globe" | "search" | "menu" | "close" | "settings";
export function Icon({name,...props}:SVGProps<SVGSVGElement>&{name:Name}){
  const paths:Record<Name,React.ReactNode>={
    chevron:<path d="m9 5 7 7-7 7"/>,
    down:<path d="m5 9 7 7 7-7"/>,
    globe:<><circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.6" ry="10"/><path d="M2 12h20M4 7h16M4 17h16"/></>,
    search:<><circle cx="10.5" cy="10.5" r="8"/><path d="m16.5 16.5 5 5"/></>,
    menu:<path d="M2 5h20M2 12h20M2 19h20"/>,
    close:<path d="m5 5 14 14M19 5 5 19"/>,
    settings:<><path fill="currentColor" stroke="none" d="m9 2-.6 3-2 .9-2.8-1.2L1.5 8l2.4 2v3l-2.4 2 2.1 3.3 2.8-1.2 2 .9.6 3h4l.6-3 2-.9 2.8 1.2 2.1-3.3-2.4-2v-3l2.4-2-2.1-3.3-2.8 1.2-2-.9-.6-3z"/><circle cx="11" cy="11.5" r="3.2" fill="#1e4479" stroke="none"/></>,
  };
  return <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{paths[name]}</svg>;
}
export function Arrow(){return <span className="round-arrow"><Icon name="chevron"/></span>}
