import { PageHeading } from "@/components/sections/page-heading";
import { ProjectInquiryForm } from "@/features/inquiries/project-inquiry-form";

export const metadata = {
  title: "Contact",
  description: "Tell InnoDareDevil about your software, AI, or digital product project.",
};

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-16 lg:px-10 lg:py-24">
      <PageHeading eyebrow="Start a conversation" title="What are you looking to build?" description="Share a little about your project and the team can follow up with the next steps." />
      <section aria-label="Project inquiry form" className="mt-10 rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-9">
        <ProjectInquiryForm />
      </section>
    </main>
  );
}
