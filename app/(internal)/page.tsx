/* eslint-disable @next/next/no-img-element */
/* eslint-disable @next/next/no-html-link-for-pages */
import Footer from '@/components/footer'; // Assuming Footer component is correctly imported
import HoverImages from '@/components/hover-images'; // Assuming Footer component is correctly imported
export { metadata } from './metadata';
import AnimateInView from '@/components/animations/animate-in-view';

// import AnimatedItems from '#/components/animated-items'; // No longer directly used
// import Card from '@/components/card'; // No longer directly used
import ProjectDisplayList from '#/components/project-display-list'; // Importing the new component
import HowIWorkDisplayList from '#/components/how-i-work-display-list'; // Importing the new component for How I Work section
import StickyShrinkingHeading from '#/components/projects/sticky-shrinking-heading';
export default function Home() {
  const howIWorkItems = [
    {
      number: '01.',
      title: 'I start from the problem, not the solution',
      description:
        "Before proposing something, I need to know what's at stake for people and the business.",
    },
    {
      number: '02.',
      title: 'I design from empathy',
      description:
        'I listen, observe, and analyze. I care about how people feel when using a product, but also what they need to move forward clearly and without friction.',
    },
    {
      number: '03.',
      title: 'I adapt to the challenge',
      description:
        'I adjust my approach based on the type of user, the team, the product phase, and the objectives. Sometimes I do more research, sometimes I prioritize moving quickly.',
    },
    {
      number: '04.',
      title: 'I prototype',
      description:
        "If something isn't clear, I visualize it. I create early versions, share them, get feedback, and iterate again.",
    },
    {
      number: '05.',
      title: 'I work as a team',
      description:
        'I feel comfortable sharing concerns, receiving feedback, and proposing changes. Design improves when we work together with trust.',
    },
    {
      number: '06.',
      title: 'I design to work, not just to look good',
      description:
        'I care about accessibility, clarity, and usefulness. I seek functional beauty',
    },
  ];

  const projectCards = [
    {
      pretitle: 'Qualla',
      title: 'The backoffice schools actually adopt',
      description:
        'Onboarding a school went from entering 1,200 pupils by hand to a CSV import — turning a backoffice redesign into an adoption lever.',
      image: '/images/projects/qualla/inicio-dashboard.png',
      textPosition: 'left',
      link: '/projects/qualla',
    },
    {
      pretitle: 'Biomo',
      title: 'Biomonitoring anyone can do, offline in the jungle',
      description:
        'An offline-first app that lets anyone — from a 7-year-old to a scientist — capture rigorous biodiversity data with no signal.',
      image: '/images/projects/biomo/biomo-hero.png',
      textPosition: 'left',
      link: '/projects/biomo',
    },
    {
      pretitle: 'Neety',
      title: ' Redesign AI sales tool to make it feel human',
      // tags: ['data informed', 'design system', 'product design'],
      description:
        ' From confusion to conversion: redesign an informed and human-focused experience for a B2B SaaS tool to generate LinkedIn leads with AI.',
      image: '/images/projects/neety.png',
      textPosition: 'left',
      link: '/projects/neety',
    },
    {
      pretitle: 'Samoo',
      title: 'Good networking increase conversion rates',
      // tags: ['product design', 'mobile app'],
      description:
        'How to ran a design sprint to redesign the E-learning Experience and achieve higher retention rates.',
      link: '/projects/samoo',
      image: '/images/projects/samoo-1.png',
      textPosition: 'left',
    },
    {
      pretitle: 'Smart Protection',
      title: 'Boosting product awareness',
      // tags: ['product marketing', 'visual design'],
      description:
        'How to effectively communicate product improvements to customers and attract new users.',
      link: '/projects/smart-protection',
      image: '/images/projects/smart-protection.png',
      textPosition: 'left',
    },
    {
      pretitle: 'Vera',
      title: 'Improving the impact on romantic relatioships',
      // tags: ['mobile app', 'design system', 'ethical design'],
      description:
        'A mobile app for conscious connection with emotionally safer dating experience.',
      link: '/#',
      buttonText: 'Coming soon',
      image: '/images/home-3.png',
      textPosition: 'left',
    },
  ];

  return (
    <div className="min-h-screen bg-white text-brandBlack w-full">
      <div className="flex min-h-screen flex-col">
        <section className="relative bg-gradient-to-b from-white via-gray-100 to-gray-300">
          <div className="container flex w-full flex-col items-center justify-center py-10 px-6 sm:px-16 lg:px-[94px] h-[600px] lg:h-screen">
            <div className="z-10 flex w-full max-w-[1360px] flex-col items-start">
              <div className="mb-1 font-serif text-[20px] font-medium text-syneBlue animate-bounce duration-1000 ease-in-out">
                Hi, I’m Aida Aranguren
              </div>
              <h1 className="mb-10 font-serif text-[38px] lg:text-[84px] font-semibold leading-[44px] lg:leading-[76px] text-gray-900 transform inview:animate-in duration-1000 ease-in-out slide-in-from-top-24 fade-in">
                <AnimateInView className="animate-in slide-in-from-top-24 duration-1000 ease-in-out fade-in">
                  Product Designer
                </AnimateInView>
              </h1>
              <div className="max-w-[900px]">
                <p className="mb-3 font-serif text-[26px] lg:text-[32px] font-semibold leading-[34px] lg:leading-[41.6px] text-gray-800 inview:animate-in duration-1000 ease-in-out fade-in">
                  I help product teams ship AI products people{' '}
                  <span className="text-syneBlue">
                    <HoverImages
                      className="inline"
                      images={[
                        'images/acc1.svg',
                        'images/acc2.svg',
                        'images/acc3.svg',
                      ]}
                    >
                      trust
                    </HoverImages>
                  </span>
                  <span className="text-gray-800"> — and that </span>
                  <span className="text-syneBlue">
                    <HoverImages
                      spreadAngle={40}
                      className="inline"
                      images={['images/acc4.svg', 'images/acc5.svg']}
                    >
                      everyone
                    </HoverImages>
                  </span>
                  <span className="text-gray-800"> can use.</span>
                </p>
                <p className="font-inter text-[20px] leading-[28px] text-gray-600">
                  I turn complex, AI-driven products into clear, accessible
                  experiences — WCAG &amp; EAA — built on a research and
                  social-science method.
                </p>
                <p className="mt-3 font-inter text-[16px] leading-[24px] text-gray-500">
                  Mid-level · remote · Spain &amp; Europe · fluent in English
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section
          id="projects"
          className="w-full bg-[#1A202C] px-6 py-0 lg:py-40 sm:px-16 lg:px-[94px]"
        >
          <div className="container max-w-[1360px] flex flex-col justify-between gap-8 px-0">
            <div className="relative md:sticky top-16 md:top-40 right-0 h-[180px] min-w-full z-20">
              <StickyShrinkingHeading className="font-serif text-[64px] font-semibold leading-[58px] text-white">
                Projects
              </StickyShrinkingHeading>
            </div>
            <div className="flex-1 flex flex-col items-end gap-y-[48px]">
              <ProjectDisplayList projectCards={projectCards} />
            </div>
          </div>
        </section>

        {/* How I Work Section */}
        <section className="w-full bg-white px-6 py-20 sm:px-16 lg:px-[94px]">
          <div className="mx-auto max-w-[1360px] mb-6">
            <h2 className="mb-[96px] text-left font-serif text-[64px] font-semibold leading-[58px] text-gray-900">
              How I work
            </h2>
            <HowIWorkDisplayList howIWorkItems={howIWorkItems} />
          </div>
        </section>

        {/* Footer Section - Using existing Footer component, assuming it will be styled or props passed */}
        {/* The Figma design has a dark footer. The existing Footer component might need adjustments */}
        <Footer />
      </div>
    </div>
  );
}
