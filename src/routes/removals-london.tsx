import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  Clock,
  ExternalLink,
  Home,
  MapPin,
  Navigation,
  Phone,
  ShieldCheck,
  Truck,
  Warehouse,
} from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { QuoteForm } from "@/components/site/QuoteForm";
import { Reveal } from "@/components/site/Reveal";
import { SITE } from "@/lib/site";
import domesticImg from "@/assets/services/domestic-removals.jpg";
import packingImg from "@/assets/services/packing-services.jpg";

export const Route = createFileRoute("/removals-london")({
  head: () => ({
    meta: [
      { title: "Removals in London | House & Office Moving Company | Aspire Removals" },
      {
        name: "description",
        content:
          "Looking for a trusted London removal company? Aspire Removals delivers insured house removals, office relocations, and removal and storage across Greater London. Request a fixed quote.",
      },
      {
        property: "og:title",
        content: "Removals in London | House & Office Moving Company | Aspire Removals",
      },
      {
        property: "og:description",
        content:
          "Trusted removals in London for homes and businesses. ULEZ-compliant fleet, DBS-checked crews, storage options, and fixed-price quotes across all London boroughs.",
      },
      { property: "og:url", content: `${SITE.url}/removals-london` },
      { property: "og:image", content: `${SITE.url}/Hero-Section-Image.png` },
      { property: "og:image:width", content: "1600" },
      { property: "og:image:height", content: "1200" },
      {
        property: "og:image:alt",
        content: "Aspire Removals & Transport fleet serving residential and commercial moves in London",
      },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Removals in London | House & Office Moving Company | Aspire Removals",
      },
      {
        name: "twitter:description",
        content:
          "Insured house removals, office relocations, and storage across Greater London with fixed-price quotes and ULEZ-compliant vehicles.",
      },
      { name: "twitter:image", content: `${SITE.url}/Hero-Section-Image.png` },
      {
        name: "twitter:image:alt",
        content: "Aspire Removals & Transport fleet serving residential and commercial moves in London",
      },
    ],
    links: [{ rel: "canonical", href: `${SITE.url}/removals-london` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              "@id": `${SITE.url}/removals-london#service`,
              name: "Removals in London",
              serviceType: "House Removals, Office Relocations & Storage in London",
              description:
                "Comprehensive house removals, commercial office moves, packing, and removal and storage services across Greater London by Aspire Removals & Transport.",
              provider: {
                "@type": "MovingCompany",
                "@id": `${SITE.url}/#organization`,
                name: "Aspire Removals & Transport",
                url: SITE.url,
                telephone: SITE.phone,
                email: SITE.email,
                address: {
                  "@type": "PostalAddress",
                  streetAddress: "20A Reynolds Road",
                  addressLocality: "New Malden",
                  addressRegion: "Greater London",
                  postalCode: "KT3 5NG",
                  addressCountry: "GB",
                },
              },
              areaServed: [
                { "@type": "City", name: "London" },
                { "@type": "AdministrativeArea", name: "Greater London" },
                { "@type": "AdministrativeArea", name: "Central London" },
                { "@type": "AdministrativeArea", name: "South London" },
                { "@type": "AdministrativeArea", name: "West London" },
                { "@type": "AdministrativeArea", name: "North London" },
                { "@type": "AdministrativeArea", name: "East London" },
              ],
              url: `${SITE.url}/removals-london`,
            },
            {
              "@type": "FAQPage",
              "@id": `${SITE.url}/removals-london#faq`,
              mainEntity: [
                {
                  "@type": "Question",
                  name: "Are your London removal vans ULEZ compliant?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Yes. Our entire modern fleet meets Euro 6 Ultra Low Emission Zone (ULEZ) standards, meaning you never face unexpected emissions surcharges when moving anywhere inside Greater London.",
                  },
                },
                {
                  "@type": "Question",
                  name: "How do parking bay suspensions and Congestion Charge work for London moves?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Where a street is governed by a Controlled Parking Zone (CPZ) or Red Route restrictions, we advise you on the exact vehicle footprint and timings needed to apply for a temporary council bay suspension. Any applicable Congestion Charge is factored transparently into your fixed quotation up front.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Do you handle high-rise apartments and properties without lifts?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Yes. Our London crews move clients daily in mansion blocks, converted Victorian terraces, and riverside developments. We coordinate with building concierges for service lift bookings and bring floor runners, corner protectors, and specialist trolleys for stairwells.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Can you combine removal and storage in London if my completion dates do not align?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Yes. If there is a gap between your move-out and key-collection dates, we can collect your belongings, place them into clean, 24/7 monitored containerised storage, and deliver them to your new London or UK address as soon as you are ready.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Do you cover removals from London to other parts of the UK?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Yes. Alongside local moves within the capital, we regularly manage long-distance removals from London to Surrey, Kent, the Home Counties, the Midlands, and across England, Scotland, and Wales.",
                  },
                },
                {
                  "@type": "Question",
                  name: "How are your London removal quotes calculated?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "We price each move based on inventory volume, property access, distance, and optional services such as full packing or furniture assembly. You receive a clear, fixed-price quotation with no hidden waiting-time surprises.",
                  },
                },
              ],
            },
            {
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
                  name: "Removals London",
                  item: `${SITE.url}/removals-london`,
                },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: RemovalsLondonPage,
});

