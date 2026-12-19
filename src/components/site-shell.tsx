"use client";
import {useState,useEffect} from "react";
import {usePathname} from "next/navigation";
import {motion} from "framer-motion";
import {Menu} from "lucide-react";
const EASE_OUT:[number,number,number,number]=[0.22,1,0.36,1];
const NAV_LINKS = [
  { label: "Capabilities", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Approach", href: "#how-i-work" },
  { label: "Experience", href: "#experience" },
  { label: "Certifications", href: "#certifications" },
  { label: "Insights", href: "/insights/" },
  { label: "Contact", href: "#contact" },
];
export function SiteHeader(){const pathname=usePathname();const isHome=pathname==="/";const [scrolled,setScrolled]=useState(false);useEffect(()=>{const onScroll=()=>setScrolled(window.scrollY>40);onScroll();window.addEventListener("scroll",onScroll,{passive:true});return()=>window.removeEventListener("scroll",onScroll);},[]);const href=(value:string)=>!isHome&&value.startsWith("#")?"/"+value:value;return <>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] bg-white p-3">Skip to content</a>
      {/* HEADER */}
      <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-500">
        <motion.nav
          aria-label="Main navigation"
          initial={false}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: EASE_OUT }}
          className={`transition-all duration-500 ${
            (scrolled || !isHome)
                ? "bg-white/92 backdrop-blur-md shadow-lg shadow-black/5"
                : "bg-transparent"
          }`}
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between h-20">
            <a href={href("#hero")}
              className="group inline-flex items-center hover:opacity-85 transition-opacity"
              aria-label="Rafael Alba — IT Operations & AI Implementation"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/rafael-logo.svg"
                alt="Rafael Alba — IT Operations & AI Implementation"
                className="block h-auto w-[12.75rem] sm:w-[15.25rem]"
              />
            </a>

            {/* Desktop Nav */}
            <div className="hidden xl:flex items-center gap-4">
              {NAV_LINKS.map((link) => (
                <a key={link.href} href={href(link.href)} className="nav-link">{link.label}</a>
              ))}
              <a href={href("#experience")}
  className="ml-4 inline-flex h-12 min-w-[10rem] items-center justify-center whitespace-nowrap bg-charcoal px-5 text-xs font-bold uppercase tracking-[0.12em] text-white hover:bg-black transition-all duration-300 btn-press"
>
  View Experience
</a>
            </div>

            {/* Native disclosure also works without JavaScript. */}
            <details className="xl:hidden mobile-nav">
              <summary aria-label="Navigation menu" className="cursor-pointer p-2 text-charcoal"><Menu size={24} aria-hidden="true" /></summary>
              <nav aria-label="Mobile navigation" className="mobile-nav-links">
                {NAV_LINKS.map(link => <a key={link.href} href={href(link.href)} onClick={e => { e.currentTarget.closest("details")?.removeAttribute("open"); }}>{link.label}</a>)}
              </nav>
            </details>
          </div>
        </motion.nav>
            </header>


</>}
export function SiteFooter(){return <>
      {/* FOOTER */}
      <footer className="bg-charcoal py-8">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/70 text-xs tracking-wide">
            &copy; {new Date().getFullYear()} Rafael Alba &middot; IT Operations &amp; AI Implementation
          </p>
        </div>
      </footer>

</>}
