import Link from "next/link";
import { Suspense } from "react";
import { Badge } from "@/components/ui/badge";
import { ContentCard } from "@/components/sections/content-card";
import { Skeleton } from "@/components/ui/states";
import { getHomeContent } from "@/features/public-content/queries";

const industries = ["Real Estate", "E-commerce", "Education", "Healthcare", "Finance", "Manufacturing", "Startups", "Professional Services", "Enterprise"];

export const metadata = {
  title: { absolute: "InnoDareDevil | Dare to Innovate. Build Beyond." },
  description: "We transform ambitious ideas into powerful digital experiences through software engineering, artificial intelligence, and emerging technologies.",
};

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      <section className="relative flex min-h-[78vh] flex-col justify-center overflow-hidden px-6 py-24 lg:min-h-[82vh] lg:px-10">
        <div aria-hidden="true" className="hero-glow pointer-events-none absolute inset-0" />
        <div className="relative z-10 mx-auto w-full max-w-7xl">
          <p className="eyebrow mb-7 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.24em] text-violet-200">
            <span className="h-px w-8 bg-violet-300" /> Dare to Innovate. Build Beyond.
          </p>
          <h1 className="max-w-5xl text-5xl font-medium leading-[1.03] tracking-[-0.055em] sm:text-7xl lg:text-[6.5rem]">
            We Build Beyond <span className="headline-accent">Imagination.</span>
          </h1>
          <div className="mt-9 grid gap-10 sm:grid-cols-[minmax(0,31rem)_1fr] sm:items-end">
            <p className="max-w-xl text-base leading-7 text-white/65 sm:text-lg sm:leading-8">
              We transform ambitious ideas into powerful digital experiences through software engineering, artificial intelligence, and emerging technologies.
            </p>
            <div className="flex flex-wrap gap-3 sm:justify-end">
              <Link className="primary-button rounded-full px-6 py-3.5 text-sm font-semibold" href="#solutions">Explore Our Solutions <span aria-hidden="true">↓</span></Link>
              <Link className="secondary-button rounded-full px-6 py-3.5 text-sm font-semibold" href="/contact">Start a Project</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-6 py-16 md:grid-cols-[.7fr_1.3fr] lg:px-10 lg:py-20">
        <p className="text-xs uppercase tracking-[.22em] text-violet-200">InnoDareDevil</p>
        <p className="max-w-3xl text-2xl font-light leading-relaxed text-white/75 sm:text-3xl">A digital innovation and technology company turning ambitious ideas into scalable digital products.</p>
      </section>

      <Suspense fallback={<HomeContentFallback />}>
        <HomeContent />
      </Suspense>
    </main>
  );
}