interface LondonZone {
  id: string;
  label: string;
  postcodes: string;
  areas: string;
  mapQuery: string;
  zoom: number;
}

const LONDON_ZONES: LondonZone[] = [
  {
    id: "all",
    label: "Greater London",
    postcodes: "EC, WC, SW, SE, W, NW, N, E",
    areas: "Full coverage across all 32 London boroughs and the City of London from our New Malden hub.",
    mapQuery: "London, UK",
    zoom: 10,
  },
  {
    id: "central",
    label: "Central",
    postcodes: "WC1–WC2, EC1–EC4, W1, SW1",
    areas: "Westminster, Kensington, Soho, Fitzrovia, Clerkenwell, Mayfair & the City.",
    mapQuery: "Westminster, London, UK",
    zoom: 13,
  },
  {
    id: "south",
    label: "South London",
    postcodes: "SW2–SW20, SE1–SE28, KT, CR",
    areas: "Clapham, Wimbledon, Battersea, Dulwich, Greenwich, Richmond, Kingston & Wandsworth.",
    mapQuery: "Clapham, London, UK",
    zoom: 12,
  },
  {
    id: "west",
    label: "West London",
    postcodes: "W2–W14, TW, UB",
    areas: "Chiswick, Hammersmith, Ealing, Notting Hill, Fulham, Acton & Shepherd's Bush.",
    mapQuery: "Chiswick, London, UK",
    zoom: 12,
  },
  {
    id: "north",
    label: "North London",
    postcodes: "N1–N22, NW1–NW11",
    areas: "Islington, Camden, Hampstead, Highgate, Muswell Hill, Finchley & Crouch End.",
    mapQuery: "Islington, London, UK",
    zoom: 12,
  },
  {
    id: "east",
    label: "East London",
    postcodes: "E1–E20, IG",
    areas: "Canary Wharf, Shoreditch, Hackney, Stratford, Walthamstow & Docklands.",
    mapQuery: "Canary Wharf, London, UK",
    zoom: 12,
  },
];

