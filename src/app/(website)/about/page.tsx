import { PageHeading } from "@/components/sections/page-heading";

const focusAreas = [
  { title: "Software engineering", body: "Websites, web applications, mobile apps, e-commerce, APIs, and enterprise software." },
  { title: "AI and intelligent systems", body: "AI and LLM solutions, agents, automation, and conversational platforms." },
  { title: "3D and immersive technology", body: "3D applications, modeling, rendering, and interactive experiences." },
];

export const metadata = { title: "About", description: "Learn about InnoDareDevil and its digital innovation focus." };

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
      <PageHeading eyebrow="About InnoDareDevil" title="Ambitious ideas, engineered into digital products." description="InnoDareDevil helps startups, entrepreneurs, businesses, and organizations transform ambitious ideas into scalable digital products." />
      <section className="mt-16 grid gap-10 border-t border-white/10 pt-10 md:grid-cols-[.8fr_1.2fr]">
        <h2 className="text-2xl font-medium">Our focus</h2>
        <p className="max-w-2xl text-base leading-8 text-white/65">We work across software engineering, artificial intelligence, SaaS, 3D technologies, and digital transformation. The goal is to turn a clear product need into a reliable, useful digital experience.</p>
      </section>
      <section className="mt-16">
        <h2 className="text-2xl font-medium">What we build</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {focusAreas.map((area, index) => <article className="rounded-2xl border border-white/10 p-5" key={area.title}><p className="font-mono text-xs text-violet-200">0{index + 1}</p><h3 className="mt-4 font-medium">{area.title}</h3><p className="mt-2 text-sm leading-6 text-white/55">{area.body}</p></article>)}
        </div>
      </section>
      <section className="mt-16 rounded-3xl border border-white/10 bg-white/[.025] p-7 sm:p-10">
        <p className="text-xs uppercase tracking-[.22em] text-violet-200">Dare to Innovate. Build Beyond.</p>
        <h2 className="mt-4 max-w-2xl text-3xl font-medium tracking-tight">Technology should make the ambitious achievable.</h2>
      </section>
    </main>
  );
}
