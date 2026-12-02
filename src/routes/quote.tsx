import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { QuoteForm } from "@/components/site/QuoteForm";
import { Reveal } from "@/components/site/Reveal";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/quote")({
  head: () => ({
    meta: [
      { title: "Free Moving Quote | House & Office Removals | Aspire Removals" },
      {
        name: "description",
        content:
          "Get a free, transparent, fixed-price removal quote in 24 hours. No hidden fees, fully insured house moves, office relocations, and transport across the UK.",
      },
      { property: "og:title", content: "Free Moving Quote | House & Office Removals | Aspire Removals" },
      {
        property: "og:description",
        content:
          "Request a fast, transparent fixed-price moving quote from Aspire Removals & Transport. Reliable UK removals with no hidden costs.",
      },
      { property: "og:url", content: `${SITE.url}/quote` },
      { property: "og:image", content: `${SITE.url}/Hero-Section-Image.png` },
      { property: "og:image:width", content: "1600" },
      { property: "og:image:height", content: "1200" },
      {
        property: "og:image:alt",
        content: "Aspire Removals & Transport moving fleet in the UK",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Free Moving Quote | House & Office Removals | Aspire Removals" },
      {
        name: "twitter:description",
        content: "Get a free, transparent, fixed-price removal quote within 24 hours. Reliable UK movers.",
      },
      { name: "twitter:image", content: `${SITE.url}/Hero-Section-Image.png` },
      {
        name: "twitter:image:alt",
        content: "Aspire Removals & Transport moving fleet in the UK",
      },
    ],
    links: [{ rel: "canonical", href: `${SITE.url}/quote` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: `${SITE.url}/`,
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Get a Quote",
              item: `${SITE.url}/quote`,
            },
          ],
        }),
      },
    ],
  }),
  component: Quote,
});

function Quote() {
  return (
    <>
      <PageHero
        eyebrow="Get a Quote"
        title={<>Your fixed-price moving quote — in minutes</>}
        subtitle="Tell us about your move. We'll respond with a transparent, no-obligation quote within 24 hours."
      />

      <section className="container-page mt-16 mb-24 grid lg:grid-cols-[1.4fr_1fr] gap-10">
        <Reveal>
          <QuoteForm scrollToTopOnSuccess />
        </Reveal>

        <Reveal direction="right">
          <aside className="sticky top-28 space-y-4">
            <div className="rounded-2xl bg-section border border-border p-6">
              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary text-primary-foreground">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <p className="text-sm font-semibold text-navy">Fixed price. No surprises.</p>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">
                Every quote includes packing materials, protection, insurance and reassembly at
                destination.
              </p>
            </div>
            <ul className="rounded-2xl bg-card border border-border p-6 space-y-3 text-sm shadow-soft">
              {[
                "Free survey (in-home or video)",
                "Fully-insured, uniformed crew",
                "GPS-tracked modern fleet",
                "Reassembly & room-by-room placement",
                "Free box collection after your move",
              ].map((l) => (
                <li key={l} className="flex gap-2 text-navy">
                  <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  {l}
                </li>
              ))}
            </ul>
          </aside>
        </Reveal>
      </section>
    </>
  );
}
