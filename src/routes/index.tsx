import { createFileRoute } from "@tanstack/react-router";
import { Section, SectionHeading, Eyebrow } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { stats, whyCards, portfolioLink, contactInfo } from "@/data/site";
import { CountUp } from "@/components/site/CountUp";
import { ClientsMarquee } from "@/components/site/ClientsMarquee";
import { ServicesGrid } from "@/components/site/ServicesGrid";
import { CasesGallery } from "@/components/site/CasesGallery";
import { PartnershipTiers } from "@/components/site/PartnershipTiers";
import { ContactModal } from "@/components/site/ContactModal";
import { HeroVisual } from "@/components/site/HeroVisual";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "DECIBELL Agency — Digital Solutions" },
      {
        name: "description",
        content:
          "Digital solutions that make brands impossible to ignore. Агенція повного циклу послуг з досвідом роботи з клієнтами з України, Казахстану, США та Європи.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <div className="overflow-hidden">
      {/* 1. HERO */}
      <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 lg:pt-40 lg:pb-32">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-50/50 via-white to-white" />
        <Section className="text-center">
          <Reveal>
            <h1 className="font-display text-5xl font-bold tracking-tight text-foreground sm:text-6xl md:text-7xl lg:text-8xl">
              DECIBELL <span className="text-primary block sm:inline">AGENCY</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-xl font-medium text-foreground sm:text-2xl">
              Digital solutions that make brands impossible to ignore.
            </p>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Агенція повного циклу послуг з досвідом роботи з клієнтами з України, Казахстану, США та Європи.
            </p>
            
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <ContactModal>
                <button className="w-full sm:w-auto rounded-full bg-primary px-8 py-4 text-base font-semibold text-white shadow-xl shadow-blue-500/20 transition-all duration-300 hover:scale-105 hover:bg-blue-700 hover:shadow-blue-500/30">
                  Написати мені
                </button>
              </ContactModal>
              <a 
                href="#cases"
                className="w-full sm:w-auto rounded-full border-2 border-border bg-white px-8 py-4 text-base font-semibold text-foreground transition-all duration-300 hover:border-foreground"
              >
                Дивитися кейси
              </a>
            </div>
          </Reveal>
          
          <div className="mt-16 flex justify-center w-full">
            <Reveal delay={100}>
              <HeroVisual />
            </Reveal>
          </div>
          
          <Reveal delay={200}>
            <div className="mt-20 grid grid-cols-1 gap-px bg-border sm:grid-cols-3 mx-auto max-w-4xl rounded-2xl overflow-hidden border border-border shadow-sm">
              {stats.map((s, i) => (
                <div key={s.label} className="bg-white px-6 py-8 text-center sm:px-8">
                  <p className="font-display text-4xl font-bold text-primary sm:text-5xl">
                    <CountUp end={parseInt(s.value)} suffix={s.value.replace(/[0-9]/g, '')} />
                  </p>
                  <p className="mt-3 text-sm font-medium text-muted-foreground">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </Section>
      </section>

      {/* 2. ABOUT */}
      <Section id="about" className="py-20 md:py-32">
        <Reveal>
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
            <div>
              <Eyebrow>Про нас</Eyebrow>
              <h2 className="mt-6 font-display text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
                Ми створюємо <span className="text-primary">більше</span>, ніж просто дизайн
              </h2>
              <div className="mt-8 space-y-4 text-lg text-muted-foreground">
                <p>
                  <strong>DECIBELL Agency</strong> — агенція повного циклу послуг, що працює на ринку з 2022 року. За 3 роки ми успішно завершили 400+ проєктів на ринках України, Казахстану, США та Європи.
                </p>
                <p>
                  Зараз маємо активні проєкти в Дубаї, Канаді, Іспанії та Польщі.
                </p>
              </div>
            </div>
            <div className="relative aspect-square md:aspect-[4/3] lg:aspect-square flex items-center justify-center rounded-3xl bg-surface border border-border overflow-hidden group p-8 text-center">
              <div className="absolute inset-0 bg-blue-50/50 opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
              <div className="relative z-10 transition-transform duration-700 group-hover:scale-110">
                <p className="font-display text-[8rem] sm:text-[10rem] md:text-[12rem] font-black text-primary leading-none tracking-tighter">
                  <CountUp end={400} suffix="+" />
                </p>
                <p className="mt-4 text-xl font-bold text-foreground">успішних проєктів</p>
              </div>
            </div>
          </div>
        </Reveal>
      </Section>

      {/* 3. CLIENTS */}
      <section className="border-y border-border bg-surface py-16 md:py-24 overflow-hidden">
        <Section>
          <Reveal>
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl font-bold sm:text-4xl">Нам довіряють</h2>
              <p className="mt-4 text-muted-foreground">І це лише частина клієнтів, з якими ми працювали.</p>
            </div>
          </Reveal>
        </Section>
        <Reveal delay={100}>
          <ClientsMarquee />
        </Reveal>
      </section>

      {/* 4. SERVICES */}
      <Section id="services" className="py-20 md:py-32">
        <Reveal>
          <SectionHeading eyebrow="Послуги" title="Що ми робимо" align="center" />
        </Reveal>
        <div className="mt-16">
          <Reveal delay={100}>
            <ServicesGrid />
          </Reveal>
        </div>
      </Section>

      {/* 5. WHY DECIBELL */}
      <section className="bg-foreground text-white py-20 md:py-32">
        <Section>
          <Reveal>
            <div className="text-center mb-16">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-medium tracking-widest text-slate-300 uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                Переваги
              </span>
              <h2 className="mt-6 font-display text-4xl font-bold sm:text-5xl lg:text-6xl">Чому DECIBELL?</h2>
            </div>
          </Reveal>
          
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {whyCards.map((card, i) => (
              <Reveal key={card.title} delay={i * 100}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-8 transition-all hover:bg-white/10 hover:-translate-y-1 hover:border-primary/50">
                  <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/20 text-2xl">
                    {card.icon}
                  </div>
                  <h3 className="text-xl font-bold">{card.title}</h3>
                  <p className="mt-3 text-slate-400 leading-relaxed">
                    {card.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>
      </section>

      {/* 6. CASES */}
      <Section id="cases" className="py-20 md:py-32">
        <Reveal>
          <SectionHeading 
            eyebrow="Приклади робіт" 
            title="Наші роботи" 
            subtitle="Дизайн, сайти, брендинг, креативи та маркетинг — в одному місці."
            align="center" 
          />
        </Reveal>
        <div className="mt-16">
          <Reveal delay={100}>
            <CasesGallery />
          </Reveal>
        </div>
      </Section>

      {/* 7. PORTFOLIO CTA */}
      <section id="portfolio" className="border-y border-border bg-surface/50 py-24 md:py-32">
        <Section>
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="font-display text-4xl font-bold sm:text-5xl">Більше наших робіт</h2>
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
                Частина проєктів не може бути опублікована через NDA, тому ми показуємо лише роботи, які дозволено демонструвати.
              </p>
              <div className="mt-10">
                <a 
                  href={portfolioLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex rounded-full bg-foreground px-8 py-4 text-base font-semibold text-white transition-all hover:bg-primary hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/20"
                >
                  Відкрити портфоліо
                </a>
              </div>
            </div>
          </Reveal>
        </Section>
      </section>

      {/* 8. PARTNERSHIP */}
      <Section id="partnership" className="py-20 md:py-32">
        <Reveal>
          <SectionHeading 
            eyebrow="Співпраця" 
            title="Приводь клієнтів — отримуй % пожиттєво" 
            align="center" 
          />
        </Reveal>
        <div className="mt-16">
          <Reveal delay={100}>
            <PartnershipTiers />
          </Reveal>
          
          <Reveal delay={200}>
            <div className="mt-12 text-center">
              <ContactModal>
                <button className="rounded-full bg-primary px-8 py-4 text-base font-semibold text-white shadow-lg shadow-blue-500/20 transition-all hover:scale-105 hover:bg-blue-700 hover:shadow-blue-500/30">
                  Стати партнером
                </button>
              </ContactModal>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* 9. CONTACT */}
      <section id="contact" className="relative overflow-hidden bg-primary text-white py-24 md:py-32">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_white_1px,_transparent_1px)] bg-[size:24px_24px]" />
        <Section className="relative z-10 text-center">
          <Reveal>
            <h2 className="font-display text-4xl font-bold sm:text-5xl lg:text-7xl">
              Є проєкт? Давайте обговоримо.
            </h2>
            <p className="mx-auto mt-8 max-w-2xl text-xl text-blue-100 font-medium">
              Розкажіть, що вам потрібно — я відповім та допоможу знайти оптимальне рішення.
            </p>
            
            <div className="mt-12">
              <ContactModal>
                <button className="rounded-full bg-white text-primary px-10 py-5 text-lg font-bold shadow-2xl transition-all duration-300 hover:scale-105 hover:shadow-white/25">
                  Написати мені
                </button>
              </ContactModal>
            </div>
            
            <div className="mt-16 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-sm font-medium text-blue-100">
              <a href={contactInfo.telegram} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-white transition-colors">
                <span className="h-2 w-2 rounded-full bg-blue-300" />
                Telegram
              </a>
              <a href={contactInfo.instagram} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-white transition-colors">
                <span className="h-2 w-2 rounded-full bg-blue-300" />
                Instagram
              </a>
              <a href={contactInfo.email} className="flex items-center gap-2 hover:text-white transition-colors">
                <span className="h-2 w-2 rounded-full bg-blue-300" />
                Email
              </a>
            </div>
          </Reveal>
        </Section>
      </section>
    </div>
  );
}
