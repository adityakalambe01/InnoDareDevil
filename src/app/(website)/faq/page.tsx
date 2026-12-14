import Link from "next/link";
import { listPublishedFaqs } from "@/features/public-content/queries";
import { FaqAccordion } from "@/components/sections/faq-accordion";

export const metadata = {
  title: "Frequently Asked Questions",
  description: "Answers to common questions about InnoDareDevil services and products.",
};

export default async function FaqPage() {
  const faqs = await listPublishedFaqs();

  return (
    <main id="top" className="flex-1 bg-slate-50 py-16 md:py-22">
      <div className="mx-auto max-w-[1000px] px-6">
        <nav className="mb-5 flex items-center gap-2 font-mono text-[0.76rem] text-slate-500" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-slate-950">Home</Link>
          <span>/</span>
          <span className="text-slate-900">FAQ</span>
        </nav>
        <span className="eyebrow-line">FAQ</span>
        <h1 className="mt-3 text-[2.4rem] font-extrabold tracking-[-0.04em] text-slate-950 md:text-[3rem]">
          Questions, Answered.
        </h1>
        <p className="mt-3 max-w-[600px] text-[1.02rem] text-slate-600">
          Published answers to common questions about our engineering model, IP ownership, and live
          platforms.
        </p>

        <div className="mt-10">
          {faqs.length ? (
            <FaqAccordion
              items={faqs.map((faq) => ({ q: faq.question, a: faq.answer }))}
            />
          ) : (
            <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
              <h2 className="text-[1.15rem] font-bold text-slate-950">
                Answers are being prepared
              </h2>
              <p className="mt-2 text-[0.92rem] text-slate-600">
                Published FAQs from MongoDB will appear here. Meanwhile, see our{" "}
                <Link href="/about#faq" className="font-semibold text-indigo-600 hover:underline">
                  About FAQ
                </Link>
                .
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
