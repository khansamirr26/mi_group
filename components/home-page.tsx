"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Boxes,
  CircleDot,
  Factory,
  Recycle,
  Truck,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { MaterialCard } from "@/components/material-card";
import { contact, whatsappLink } from "@/data/contact";
import { materials } from "@/data/materials";
import { services } from "@/data/services";

const categories = ["All materials", "Non-Ferrous Metals", "Ferrous Metals", "Industrial Scrap"] as const;
type FilterCategory = (typeof categories)[number];

const serviceIcons = [Truck, Recycle, Boxes, Factory, CircleDot];

export function HomePage() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>("All materials");
  const shownMaterials = useMemo(
    () =>
      activeCategory === "All materials"
        ? materials
        : materials.filter((material) => material.category === activeCategory),
    [activeCategory],
  );

  return (
    <main>
      <section id="home" className="relative min-h-[760px] overflow-hidden bg-ink text-white lg:min-h-[850px]">
        <Image
          src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=2200&q=88"
          alt="Industrial metal recycling and scrap handling yard"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#101313]/95 via-[#151919]/75 to-[#151919]/35" />
        <div className="hero-grid absolute inset-0 opacity-30" />
        <SiteHeader />

        <div className="relative mx-auto flex min-h-[760px] max-w-[1440px] items-center px-5 pb-16 pt-32 sm:px-8 lg:min-h-[850px] lg:px-14">
          <div className="max-w-[900px]">
            <p className="reveal eyebrow flex items-center gap-3 text-[10px] font-semibold text-lime sm:text-[11px]">
              <span className="h-px w-8 bg-lime" /> {contact.location}
            </p>
            <h1 className="reveal reveal-delay mt-7 max-w-[870px] text-[clamp(3.2rem,8vw,7.3rem)] font-medium leading-[0.94] tracking-[-0.075em]">
              Industrial Scrap
              <br />
              <span className="text-white/55">Disposal Services</span>
            </h1>
            <p className="reveal reveal-delay mt-8 max-w-[550px] text-[15px] leading-[1.8] text-white/70 sm:text-[17px]">
              Your reliable partner for industrial scrap collection, disposal and metal recycling solutions.
            </p>
            <div className="reveal reveal-delay mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[54px] items-center justify-center gap-3 bg-lime px-6 text-[12px] font-semibold text-ink transition hover:bg-white"
              >
                Contact us on WhatsApp <ArrowUpRight size={16} />
              </a>
              <a
                href="#materials"
                className="inline-flex min-h-[54px] items-center justify-center gap-3 border border-white/25 px-6 text-[12px] font-semibold transition hover:border-white hover:bg-white/10"
              >
                Explore materials <ArrowDown size={15} />
              </a>
            </div>
            <div className="mt-16 flex items-center gap-4 text-[10px] uppercase tracking-[0.15em] text-white/45">
              <span className="h-px w-12 bg-white/30" /> Responsible material recovery
            </div>
          </div>

          <div className="absolute bottom-10 right-8 hidden max-w-[220px] border-l border-lime/60 pl-5 text-[12px] leading-[1.7] text-white/60 xl:block">
            Practical scrap solutions
            <br />
            for industry in Central India.
          </div>
          <a href="#about" className="absolute bottom-9 right-5 grid h-11 w-11 place-items-center border border-white/20 text-white/70 transition hover:border-lime hover:text-lime lg:right-14 xl:hidden" aria-label="Scroll to about">
            <ArrowDown size={17} />
          </a>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-lime/70 via-white/20 to-transparent" />
      </section>

      <section id="about" className="bg-[#f5f6f3] px-5 py-20 sm:px-8 lg:px-14 lg:py-28">
        <div className="mx-auto grid max-w-[1300px] gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
          <div>
            <p className="eyebrow text-[10px] font-semibold text-[#78805a]">Built around industry</p>
            <h2 className="mt-5 max-w-[500px] text-[clamp(2.4rem,5vw,4rem)] font-medium leading-[1.02] tracking-[-0.07em]">
              Scrap, handled with <span className="text-[#90978b]">purpose.</span>
            </h2>
          </div>
          <div className="lg:pt-3">
            <p className="max-w-[640px] text-[16px] leading-[1.9] text-[#666d69]">
              From production offcuts to end-of-life machinery, Mi Group helps businesses manage industrial scrap with clear communication and dependable collection support. We work across material categories to make the next step for your scrap simpler.
            </p>
            <div className="section-rule mt-9" />
            <div className="mt-6 flex items-start gap-4">
              <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#a2bd4d]" />
              <p className="text-[12px] leading-[1.8] text-[#747a76]">Based in Indore, Madhya Pradesh — ready to discuss your material and site requirements.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="materials" className="bg-white px-5 py-20 sm:px-8 lg:px-14 lg:py-28">
        <div className="mx-auto max-w-[1300px]">
          <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
            <div>
              <p className="eyebrow text-[10px] font-semibold text-[#78805a]">Materials we deal in</p>
              <h2 className="mt-4 text-[clamp(2.4rem,5vw,4rem)] font-medium leading-none tracking-[-0.07em]">What we work with.</h2>
              <p className="mt-4 max-w-[480px] text-[13px] leading-[1.8] text-[#767d79]">
                Explore the metals and industrial material streams we can help you manage.
              </p>
            </div>
            <span className="text-[10px] uppercase tracking-[0.16em] text-[#929894]">{materials.length} material categories</span>
          </div>
          <div className="mt-9 flex gap-2 overflow-x-auto pb-2" role="group" aria-label="Filter materials by category">
            {categories.map((category) => (
              <button
                type="button"
                key={category}
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
                className={`shrink-0 border px-4 py-3 text-[11px] transition ${
                  activeCategory === category
                    ? "border-ink bg-ink text-white"
                    : "border-black/10 bg-white text-[#656b67] hover:border-black/35"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
          <div className="mt-6 grid grid-cols-2 auto-rows-fr gap-2 sm:auto-rows-auto sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
            {shownMaterials.map((material) => (
              <MaterialCard key={material.name} material={material} />
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="bg-[#e9ebe6] px-5 py-20 sm:px-8 lg:px-14 lg:py-28">
        <div className="mx-auto max-w-[1300px]">
          <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
            <div>
              <p className="eyebrow text-[10px] font-semibold text-[#78805a]">Our services</p>
              <h2 className="mt-4 max-w-[440px] text-[clamp(2.4rem,5vw,4rem)] font-medium leading-[1.02] tracking-[-0.07em]">
                Reliable from the first pickup.
              </h2>
              <p className="mt-5 max-w-[390px] text-[13px] leading-[1.8] text-[#747a76]">
                Flexible support for businesses handling industrial materials at every scale.
              </p>
              <a href="#contact" className="mt-7 inline-flex items-center gap-3 text-[11px] font-semibold">
                Discuss your requirements <ArrowRight size={15} />
              </a>
            </div>
            <div className="border-t border-black/15">
              {services.map((service, index) => {
                const Icon = serviceIcons[index];
                return (
                  <article key={service.number} className="group grid grid-cols-[36px_1fr_24px] gap-4 border-b border-black/15 py-6 sm:grid-cols-[46px_1fr_24px] sm:gap-6">
                    <span className="pt-1 text-[10px] text-[#929894]">{service.number}</span>
                    <div>
                      <div className="flex items-center gap-3">
                        <Icon size={16} strokeWidth={1.6} className="text-[#829346]" />
                        <h3 className="text-[15px] font-semibold tracking-[-0.025em]">{service.title}</h3>
                      </div>
                      <p className="mt-2 max-w-[500px] text-[12px] leading-[1.75] text-[#747a76]">{service.description}</p>
                    </div>
                    <ArrowUpRight size={16} className="mt-1 text-[#929894] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#242829] px-5 py-16 text-white sm:px-8 lg:px-14 lg:py-20">
        <div className="absolute -right-20 -top-32 h-[440px] w-[440px] rounded-full border border-white/[0.06]" />
        <div className="absolute -right-8 -top-20 h-[320px] w-[320px] rounded-full border border-white/[0.06]" />
        <div className="relative mx-auto flex max-w-[1300px] flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="eyebrow text-[10px] font-semibold text-lime">Have material to move?</p>
            <h2 className="mt-4 max-w-[650px] text-[clamp(2.2rem,5vw,3.8rem)] font-medium leading-[1.02] tracking-[-0.07em]">
              Let&apos;s make a plan that works for your site.
            </h2>
          </div>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[54px] shrink-0 items-center justify-center gap-3 bg-lime px-6 text-[12px] font-semibold text-ink transition hover:bg-white"
          >
            Start a conversation <ArrowUpRight size={16} />
          </a>
        </div>
      </section>

      <section id="contact" className="bg-[#f5f6f3] px-5 py-20 sm:px-8 lg:px-14 lg:py-28">
        <div className="mx-auto grid max-w-[1300px] gap-14 lg:grid-cols-[1fr_0.8fr] lg:gap-24">
          <div>
            <p className="eyebrow text-[10px] font-semibold text-[#78805a]">Contact</p>
            <h2 className="mt-4 max-w-[650px] text-[clamp(2.7rem,6vw,5rem)] font-medium leading-[0.98] tracking-[-0.075em]">
              Put your scrap to its next use.
            </h2>
            <p className="mt-6 max-w-[480px] text-[14px] leading-[1.8] text-[#747a76]">Tell us what you have and where it is. We&apos;ll talk through the right next step.</p>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex min-h-[54px] items-center gap-3 bg-ink px-6 text-[12px] font-semibold text-white transition hover:bg-[#485044]"
            >
              Enquire on WhatsApp <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="border-t border-black/15 pt-5">
            <div className="grid gap-7 sm:grid-cols-2">
              <div>
                <p className="eyebrow text-[9px] font-semibold text-[#929894]">Company</p>
                <p className="mt-3 text-[15px] font-semibold">{contact.companyName}</p>
                <p className="mt-1 text-[12px] text-[#747a76]">{contact.tagline}</p>
              </div>
              <div>
                <p className="eyebrow text-[9px] font-semibold text-[#929894]">Location</p>
                <p className="mt-3 text-[13px] leading-[1.7] text-[#464b48]">{contact.location}</p>
              </div>
              <div>
                <p className="eyebrow text-[9px] font-semibold text-[#929894]">Phone</p>
                <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="mt-3 inline-block text-[13px] text-[#464b48] hover:text-[#78805a]">{contact.phone}</a>
              </div>
              <div>
                <p className="eyebrow text-[9px] font-semibold text-[#929894]">Email</p>
                <a href={`mailto:${contact.email}`} className="mt-3 inline-block text-[13px] text-[#464b48] hover:text-[#78805a]">{contact.email}</a>
              </div>
            </div>
            <div className="section-rule mt-8" />
            <p className="mt-5 max-w-[400px] text-[11px] leading-[1.7] text-[#929894]">
              Update the placeholder phone and email in <code className="text-[#747a76]">data/contact.ts</code> before publishing.
            </p>
          </div>
        </div>
      </section>

      <footer className="bg-ink px-5 py-8 text-white sm:px-8 lg:px-14">
        <div className="mx-auto flex max-w-[1300px] flex-col justify-between gap-7 sm:flex-row sm:items-center">
          <a href="#home" className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center border border-lime/70 text-xs font-bold tracking-[-0.12em] text-lime">MI</span>
            <span>
              <span className="block text-[13px] font-semibold tracking-[0.08em]">{contact.companyName}</span>
              <span className="mt-1 block text-[9px] text-white/50">{contact.tagline}</span>
            </span>
          </a>
          <p className="text-[10px] text-white/45">© {new Date().getFullYear()} Mi Group. All rights reserved.</p>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[10px] font-semibold text-white/75 transition hover:text-lime"
          >
            WhatsApp us <ArrowUpRight size={14} />
          </a>
        </div>
      </footer>
    </main>
  );
}
