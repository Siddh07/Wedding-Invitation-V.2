"use client";

import { useEffect, useState } from "react";

/* ─── Wedding Invitation Data ─────────────────────────────────────── */
const DATA = {
  bride: "Prena Pradhan",
  brideNep: "प्रेरणा प्रधान",
  groom: "Sumit Shrestha",
  groomNep: "सुमित श्रेष्ठ",
  weddingDate: "2026-11-25T11:00:00",
  formattedDate: "Wednesday, November 25, 2026",
  formattedDateNep: "बुधवार, मंसिर १०, २०८३",
  venue: "Arpan Banquet",
  venueCity: "Baneshwor, Kathmandu",
  story: "Our story began in the heart of Kathmandu — sharing quiet moments, warm cups of masala chiya, and long walks under golden Himalayan skies. Over the years, our bond grew deeper. With the blessings of our elders, we joyfully invite you to celebrate the start of our new chapter together.",
  timeline: [
    { time: "11:00 AM", event: "Janti Welcome", eventNep: "जन्ती", desc: "Welcoming the groom's procession with Panchai Baaja music." },
    { time: "12:30 PM", event: "Vivah Ceremony", eventNep: "विवाह संस्कार", desc: "Varamala, Kanyadaan and Sindur Daan ceremony." },
    { time: "03:00 PM", event: "Bhoj & Saanjh", eventNep: "भोज", desc: "Traditional celebratory feast and music." },
  ],
  gallery: [
    "https://images.unsplash.com/photo-1582650625119-3a31f8fa2699?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1605152276890-4f671420d1cf?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1548263544-24e2e655159f?q=80&w=800&auto=format&fit=crop",
  ],
};

/* ─── Minimalist Ornament ────────────────────────────────────────── */
function Monogram() {
  return (
    <div className="flex flex-col items-center justify-center gap-2 mb-6">
      {/* A simple, clean, geometric line Ganesha representation */}
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" className="text-saffron opacity-85">
        <path d="M20 5 C15 5, 12 8, 12 14 C12 18, 15 21, 20 23 C25 21, 28 18, 28 14 C28 8, 25 5, 20 5 Z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M20 23 C20 23, 22 26, 22 29 C22 32, 19 35, 16 35" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="20" cy="14" r="1.5" fill="currentColor" />
        <path d="M16 12 C18 10, 22 10, 24 12" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      </svg>
      <span className="text-[10px] tracking-[0.35em] uppercase font-bold text-saffron">
        श्री गणेशाय नमः
      </span>
    </div>
  );
}

