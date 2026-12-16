/* eslint-disable @next/next/no-img-element */

import Image from 'next/image';
import Block from '@/components/block';
import ViewMoreCard from '@/components/view-more-card';
import { cn } from '@/lib/utils';

/* --- Local helpers (shared visual language with the other case studies) --- */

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

const StatTile = ({ n, label }: { n: React.ReactNode; label: React.ReactNode }) => (
  <div className="flex flex-col gap-1 rounded-xl border border-gray-200 bg-white p-6">
    <span className="font-serif text-4xl font-bold leading-none text-[#0E7C83]">
      {n}
    </span>
    <span className="font-sans text-sm leading-6 text-gray-600">{label}</span>
  </div>
);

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

/* Framed screenshot */
const Shot = ({
  src,
  alt,
  w,
  h,
  className,
}: {
  src: string;
  alt: string;
  w: number;
  h: number;
  className?: string;
}) => (
  <div
    className={cn(
      'overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-main',
      className,
    )}
  >
    <Image src={src} alt={alt} width={w} height={h} className="h-auto w-full" />
  </div>
);

function Qualla() {
  return (
    <>
      {/* Hero */}
      <div className="grid py-12 pt-24">
        <div className="grid-cols-12 space-y-16">
          <section className="container relative grid grid-cols-12 flex-col">
            <div className="col-span-12">
              <div className="mb-4 font-serif text-base font-semibold uppercase tracking-wide text-[#0E7C83]">
                Case study · SaaS B2B · IA &amp; design systems
              </div>
              <h1 className="mt-2 pb-8 font-serif text-4xl font-semibold lg:text-8xl">
                The hard part wasn’t running the software — it was getting a
                school in
              </h1>
              <p className="max-w-[820px] font-sans text-xl leading-7 text-gray-700">
                Two blockers stalled adoption: migrating a school’s data, and
                learning a complex tool with no onboarding. I redesigned the
                backoffice and its onboarding to lower both.
              </p>
            </div>
          </section>

          {/* Hero image */}
          <section className="container">
            <Shot
              src="/images/projects/qualla/inicio-dashboard.png"
              alt="Redesigned Qualla backoffice — the Inicio dashboard"
              w={939}
              h={664}
            />
          </section>

          {/* At a glance — TL;DR */}
          <section className="container">
            <div className="rounded-2xl border border-gray-200 bg-gray-50 p-8">
              <div className="mb-6 font-serif text-sm font-semibold uppercase tracking-wide text-gray-400">
                At a glance
              </div>
              <div className="grid grid-cols-2 gap-x-8 gap-y-6 lg:grid-cols-4">
                {[
                  ['My role', 'Product Designer — BO redesign & Koala DS lead'],
                  ['Team', 'Product team (design, product, engineering)'],
                  ['Timeline', '2024 – present'],
                  ['Platform', 'Web backoffice · SaaS B2B (EdTech)'],
                ].map(([k, v]) => (
                  <div key={k} className="flex flex-col gap-1">
                    <span className="font-serif text-xs font-semibold uppercase tracking-wide text-gray-400">
                      {k}
                    </span>
                    <span className="text-base leading-6 text-gray-900">{v}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8 grid gap-6 border-t border-gray-200 pt-6 lg:grid-cols-2">
                <div className="flex flex-col gap-1">
                  <span className="font-serif text-xs font-semibold uppercase tracking-wide text-[#0E7C83]">
                    The problem
                  </span>
                  <span className="text-lg leading-7 text-gray-800">
                    Two blockers stalled adoption — a rigid, manual data-load,
                    and a complex tool with no onboarding or help zone. Features
                    were never the problem.
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-serif text-xs font-semibold uppercase tracking-wide text-[#0E7C83]">
                    The outcome
                  </span>
                  <span className="text-lg leading-7 text-gray-800">
                    A restructured information architecture, the Koala design
                    system, and an onboarding strategy — with adoption now being
                    instrumented in Amplitude.
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* How I think — decision process */}
          <section className="container flex flex-col gap-8">
            <div className="flex max-w-[680px] flex-col gap-4">
              <div className="font-serif font-semibold uppercase leading-tight text-gray-500">
                How I think
              </div>
              <h3 className="font-serif text-4xl font-semibold text-gray-900">
                From brief to proposal
              </h3>
              <p className="font-sans text-xl leading-7 text-gray-700">
                I design systems that solve a business problem — the screens are
                just where the system becomes visible. Every decision here came
                through the same five steps.
              </p>
            </div>
            <ol className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
              {[
                ['01', 'Brief', '“Redesign the backoffice.”'],
                [
                  '02',
                  'Abstraction',
                  'The real problem was adoption — schools weren’t even starting.',
                ],
                [
                  '03',
                  'Research',
                  'Interviews with admins and teachers; where exactly they stalled.',
                ],
                [
                  '04',
                  'Insight',
                  'Two blockers before any value: getting the data in, and learning the tool.',
                ],
                [
                  '05',
                  'Proposal',
                  'Lower both — bulk import + guided onboarding — so a school activates on its own.',
                ],
              ].map(([n, label, text]) => (
                <li
                  key={n}
                  className="flex flex-col gap-2 border-t-2 border-[#0E7C83] pt-4"
                >
                  <span className="font-serif text-sm font-bold text-[#0E7C83]">
                    {n}
                  </span>
                  <span className="font-serif text-lg font-semibold text-gray-900">
                    {label}
                  </span>
                  <span className="font-sans text-sm leading-6 text-gray-600">
                    {text}
                  </span>
                </li>
              ))}
            </ol>
          </section>

          {/* What is Qualla? */}
          <Block
            TitleTag="h3"
            category="What is Qualla?"
            className="container"
            title={<>A management platform for schools</>}
            text={
              <>
                <p className="mb-6">
                  Qualla is a school-management platform used by administrators,
                  coordinators, teachers, monitors and families — covering
                  attendance, classes, extracurriculars, transport, meals and
                  messaging across several connected apps.
                </p>
                <p>
                  The backoffice (BO) is where schools run all of it. It’s the
                  product surface I redesigned, alongside leading Koala, the
                  shared design system.
                </p>
              </>
            }
          />

          {/* Context & the strategic read */}
          <Block
            TitleTag="h3"
            category="Context & the strategic read"
            className="container"
            title={<>Two blockers stood between a school and any value</>}
            text={
              <>
                <p className="mb-6">
                  Schools weren’t failing to use Qualla — they never got in.
                  First, migrating a school’s data was rigid, manual and huge —
                  hundreds of students entered by hand: either they stalled, or
                  we loaded it for them, which didn’t scale.
                </p>
                <p>
                  Then, once inside, the tool was complex and unintuitive, with
                  no onboarding or help. So I reframed the brief from “redesign
                  the backoffice” to{' '}
                  <strong>
                    lower both blockers so a school can activate on its own
                  </strong>{' '}
                  — turning the work into an adoption lever with a business
                  metric to answer to.
                </p>
              </>
            }
          />

          {/* The two blockers — readable text */}
          <section className="container flex flex-col gap-10">
            <div className="flex flex-col gap-4">
              <div className="font-serif font-semibold uppercase leading-tight text-gray-500">
                The two blockers
              </div>
              <h3 className="font-serif text-4xl font-semibold text-gray-900">
                What stopped schools, long before any feature
              </h3>
            </div>
            <div className="grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2">
              <div className="flex flex-col gap-3">
                <span className="w-fit rounded-full bg-[#D4EFF0] px-3 py-1 font-serif text-xs font-semibold uppercase tracking-wide text-[#0E7C83]">
                  Blocker 1 · Getting the data in
                </span>
                <p className="font-sans text-lg leading-7 text-gray-700">
                  Loading every student and class was rigid and manual —
                  onboarding a school meant entering 1,200+ pupils by hand. So
                  schools stalled, or we loaded it for them, which didn’t scale.
                </p>
              </div>
              <div className="flex flex-col gap-3">
                <span className="w-fit rounded-full bg-[#D4EFF0] px-3 py-1 font-serif text-xs font-semibold uppercase tracking-wide text-[#0E7C83]">
                  Blocker 2 · Using the tool
                </span>
                <p className="font-sans text-lg leading-7 text-gray-700">
                  Complex and unintuitive, with no onboarding or help zone. Key
                  actions weren’t clearly marked, nothing had a defined place,
                  and data was shown raw.
                </p>
              </div>
            </div>
          </section>

          {/* Research quote — dark band */}
          <div className="flex w-full flex-col items-center justify-center bg-[#052123]">
            <div className="grid py-[72px] lg:py-[120px]">
              <div className="container inline-flex flex-col items-center gap-8 font-serif">
                <div className="text-center text-base font-semibold uppercase leading-tight text-white/80">
                  from research
                </div>
                <blockquote className="max-w-[760px] text-center text-[30px] font-semibold leading-[44px] text-white">
                  “Why would I spend hours re-entering data I already have
                  somewhere else?”
                </blockquote>
                <span className="font-sans text-sm text-white/50">
                  — School administrator, discovery interviews
                </span>
              </div>
            </div>
          </div>

          {/* Strategy → decisions (the 4 beats) */}
          <section className="container flex flex-col gap-12">
            <div className="flex flex-col gap-4">
              <div className="font-serif font-semibold uppercase leading-tight text-gray-500">
                Strategy → decisions
              </div>
              <h3 className="font-serif text-4xl font-semibold text-gray-900">
                How the strategy set the design brief
              </h3>
              <p className="max-w-[760px] font-sans text-xl leading-7 text-gray-700">
                Four decisions made before touching a screen — the frame every
                later choice had to answer to.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-2">
              <Beat
                tag="Reframe"
                title="Two blockers, not one screen"
                text="The blocker wasn’t a feature — it was getting the data in and then learning the tool. The redesign had to lower both blockers, not just repaint the UI."
              />
              <Beat
                tag="Success defined"
                title="A school activates on its own"
                text="Success = a school gets its data in and completes daily tasks unaided. Adoption is being instrumented in Amplitude to measure it."
              />
              <Beat
                tag="Trade-off"
                title="Kill the manual data-load"
                text="Bulk CSV import and generic default configs removed the rigid hand-entry that stalled schools — so activation didn’t depend on us loading data for them."
              />
              <Beat
                tag="De-risk"
                title="Let schools keep the old version while they learn"
                text="A new/old version switch lowered resistance to the change, tying the redesign to activation — the company’s core growth blocker."
              />
            </div>
          </section>

          {/* Redesign module: kept / changed + before/after */}
          <section className="container flex flex-col gap-12">
            <div className="flex flex-col gap-4">
              <div className="font-serif font-semibold uppercase leading-tight text-gray-500">
                The redesign
              </div>
              <h3 className="font-serif text-4xl font-semibold text-gray-900">
                What I kept, and what I changed
              </h3>
              <p className="max-w-[760px] font-sans text-xl leading-7 text-gray-700">
                Redesigning everything is risky. The strategic move was knowing
                what not to touch — so schools already using it wouldn’t
                be lost.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              <div className="flex flex-col gap-4 rounded-2xl border border-gray-200 bg-gray-50 p-8">
                <div className="font-serif text-sm font-semibold uppercase tracking-wide text-[#0E7C83]">
                  Kept
                </div>
                <ul className="flex flex-col gap-3 font-sans text-lg leading-7 text-gray-700">
                  <li>· The core data model and familiar domain terms.</li>
                  <li>· The tasks schools already knew how to do.</li>
                  <li>· A fallback to the old version during transition.</li>
                </ul>
              </div>
              <div className="flex flex-col gap-4 rounded-2xl border border-gray-200 bg-gray-50 p-8">
                <div className="font-serif text-sm font-semibold uppercase tracking-wide text-[#0E7C83]">
                  Changed
                </div>
                <ul className="flex flex-col gap-3 font-sans text-lg leading-7 text-gray-700">
                  <li>· Navigation &amp; IA — a clear place for everything.</li>
                  <li>· A home dashboard surfacing recent activity.</li>
                  <li>· Real data visualization instead of raw lists.</li>
                  <li>· A guided onboarding to the “aha moment”.</li>
                </ul>
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <div className="font-serif text-sm font-semibold uppercase tracking-wide text-gray-500">
                Before → after
              </div>
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <figure className="flex flex-col gap-2">
                  <div className="flex h-[300px] items-center justify-center overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 lg:h-[420px]">
                    <Image
                      src="/images/projects/qualla/before-autorizaciones.png"
                      alt="Before — the original backoffice, dense and red-heavy"
                      width={1860}
                      height={1050}
                      className="max-h-full w-auto"
                    />
                  </div>
                  <figcaption className="font-sans text-sm text-gray-500">
                    Before — the original backoffice
                  </figcaption>
                </figure>
                <figure className="flex flex-col gap-2">
                  <div className="flex h-[300px] items-center justify-center overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 lg:h-[420px]">
                    <Image
                      src="/images/projects/qualla/clases.png"
                      alt="After — the redesigned backoffice built on Koala"
                      width={939}
                      height={664}
                      className="max-h-full w-auto"
                    />
                  </div>
                  <figcaption className="font-sans text-sm text-gray-500">
                    After — rebuilt on the Koala design system
                  </figcaption>
                </figure>
              </div>
            </div>
          </section>

          {/* Solution */}
          <section className="container flex flex-col gap-14">
            <div className="flex flex-col gap-4">
              <div className="font-serif font-semibold uppercase leading-tight text-gray-500">
                The solution
              </div>
              <h3 className="font-serif text-4xl font-semibold text-gray-900">
                A place for everything, and a way in
              </h3>
            </div>

            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
              <div className="flex flex-col gap-4">
                <span className="font-serif text-2xl font-semibold text-gray-900">
                  A home that shows what just happened
                </span>
                <p className="font-sans text-lg leading-7 text-gray-700">
                  The dashboard turns raw numbers into a read on the school at a
                  glance — attendance, meals, transport and billing as live stat
                  cards, plus automatic insights that flag what changed.
                </p>
              </div>
              <Shot
                src="/images/projects/qualla/inicio-dashboard.png"
                alt="Home dashboard: stat cards for attendance, meals, transport and billing, plus automatic insights"
                w={939}
                h={664}
              />
            </div>

            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
              <Shot
                src="/images/projects/qualla/clases.png"
                alt="Classes list with clear filters and a single predictable path"
                w={939}
                h={664}
                className="lg:order-1"
              />
              <div className="flex flex-col gap-4 lg:order-2">
                <span className="font-serif text-2xl font-semibold text-gray-900">
                  Navigation with a clear structure
                </span>
                <p className="font-sans text-lg leading-7 text-gray-700">
                  Classes, staff, transport, meals and settings each got a
                  defined home. Drilling from a class to a single child’s record
                  follows one predictable path instead of scattered screens.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
              <div className="flex flex-col gap-4">
                <span className="font-serif text-2xl font-semibold text-gray-900">
                  An onboarding that earns the “aha”
                </span>
                <p className="font-sans text-lg leading-7 text-gray-700">
                  Guided empty states (“create your first activity”), dosed
                  information pills and a risk-free trial class — fictional
                  pupils, real teachers, no parents contacted — let schools feel
                  the value before committing.
                </p>
              </div>
              <Shot
                src="/images/projects/qualla/empty-extraescolar.png"
                alt="Guided empty state inviting the school to create its first activity"
                w={2081}
                h={1361}
              />
            </div>
          </section>

          {/* Blocker 1, solved — the data-load */}
          <section className="container flex flex-col gap-10">
            <div className="flex max-w-[680px] flex-col gap-4">
              <div className="font-serif font-semibold uppercase leading-tight text-gray-500">
                Blocker 1, solved · Getting the data in
              </div>
              <h3 className="font-serif text-4xl font-semibold text-gray-900">
                From 1,200 students by hand to a CSV import
              </h3>
              <p className="font-sans text-xl leading-7 text-gray-700">
                Transport alone meant managing 1,200 pupils. Bulk CSV import,
                clear enrolment states and route filters turned a data-entry blocker
                into a few clicks — so a school could get in on its own.
              </p>
            </div>
            <Shot
              src="/images/projects/qualla/transporte.png"
              alt="Transport module managing 1,200 students, with CSV import and clear enrolment states"
              w={939}
              h={664}
              className="w-full self-center lg:max-w-[760px]"
            />
          </section>

          {/* Three conversations — business / user / tech + profitability */}
          <section className="container flex flex-col gap-10">
            <div className="flex max-w-[680px] flex-col gap-4">
              <div className="font-serif font-semibold uppercase leading-tight text-gray-500">
                How I decided
              </div>
              <h3 className="font-serif text-4xl font-semibold text-gray-900">
                Business, users and tech — the three conversations
              </h3>
              <p className="font-sans text-xl leading-7 text-gray-700">
                Every call was a negotiation between what the business needed,
                what users could actually handle, and what was cheapest to build.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-3">
              {[
                [
                  'Business',
                  'Adoption was the growth blocker, so I tied the redesign to activation — not aesthetics. A backoffice that doesn’t onboard loses deals.',
                ],
                [
                  'Users',
                  'A coordinator has to complete daily tasks without training. If it needs a manual, it isn’t done.',
                ],
                [
                  'Tech',
                  'The cheapest fix beat the fanciest: bulk CSV import and default configs instead of custom migration tooling. If you can avoid building it, avoid it.',
                ],
              ].map(([tag, text]) => (
                <div key={tag} className="flex flex-col gap-3">
                  <span className="w-fit rounded-full bg-[#D4EFF0] px-3 py-1 font-serif text-xs font-semibold uppercase tracking-wide text-[#0E7C83]">
                    {tag}
                  </span>
                  <p className="font-sans text-lg leading-7 text-gray-700">
                    {text}
                  </p>
                </div>
              ))}
            </div>
            <div className="rounded-2xl border-l-4 border-[#0E7C83] bg-gray-50 p-6 lg:p-8">
              <p className="font-serif text-xl font-semibold leading-8 text-gray-900 lg:text-2xl">
                The most profitable fix wasn’t more features — it was removing the
                setup friction that was quietly losing deals before onboarding
                even began.
              </p>
            </div>
          </section>

          {/* Foundations — Koala DS */}
          <section className="container flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <div className="font-serif font-semibold uppercase leading-tight text-gray-500">
                Foundations · Koala
              </div>
              <h3 className="font-serif text-4xl font-semibold text-gray-900">
                The Koala design system
              </h3>
              <p className="max-w-[760px] font-sans text-xl leading-7 text-gray-700">
                The redesign is built on Koala — the shared design system I lead:
                tokens and components (date pickers, selects, tabs, checkboxes,
                data tables) that keep the backoffice consistent with Qualla’s
                other apps, documented and handed off to the team.
              </p>
            </div>
            <Shot
              src="/images/projects/qualla/koala-extraescolares.png"
              alt="Extracurriculars table built from Koala components — filters, tabs, chips and data table"
              w={2428}
              h={1536}
            />
          </section>

          {/* Impact & outcomes */}
          <section className="container flex flex-col gap-10">
            <div className="flex flex-col gap-4">
              <div className="font-serif font-semibold uppercase leading-tight text-gray-500">
                Impact & outcomes
              </div>
              <h3 className="font-serif text-4xl font-semibold text-gray-900">
                What shipped, and how we’re measuring it
              </h3>
              <p className="max-w-[760px] font-sans text-xl leading-7 text-gray-700">
                Adoption metrics are being instrumented in Amplitude — so here
                are the leading design signals, with measured results to follow.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
              <StatTile n="4" label="connected apps kept consistent by Koala" />
              <StatTile n="1" label="unified navigation replacing scattered flows" />
              <StatTile n="Amplitude" label="adoption funnel now instrumented" />
              <StatTile n="v-switch" label="old/new toggle to de-risk migration" />
            </div>
            <p className="max-w-[820px] font-sans text-lg leading-7 text-gray-600">
              The redesign reduced design-to-dev handoff time and cut error rates
              in user flows through journey analysis. Activation is the metric we
              now watch — I’ll add the measured results here as the funnel data
              matures.
            </p>
          </section>

          {/* Insights */}
          <section className="container flex flex-col gap-12 pb-8">
            <div className="flex flex-col gap-4">
              <div className="font-serif font-semibold uppercase leading-tight text-gray-500">
                Insights
              </div>
              <h3 className="font-serif text-4xl font-semibold text-gray-900">
                What I’d carry into the next project
              </h3>
            </div>
            <TriBlock
              items={[
                {
                  title: <>Adoption starts before the first click</>,
                  text: (
                    <>
                      The data blocker stopped schools before any feature mattered.
                      Removing that friction — with bulk import, defaults and
                      onboarding — moved a metric sales couldn’t.
                    </>
                  ),
                },
                {
                  title: <>A place for everything beats another feature</>,
                  text: (
                    <>
                      Most of the value came from giving each thing a clear,
                      predictable home — structure did more for usability than
                      any single new screen.
                    </>
                  ),
                },
                {
                  title: <>De-risk the change, don’t force it</>,
                  text: (
                    <>
                      Letting schools keep the old version while they learned the
                      new one lowered resistance more than any amount of
                      polish.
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
                  link="/projects/biomo"
                  image="/images/projects/biomo/hero-sloth.png"
                  category="product design"
                  title="Biomonitoring anyone can do, offline in the jungle"
                  text="An offline-first app that lets anyone capture rigorous biodiversity data with no signal."
                />
                <ViewMoreCard
                  link="/projects/neety"
                  image="/images/projects/neety.png"
                  category="product design"
                  title="Redesign AI sales tool to make it feel human"
                  text="From confusion to conversion: an informed, human-focused experience for a B2B SaaS tool."
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Qualla;
