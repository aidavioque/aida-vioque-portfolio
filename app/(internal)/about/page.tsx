/* eslint-disable @next/next/no-img-element */

import Image from 'next/image';
import Block from '@/components/block';

function About() {
  return (
    <div className="container grid py-36">
      <div className="grid-cols-12 space-y-6">
        <Block
          TitleTag="h2"
          animate
          title="A few words about me"
          text={
            <>
              Hi, I’m Aida Aranguren, a product designer who starts{' '}
              <span className="font-bold">upstream</span> — with the problem and
              the research, before the screens.
              <br /> I came into design from the social sciences, so I design how
              a system <span className="font-bold">behaves</span>, not just how
              it looks.
            </>
          }
        />
        <Image
          src="/images/arrow-down.svg"
          alt="Continue reading"
          className="mb-8 animate-bounce"
          width={17}
          height={17}
        />
        <div className="flex flex-col items-center lg:flex-row gap-6 lg:items-end justify-end">
          <Image src="/images/about-a.png" alt="" width={296} height={394} />
          <Image src="/images/about-b.png" alt="" width={296} height={394} />
          <Image src="/images/about-c.png" alt="" width={296} height={394} />
        </div>
        <div className="flex flex-col items-center gap-6 lg:flex-row lg:items-end justify-end lg:max-w-[70%] lg:ml-auto">
          <Image src="/images/about-d.png" alt="" width={591} height={394} />
          <Image src="/images/about-e.png" alt="" width={296} height={394} />
          <Image src="/images/about-f.png" alt="" width={296} height={394} />
        </div>
        <div className="space-y-8 lg:space-y-[600px] pt-2 lg:pt-[90px]">
          <Block
            TitleTag="h2"
            title="From complexity to clarity"
            textClassName="flex-col lg:flex-row lg:min-w-full justify-between"
            titleClassName="text-3xl lg:text-4xl lg:min-w-[400px]"
            text1ClassName="text-lg lg:max-w-[550px]"
            animate
            text={
              <p>
                I make complex and AI-driven products understandable and
                trustworthy. Tangled systems, unclear data, an AI that isn’t
                always right — I turn those into something people can actually
                use.
              </p>
            }
          />
          <Block
            TitleTag="h2"
            title="Designing how AI behaves"
            textClassName="flex-col lg:flex-row lg:min-w-full justify-between"
            titleClassName="text-3xl lg:text-4xl g:min-w-[400px]"
            text1ClassName="text-lg lg:max-w-[550px]"
            animate
            text={
              <p>
                My background in psychology and behaviour is the method, not the
                decoration. I use it to design how an AI explains itself, shows
                its uncertainty, and knows when to hand over to a person.
              </p>
            }
          />
          <Block
            TitleTag="h2"
            title="Accessible by default"
            textClassName="flex-col lg:flex-row lg:min-w-full justify-between"
            titleClassName="text-3xl lg:text-4xl lg:min-w-[400px]"
            text1ClassName="text-lg lg:max-w-[550px]"
            animate
            text={
              <>
                I design{' '}
                <span className="font-bold">accessible from the start</span> —
                WCAG 2.2 and the European Accessibility Act — because a product
                that leaves people out isn’t finished. In Europe right now,
                that’s not optional.
              </>
            }
          />
          <Block
            TitleTag="h2"
            title="What I’m looking for"
            textClassName="flex-col lg:flex-row lg:min-w-full justify-between"
            titleClassName="text-3xl lg:text-4xl lg:min-w-[400px]"
            text1ClassName="text-lg lg:max-w-[550px]"
            animate
            text={
              <p>
                A <span className="font-bold">mid-level</span> role in a mature
                product team — <span className="font-bold">remote</span>, Spain
                or Europe — that explores, ships, and leaves room to grow and
                bring ideas. I work fluently in English. Off-screen, I think
                nature is the best design teacher.
              </p>
            }
          />
        </div>
      </div>
    </div>
  );
}

export default About;