const LONDON_SERVICES = [
  {
    icon: Home,
    slug: "home-removals",
    title: "House & Flat Removals",
    description:
      "Tailored house and flat removals in London for period terraces, Georgian townhouses, and modern apartment blocks. Our London packers and movers handle wardrobe cartons, furniture removals, and careful reassembly.",
    highlights: [
      "Floor runners, banister & lift-interior protection",
      "Full, fragile-only, or self-pack box delivery",
      "Disassembly & reassembly of beds and wardrobes",
    ],
  },
  {
    icon: Building2,
    slug: "business-removals",
    title: "Office & Commercial Moves",
    description:
      "As a dedicated office removal company in London, we plan structured business removals designed to keep downtime to a minimum across Central London, the City, and Canary Wharf.",
    highlights: [
      "Evening, overnight & weekend relocation slots",
      "Anti-static IT crate hire & labelled workstations",
      "Dedicated move coordinator for building sign-off",
    ],
  },
  {
    icon: Warehouse,
    slug: "storage-services",
    title: "Removal & Storage Solutions",
    description:
      "Flexible moving and storage when completion chains or refurbishment schedules leave a gap between properties. Your goods stay sealed in clean, monitored facilities until delivery day.",
    highlights: [
      "Short-term & long-term containerised storage",
      "Direct collection and redelivery on your schedule",
      "Full goods-in-transit and storage cover",
    ],
  },
  {
    icon: Truck,
    slug: "man-and-van",
    title: "Man & Van & UK-Wide Transfers",
    description:
      "Ideal for studio flats, student moves, or single high-value items—plus seamless long-distance removals from London to anywhere across England, Scotland, Wales, or overseas.",
    highlights: [
      "Agile vehicles suited to narrow London streets",
      "Same-day & short-notice availability when slots open",
      "Direct UK-wide moves with GPS-tracked transit",
    ],
  },
];

const LONDON_ADVANTAGES = [
  {
    icon: Navigation,
    title: "ULEZ-Compliant Modern Fleet",
    text: "Every vehicle in our fleet meets Euro 6 emissions standards, so your move through Central and Greater London carries zero unexpected ULEZ penalties.",
  },
  {
    icon: Clock,
    title: "CPZ & Red Route Planning",
    text: "Moving on a busy London street takes foresight. We advise on council bay suspensions, loading windows, and vehicle sizing before moving day arrives.",
  },
  {
    icon: ShieldCheck,
    title: "Full Insurance & DBS-Checked Crews",
    text: "Your belongings are protected by comprehensive Goods-in-Transit and Public Liability cover, handled exclusively by our uniformed, vetted in-house teams.",
  },
  {
    icon: CheckCircle2,
    title: "Fixed, Transparent Removal Quotes",
    text: "Unlike hourly-rate operators that charge extra for London traffic, our fixed-price removal quotes lock in your cost up front with no hidden surcharges.",
  },
];

const LONDON_FAQS = [
  {
    q: "Are your London removal vans ULEZ compliant?",
    a: "Yes. Our entire modern fleet meets Euro 6 Ultra Low Emission Zone (ULEZ) standards, meaning you never face unexpected emissions surcharges when moving anywhere inside Greater London.",
  },
  {
    q: "How do parking bay suspensions and Congestion Charge work for London moves?",
    a: "Where a street is governed by a Controlled Parking Zone (CPZ) or Red Route restrictions, we advise you on the exact vehicle footprint and timings needed to apply for a temporary council bay suspension. Any applicable Congestion Charge is factored transparently into your fixed quotation up front.",
  },
  {
    q: "Do you handle high-rise apartments and properties without lifts?",
    a: "Yes. Our London crews move clients daily in mansion blocks, converted Victorian terraces, and riverside developments. We coordinate with building concierges for service lift bookings and bring floor runners, corner protectors, and specialist trolleys for stairwells.",
  },
  {
    q: "Can you combine removal and storage in London if my completion dates do not align?",
    a: "Yes. If there is a gap between your move-out and key-collection dates, we can collect your belongings, place them into clean, 24/7 monitored containerised storage, and deliver them to your new London or UK address as soon as you are ready.",
  },
  {
    q: "Do you cover removals from London to other parts of the UK?",
    a: "Yes. Alongside local moves within the capital, we regularly manage long-distance removals from London to Surrey, Kent, the Home Counties, the Midlands, and across England, Scotland, and Wales.",
  },
  {
    q: "How are your London removal quotes calculated?",
    a: "We price each move based on inventory volume, property access, distance, and optional services such as full packing or furniture assembly. You receive a clear, fixed-price quotation with no hidden waiting-time surprises.",
  },
];

