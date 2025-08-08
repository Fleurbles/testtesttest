
"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { X, Play, Film, Image as ImageIcon, ChevronLeft, Sparkles } from "lucide-react";

/**
 * Fleur Bell‑Hendriks — Interactive Portfolio Prototype
 * Next.js + Tailwind + Framer Motion
 * - Three categories: Commercials, Wildlife, Documentaries.
 * - Mixed grid (films + stills) with filters and a lightbox modal.
 * - Accent palette: premium / trendy / fashion-forward, feminine Pinterest vibes.
 */

const ACCENTS = {
  commercials: {
    name: "Commercials",
    hue: "from-rose-300 via-rose-400 to-fuchsia-300",
    text: "text-rose-600",
    ring: "ring-rose-300",
    chip: "bg-rose-100 text-rose-700",
  },
  wildlife: {
    name: "Wildlife",
    hue: "from-emerald-200 via-teal-200 to-emerald-300",
    text: "text-emerald-700",
    ring: "ring-emerald-300",
    chip: "bg-emerald-100 text-emerald-700",
  },
  documentaries: {
    name: "Documentaries",
    hue: "from-amber-200 via-orange-200 to-rose-200",
    text: "text-amber-700",
    ring: "ring-amber-300",
    chip: "bg-amber-100 text-amber-700",
  },
};

const CATEGORIES = Object.keys(ACCENTS) as (keyof typeof ACCENTS)[];

type MediaType = "film" | "still";

type Item = {
  id: string;
  category: keyof typeof ACCENTS;
  type: MediaType;
  title: string;
  year?: string;
  client?: string;
};

const Placeholder = ({ label }: { label: string }) => (
  <div className="relative h-full w-full rounded-2xl bg-gradient-to-br from-neutral-100 via-white to-neutral-50">
    <div className="absolute inset-0 rounded-2xl opacity-60 bg-[radial-gradient(circle_at_30%_20%,rgba(236,72,153,0.25),transparent_35%),radial-gradient(circle_at_70%_80%,rgba(16,185,129,0.25),transparent_40%),radial-gradient(circle_at_80%_10%,rgba(251,191,36,0.25),transparent_35%)]" />
    <div className="relative flex h-full items-center justify-center p-6">
      <div className="text-center">
        <Sparkles className="mx-auto mb-3" />
        <p className="text-sm uppercase tracking-widest text-neutral-500">Placeholder</p>
        <p className="mt-1 text-lg font-semibold text-neutral-700">{label}</p>
      </div>
    </div>
  </div>
);

const MOCK_ITEMS: Item[] = [
  { id: "c1", category: "commercials", type: "film", title: "SOL — Golden Hour Cut", client: "Sol", year: "2024" },
  { id: "c2", category: "commercials", type: "still", title: "Editorial Stills — Beach Club", client: "Lifestyle", year: "2024" },
  { id: "c3", category: "commercials", type: "film", title: "Nivea — Skin In Real Light", client: "Nivea", year: "2025" },
  { id: "c4", category: "commercials", type: "still", title: "Product Macro — Glow Set", client: "Beauty", year: "2025" },
  { id: "w1", category: "wildlife", type: "film", title: "Sharks — Tonic Immobility", year: "2023" },
  { id: "w2", category: "wildlife", type: "still", title: "Giant Tortoise Portrait", year: "2022" },
  { id: "w3", category: "wildlife", type: "film", title: "Galápagos — Island Lines", year: "2023" },
  { id: "w4", category: "wildlife", type: "still", title: "Sea Iguana — Sunbath", year: "2023" },
  { id: "d1", category: "documentaries", type: "film", title: "Behind the Lens — Field Notes", year: "2021" },
  { id: "d2", category: "documentaries", type: "still", title: "Interview — Chiaroscuro", year: "2021" },
  { id: "d3", category: "documentaries", type: "film", title: "City Voices — Ep 02", year: "2022" },
  { id: "d4", category: "documentaries", type: "still", title: "Archive — 35mm Dust", year: "2022" },
];

