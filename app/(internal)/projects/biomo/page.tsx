/* eslint-disable @next/next/no-img-element */

import Image from 'next/image';
import Block from '@/components/block';
import ViewMoreCard from '@/components/view-more-card';
import { cn } from '@/lib/utils';

/* --- Local helpers (aesthetic mirrors the Neety case study + the design system) --- */

const TriBlock = ({
  items,
  className,
}: {
  items: { title: React.ReactNode; text: React.ReactNode }[];
  className?: string;
}) => (
  <div
    className={cn(
      'flex w-full flex-wrap justify-center gap-y-12 gap-x-8 lg:justify-between',
      className,
    )}
  >
    {items.map((item, i) => (
      <div
        key={i}
        className="flex w-[343px] flex-col items-start justify-start gap-6"
      >
        <div className="font-serif text-3xl font-semibold text-gray-900">
          {item.title}
        </div>
        <div className="text-xl font-normal leading-7 text-gray-700">
          {item.text}
        </div>
      </div>
    ))}
  </div>
);

const PhoneMock = ({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) => (
  <div
    className={cn(
      'w-[240px] shrink-0 overflow-hidden rounded-[28px] border border-gray-200 bg-white shadow-main',
      className,
    )}
  >
    <Image src={src} alt={alt} width={360} height={800} className="w-full" />
  </div>
);

const Swatch = ({ hex, name }: { hex: string; name: string }) => (
  <div className="flex flex-col gap-2">
    <div
      className="h-16 w-full rounded-xl border border-black/5"
      style={{ backgroundColor: hex }}
    />
    <div className="flex flex-col">
      <span className="font-serif text-sm font-semibold text-gray-900">
        {name}
      </span>
      <span className="font-sans text-xs uppercase tracking-wide text-gray-500">
        {hex}
      </span>
    </div>
  </div>
);

const Principle = ({
  n,
  title,
  text,
}: {
  n: string;
  title: string;
  text: string;
}) => (
  <div className="flex flex-col gap-3">
    <span className="font-serif text-2xl font-semibold text-[#0E7C83]">{n}</span>
    <span className="font-serif text-xl font-semibold text-gray-900">
      {title}
    </span>
    <span className="font-sans text-lg leading-7 text-gray-600">{text}</span>
  </div>
);

/* Hero composition — phone framed to float over the sloth background */
const HeroPhone = ({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) => (
  <div
    className={cn(
      'w-[110px] shrink-0 overflow-hidden rounded-[18px] border-2 border-white/80 bg-white shadow-2xl sm:w-[150px] lg:w-[196px]',
      className,
    )}
  >
    <Image src={src} alt={alt} width={360} height={800} className="w-full" />
  </div>
);

/* Impact stat tile (design-system component) */
const StatTile = ({
  n,
  label,
}: {
  n: React.ReactNode;
  label: React.ReactNode;
}) => (
  <div className="flex flex-col gap-1 rounded-xl border border-gray-200 bg-white p-6">
    <span className="font-serif text-4xl font-bold leading-none text-[#0E7C83]">
      {n}
    </span>
    <span className="font-sans text-sm leading-6 text-gray-600">{label}</span>
  </div>
);

/* Strategic beat (the alignment move) */
const Beat = ({
  tag,
  title,
  text,
}: {
  tag: string;
  title: React.ReactNode;
  text: React.ReactNode;
}) => (
  <div className="flex flex-col gap-3">
    <span className="w-fit rounded-full bg-[#D4EFF0] px-3 py-1 font-serif text-xs font-semibold uppercase tracking-wide text-[#0E7C83]">
      {tag}
    </span>
    <span className="font-serif text-xl font-semibold text-gray-900">
      {title}
    </span>
    <span className="font-sans text-lg leading-7 text-gray-600">{text}</span>
  </div>
);

/* One of the three conversations (business / technical / user) */
const ConversationCard = ({
  label,
  bg,
  fg,
  who,
  need,
  tension,
}: {
  label: string;
  bg: string;
  fg: string;
  who: string;
  need: React.ReactNode;
  tension: React.ReactNode;
}) => (
  <div className="flex w-full flex-col gap-5 rounded-2xl border border-gray-200 bg-white p-7">
    <div className="flex flex-col gap-2">
      <span
        className="w-fit rounded-full px-3 py-1 font-serif text-xs font-semibold uppercase tracking-wide"
        style={{ backgroundColor: bg, color: fg }}
      >
        {label}
      </span>
      <span className="font-sans text-xs uppercase tracking-wide text-gray-400">
        {who}
      </span>
    </div>
    <div className="flex flex-col gap-2">
      <span className="font-serif text-xs font-semibold uppercase tracking-wide text-gray-400">
        What they wanted
      </span>
      <span className="font-sans text-lg leading-7 text-gray-800">{need}</span>
    </div>
    <div className="flex flex-col gap-2 border-t border-gray-100 pt-4">
      <span className="font-serif text-xs font-semibold uppercase tracking-wide text-gray-400">
        Where it clashed
      </span>
      <span className="font-sans text-base leading-7 text-gray-600">
        {tension}
      </span>
    </div>
  </div>
);

/* A concrete design decision that came out of research + testing */
const Decision = ({
  problem,
  move,
}: {
  problem: React.ReactNode;
  move: React.ReactNode;
}) => (
  <div className="flex flex-col gap-3 rounded-2xl bg-gray-50 p-7">
    <div className="flex flex-col gap-1">
      <span className="font-serif text-xs font-semibold uppercase tracking-wide text-gray-400">
        What was happening
      </span>
      <span className="font-sans text-lg leading-7 text-gray-900">
        {problem}
      </span>
    </div>
    <div className="flex flex-col gap-1 border-t border-gray-200 pt-3">
      <span className="font-serif text-xs font-semibold uppercase tracking-wide text-[#0E7C83]">
        What we changed
      </span>
      <span className="font-sans text-base leading-7 text-gray-600">{move}</span>
    </div>
  </div>
);

/* A proxy metric — what I'd track and what it would prove */
const Metric = ({
  what,
  proves,
}: {
  what: React.ReactNode;
  proves: React.ReactNode;
}) => (
  <div className="flex flex-col gap-2 border-t border-gray-200 pt-4">
    <span className="font-serif text-lg font-semibold text-gray-900">
      {what}
    </span>
    <span className="font-sans text-base leading-7 text-gray-600">{proves}</span>
  </div>
);

function Biomo() {
  return (
    <>
      {/* Hero */}
      <div className="grid py-12 pt-24">
        <div className="grid-cols-12 space-y-16">
          <section className="container relative grid grid-cols-12 flex-col">
            <div className="col-span-12">
              <div className="mb-4 font-serif text-base font-semibold uppercase tracking-wide text-[#0E7C83]">
                Case study · Research, strategy &amp; product logic
              </div>
              <h1 className="mt-2 pb-8 font-serif text-4xl font-semibold lg:text-8xl">
                Biomonitoring anyone can do — offline, deep in the jungle
              </h1>
              <p className="max-w-[860px] font-sans text-xl leading-7 text-gray-700">
                On paper this was “design the app”. But when I ran the
                interviews, people kept describing different products. Different
                users, different scope, a different idea of what the AI even did.
                The app was never the hard part. Getting everyone to agree on
                what Biomo actually was — that was. That is where I spent my time:
                the research, the product logic and the strategy underneath the
                screens.
              </p>
            </div>
          </section>

          {/* Composed hero — the work, over the sloth */}
          <section className="container">
            <div className="relative overflow-hidden rounded-2xl bg-[#052123]">
              <Image
                src="/images/projects/biomo/hero-sloth.png"
                alt="Three-toed sloth in the rainforest canopy"
                width={1200}
                height={686}
                priority
                className="h-[360px] w-full object-cover object-right sm:h-[460px] lg:h-[580px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#052123]/90 via-[#052123]/40 to-[#052123]/10" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#052123]/70 to-transparent" />
              <div className="absolute left-6 top-6 font-serif text-xs font-semibold uppercase tracking-[0.14em] text-white/90 sm:text-sm lg:left-10 lg:top-8">
                The work · Biomo app
              </div>
              <div className="absolute inset-0 flex items-center justify-center gap-3 px-4 sm:gap-5 lg:gap-8">
                <HeroPhone
                  src="/images/projects/biomo/home.png"
                  alt="Biomo home screen"
                  className="translate-y-6 sm:translate-y-10"
                />
                <HeroPhone
                  src="/images/projects/biomo/capture-field-data.png"
                  alt="Biomo field capture screen with local-save status"
                  className="-translate-y-2 sm:-translate-y-4"
                />
                <HeroPhone
                  src="/images/projects/biomo/onboarding-01-observa.png"
                  alt="Biomo onboarding — Observe"
                  className="translate-y-2 sm:translate-y-3"
                />
              </div>
            </div>
          </section>

          {/* At a glance — TL;DR */}
          <section className="container">
            <div className="rounded-2xl border border-gray-200 bg-gray-50 p-8">
              <div className="mb-6 font-serif text-sm font-semibold uppercase tracking-wide text-gray-400">
                At a glance
              </div>
              <div className="grid grid-cols-2 gap-x-8 gap-y-6 lg:grid-cols-4">
                {[
                  ['My role', 'Research, strategy & product logic'],
                  [
                    'Team',
                    'Fully collaborative — the strategy and research layer was mine',
                  ],
                  ['Client', 'AWAQ · community biomonitoring, Colombia'],
                  ['Timeline', '2026 · around 6 months'],
                ].map(([k, v]) => (
                  <div key={k} className="flex flex-col gap-1">
                    <span className="font-serif text-xs font-semibold uppercase tracking-wide text-gray-400">
                      {k}
                    </span>
                    <span className="text-base leading-6 text-gray-900">
                      {v}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-8 grid gap-6 border-t border-gray-200 pt-6 lg:grid-cols-2">
                <div className="flex flex-col gap-1">
                  <span className="font-serif text-xs font-semibold uppercase tracking-wide text-[#0E7C83]">
                    The problem
                  </span>
                  <span className="text-lg leading-7 text-gray-800">
                    Everyone described a different Biomo. And the data still had
                    to be captured offline, in the field, by people who ranged
                    from kids to environmental engineers.
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-serif text-xs font-semibold uppercase tracking-wide text-[#0E7C83]">
                    Where it landed
                  </span>
                  <span className="text-lg leading-7 text-gray-800">
                    A definition of the product the whole team could agree on,
                    two offline capture flows and a design system. We tested it
                    with three field users and handed it to AWAQ in two rounds.
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* What is Biomo? */}
          <Block
            TitleTag="h3"
            category="What is Biomo?"
            className="container"
            title={<>Rigorous field data, captured by anyone</>}
            text={
              <>
                <p className="mb-6">
                  Biomo is a field data-capture tool for community biomonitors.
                  Rural youth, farmers, Indigenous leaders, students as young as
                  seven, and trained scientists all use it to record biodiversity
                  and environmental damage in places with no phone signal.
                </p>
                <p>
                  It works offline first. Data is saved on the device and syncs
                  when signal comes back, then feeds the MAWI platform that AWAQ
                  uses for conservation and territorial decisions.
                </p>
              </>
            }
          />

          {/* THE STRATEGIC READ — the spine */}
          <Block
            TitleTag="h3"
            category="The strategic read"
            className="container"
            title={<>The hardest problem wasn’t the interface. It was the brief.</>}
            text={
              <>
                <p className="mb-6">
                  As I went through the discovery interviews, the same thing kept
                  coming up. The dev lead, the AI lead, the field coordinators and
                  the CEO each had a different Biomo in their head. Different
                  users, different scope, a different job for the AI. The data was
                  being captured. The definition of the product wasn’t there yet.
                </p>
                <p>
                  So I changed what I thought my job was. Everyone expected
                  screens. What the project actually needed first was a shared
                  answer to “what is this product, and what is it not?”. Once that
                  existed, the UI had something true to sit on top of.
                </p>
              </>
            }
          />

          {/* Pull quote from research — dark band */}
          <div className="flex w-full flex-col items-center justify-center gap-12 bg-[#052123]">
            <div className="grid py-[72px] lg:py-[140px]">
              <div className="container inline-flex grid-cols-12 flex-col items-center gap-12 font-serif">
                <div className="text-center text-base font-semibold uppercase leading-tight text-white/80">
                  the line that reframed the project
                </div>
                <div className="max-w-[820px] text-center">
                  <span className="w-full text-[30px] font-semibold leading-[44px] text-white lg:text-[32px] lg:leading-[46px]">
                    “The real problem isn’t designing a finished tool better. It’s
                    giving shape to a product that is still fragmented:
                    conceptually, technically and operationally.”
                  </span>
                </div>
                <div className="text-center font-sans text-sm text-white/60">
                  from my research synthesis, after the technical and business
                  interviews
                </div>
              </div>
            </div>
          </div>

          {/* THE THREE CONVERSATIONS */}
          <section className="container flex flex-col gap-12">
            <div className="flex flex-col gap-4">
              <div className="font-serif font-semibold uppercase leading-tight text-gray-500">
                How I think · three conversations
              </div>
              <h3 className="font-serif text-4xl font-semibold text-gray-900">
                I design in the gap between three points of view
              </h3>
              <p className="max-w-[820px] font-sans text-xl leading-7 text-gray-700">
                For me, a product is a conversation between the business, the
                technology and the people who use it. On Biomo those three were
                openly contradicting each other. Writing down what each one
                wanted is what turned a vague mess into something I could
                actually work with.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              <ConversationCard
                label="Business"
                bg="#D4EFF0"
                fg="#0E7C83"
                who="AWAQ leadership · protopersonas Fernando & Laura"
                need={
                  <>
                    Data they can actually use for science and policy, and
                    communities able to monitor their own territory without
                    technology pushing their knowledge aside.
                  </>
                }
                tension={
                  <>
                    Big ambition (biodiversity, AI, reports, community use)
                    against a blunt line from one of their own engineers: not all
                    the data we collect is good enough for a report.
                  </>
                }
              />
              <ConversationCard
                label="Technical"
                bg="#E7F0D9"
                fg="#4C6B1F"
                who="Dev & AI leads (Rolando, William)"
                need={
                  <>
                    Offline first with manual sync, local data wiped after upload,
                    full traceability, and human validation in a second step
                    rather than at capture. Three roles, one modest tablet.
                  </>
                }
                tension={
                  <>
                    The AI, MAWI, was very early. Around a hundred real reports to
                    train on, kept cautious on purpose. People’s expectations of
                    it were running well ahead of what it could do.
                  </>
                }
              />
              <ConversationCard
                label="User"
                bg="#FBE4D4"
                fg="#C1521B"
                who="Field biomonitors (Carolina, Pablo, Angélica)"
                need={
                  <>
                    Capture that is genuinely simple, help telling scientific and
                    local species names apart, and some sign that the work they
                    put in actually goes somewhere.
                  </>
                }
                tension={
                  <>
                    Weak signal, cheap phone cameras, no feedback at all. Most of
                    them did not even know the AI existed. They were handing over
                    data and hearing nothing back.
                  </>
                }
              />
            </div>
            <p className="max-w-[820px] font-sans text-lg leading-7 text-gray-600">
              Side by side, the contradictions were easy to see. An autonomous AI
              the tech could not support yet. “Free” community use of a tool built
              to be supervised. A feedback loop everyone wanted and nobody had
              designed. That list became the agenda for what came next.
            </p>
          </section>

          {/* THE ALIGNMENT MOVE */}
          <section className="container flex flex-col gap-12">
            <div className="flex flex-col gap-4">
              <div className="font-serif font-semibold uppercase leading-tight text-gray-500">
                The move · from fragmented to agreed
              </div>
              <h3 className="font-serif text-4xl font-semibold text-gray-900">
                I used design work to force a shared decision
              </h3>
              <p className="max-w-[820px] font-sans text-xl leading-7 text-gray-700">
                Instead of drawing screens on top of an undefined product, I
                turned the research into things that made stakeholders decide
                together. These were my main contribution, built with the team.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-2">
              <Beat
                tag="Protopersonas ×3"
                title="One persona per point of view: business, AWAQ, technical"
                text="A protopersona for each side turned abstract disagreement into concrete needs you could compare. It showed exactly where the three stories stopped matching."
              />
              <Beat
                tag="Alignment workshop"
                title="A Value Proposition Canvas session before the final screens"
                text="A workshop with the stakeholders, run to settle the contradictions. The goal was not more ideas. It was a yes or no on what Biomo is and what it leaves out."
              />
              <Beat
                tag="Service blueprint"
                title="Front stage and back stage, start to finish"
                text="Mapping capture, local storage, manual sync and expert validation showed that a lot of the friction lived in the service and the training, not only in the app."
              />
              <Beat
                tag="The scope call"
                title="For the MVP, a supervised capture tool, not an autonomous AI"
                text="The agreed answer: build the Ecoranger capture flow with a limited, well-defined set of species, and leave the admin profile for later. The ambition stayed on the roadmap, off the MVP."
              />
            </div>
          </section>

          {/* Design principles */}
          <section className="container flex flex-col gap-12">
            <div className="flex flex-col gap-4">
              <div className="font-serif font-semibold uppercase leading-tight text-gray-500">
                Design principles
              </div>
              <h3 className="font-serif text-4xl font-semibold text-gray-900">
                Six principles we used to decide
              </h3>
              <p className="max-w-[760px] font-sans text-xl leading-7 text-gray-700">
                We wrote these with the team off the back of the research and
                workshops. When two UI options both looked fine, we went with the
                one that served these better.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
              <Principle
                n="01"
                title="Accessible to anyone"
                text="Anyone can understand it and take part, whatever their ability, knowledge or comfort with tech."
              />
              <Principle
                n="02"
                title="Record well without being an expert"
                text="Capture rigorous information without needing expert knowledge to do it."
              />
              <Principle
                n="03"
                title="See what you contribute"
                text="What each observation is for, and how the data gets used, stays visible."
              />
              <Principle
                n="04"
                title="Keep people coming back"
                text="Design for the habit of observing, not just a one-off record."
              />
              <Principle
                n="05"
                title="Be honest about the AI"
                text="State the limits of the system and the AI plainly. Suggestions, never certainties."
              />
              <Principle
                n="06"
                title="People before tech"
                text="Human collaboration counts for more than the technology does."
              />
            </div>
          </section>

          {/* Process & rigor — userflows */}
          <section className="container flex flex-col gap-10">
            <div className="flex flex-col gap-4">
              <div className="font-serif font-semibold uppercase leading-tight text-gray-500">
                Process · from method to screens
              </div>
              <h3 className="font-serif text-4xl font-semibold text-gray-900">
                Two profiles, one rigorous method
              </h3>
              <p className="max-w-[760px] font-sans text-xl leading-7 text-gray-700">
                The same scientific method had to work for two very different
                people: local communities recording fauna in transects, and
                university students recording vegetation plots. We mapped each
                flow end to end, with the decisions, edge cases, pain points and
                the thing each screen was meant to move.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <figure className="flex flex-col gap-2">
                <div className="relative overflow-hidden rounded-xl border border-gray-200 bg-gray-50">
                  <Image
                    src="/images/projects/biomo/userflow-fauna.png"
                    alt="User flow — fauna in transect (local-community profile)"
                    width={3289}
                    height={4771}
                    className="h-[420px] w-full object-cover object-top"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-gray-50 to-transparent" />
                </div>
                <figcaption className="font-sans text-xs text-gray-500">
                  Fauna in transect · local communities (a slice of the full flow)
                </figcaption>
              </figure>
              <figure className="flex flex-col gap-2">
                <div className="relative overflow-hidden rounded-xl border border-gray-200 bg-gray-50">
                  <Image
                    src="/images/projects/biomo/userflow-vegetation.png"
                    alt="User flow — vegetation plot (university-student profile)"
                    width={3059}
                    height={3294}
                    className="h-[420px] w-full object-cover object-top"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-gray-50 to-transparent" />
                </div>
                <figcaption className="font-sans text-xs text-gray-500">
                  Vegetation plot · university students (a slice of the full flow)
                </figcaption>
              </figure>
            </div>
          </section>

          {/* Solution 1 — offline-first */}
          <Block
            TitleTag="h3"
            category="The solution · Offline first"
            className="container items-center"
            layout="image-left"
            title={<>Sync status you never have to go looking for</>}
            text={
              <>
                <p className="mb-6">
                  A “Guardado local” chip sits at the top of the capture screen,
                  so being offline reads as the normal state, not an error. GPS,
                  date and time fill themselves in the moment you open a record.
                </p>
                <p>
                  Photo, gallery and audio come right at the start of the form.
                  And status is always said three ways at once, colour plus icon
                  plus text, because a lot of this gets read in direct sun where
                  colour alone disappears.
                </p>
              </>
            }
            image="/images/projects/biomo/capture-field-data.png"
            imageWidth={360}
            imageHeight={800}
            imageClassName="w-[260px] shrink-0 rounded-[28px] border border-gray-200 shadow-main"
          />

          {/* Trustworthy AI — designing for a young, uncertain model */}
          <section className="container flex flex-col gap-12">
            <div className="flex flex-col gap-4">
              <div className="font-serif font-semibold uppercase leading-tight text-gray-500">
                The solution · A young AI, handled honestly
              </div>
              <h3 className="font-serif text-4xl font-semibold text-gray-900">
                MAWI suggests. A person decides. The design never blurs which is
                which.
              </h3>
              <p className="max-w-[860px] font-sans text-xl leading-7 text-gray-700">
                MAWI, the species-recognition model, was new. Around a hundred
                validated reports to learn from, kept cautious on purpose. In the
                interviews two things were true at once: people’s expectations of
                it were running well ahead of what it could do, and most field
                users did not even know it was there. So I treated the AI as a
                design material with limits, not a feature to show off. The job
                was to make a model that is often unsure feel trustworthy anyway,
                by being honest about what it knows.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-2">
              <Beat
                tag="A suggestion, not a verdict"
                title="The AI proposes a species, the biomonitor confirms it"
                text="MAWI offers candidates the person accepts or overrides. The name that gets saved is the one a human chose, so the AI can be wrong without putting bad data into the science."
              />
              <Beat
                tag="Its uncertainty is visible"
                title="When the model isn’t sure, the screen says so"
                text="Low confidence never hides behind a confident label. The interface shows it plainly and keeps the manual path one tap away, instead of guessing and hoping."
              />
              <Beat
                tag="A human validates before it counts"
                title="Expert review is a designed second step, not a field burden"
                text="One of AWAQ’s own engineers was blunt: not all the data is good enough for a report. So validation lives in a later, supervised step, off the shoulders of the person capturing in the field."
              />
              <Beat
                tag="It never blocks the capture"
                title="No signal and no confident guess both fall back to manual"
                text="Capture has to work with a weak model and no connection. The AI is help when it’s available, never a gate. A record is never held hostage to the model being sure."
              />
            </div>
            <p className="max-w-[860px] font-sans text-lg leading-7 text-gray-600">
              This is the part of the work closest to where product design is
              going. Not styling an AI, but designing how it admits what it
              doesn’t know and hands the decision back to a person. It’s also
              principle 05 made real: be honest about the AI, suggestions never
              certainties.
            </p>
          </section>

          {/* Craft decisions — from research + testing */}
          <section className="container flex flex-col gap-10">
            <div className="flex flex-col gap-4">
              <div className="font-serif font-semibold uppercase leading-tight text-gray-500">
                Decisions from the field
              </div>
              <h3 className="font-serif text-4xl font-semibold text-gray-900">
                The small places a field user quietly gets stuck
              </h3>
              <p className="max-w-[820px] font-sans text-xl leading-7 text-gray-700">
                Once the product was agreed, the work moved into the edge cases.
                These are a few calls the team made, with the reasoning behind
                them, which was my side of it.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <Decision
                problem={
                  <>
                    People read “bioma”, “parcela” and “jornada” as the same
                    thing. Angélica called a whole day in the field a “bioma”.
                  </>
                }
                move={
                  <>
                    We renamed things to match how users actually talk, and added
                    the missing screen that shows the plots inside a day, instead
                    of borrowing the data model’s words.
                  </>
                }
              />
              <Decision
                problem={
                  <>
                    “No photo” and “I don’t recognise the species” were the same
                    option, so users thought they couldn’t continue without a
                    photo and froze.
                  </>
                }
                move={
                  <>
                    We split them into two calm, separate paths. A missing photo
                    never turns into a dead end, and the flow keeps going.
                  </>
                }
              />
              <Decision
                problem={
                  <>
                    The “Completo” label was light green, which failed AA
                    contrast, and these screens get read in bright sun.
                  </>
                }
                move={
                  <>
                    We moved status to dark green and made it colour plus icon
                    plus text, so it holds up with glare and for colour-blind
                    users.
                  </>
                }
              />
              <Decision
                problem={
                  <>
                    Time of day mattered for the science but was one more thing
                    to type on a slow device.
                  </>
                }
                move={
                  <>
                    We filled in morning, afternoon or night automatically from
                    the clock and showed it read-only, so it’s one less field to
                    get wrong.
                  </>
                }
              />
            </div>
          </section>

          {/* Solution 2 — onboarding redesign (test-driven) */}
          <section className="container flex flex-col gap-10">
            <div className="flex max-w-[640px] flex-col gap-8">
              <div className="font-serif font-semibold uppercase leading-tight text-gray-500">
                The solution · Onboarding, after testing
              </div>
              <h3 className="font-serif text-4xl font-semibold text-gray-900">
                All three users walked straight past the onboarding
              </h3>
              <div className="font-sans text-xl leading-7 text-gray-700">
                In testing, none of the three read the guided bubbles. They went
                straight into the real form sitting behind them. The onboarding
                simply wasn’t reading as onboarding. So we rebuilt it: a skeleton
                screen instead of the live form, the current step pinned at the
                top with the relevant part highlighted below, and a lime-and-green
                bubble bright enough that it reads as an instruction and not as
                more content.
              </div>
            </div>
            <div className="flex flex-wrap justify-center gap-8">
              <PhoneMock
                src="/images/projects/biomo/onboarding-01-observa.png"
                alt="Onboarding screen — Observe"
              />
              <PhoneMock
                src="/images/projects/biomo/onboarding-02-registra.png"
                alt="Onboarding screen — Record"
              />
              <PhoneMock
                src="/images/projects/biomo/home.png"
                alt="Biomo home screen"
              />
            </div>
          </section>

          {/* Solution 3 — robust states */}
          <section className="container flex flex-col gap-10">
            <div className="flex max-w-[524px] flex-col gap-8">
              <div className="font-serif font-semibold uppercase leading-tight text-gray-500">
                The solution · Real states
              </div>
              <h3 className="font-serif text-4xl font-semibold text-gray-900">
                Every state designed, no blank screens
              </h3>
              <div className="font-sans text-xl leading-7 text-gray-700">
                Errors get explained and have a way out: wrong password, locked
                account, a clear route to contact a coordinator. And your
                territory holds a growing library of species you can look
                through.
              </div>
            </div>
            <div className="flex flex-wrap justify-center gap-8">
              <PhoneMock
                src="/images/projects/biomo/login-error.png"
                alt="Login error state"
              />
              <PhoneMock
                src="/images/projects/biomo/territorio-especies.png"
                alt="Your territory — species library"
              />
            </div>
          </section>

          {/* TESTING & ITERATION */}
          <section className="container flex flex-col gap-10">
            <div className="flex flex-col gap-4">
              <div className="font-serif font-semibold uppercase leading-tight text-gray-500">
                Testing &amp; iteration
              </div>
              <h3 className="font-serif text-4xl font-semibold text-gray-900">
                Three field users, one big miss, a list of fixes
              </h3>
              <p className="max-w-[820px] font-sans text-xl leading-7 text-gray-700">
                We ran moderated tests with three real biomonitors on a clickable
                prototype. Two things came out of it. People found the interface
                “very friendly, very easy”, and the onboarding failed for all
                three. Both were worth knowing.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
              <StatTile n="3" label="moderated tests with real field users" />
              <StatTile n="3 / 3" label="read past the onboarding without using it" />
              <StatTile n="1" label="missing screen users named: plots inside a day" />
              <StatTile n="2" label="capture flows checked (fauna + vegetation)" />
            </div>
            <div className="rounded-2xl bg-gray-50 p-8">
              <span className="font-serif text-sm font-semibold uppercase tracking-wide text-gray-500">
                What the tests changed
              </span>
              <ul className="mt-4 grid grid-cols-1 gap-2 font-sans text-lg leading-7 text-gray-700 md:grid-cols-2">
                <li>· Onboarding rebuilt on a skeleton screen, no page scroll</li>
                <li>· A new overview of the plots inside a day</li>
                <li>· “No photo” split from “species not recognised”</li>
                <li>· Quadrants shown as a grid instead of a line</li>
                <li>· Copy fixes, from “Bioma 001” to accessible status tags</li>
                <li>· Save-and-exit wording for an unfinished record</li>
              </ul>
            </div>
          </section>

          {/* METRICS — proxy / what I'd measure */}
          <section className="container flex flex-col gap-10">
            <div className="flex flex-col gap-4">
              <div className="font-serif font-semibold uppercase leading-tight text-gray-500">
                Measuring it
              </div>
              <h3 className="font-serif text-4xl font-semibold text-gray-900">
                If there are no metrics, there’s no strategy
              </h3>
              <p className="max-w-[820px] font-sans text-xl leading-7 text-gray-700">
                We handed off before anything was live, so I don’t have real
                numbers yet, and I’m not going to pretend otherwise. What I can do
                is say exactly what I’d track, and why each one would tell us the
                strategy actually worked, not just that the screens tested nicely.
                Here’s the measurement plan I’d set up with the dev team.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-x-12 gap-y-0 md:grid-cols-2">
              <Metric
                what="Time to first saved record, offline"
                proves="The core promise is that a first-timer can start with no signal. If this is slow, the whole premise is shaky."
              />
              <Metric
                what="First-try completion, no help"
                proves="Share of users who finish a record alone on the first go. This is “record well without being an expert”, made measurable."
              />
              <Metric
                what="Records that pass expert review without rework"
                proves="The business asked for usable data. This is the number that proves it, far more than any UI metric does."
              />
              <Metric
                what="Sync success after a full day with no signal"
                proves="Offline first only counts if the day’s records actually make it up once signal returns. This is where it would break in real life."
              />
              <Metric
                what="Guided-onboarding completion"
                proves="After the redesign, the share who finish their first guided Biomo without skipping. The direct answer to what testing caught."
              />
              <Metric
                what="Active biomonitors who come back next month"
                proves="Conservation needs a habit, not one record. Repeat use is the signal that the loop is doing its job."
              />
            </div>
          </section>

          {/* From field to station — dark band */}
          <div className="flex w-full flex-col items-center justify-center gap-12 bg-[#052123]">
            <div className="grid py-[72px] lg:py-[120px]">
              <div className="container inline-flex grid-cols-12 flex-col items-center gap-10">
                <div className="text-center font-serif text-base font-semibold uppercase leading-tight text-white/80">
                  from the field to the station
                </div>
                <div className="max-w-[760px] text-center font-serif text-[32px] font-semibold leading-[46px] text-white">
                  Every observation feeds a station dashboard, where the people
                  doing the work can finally see what all of it adds up to.
                </div>
                <Image
                  src="/images/projects/biomo/dashboard-desktop.png"
                  alt="Biological station desktop dashboard aggregating field observations"
                  width={1280}
                  height={832}
                  className="w-full max-w-[1000px] rounded-xl border border-white/10 shadow-main"
                />
              </div>
            </div>
          </div>

          {/* Foundations — design system */}
          <section className="container flex flex-col gap-12">
            <div className="flex flex-col gap-4">
              <div className="font-serif font-semibold uppercase leading-tight text-gray-500">
                Foundations
              </div>
              <h3 className="font-serif text-4xl font-semibold text-gray-900">
                The Biomo design system
              </h3>
              <p className="max-w-[820px] font-sans text-xl leading-7 text-gray-700">
                Built with the team: a two-layer colour setup (primitive ramps
                plus semantic tokens, Material 3 style), a Quicksand type scale on
                a Major Third ratio, Material Symbols Rounded for icons, and more
                than 25 components, all delivered as its own handoff file.
              </p>
            </div>

            <div className="flex flex-col gap-5">
              <div className="font-serif text-sm font-semibold uppercase tracking-wide text-gray-500">
                Colour — semantic roles
              </div>
              <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
                <Swatch hex="#2C7A2C" name="Primary · Bosque" />
                <Swatch hex="#ACC606" name="Secondary · Lima" />
                <Swatch hex="#F26C21" name="Accent" />
                <Swatch hex="#5FA13A" name="Success" />
                <Swatch hex="#D89B1F" name="Warning" />
                <Swatch hex="#B50000" name="Error" />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
              <div className="flex flex-col gap-4 rounded-2xl bg-gray-50 p-8">
                <div className="font-serif text-sm font-semibold uppercase tracking-wide text-gray-500">
                  Typography — Quicksand · Major Third (1.250)
                </div>
                <div
                  className="text-[40px] font-bold leading-tight text-gray-900"
                  style={{ fontFamily: "'Quicksand','Nunito',ui-rounded,sans-serif" }}
                >
                  Aa
                </div>
                <div
                  className="flex flex-col gap-1 text-gray-800"
                  style={{ fontFamily: "'Quicksand','Nunito',ui-rounded,sans-serif" }}
                >
                  <span className="text-2xl font-bold">Heading · 700</span>
                  <span className="text-base">
                    Body · 400. A rounded, geometric face that fits the warm,
                    organic tone of the brand, used bold and semibold across the
                    scale.
                  </span>
                </div>
              </div>
              <div className="flex flex-col gap-4 rounded-2xl bg-gray-50 p-8">
                <div className="font-serif text-sm font-semibold uppercase tracking-wide text-gray-500">
                  Built for the field
                </div>
                <ul className="flex flex-col gap-3 font-sans text-lg leading-7 text-gray-700">
                  <li>· Contrast checked token by token (“colores y accesibilidad”)</li>
                  <li>· 48×48 minimum touch targets, usable with gloves</li>
                  <li>· Status is colour plus icon plus text, never colour alone</li>
                  <li>· Works with touch, voice, screen reader and keyboard</li>
                  <li>· One fixed viewport, 360×640</li>
                </ul>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <div className="font-serif text-sm font-semibold uppercase tracking-wide text-gray-500">
                More than 25 components, documented and handed off
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  'Buttons',
                  'Button bar',
                  'Chips',
                  'Tags',
                  'Badges',
                  'Input text',
                  'Select',
                  'Multiselect',
                  'Checkbox',
                  'Radio',
                  'Switch',
                  'Search',
                  'Tabs',
                  'Stepper',
                  'Bottom sheets',
                  'Dialog',
                  'Snackbar',
                  'Tooltip',
                  'Progress',
                  'Bottom nav',
                  'App bar',
                  'Avatar',
                  'Cards',
                  'Dividers',
                  'Settings list',
                ].map((c) => (
                  <span
                    key={c}
                    className="rounded-full border border-gray-200 bg-white px-3 py-1 font-sans text-sm text-gray-700"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* Impact & outcomes */}
          <section className="container flex flex-col gap-10">
            <div className="flex flex-col gap-4">
              <div className="font-serif font-semibold uppercase leading-tight text-gray-500">
                Outcome
              </div>
              <h3 className="font-serif text-4xl font-semibold text-gray-900">
                What shipped, and what I’m still honest about
              </h3>
              <p className="max-w-[820px] font-sans text-xl leading-7 text-gray-700">
                We presented to AWAQ in two rounds: a recorded walkthrough of the
                test findings, then a live demo of the clickable prototype. It was
                signed off to move toward a development handoff.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
              <StatTile n="2" label="rounds of delivery to AWAQ" />
              <StatTile n="3" label="usability tests, folded back into the design" />
              <StatTile n="25+" label="components in a standalone design system" />
              <StatTile n="AA" label="contrast target, checked per token" />
            </div>
            <p className="max-w-[860px] font-sans text-lg leading-7 text-gray-600">
              The gaps are real and I’d rather name them than hide them. There are
              no field numbers yet (see the measurement plan above), and the admin
              profile was left out of the MVP on purpose. What I’m confident about
              is the part I owned: the project walked away with a definition of the
              product it did not have when I started.
            </p>
          </section>

          {/* Insights */}
          <section className="container flex flex-col gap-12 pb-8">
            <div className="flex flex-col gap-4">
              <div className="font-serif font-semibold uppercase leading-tight text-gray-500">
                What I took from it
              </div>
              <h3 className="font-serif text-4xl font-semibold text-gray-900">
                Three things I’ll carry into the next one
              </h3>
            </div>
            <TriBlock
              items={[
                {
                  title: <>You can’t design your way out of an undefined product</>,
                  text: (
                    <>
                      The most useful thing I did wasn’t a screen. It was saying
                      out loud that the stakeholders disagreed, and building the
                      work that made them pick a definition before any UI.
                    </>
                  ),
                },
                {
                  title: <>Offline is a starting point, not an error state</>,
                  text: (
                    <>
                      The moment we treated “no signal” as the normal case, the
                      whole screen reorganised around sync status. That one call
                      shaped more of the UI than any single layout did.
                    </>
                  ),
                },
                {
                  title: <>People won’t tell you they skipped your onboarding</>,
                  text: (
                    <>
                      All three just walked past it. Testing caught what no
                      internal review would, and taught me to make guidance look
                      like guidance, not like more stuff to read.
                    </>
                  ),
                },
              ]}
            />
          </section>

          {/* View more */}
          <div className="bg-gray-50">
            <div className="container flex flex-col gap-12 py-16">
              <h3 className="font-serif text-3xl font-semibold text-gray-900">
                More case studies
              </h3>
              <div className="flex w-full flex-wrap items-center justify-center gap-16 py-6">
                <ViewMoreCard
                  link="/projects/neety"
                  image="/images/projects/neety.png"
                  category="product design"
                  title="Redesign AI sales tool to make it feel human"
                  text="From confusion to conversion: an informed, human-focused experience for a B2B SaaS tool."
                />
                <ViewMoreCard
                  link="/projects/samoo"
                  image="/images/projects/samoo-1.png"
                  category="product design"
                  title="Good networking increase conversion rates"
                  text="How to ran a design sprint to redesign the E-learning experience and achieve higher retention."
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Biomo;
