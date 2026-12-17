/** All copy, images and destination URLs are here for easy demo rebranding. */
export const site = "https://www.turnerandtownsend.com";
export const brand = { name: "Turner & Townsend", blueLogo: "/media/logo-blue.svg", whiteLogo: "/media/logo-white.svg" };
export const hero = {
  prefix: "We",
  suffix: "together.",
  cta: { label: "What we do", href: "/what-we-do/" },
  words: ["solve", "transform", "shape"],
  description: "We’re a global programme manager. Together with our clients and partners we deliver the world’s most ambitious projects and portfolios, transforming performance and creating lasting benefits.",
  poster: "/media/hero-poster.jpg",
  video: "https://player.vimeo.com/video/1021756363?autopause=0&loop=1&background=1&fill=1&muted=1&autoplay=1&dnt=1",
  localVideo: "",
  links: [
    { label: "Our locations", href: "/locations/" },
    { label: "Join our team", href: "/join-us/" },
  ],
};
export const navigation = [
  {label:"What we do",href:"/what-we-do/",children:[
    {label:"Services",href:"/what-we-do/services/"},
    {label:"Sectors",href:"/what-we-do/sectors/"},
    {label:"Projects",href:"/what-we-do/projects/"},
    {label:"Insights",href:"/insights/"},
  ]},
  {label:"Who we are",href:"/who-we-are/",children:[
    {label:"Leadership",href:"/who-we-are/leadership/"},
    {label:"Our people",href:"/who-we-are/our-people/"},
    {label:"Corporate responsibility",href:"/who-we-are/corporate-responsibility/"},
  ]},
  {label:"Join us",href:"/join-us/",children:[
    {label:"Current opportunities",href:"/join-us/current-opportunities/"},
    {label:"Early careers",href:"/join-us/early-careers/"},
  ]},
  {label:"Locations",href:"/locations/",children:[]},
  {label:"Contact",href:"/contact/",children:[]},
];
export const facts = [
  {value:"23k+",label:"people",detail:"Working together to deliver\nextraordinary results.",color:"#33a6e3",href:"/who-we-are/our-people/"},
  {value:"63",label:"countries",detail:"A global network with deep local\nexpertise, wherever you need us.",color:"#31b33c",href:"/locations/"},
  {value:"19",label:"sectors",detail:"Shaping the future of how we\nlive, work and connect.",color:"#818788",href:"/what-we-do/sectors/"},
  {value:"30k+",label:"projects",detail:"From essential infrastructure to\nground-breaking landmarks, we deliver.",color:"#df874c",href:"/what-we-do/projects/"},
];
export const stories = {
  insight: {type:"INSIGHTS", kicker:"Market intelligence:", title:"Data centre construction cost index 2026-27",description:"Our tenth annual index is here and it's the broadest view of the global data centre market we've ever produced.",date:"22 Oct 26",duration:"5 min read",image:"/media/data-centre.webp",alt:"Engineer working in a data centre",href:"/insights/data-centre-construction-cost-index-2026-27/"},
  news: {type:"NEWS",title:"Turner & Townsend appoints Data Centre Services Lead to drive next phase of growth across Asia Pacific",date:"5 Nov 26",duration:"2 min read",href:"/news/turner-townsend-appoints-data-centre-services-lead-to-drive-next-phase-of-growth-across-asia-pacific/"},
  metro: {type:"PROJECTS",title:"Establishing a robust project controls framework with MTA",duration:"2 min read",image:"/media/metro.webp",alt:"125th Street subway station in Manhattan",href:"/what-we-do/projects/establishing-a-robust-project-controls-framework-with-mta/"},
  jobs: {type:"JOIN US",count:"3,595",locations:"386",href:"/join-us/current-opportunities/"},
  lego: {type:"PROJECTS",title:"Building the world’s biggest LEGOLAND® resort with Merlin Entertainments",duration:"3 min read",image:"/media/legoland.webp",alt:"Entrance to LEGOLAND Shanghai Resort",href:"/what-we-do/projects/building-the-worlds-biggest-legoland-resort-with-merlin-entertainments/"},
  report: {type:"INSIGHTS",kicker:"Report:",title:"Asia Pacific, home to world's costliest and most cost-effective data centre markets",date:"29 Oct 26",duration:"1 min read",image:"/media/report.webp",alt:"IT engineer maintaining a data centre",href:"/insights/asia-pacific-home-to-worlds-costliest-and-most-cost-effective-data-centre-markets/"},
  early: {type:"JOIN US",title:"Start your career with us",description:"Discover our early career options and start making a world of difference.",image:"/media/early-careers.webp",alt:"Early careers team",href:"/join-us/early-careers/"},
};
export const footer = [
  {heading:"What we do",links:navigation[0].children.slice(0,3)},
  {heading:"Who we are",links:navigation[1].children},
  {heading:"Latest",links:[{label:"Current opportunities",href:"/join-us/current-opportunities/"},{label:"Insights",href:"/insights/"},{label:"News",href:"/news/"}]},
  {heading:"Get in touch",links:[{label:"Contact",href:"/contact/"},{label:"Locations",href:"/locations/"}]},
];
export const legal = [
  {label:"Privacy policy",href:"/policies/privacy-policy/"},
  {label:"Cookie policy",href:"/policies/cookie-policy/"},
  {label:"Modern slavery and human trafficking statement",href:"/policies/modern-slavery-and-human-trafficking-statement/"},
  {label:"Policies",href:"/policies/"},
  {label:"Sitemap",href:"/sitemap/"},
];
export const url = (path:string) => path.startsWith("/") ? site + path : path;
