import type {Metadata} from "next";
import {brand} from "@/data/homepage";
import "./globals.css";

export const metadata:Metadata={title:brand.name+" | Homepage demo",description:"Private demonstration homepage." ,robots:{index:false,follow:false}};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="en"><body>{children}</body></html>}