function Nav({ onHome, onCategory, current }: { onHome: () => void; onCategory: (c: keyof typeof ACCENTS) => void; current: string }) {
  return (
    <div className="fixed left-0 right-0 top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/60 bg-white/80 border-b border-neutral-200">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <button onClick={onHome} className="group flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-gradient-to-br from-rose-300 via-fuchsia-300 to-amber-200" />
          <span className="font-semibold tracking-tight">Fleur Bell‑Hendriks</span>
        </button>
        <div className="flex items-center gap-2">
          {CATEGORIES.map((key) => (
            <Button key={key} variant={current === key ? "default" : "secondary"} className={`rounded-full ${current === key ? "" : "bg-white"}`} onClick={() => onCategory(key as keyof typeof ACCENTS)}>
              {ACCENTS[key as keyof typeof ACCENTS].name}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}

function Hero({ onEnter }: { onEnter: (c: keyof typeof ACCENTS) => void }) {
  return (
    <section className="relative min-h-[90vh] overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(244,114,182,0.25),transparent_40%),radial-gradient(circle_at_80%_20%,rgba(16,185,129,0.25),transparent_45%),radial-gradient(circle_at_50%_90%,rgba(251,191,36,0.25),transparent_40%)]" />
      <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-center gap-6 px-4 pt-28 text-center">
        <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-4xl md:text-6xl font-extrabold tracking-tight">
          Fleur Bell‑Hendriks
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }} className="text-neutral-600 max-w-2xl">
          Filmmaker & Photographer — commercials, wildlife, and documentaries. Cinematic visuals with a playful, fashion-forward touch.
        </motion.p>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
          {CATEGORIES.map((key, i) => (
            <motion.button
              key={key}
              onClick={() => onEnter(key as keyof typeof ACCENTS)}
              className={`group relative overflow-hidden rounded-2xl border border-neutral-200 bg-white px-5 py-4 shadow-sm transition hover:shadow-md`}
              whileHover={{ y: -2 }}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 * i }}
            >
              <div className={`pointer-events-none absolute inset-0 opacity-60 rounded-2xl bg-gradient-to-br ${ACCENTS[key as keyof typeof ACCENTS].hue}`} />
              <div className="relative z-10 flex items-center gap-3">
                <div className="rounded-xl bg-white/70 p-2 ring-1 ring-inset ring-white/60">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div className="text-left">
                  <div className="text-sm uppercase tracking-wide text-neutral-600">Explore</div>
                  <div className="text-lg font-semibold">{ACCENTS[key as keyof typeof ACCENTS].name}</div>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}

function FilterChips({ value, onChange, accent }: { value: "all" | MediaType; onChange: (v: "all" | MediaType) => void; accent: string }) {
  const base = "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm";
  return (
    <div className="flex items-center gap-2">
      <button className={`${base} ${value === "all" ? `${accent} border-transparent` : "border-neutral-200 text-neutral-600 bg-white"}`} onClick={() => onChange("all")}>
        <Sparkles className="h-4 w-4" /> All
      </button>
      <button className={`${base} ${value === "film" ? `${accent} border-transparent` : "border-neutral-200 text-neutral-600 bg-white"}`} onClick={() => onChange("film")}>
        <Film className="h-4 w-4" /> Films
      </button>
      <button className={`${base} ${value === "still" ? `${accent} border-transparent` : "border-neutral-200 text-neutral-600 bg-white"}`} onClick={() => onChange("still")}>
        <ImageIcon className="h-4 w-4" /> Stills
      </button>
    </div>
  );
}

function MasonryCard({ item, onOpen, tone }: { item: Item; onOpen: (i: Item) => void; tone: any }) {
  return (
    <motion.button
      layout
      whileHover={{ y: -2 }}
      onClick={() => onOpen(item)}
      className={`group relative overflow-hidden rounded-2xl bg-white ring-1 ring-inset ${tone.ring} shadow-sm`}
    >
      <div className="aspect-[4/3]">
        <Placeholder label={`${item.type === "film" ? "Film" : "Still"} — ${item.title}`} />
      </div>
      <div className="absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100">
        <div className={`absolute inset-0 bg-gradient-to-b from-black/0 via-black/10 to-black/40`} />
        <div className="absolute right-3 top-3 rounded-full bg-white/90 p-2">
          {item.type === "film" ? <Play className="h-4 w-4" /> : <ImageIcon className="h-4 w-4" />}
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-3">
        <div className="inline-flex rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-neutral-700 backdrop-blur">
          {item.title}
        </div>
      </div>
    </motion.button>
  );
}

function Lightbox({ item, onClose }: { item: Item | null; onClose: () => void }) {
  return (
    <AnimatePresence>
      {item && (
        <motion.div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 10, opacity: 0 }} className="relative w-full max-w-5xl">
            <button onClick={onClose} className="absolute -right-2 -top-2 rounded-full bg-white p-2 shadow">
              <X />
            </button>
            <Card className="overflow-hidden">
              <CardContent className="p-0">
                <div className="bg-black">
                  <div className="aspect-video">
                    <Placeholder label={`${item.type === "film" ? "Video player" : "Fullscreen image"}`} />
                  </div>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 p-4">
                  <div>
                    <div className="text-lg font-semibold">{item.title}</div>
                    <div className="text-sm text-neutral-500">{item.client ? `${item.client} • ` : ""}{item.year || ""}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-neutral-100 px-2.5 py-1 text-xs">{item.type === "film" ? "Film" : "Still"}</span>
                    <span className="rounded-full bg-neutral-100 px-2.5 py-1 text-xs capitalize">{item.category}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function CategoryPage({ cat, onBack }: { cat: keyof typeof ACCENTS; onBack: () => void }) {
  const [filter, setFilter] = useState<"all" | MediaType>("all");
  const [open, setOpen] = useState<Item | null>(null);
  const items = useMemo(() => MOCK_ITEMS.filter((i) => i.category === cat && (filter === "all" || i.type === filter)), [cat, filter]);
  const tone = (ACCENTS as any)[cat];

  return (
    <div className="mx-auto max-w-7xl px-4 pt-28 pb-16">
      <button onClick={onBack} className="mb-6 inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-sm text-neutral-600 shadow-sm hover:bg-neutral-50">
        <ChevronLeft className="h-4 w-4" /> Back to Home
      </button>

      <div className="mb-6">
        <h2 className={`text-3xl font-extrabold tracking-tight ${tone.text}`}>{tone.name}</h2>
        <p className="mt-1 text-neutral-600">Films and stills presented in a unified, scrollable mosaic. Use filters to narrow down.</p>
      </div>

      <div className="mb-5 flex items-center justify-between">
        <FilterChips value={filter} onChange={setFilter} accent={`${tone.chip} ring-1 ring-inset ring-white/60`} />
        <div className={`rounded-full ${tone.chip} px-3 py-1 text-xs`}>Placeholder build • swap with your media anytime</div>
      </div>

      <motion.div layout className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <MasonryCard key={item.id} item={item} onOpen={setOpen} tone={tone} />
        ))}
      </motion.div>

      <Lightbox item={open} onClose={() => setOpen(null)} />
    </div>
  );
}

export default function Page() {
  const [view, setView] = useState<"home" | keyof typeof ACCENTS>("home");

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      <Nav
        current={view === "home" ? "" : (view as string)}
        onHome={() => setView("home")}
        onCategory={(c) => setView(c)}
      />

      <AnimatePresence mode="wait">
        {view === "home" ? (
          <motion.main key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <Hero onEnter={(c) => setView(c)} />

            <section className="mx-auto max-w-7xl px-4 pb-20">
              <div className="mb-6 flex items-end justify-between">
                <h3 className="text-xl font-semibold">Featured</h3>
                <div className="text-sm text-neutral-500">All placeholder content — ready for your reels & stills</div>
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {CATEGORIES.map((key) => (
                  <motion.div key={key} whileHover={{ y: -2 }} className={`rounded-2xl p-4 ring-1 ring-neutral-200 bg-white shadow-sm`}> 
                    <div className={`h-44 w-full rounded-xl bg-gradient-to-br ${(ACCENTS as any)[key].hue}`} />
                    <div className="mt-3 flex items-center justify-between">
                      <div>
                        <div className="text-sm uppercase tracking-wide text-neutral-500">Category</div>
                        <div className="text-lg font-semibold">{(ACCENTS as any)[key].name}</div>
                      </div>
                      <Button onClick={() => setView(key)} className="rounded-full">Open</Button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>

            <footer className="border-t border-neutral-200 bg-white/70">
              <div className="mx-auto max-w-7xl px-4 py-8 text-sm text-neutral-600">
                © {new Date().getFullYear()} Fleur Bell‑Hendriks — All rights reserved. • Built with ♥︎
              </div>
            </footer>
          </motion.main>
        ) : (
          <motion.main key={view} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <CategoryPage cat={view as keyof typeof ACCENTS} onBack={() => setView("home")} />
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}