async function HomeContent() {
  const { services, products, projects, testimonials, faqs } = await getHomeContent();

  return (
    <>
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20" id="solutions">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div><p className="text-xs uppercase tracking-[.22em] text-violet-200">Capabilities</p><h2 className="mt-3 text-3xl font-medium tracking-tight">Technology for what comes next.</h2></div>
          <Link className="text-sm text-violet-200 hover:text-white" href="/services">All services →</Link>
        </div>
        {services.length ? <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{services.map((service) => <ContentCard href={`/services/${service.slug}`} key={service._id.toString()} title={service.title}>{service.summary}</ContentCard>)}</div> : <p className="mt-6 text-sm text-white/50">Published service details will appear here.</p>}
      </section>

      <section className="border-y border-white/[.07] bg-white/[.015]">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-[.7fr_1.3fr] lg:px-10 lg:py-20">
          <div><p className="text-xs uppercase tracking-[.22em] text-violet-200">What we work across</p><h2 className="mt-3 text-3xl font-medium">Many disciplines. One product goal.</h2></div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {["Web and mobile software", "Artificial intelligence and LLMs", "SaaS and e-commerce", "Real estate technology", "3D applications and rendering", "Enterprise systems"].map((item) => <li className="rounded-xl border border-white/10 px-4 py-3 text-sm text-white/65" key={item}>{item}</li>)}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="flex items-end justify-between gap-4"><div><p className="text-xs uppercase tracking-[.22em] text-violet-200">Products</p><h2 className="mt-3 text-3xl font-medium">Ideas becoming products.</h2></div><Link className="text-sm text-violet-200 hover:text-white" href="/products">Product catalog →</Link></div>
        {products.length ? <div className="mt-7 grid gap-4 md:grid-cols-3">{products.map((product) => <ContentCard badge={<Badge tone={product.lifecycleStatus === "live" ? "green" : "amber"}>{product.lifecycleStatus.replaceAll("-", " ")}</Badge>} href={`/products/${product.slug}`} key={product._id.toString()} title={product.name}>{product.summary}</ContentCard>)}</div> : <p className="mt-6 text-sm text-white/50">No products are currently published.</p>}
      </section>

      <section className="border-y border-white/[.07] bg-white/[.015]">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
          <div className="flex items-end justify-between gap-4"><div><p className="text-xs uppercase tracking-[.22em] text-violet-200">Selected work</p><h2 className="mt-3 text-3xl font-medium">Work, with the story behind it.</h2></div><Link className="text-sm text-violet-200 hover:text-white" href="/portfolio">All case studies →</Link></div>
          {projects.length ? <div className="mt-7 grid gap-4 md:grid-cols-3">{projects.map((project) => <ContentCard badge={project.isSample ? <Badge tone="amber">Sample</Badge> : undefined} href={`/portfolio/${project.slug}`} key={project._id.toString()} title={project.title}>{project.summary}</ContentCard>)}</div> : <p className="mt-6 text-sm text-white/50">Approved case studies will appear here.</p>}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid gap-10 md:grid-cols-[.7fr_1.3fr]">
          <div><p className="text-xs uppercase tracking-[.22em] text-violet-200">Industries</p><h2 className="mt-3 text-3xl font-medium">Different contexts. Real needs.</h2><Link className="mt-5 inline-block text-sm text-violet-200 hover:text-white" href="/industries">Explore industries →</Link></div>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">{industries.map((industry) => <li className="rounded-xl border border-white/10 p-4 text-sm text-white/65" key={industry}>{industry}</li>)}</ul>
        </div>
      </section>

      {testimonials.length > 0 && <section className="border-y border-white/[.07] bg-white/[.015]"><div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20"><p className="text-xs uppercase tracking-[.22em] text-violet-200">Testimonials</p><div className="mt-6 grid gap-4 md:grid-cols-3">{testimonials.map((item) => <blockquote className="rounded-2xl border border-white/10 p-5" key={item._id.toString()}><p className="leading-7 text-white/75">“{item.quote}”</p><footer className="mt-5 text-xs text-white/45">{item.authorName}{item.authorRole ? ` · ${item.authorRole}` : ""}{item.companyName ? `, ${item.companyName}` : ""}</footer></blockquote>)}</div></div></section>}

      {faqs.length > 0 && <section className="mx-auto max-w-4xl px-6 py-16 lg:py-20"><p className="text-xs uppercase tracking-[.22em] text-violet-200">FAQ</p><h2 className="mt-3 text-3xl font-medium">Common questions.</h2><div className="mt-6 divide-y divide-white/10">{faqs.map((item) => <details className="py-5" key={item._id.toString()}><summary className="cursor-pointer font-medium text-white/85 focus-visible:outline-2 focus-visible:outline-violet-300">{item.question}</summary><p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-white/60">{item.answer}</p></details>)}</div><Link className="mt-5 inline-block text-sm text-violet-200 hover:text-white" href="/faq">Browse all FAQs →</Link></section>}

      <section className="mx-auto max-w-7xl px-6 pb-20 pt-4 lg:px-10">
        <div className="rounded-3xl border border-violet-300/15 bg-[radial-gradient(ellipse_at_top_right,_rgba(124,58,237,.16),_transparent_55%)] p-7 sm:p-10">
          <p className="text-xs uppercase tracking-[.22em] text-violet-200">Have an idea?</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-medium">Tell us what you want to build next.</h2>
          <Link className="primary-button mt-6 inline-flex rounded-full px-5 py-3 text-sm font-semibold" href="/contact">Start a Project →</Link>
        </div>
      </section>
    </>
  );
}

function HomeContentFallback() {
  return <div className="mx-auto grid max-w-7xl gap-4 px-6 py-16 sm:grid-cols-3 lg:px-10" aria-label="Loading site content"><Skeleton className="h-40" /><Skeleton className="h-40" /><Skeleton className="h-40" /></div>;
}
