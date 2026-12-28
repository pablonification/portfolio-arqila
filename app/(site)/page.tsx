"use client";
import { otherWorks } from "@/lib/other-works";
import Image from "@/components/OptimizedImage";
import Link from "next/link";
import { DeferredLanyard, DeferredTechStack } from "@/components/DeferredHomeContent";
import KeepDesign from "@/components/KeepDesign";
import SpotiBar from "@/components/SpotiBar";
import { About, Hero, Works } from "@/components/home";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export default function Page() {

  // Scroll animation hooks for each section
  const experienceAnimation = useScrollAnimation<HTMLElement>({
    threshold: 0.2,
  });
  const spotiAnimation = useScrollAnimation<HTMLDivElement>({ threshold: 0.3 });
  const lanyardAnimation = useScrollAnimation<HTMLDivElement>({
    threshold: 0.3,
  });

  // Individual card animations

  return (
    <>
      <KeepDesign design="old" />
      <Hero />

      <Works />

      <section
        id="other-works"
        aria-labelledby="other-works-heading"
        className="max-w-full mx-2 px-2 sm:mx-8 sm:px-6 md:mx-16 lg:mx-24 lg:px-8 mb-16"
      >
        <div className="paper-card p-6 font-inter tracking-tight md:p-10">
          <h2 id="other-works-heading" className="section-title mb-6 text-2xl font-semibold tracking-tighter sm:text-3xl">
            Other works...
          </h2>
          <div className="divide-y divide-gray-200">
            {otherWorks.map((work) => (
              <article key={work.name} className="py-5 first:pt-0 last:pb-0">
                <div className="mb-2 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-lg font-semibold">
                    <Link
                      href={work.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${work.name} GitHub repository`}
                      className="inline-flex items-center gap-1 underline decoration-gray-300 underline-offset-4 hover:decoration-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
                    >
                      {work.name}
                      <svg
                        className="h-3.5 w-3.5 shrink-0"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M7 17L17 7M7 7h10v10" />
                      </svg>
                    </Link>
                  </h3>
                  <p className="font-serif text-base text-gray-600 sm:text-lg">{work.period}</p>
                </div>
                <ul className="list-disc pl-5 text-sm leading-relaxed text-gray-700 sm:text-base">
                  <li>{work.point}</li>
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Boring mode leaves this out. */}
      <div data-mode="fun">
        <About />
      </div>

      <section
        ref={experienceAnimation.elementRef}
        id="experience"
        className={`max-w-full mx-2 px-2 sm:mx-8 sm:px-6 md:mx-16 lg:mx-24 lg:px-8 mb-16 transition-all duration-1000 ease-out ${
          experienceAnimation.isVisible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-8"
        }`}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
          <div className="paper-card relative flex flex-col p-6 md:p-8">
            <h2
              className="section-title font-medium mb-4 md:mb-6 tracking-tighter"
              style={{ fontSize: "clamp(1.6rem, 2vw, 1.875rem)" }}
            >
              Experience
            </h2>
            <p
              className="max-w-2xl font-medium text-gray-600 mb-6 tracking-tighter relative z-10"
              style={{ fontSize: "clamp(1.05rem, 1.3vw, 1.4rem)" }}
            >
              Bringing ideas to life through technology, I've worked across
              different roles, from leading event tech operations to developing
              platforms that enhance user experiences. Whether it's building
              scalable systems, optimizing performance, or crafting seamless UI,
              I love turning challenges into functional solutions.
            </p>
            <div className="relative z-10 flex items-center justify-center gap-5 sm:gap-6">
              <div className="h-[clamp(43px,2.99vw,57px)] w-[clamp(43px,2.99vw,57px)] shrink-0">
                <Image sizes="144px"
                  src="/xtremax-logo.png"
                  alt="Xtremax logo"
                  width={85}
                  height={80}
                  quality={90}
                  className="h-full w-full object-contain p-[8%]"
                />
              </div>
              <div className="relative h-[clamp(43px,2.99vw,57px)] w-[clamp(43px,2.99vw,57px)] shrink-0 overflow-hidden">
                <Image sizes="144px"
                  src="/ganesa-space-logo-transparent.png"
                  alt="Ganesa Space logo"
                  width={500}
                  height={500}
                  quality={80}
                  className="absolute left-1/2 top-[54%] h-[157%] w-[157%] max-w-none -translate-x-1/2 -translate-y-1/2 object-contain"
                />
              </div>
              <div className="h-[clamp(43px,2.99vw,57px)] w-[clamp(43px,2.99vw,57px)] shrink-0 overflow-hidden rounded-lg">
                <Image sizes="144px"
                  src="/pakuwon-logo.png"
                  alt="Pakuwon Group logo"
                  width={201}
                  height={197}
                  quality={80}
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="relative h-[clamp(43px,2.99vw,57px)] w-[clamp(43px,2.99vw,57px)] shrink-0 overflow-hidden rounded-lg">
                <Image sizes="144px"
                  src="/containder-symbol-source.png"
                  alt="Containder Indonesia logo"
                  width={1772}
                  height={1772}
                  quality={80}
                  className="absolute -left-[66.6%] -top-[42.5%] h-[233.2%] w-[233.2%] max-w-none"
                />
              </div>
            </div>
            <div className="mt-auto pt-6 relative z-10">
              <Link
                href="/portfolio.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-black hover:bg-gray-800 text-white px-6 py-3 rounded-full font-medium transition-all duration-300 hover:shadow-lg font-inter tracking-tighter shadow-[0_6px_12px_-3px_rgba(0,0,0,0.3),inset_0_2px_0_rgba(255,255,255,0.2),inset_0_-1px_0_rgba(0,0,0,0.2)] hover:shadow-[0_8px_16px_-4px_rgba(0,0,0,0.4),inset_0_2px_0_rgba(255,255,255,0.3),inset_0_-1px_0_rgba(0,0,0,0.3)] hover:-translate-y-1 relative overflow-hidden group cursor-pointer flex justify-center items-center text-center"
              >
                {/* Button inner glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/20 rounded-full pointer-events-none"></div>
                {/* Button top highlight */}
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-white/30 to-transparent rounded-t-full"></div>
                <span className="relative z-10 flex items-center gap-2">
                  View Resume
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 3h6v6m0-6L10 14M9 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-4"
                    />
                  </svg>
                </span>
              </Link>
            </div>
          </div>
          <DeferredTechStack />
        </div>
      </section>

      {/* Spotify */}
      <div
        ref={spotiAnimation.elementRef}
        className={`transition-all duration-1000 ease-out ${
          spotiAnimation.isVisible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-8"
        }`}
      >
        <SpotiBar />
      </div>

      <div
        ref={lanyardAnimation.elementRef}
        id="connect"
        className={`transition-all duration-1000 ease-out ${
          lanyardAnimation.isVisible
            ? "opacity-100 sm:translate-y-0 translate-y-16"
            : "opacity-0 sm:translate-y-8 translate-y-24"
        }`}
      >
        <DeferredLanyard />
      </div>
    </>
  );
}