/* ─── Main Page ──────────────────────────────────────────────────── */
export default function Home() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const target = new Date(DATA.weddingDate).getTime();
    const tick = () => {
      const diff = target - Date.now();
      if (diff < 0) return;
      setTimeLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <main className="min-h-screen py-16 px-4 md:px-8 max-w-4xl mx-auto flex flex-col items-center">

      {/* 1. Header Card (Invite Card Face) */}
      <section className="w-full max-w-2xl bg-white border border-border-light rounded-sm p-8 md:p-16 text-center shadow-[0_4px_24px_rgba(0,0,0,0.02)] fade-in-section">

        <Monogram />

        <p className="font-serif text-sm italic text-saffron tracking-wider mb-2">
          Save the Date &amp; Celebrate with Us
        </p>

        {/* Large Classical Names */}
        <h1 className="font-serif text-4xl md:text-6xl text-foreground font-light mb-1 leading-tight">
          {DATA.bride} <span className="font-light text-saffron text-2xl md:text-3xl block my-1">&amp;</span> {DATA.groom}
        </h1>

        <div className="flex justify-center items-center gap-3 mt-4 mb-6">
          <span className="h-px w-8 bg-border-light"></span>
          <p className="font-serif text-xl font-medium tracking-wide text-crimson">
            {DATA.brideNep} &amp; {DATA.groomNep}
          </p>
          <span className="h-px w-8 bg-border-light"></span>
        </div>

        <div className="text-center font-sans tracking-wide text-sm max-w-md mx-auto opacity-90 mt-8 mb-4">
          <p className="font-semibold text-foreground mb-1">
            {DATA.formattedDate}
          </p>
          <p className="text-xs text-saffron font-bold tracking-widest uppercase">
            {DATA.formattedDateNep}
          </p>
        </div>

        <p className="text-xs tracking-widest uppercase text-foreground/45 mt-8 font-semibold">
          {DATA.venue} &nbsp;·&nbsp; {DATA.venueCity}
        </p>

      </section>

      {/* 2. Divider */}
      <div className="w-full max-w-md my-16">
        <div className="divider-line"></div>
      </div>

      {/* 3. Details (Grid of Content) */}
      <section className="w-full max-w-2xl grid grid-cols-1 gap-12 text-center md:text-left fade-in-section">

        {/* Story */}
        <div className="flex flex-col items-center text-center">
          <h2 className="font-serif text-2xl font-light mb-4 text-crimson">Our Story</h2>
          <p className="font-sans text-sm leading-relaxed text-foreground/80 max-w-lg">
            {DATA.story}
          </p>
        </div>


        {/* When & Where */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-center">
          <div>
            <h3 className="font-serif text-lg text-saffron mb-2">The Ceremony</h3>
            <p className="font-sans text-sm font-semibold">{DATA.formattedDate}</p>
            <p className="font-sans text-xs text-foreground/60 mt-1">Starting at 11:00 AM</p>
          </div>
          <div>
            <h3 className="font-serif text-lg text-saffron mb-2">The Venue</h3>
            <p className="font-sans text-sm font-semibold">{DATA.venue}</p>
            <p className="font-sans text-xs text-foreground/60 mt-1">{DATA.venueCity}</p>
          </div>
        </div>

        {/* Countdown */}
        {mounted && (
          <div className="bg-white border border-border-light rounded-sm py-4 px-6 text-center max-w-md mx-auto w-full">
            <p className="text-[10px] tracking-[0.25em] uppercase font-bold text-saffron mb-3">Time Remaining</p>
            <div className="flex justify-around items-center">
              {[
                { v: timeLeft.days, l: "Days" },
                { v: timeLeft.hours, l: "Hrs" },
                { v: timeLeft.minutes, l: "Mins" },
                { v: timeLeft.seconds, l: "Secs" },
              ].map((item, i) => (
                <div key={i} className="flex flex-col items-center">
                  <span className="font-serif text-2xl font-light text-crimson leading-none mb-1">{item.v}</span>
                  <span className="text-[9px] uppercase tracking-widest opacity-60 font-semibold">{item.l}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="h-px bg-border-light w-2/3 mx-auto"></div>

        {/* Timeline */}
        <div className="flex flex-col items-center">
          <h2 className="font-serif text-2xl font-light mb-8 text-crimson">Wedding Schedule</h2>
          <div className="w-full max-w-md relative pl-6 border-l border-border-light flex flex-col gap-8 text-left">
            {DATA.timeline.map((item, i) => (
              <div key={i} className="relative">
                {/* Minimalist dot indicator */}
                <span className="absolute -left-[30px] top-1.5 w-2 h-2 rounded-full bg-saffron border border-white" />
                <span className="text-xs font-bold text-crimson tracking-wider">{item.time}</span>
                <h4 className="font-serif text-base font-semibold text-foreground mt-0.5">
                  {item.event} <span className="text-xs font-normal text-foreground/60 italic ml-1">({item.eventNep})</span>
                </h4>
                <p className="text-xs text-foreground/70 leading-relaxed mt-1">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="h-px bg-border-light w-2/3 mx-auto"></div>

        {/* Dress Code */}
        {/* <div className="flex flex-col items-center text-center">
          <h2 className="font-serif text-2xl font-light mb-3 text-crimson">Dress Code</h2>
          <p className="font-sans text-sm leading-relaxed text-foreground/80 max-w-md">
            Traditional Nepali attire is warmly welcomed. Suggested colors include warm shades of <strong className="text-crimson">Terracotta Crimson</strong>, <strong className="text-saffron">Marigold Saffron</strong>, or classic dark colors.
          </p>
        </div> */}


        {/* Gallery */}
        {/* <div className="flex flex-col items-center">
          <h2 className="font-serif text-2xl font-light mb-6 text-crimson">Gallery</h2>
          <div className="grid grid-cols-2 gap-4 w-full">
            {DATA.gallery.map((src, i) => (
              <div key={i} className="aspect-[4/3] rounded-sm overflow-hidden border border-border-light shadow-[0_2px_12px_rgba(0,0,0,0.01)]">
                <img src={src} alt="Traditional Nepalese wedding detail" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" />
              </div>
            ))}
          </div>
        </div> */}

      </section>

      {/* 4. Footer */}
      <footer className="w-full max-w-2xl text-center mt-20 pt-8  text-foreground/45 text-xs font-semibold tracking-widest uppercase flex flex-col gap-2">
        <p className="font-serif text-sm italic text-saffron tracking-wider font-light">
          {DATA.bride} &amp; {DATA.groom}
        </p>
        <p>नमस्ते 🙏 &nbsp;·&nbsp; {new Date().getFullYear()}</p>
      </footer>

    </main>
  );
}