function RemovalsLondonPage() {
  const [activeZone, setActiveZone] = useState<LondonZone>(LONDON_ZONES[0]);

  return (
    <>
      <PageHero
        eyebrow="Greater London"
        title={<>Removals in London | Trusted Home &amp; Office Movers</>}
        subtitle="Seamless residential relocations, commercial moves, and secure storage across all 32 London boroughs—backed by fixed-price quotes and an ULEZ-compliant fleet."
      >
        <div className="flex flex-wrap gap-4">
          <a
            href="#london-quote"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-8 py-4 text-base font-semibold text-accent-foreground btn-glow-accent"
          >
            Get a London Quote <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href={`tel:${SITE.phone.replace(/\s/g, "")}`}
            className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur ring-1 ring-white/25 px-8 py-4 text-base font-semibold text-white hover:bg-white/15 transition-colors"
          >
            <Phone className="h-4 w-4" /> {SITE.phone}
          </a>
        </div>
      </PageHero>

      {/* Intro + Interactive London Coverage Map */}
      <section className="container-page mt-20">
        <div className="grid lg:grid-cols-[1.05fr_1fr] gap-12 items-start">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
              London Removal Company
            </p>
            <h2 className="mt-3 text-3xl md:text-4xl text-navy">
              Built for the pace and logistics of moving in London
            </h2>
            <div className="mt-5 space-y-4 text-muted-foreground text-lg leading-relaxed">
              <p>
                Planning a move in the capital takes more than a van and a pair of hands. From tight
                Controlled Parking Zones in Kensington and Islington to service-lift windows in
                Canary Wharf, choosing the right London removal company keeps your moving day calm
                and predictable.
              </p>
              <p>
                Operating from our Greater London base in New Malden, Aspire Removals &amp;
                Transport supports homeowners, tenants, and businesses with dependable removal
                services across London. Whether you need a full-service moving house company in
                London for a family terrace, specialist teams across Central, West, South, North,
                or East London, or long-distance removals from London to elsewhere in the UK, our
                uniformed crews handle every stage.
              </p>
            </div>

            <div className="mt-7 grid sm:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-section border border-border p-4">
                <p className="text-sm font-semibold text-navy">All 32 London Boroughs</p>
                <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                  Daily routes across Central, South, West, North, and East London postcodes.
                </p>
              </div>
              <div className="rounded-2xl bg-section border border-border p-4">
                <p className="text-sm font-semibold text-navy">7-Day Scheduling</p>
                <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                  Weekday, weekend, and out-of-hours slots to suit your completion or lease handover.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Interactive Map Card */}
          <Reveal direction="right">
            <div className="rounded-3xl bg-card border border-border p-5 md:p-6 shadow-lift">
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <div className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-primary shrink-0" />
                  <h3 className="text-lg font-semibold text-navy">London Coverage Map</h3>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-primary/10 text-primary">
                  {activeZone.postcodes}
                </span>
              </div>

              {/* Zone selector pills */}
              <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="London coverage zones">
                {LONDON_ZONES.map((zone) => {
                  const selected = zone.id === activeZone.id;
                  return (
                    <button
                      key={zone.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveZone(zone)}
                      className={
                        selected
                          ? "rounded-full bg-primary px-3.5 py-1.5 text-xs font-semibold text-primary-foreground transition-colors"
                          : "rounded-full bg-section border border-border px-3.5 py-1.5 text-xs font-medium text-navy hover:border-primary/50 transition-colors"
                      }
                    >
                      {zone.label}
                    </button>
                  );
                })}
              </div>

              {/* Live Embedded Map */}
              <div className="mt-4 overflow-hidden rounded-2xl border border-border bg-section aspect-[4/3]">
                <iframe
                  title={`Aspire Removals coverage map for ${activeZone.label}`}
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(activeZone.mapQuery)}&z=${activeZone.zoom}&output=embed`}
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>

              <div className="mt-4 flex flex-col gap-2">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  <strong className="text-navy">{activeZone.label}:</strong> {activeZone.areas}
                </p>
                <div className="flex items-center justify-between gap-3 pt-2 border-t border-border/60 text-xs">
                  <span className="text-muted-foreground">Base: {SITE.address}</span>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(activeZone.mapQuery)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-primary hover:text-accent transition-colors shrink-0"
                  >
                    Open in Maps <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Tailored London Services Grid */}
      <section className="mt-24 bg-section py-24">
        <div className="container-page">
          <div className="max-w-2xl">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
                London Moving Services
              </p>
              <h2 className="mt-3 text-3xl md:text-4xl text-navy">
                Complete London removal services tailored to your property
              </h2>
              <p className="mt-4 text-muted-foreground text-lg leading-relaxed">
                From compact studio apartments to multi-floor commercial headquarters, our moving
                firms in London bring the right crew size, protective equipment, and vehicle access
                for every job—including{" "}
                <Link
                  to="/services/$slug"
                  params={{ slug: "packing-services" }}
                  className="text-primary font-medium hover:underline"
                >
                  specialist packing
                </Link>{" "}
                and{" "}
                <Link
                  to="/services/$slug"
                  params={{ slug: "international-removals" }}
                  className="text-primary font-medium hover:underline"
                >
                  London international removals
                </Link>
                .
              </p>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {LONDON_SERVICES.map(({ icon: Icon, slug, title, description, highlights }, i) => (
              <Reveal key={title} delay={i * 60}>
                <div className="h-full rounded-3xl bg-card border border-border p-8 shadow-soft flex flex-col justify-between">
                  <div>
                    <div className="grid h-12 w-12 place-items-center rounded-2xl gradient-brand text-white shadow-soft">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-6 text-2xl font-bold text-navy">{title}</h3>
                    <p className="mt-3 text-muted-foreground leading-relaxed">{description}</p>
                  </div>
                  <div className="mt-6 pt-5 border-t border-border space-y-4">
                    <ul className="space-y-2 text-sm text-navy">
                      {highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <Link
                      to="/services/$slug"
                      params={{ slug }}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-accent transition-colors"
                    >
                      Explore {title.toLowerCase()} <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* What Sets Aspire Apart in London + Visual Showcase */}
      <section className="container-page mt-24">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
              Why Choose Aspire
            </p>
            <h2 className="mt-3 text-3xl md:text-4xl text-navy">
              What sets the best removal companies in London apart
            </h2>
            <p className="mt-4 text-muted-foreground text-lg leading-relaxed">
              Reliable London house removals come down to preparation, local street knowledge, and
              clear communication. We remove the guesswork from city moves so you never face
              last-minute surprises.
            </p>

            <div className="mt-8 space-y-5">
              {LONDON_ADVANTAGES.map(({ icon: Icon, title, text }) => (
                <div key={title} className="flex gap-4">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary shrink-0">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-navy">{title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal direction="right">
            <div className="grid gap-5">
              <div className="rounded-3xl overflow-hidden ring-1 ring-border shadow-lift">
                <img
                  src={domesticImg}
                  alt="Aspire Removals crew loading household furniture onto a modern van in London"
                  width={1400}
                  height={1000}
                  loading="lazy"
                  className="w-full h-64 md:h-72 object-cover"
                />
              </div>
              <div className="rounded-3xl overflow-hidden ring-1 ring-border shadow-lift">
                <img
                  src={packingImg}
                  alt="Uniformed London home movers carrying double-wall packing boxes"
                  width={1400}
                  height={1000}
                  loading="lazy"
                  className="w-full h-56 md:h-64 object-cover"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Embedded Direct Quote Form Section */}
      <section id="london-quote" className="mt-24 bg-section py-24 scroll-mt-24">
        <div className="container-page grid lg:grid-cols-[1fr_1.35fr] gap-12 items-start">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
              Instant Online Enquiry
            </p>
            <h2 className="mt-3 text-3xl md:text-4xl text-navy">
              Get your fixed-price London removal quote
            </h2>
            <p className="mt-4 text-muted-foreground text-lg leading-relaxed">
              Share your pickup and destination postcodes, property size, and preferred moving date.
              Our move coordinators review every enquiry personally and issue transparent London
              moving quotes within 24 hours—whether you need a single van or a full house removal
              quote in London.
            </p>

            <div className="mt-8 rounded-2xl bg-card border border-border p-6 shadow-soft space-y-4">
              <p className="text-sm font-semibold text-navy">Every London quote includes:</p>
              <ul className="space-y-2.5 text-sm text-muted-foreground">
                {[
                  "Comprehensive Goods-in-Transit & Public Liability insurance",
                  "Padded furniture blankets, mattress covers & floor protection",
                  "Free in-home or video survey for larger properties",
                  "Parking & access guidance for your London borough",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-navy">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-4 border-t border-border flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-muted-foreground">Prefer to speak directly?</span>
                <a
                  href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-accent transition-colors"
                >
                  <Phone className="h-4 w-4" /> {SITE.phone}
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal direction="right">
            <QuoteForm
              title="Request your London moving quote"
              subtitle="All fields marked with * are required. No hidden fees or call-centre scripts."
              pickupPlaceholder="e.g. SW11 4AA, Battersea"
              destinationPlaceholder="e.g. N1 2AA, Islington"
            />
          </Reveal>
        </div>
      </section>

      {/* London Removals FAQs */}
      <section className="container-page mt-24">
        <div className="max-w-3xl mx-auto">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary text-center">
              London Moving Guide
            </p>
            <h2 className="mt-3 text-3xl md:text-4xl text-navy text-center">
              London Removals FAQs
            </h2>
            <p className="mt-3 text-muted-foreground text-center">
              Practical answers on ULEZ compliance, parking suspensions, storage, and pricing across
              Greater London.
            </p>
          </Reveal>
          <div className="mt-10 space-y-3">
            {LONDON_FAQS.map((f, i) => (
              <Reveal key={f.q} delay={i * 40}>
                <details className="group rounded-2xl bg-card border border-border p-6 shadow-soft">
                  <summary className="flex items-start justify-between gap-4 cursor-pointer list-none">
                    <span className="text-base font-semibold text-navy">{f.q}</span>
                    <ChevronDown className="h-5 w-5 text-primary transition-transform group-open:rotate-180 shrink-0 mt-0.5" />
                  </summary>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{f.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="container-page my-24">
        <Reveal className="relative overflow-hidden rounded-3xl gradient-brand p-10 md:p-16 text-white shadow-lift">
          <div className="pointer-events-none absolute inset-0 opacity-40">
            <div className="absolute -top-24 -right-16 h-80 w-80 rounded-full bg-accent/40 blur-3xl" />
            <div className="absolute -bottom-24 -left-16 h-80 w-80 rounded-full bg-secondary/40 blur-3xl" />
          </div>
          <div className="relative grid lg:grid-cols-[1.3fr_auto] items-center gap-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                Moving Across London or Nationwide?
              </p>
              <h2 className="mt-2 text-3xl md:text-4xl lg:text-5xl font-bold">
                Plan Your London Relocation Today
              </h2>
              <p className="mt-4 text-white/85 text-lg max-w-2xl leading-relaxed">
                Explore our full range of{" "}
                <Link to="/services" className="underline font-semibold hover:text-accent">
                  moving and packing services
                </Link>{" "}
                or call our New Malden coordination desk on{" "}
                <a
                  href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                  className="underline font-semibold hover:text-accent"
                >
                  {SITE.phone}
                </a>{" "}
                for tailored advice on your London move.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
              <a
                href="#london-quote"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-8 py-4 text-base font-semibold text-accent-foreground btn-glow-accent text-center"
              >
                Get a Fixed Quote <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white/10 backdrop-blur ring-1 ring-white/25 px-8 py-4 text-base font-semibold text-white hover:bg-white/15 transition-colors text-center"
              >
                Contact Our Team
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
