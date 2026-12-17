import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { buttonVariants } from "@/components/ui/button";
import { DOMAIN_URL } from "@/constants/url";
import { cn } from "@/lib/utils";
import {
  ArrowRight,
  FileCheck2,
  Keyboard,
  Printer,
  RefreshCw,
  SearchCheck,
  Users,
} from "lucide-react";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const path = "/products/fbr-digital-invoicing";
const title = "FBR Digital Invoicing Software in Pakistan";
const description =
  "Create sales tax invoices, send them to FBR Digital Invoicing with your own token, and print them with the FBR invoice number and QR code.";
const portalUrl = "https://invoicing.softechsol.com/login";

const plans = [
  { name: "Basic", invoices: "0–5", price: "Rs 500" },
  { name: "Starter", invoices: "6–20", price: "Rs 1,000" },
  { name: "Standard", invoices: "21–200", price: "Rs 2,000", popular: true },
  { name: "Custom", invoices: "201+ (no cap)", price: "Rs 3,000" },
];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    title: `${title} | SoftechSol`,
    description,
    url: path,
    siteName: "SoftechSol",
    type: "website",
    images: ["/products/fbr-digital-invoicing-office.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | SoftechSol`,
    description,
    images: ["/products/fbr-digital-invoicing-office.webp"],
  },
};

// Every statement here must match what the product really does.
// Do not add approval, licensing or certification claims without proof.
const features = [
  {
    icon: FileCheck2,
    title: "Send invoices to FBR",
    text: "Submit to FBR's Digital Invoicing gateway with your business's own token and receive the FBR invoice number.",
  },
  {
    icon: SearchCheck,
    title: "Catch errors first",
    text: "Validate an invoice with FBR before recording it, check a buyer's taxpayer status, and read FBR errors in plain language.",
  },
  {
    icon: Keyboard,
    title: "Fast data entry",
    text: "Enter items row by row, keep drafts, save customers and products, search HS codes and repeat an earlier invoice.",
  },
  {
    icon: RefreshCw,
    title: "Retry when FBR is unreachable",
    text: "The invoice is saved before it is sent, so you can send it again with one click without typing it twice.",
  },
  {
    icon: Printer,
    title: "A4 and thermal printing",
    text: "Print on A4 or 58/80 mm receipt paper with the FBR invoice number, QR code and amount in words.",
  },
  {
    icon: Users,
    title: "Staff roles and records",
    text: "Separate logins for owner, manager and cashier, a dashboard, invoice search and a log of what was sent to FBR.",
  },
];

const steps = [
  "We create your company account and owner login.",
  "You add your NTN or CNIC, business details and FBR token.",
  "You test the connection and send test invoices in the FBR sandbox.",
  "You switch to production and start issuing invoices.",
];

const faqs = [
  {
    q: "Does it connect to FBR directly?",
    a: "Yes. Invoices are sent to FBR's Digital Invoicing gateway using your business's own token.",
  },
  {
    q: "Can I test before going live?",
    a: "Yes. Each company can use the FBR sandbox first and switch to production later.",
  },
  {
    q: "What happens if FBR is not responding?",
    a: "The invoice stays saved and you can send it again from the invoice screen. It is not resent automatically.",
  },
  {
    q: "Can I edit an invoice after FBR accepts it?",
    a: "No. An accepted invoice cannot be edited or deleted. Drafts and unsent invoices can be changed.",
  },
  {
    q: "Which printers work?",
    a: "Office A4 printers and 58 mm or 80 mm thermal receipt printers, printing from the web browser.",
  },
  {
    q: "Can my staff have their own logins?",
    a: "Yes. There are owner, manager and cashier roles with different permissions.",
  },
];

const breadcrumbs = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    ["Home", ""],
    ["FBR Digital Invoicing", path],
  ].map(([name, url], index) => ({
    "@type": "ListItem",
    position: index + 1,
    name,
    item: `${DOMAIN_URL}${url}`,
  })),
};

