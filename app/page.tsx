
"use client";

import { useState } from "react";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const links = [
    ["Nexus", "#nexus"],
    ["Proof", "#proof"],
    ["Tasks", "#tasks"],
    ["Internship", "#internship"],
  ];

  return (
    <main
      className={`min-h-screen transition-colors duration-300 ${
         darkMode
           ? "bg-[#171615] text-[#f5f0e7]"
           : "bg-[#f5f0e7] text-[#171717]"
       }`}
    >
     <nav className="relative z-30 flex h-[100px] items-center justify-between border-b border-black/[0.04] px-6 md:px-9 lg:px-12">
        {/* Logo */}
       <a href="#" aria-label="NEXLEVR home" className="relative z-10">
          <img
             src="/nexlevr-logo-transparent.png"
             alt="NEXLEVR"
             className={`h-[45px] w-[64px] object-contain ${
             darkMode ? "invert" : ""
             }`}
           />
        </a>

         {/* Desktop navigation */}
       <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 rounded-full bg-black/[0.045] p-1 md:flex">
         {links.map(([name, href]) => (
           <a
             key={name}
             href={href}
             className={`rounded-full px-6 py-3 text-[16px] transition-all duration-200 ${
               name === "Nexus"
                  ? "bg-[#171615] text-white"
                  : darkMode
                    ? "text-white/70 hover:bg-white/10 hover:text-white"
                    : "text-[#55504d] hover:bg-white/70 hover:text-black"
               }`}
             >
               {name}
            </a>
         ))}
       </div>
       {/* Right controls */}
       <div className="relative z-10 flex items-center gap-2">
          {/* Theme toggle */}
          <button
             onClick={() => setDarkMode(!darkMode)}
             aria-label="Toggle dark mode"
             className={`flex h-[54px] w-[54px] items-center justify-center rounded-full text-2xl transition ${
             darkMode
               ? "bg-white/10 text-white"
               : "bg-black/[0.045] text-black hover:bg-black/10"
            }`}
          >
            {darkMode ? "☀" : "☾"}
          </button>

          {/* Call button */}
          <a
            href="#internship"
            className="flex h-[54px] items-center gap-3 rounded-full bg-[#171615] py-1 pl-6 pr-1 text-[17px] font-medium text-white transition hover:bg-red-700"
          >
            <span>Call</span>
            <span className="flex h-[44px] w-[44px] items-center justify-center rounded-full bg-white text-xl text-black">
              →
            </span>
          </a>

          {/* Mobile menu */}
          <button
             onClick={() => setMenuOpen(!menuOpen)}
             className="rounded-full border border-black/20 px-4 py-3 text-sm md:hidden"
          >
             {menuOpen ? "Close" : "Menu"}
          </button>
       </div>

       {/* Mobile dropdown */}
       {menuOpen && (
         <div className={`absolute left-4 right-4 top-[85px] rounded-2xl p-5 shadow-xl md:hidden ${
             darkMode ? "bg-[#292725] text-white" : "bg-white text-black"
            }`}>
              {links.map(([name, href]) => (
                 <a
                   key={name}
                   href={href}
                   onClick={() => setMenuOpen(false)}
                   className="block border-b border-current/10 py-4"
                  >
                     {name}
                  </a>
              ))}
         </div>
       )}
     </nav>


<section className="px-6 pt-5 md:px-12 md:pt-7">
  <div className="relative mx-auto aspect-video w-full max-w-[900px]">

    {/* Rounded video clipping container */}
    <div className="absolute inset-0 overflow-hidden rounded-[32px]">

      <video
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src="/hero-video.mp4" type="video/mp4" />
      </video>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/15" />

    </div>

    {/* Red corner decorations */}
    <div className="absolute -left-3 -top-3 h-10 w-10 rounded-tl-[12px] border-l-2 border-t-2 border-red-500" />
    <div className="absolute -right-3 -top-3 h-10 w-10 rounded-tr-[12px] border-r-2 border-t-2 border-red-500" />
    <div className="absolute -bottom-3 -left-3 h-10 w-10 rounded-bl-[12px] border-b-2 border-l-2 border-red-500" />
    <div className="absolute -bottom-3 -right-3 h-10 w-10 rounded-br-[12px] border-b-2 border-r-2 border-red-500" />

  </div>

  <div className={`flex flex-col justify-between gap-3 border-b py-5 text-[10px] font-semibold tracking-[0.2em] sm:flex-row ${
    darkMode ? "border-white/20" : "border-black/20"
  }`}>
    <span>PRODUCTS · BRANDS · LEARNING</span>
    <span>REMOTE-FIRST · WORLDWIDE</span>
  </div>
</section>

     
     


      <section id="nexus" className="px-6 py-20 md:px-[60px] md:py-24 lg:py-28">
        {/* Small label */}
       <div className="mb-6 flex items-center gap-3">
          <span className="h-px w-7 bg-red-500" />
          <p className="text-[9px] tracking-[0.35em] text-gray-500">
             WHAT WE DO
         </p>
       </div>

       {/* Main heading */}
       <h1 className="text-5xl font-semibold leading-[1.0] tracking-tight md:text-7xl lg:text-[96px]">
           We turn AI into
          <br />
          <span className="font-serif font-normal italic text-[#c9362b]">
             business advantage.
          </span>
       </h1>

        {/* Supporting content */}
         <div className="mt-14 grid gap-10 md:grid-cols-[0.8fr_1.5fr] md:gap-16">
           <p className="max-w-[280px] text-[11px] font-medium leading-[1.9] tracking-[0.22em] text-gray-500 md:text-[12px]">
              STRATEGY. DESIGN AND
             <br />
              ENGINEERING UNDER ONE ROOF.
           </p>

           <p className="max-w-[760px] text-[18px] font-normal leading-[1.65] tracking-[-0.02em] md:text-[24px] lg:text-[32px]">
               We build intelligent products, automate complexA
               operations, and engineer AI-powered systems
               that help ambitious businesses unlock{" "}
              <span className="text-[#e04435]">efficiency,</span>
              {" "}accelerate{" "}
              <span className="text-[#e04435]">growth,</span>
              {" "}and stay{" "}
              <span className="text-[#e04435]">ahead.</span>
            </p>
         </div>
      </section>


      <section id="proof" className="border-t border-black/20 px-6 py-16 md:px-12">
        <p className="text-xs font-bold tracking-[0.3em] text-red-700">
          OUR APPROACH
        </p>
        <h2 className="mt-5 text-4xl font-black md:text-6xl">
          Build what matters.
        </h2>
        <p className="mt-5 max-w-xl leading-relaxed text-gray-600">
          From the first idea to the final product, we focus on creating
          useful experiences that solve real problems.
        </p>
      </section>

      <section id="tasks" className="border-t border-black/20 px-6 py-16 md:px-12">
        <p className="text-xs font-bold tracking-[0.3em] text-red-700">
          TASKS
        </p>
        <h2 className="mt-5 text-4xl font-black md:text-6xl">
          Learn by building.
        </h2>
      </section>

      <section id="internship" className="border-t border-black/20 px-6 py-16 md:px-12">
        <p className="text-xs font-bold tracking-[0.3em] text-red-700">
          INTERNSHIP
        </p>
        <h2 className="mt-5 text-4xl font-black md:text-6xl">
          Create your next chapter.
        </h2>
      </section>

      <footer className="flex flex-col justify-between gap-4 border-t border-black/20 px-6 py-8 text-sm md:flex-row md:px-12">
        <span className="font-black tracking-tight">NEXLEVR.</span>
        <span className="text-gray-500">Ideas into impact. © 2026</span>
      </footer>
    </main>
  );
}
