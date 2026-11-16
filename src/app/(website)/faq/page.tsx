import { PageHeading } from "@/components/sections/page-heading";
import { EmptyState } from "@/components/ui/states";
import { listPublishedFaqs } from "@/features/public-content/queries";

export const metadata = { title: "Frequently asked questions", description: "Answers to common questions about InnoDareDevil services." };

export default async function FaqPage() {
  const faqs = await listPublishedFaqs();

  return (
    <main className="mx-auto max-w-4xl px-6 py-16 lg:px-10 lg:py-24">
      <PageHeading eyebrow="FAQ" title="Questions, answered." description="Published answers to common questions about the work and services." />
      {faqs.length ? (
        <div className="mt-10 divide-y divide-white/10">
          {faqs.map((faq) => <details className="py-5" key={faq._id.toString()}><summary className="cursor-pointer font-medium text-white/85 focus-visible:outline-2 focus-visible:outline-violet-300">{faq.question}</summary><p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-white/60">{faq.answer}</p></details>)}
        </div>
      ) : (
        <div className="mt-10"><EmptyState title="Answers are being prepared" description="Published FAQs will appear here." /></div>
      )}
    </main>
  );
}