export default function FbrDigitalInvoicingPage() {
  return (
    <main className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />

      <section className="relative overflow-hidden bg-[#0c1227] text-white">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#0054a0]/35 blur-3xl" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-20 md:grid-cols-2 md:items-center md:py-28 lg:gap-20">
          <div>
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-sky-300">SoftechSol Products / Digital Invoicing</p>
            <h1 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">FBR digital invoicing, made simpler for your team.</h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-slate-300">{description}</p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a href={portalUrl} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ size: "lg" }), "bg-white text-[#0c1227] hover:bg-sky-100")}>
                Create account / Log in <ArrowRight aria-hidden="true" />
              </a>
              <Link href="/contact" className="text-sm font-semibold text-white underline decoration-sky-400 underline-offset-4 hover:text-sky-200">Request a demo</Link>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-white/15 bg-slate-800 shadow-2xl">
          <Image
            src="/products/fbr-digital-invoicing-office.webp"
            alt="Illustrative scene of a finance professional reviewing an invoice beside a receipt printer"
            fill
            priority
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 md:py-28">
        <div className="grid gap-6 border-b border-slate-200 pb-10 md:grid-cols-[1fr_2fr] md:gap-16">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#0054a0]">Built for everyday invoicing</p>
          <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#0c1227] md:text-5xl">From preparing an invoice to sending and printing it.</h2>
        </div>
        <ul className="grid md:grid-cols-2">
          {features.map(({ icon: Icon, title: featureTitle, text }, index) => (
            <li key={featureTitle} className={cn("grid gap-4 border-b border-slate-200 py-8 md:grid-cols-[3.5rem_1fr] md:gap-6 md:py-10", index % 2 === 0 ? "md:pr-10" : "md:pl-10")}>
              <Icon className="h-8 w-8 text-[#0054a0]" aria-hidden="true" />
              <div>
                <h3 className="text-xl font-semibold text-[#0c1227]">{featureTitle}</h3>
                <p className="mt-3 leading-relaxed text-slate-600">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-slate-50 py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 md:grid-cols-[1fr_1.4fr] md:gap-20">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#0054a0]">Implementation</p>
            <h2 className="mt-5 text-3xl font-bold tracking-tight text-[#0c1227] md:text-5xl">A clear path from setup to your first invoice.</h2>
            <p className="mt-5 leading-relaxed text-slate-600">We help your team configure the company account, test the connection and prepare for daily use.</p>
          </div>
          <ol className="border-t border-slate-300">
            {steps.map((step, index) => (
              <li key={step} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-slate-300 py-6 md:py-8">
                <span className="text-lg font-semibold text-[#0054a0]">0{index + 1}</span>
                <p className="text-lg text-[#0c1227]">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="pricing" className="bg-[#0c1227] px-4 py-20 text-white md:py-28">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-sky-300">Pricing plans</p>
          <div className="mt-5 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="max-w-2xl text-3xl font-bold tracking-tight md:text-5xl">Choose a plan for your monthly invoice volume.</h2>
            <p className="max-w-sm text-slate-300">All plans include FBR IRIS integration, phone and online support, and a 40% bonus on annual advance funding.</p>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {plans.map((plan) => (
              <article key={plan.name} className={cn("relative flex flex-col border p-7", plan.popular ? "border-sky-400 bg-[#123763]" : "border-white/20 bg-white/5")}>
                {plan.popular && <p className="mb-4 w-fit bg-sky-400 px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#0c1227]">Most popular</p>}
                <h3 className="text-2xl font-bold">{plan.name}</h3>
                <p className="mt-2 text-sm text-slate-300">{plan.invoices} FBR invoices submitted / month</p>
                <p className="mt-8 text-3xl font-bold">{plan.price}<span className="text-base font-normal text-slate-300"> / month</span></p>
                <p className="mt-2 text-sm text-slate-300">+ 5% service tax</p>
                <ul className="mt-8 flex-1 space-y-3 border-t border-white/20 pt-6 text-sm text-slate-200">
                  <li>40% annual advance funding bonus</li>
                  <li>FBR IRIS integration</li>
                  <li>Phone and online support</li>
                </ul>
                <a href={portalUrl} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ size: "lg" }), "mt-8 bg-white text-[#0c1227] hover:bg-sky-100")}>Create account / Log in <ArrowRight aria-hidden="true" /></a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-20 md:grid-cols-[1fr_1.5fr] md:gap-20 md:py-28">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#0054a0]">Questions</p>
          <h2 className="mt-5 text-3xl font-bold tracking-tight text-[#0c1227] md:text-5xl">Frequently asked questions</h2>
        </div>
        <div>
        <Accordion type="single" collapsible className="border-t border-slate-200">
          {faqs.map(({ q, a }) => (
            <AccordionItem key={q} value={q}>
              <AccordionTrigger className="text-base">{q}</AccordionTrigger>
              <AccordionContent className="text-slate-600">{a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <p className="mt-8 text-sm text-slate-500">
          SoftechSol is a software company and is not part of FBR. Please confirm
          your tax obligations with FBR or your tax consultant.
        </p>
        </div>
      </section>

      <section className="bg-[#0054a0] px-4 py-16 text-white md:py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-200">Get started</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">See digital invoicing in action.</h2>
          </div>
          <div className="flex flex-wrap gap-4">
            <a href={portalUrl} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ size: "lg" }), "w-fit bg-white text-[#0c1227] hover:bg-sky-100")}>Create account / Log in <ArrowRight aria-hidden="true" /></a>
            <Link href="/contact" className={cn(buttonVariants({ size: "lg", variant: "outline" }), "w-fit border-white text-white hover:bg-white/10 hover:text-white")}>Request a demo</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
