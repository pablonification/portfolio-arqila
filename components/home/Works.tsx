import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import Image from "@/components/OptimizedImage";
import { ganesaSpaceMockups } from "@/lib/ganesa-space-mockups";
import { projectThemes, type ProjectSlug } from "@/lib/project-themes";
import s from "./Works.module.css";

// One card per project. Hovering it washes the card in that project's own
// colours, the same ones its page uses.
function WorkCard({
  slug,
  title,
  description,
  icon,
  children,
}: {
  slug: ProjectSlug;
  title: string;
  description: string;
  icon: ReactNode;
  children: ReactNode;
}) {
  const theme = projectThemes[slug];
  return (
    <Link
      href={`/works/${slug}`}
      className={`group paper-card ${s.card}`}
      style={
        {
          "--tint-a": theme.bg[0],
          "--tint-b": theme.bg[1],
          "--accent": theme.accent,
        } as CSSProperties
      }
    >
      <span className={s.tint} aria-hidden="true" />
      <div className={s.inner}>
        <div className={s.head}>
          <span className={s.icon}>{icon}</span>
          <h3 className={s.title}>{title}</h3>
          <span className={s.arrow} aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
              <path d="M7 17L17 7M17 7H8M17 7V16" />
            </svg>
          </span>
        </div>
        <p className={s.description}>{description}</p>
        {children}
      </div>
    </Link>
  );
}

export default function Works() {
  return (
    <section id="works" className={s.works}>
      <h2 className={s.heading}>Things i made...</h2>
      <p className={`font-caveat ${s.aside}`}>(and they actually work!)</p>

      <div className={s.list}>
        <WorkCard
          slug="ganesa-space"
          title="Ganesa Space"
          description="A community platform for ITB students, bringing together anonymous posts, AnonChat matchmaking, token wallets and rewards, and DelVote community moderation."
          icon={
            <>
              <Image sizes="72px"
                src="/ganesa-space-logo-transparent.png"
                alt="Ganesa Space icon"
                width={96}
                height={96}
                quality={80}
                className="brightness-0"
                style={{
                  width: "clamp(2rem, 2.5vw, 3rem)",
                  height: "clamp(2rem, 2.5vw, 3rem)",
                }}
              />
            </>
          }
        >
          <div className="flex flex-col md:flex-row gap-6 mt-2 -mb-16 sm:-mb-24 justify-center items-start">
            <div
              className="relative w-full md:w-1/2 aspect-[4/3]
                        transform
                        translate-x-0
                        rotate-0
                        transition-all
                        duration-300
                        group-hover:-translate-y-2
                        group-hover:-rotate-3"
            >
              <Image sizes="(max-width: 767px) 88vw, (max-width: 1280px) 40vw, 640px"
                src="/ganesa-space-partnership.png"
                alt="Ganesa Space partnership website on desktop"
                width={1448}
                height={1086}
                quality={80}
                priority
                style={{ clipPath: ganesaSpaceMockups.desktop }}
                className="w-full h-auto object-contain"
              />
            </div>
            <div
              className="hidden md:block
                        relative
                        w-full
                        md:w-1/2
                        aspect-[4/3]
                        transform
                        translate-y-16
                        rotate-0
                        transition-all
                        duration-300
                        group-hover:translate-y-14
                        group-hover:rotate-2"
            >
              <Image sizes="(max-width: 767px) 88vw, (max-width: 1280px) 40vw, 640px"
                src="/ganesa-space-dashboard.png"
                alt="Ganesa Space mobile dashboard with menfess, AnonChat, and token wallet"
                width={1527}
                height={1030}
                quality={80}
                style={{ clipPath: ganesaSpaceMockups.mobile }}
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </WorkCard>

        <WorkCard
          slug="taleka"
          title="Taleka"
          description="A mobile platform for preserving Semai through elder voice recordings, community stories, and AI-guided language learning"
          icon={
            <>
              <div
                className="relative shrink-0 overflow-hidden"
                style={{
                  width: "clamp(2rem, 2.5vw, 3rem)",
                  height: "clamp(2rem, 2.5vw, 3rem)",
                }}
              >
                <svg className="absolute h-0 w-0" aria-hidden="true">
                  <defs>
                    <filter id="taleka-logo-monochrome" colorInterpolationFilters="sRGB">
                      <feColorMatrix
                        type="matrix"
                        values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -0.2126 -0.7152 -0.0722 0 1"
                      />
                      <feComponentTransfer>
                        <feFuncA type="linear" slope="4" intercept="-0.3" />
                      </feComponentTransfer>
                    </filter>
                  </defs>
                </svg>
                <Image sizes="72px"
                  src="/taleka-logo.png"
                  alt="Taleka icon"
                  width={1024}
                  height={1024}
                  quality={80}
                  className="absolute left-1/2 top-1/2 h-[150%] w-[150%] max-w-none -translate-x-1/2 -translate-y-1/2 object-contain"
                  style={{ filter: "url(#taleka-logo-monochrome)" }}
                />
              </div>
            </>
          }
        >
          <div className="flex flex-col md:flex-row gap-4 mt-2 -mb-16 sm:-mb-24 justify-center items-center">
            <div className="relative w-full md:w-[calc(50%-0.5rem)] shrink-0 transform translate-x-0 rotate-0 transition-all duration-300 group-hover:-translate-y-2 group-hover:-rotate-3">
              <Image sizes="(max-width: 767px) 88vw, (max-width: 1280px) 40vw, 640px"
                src="/taleka-card1.png"
                alt="Taleka welcome screen on a handheld phone"
                width={1254}
                height={1254}
                quality={80}
                className="rounded-lg w-full object-cover translate-x-0 md:translate-x-2 translate-y-10 scale-90"
                style={{
                  aspectRatio: "4 / 3",
                  height: "auto",
                  objectPosition: "center top",
                  borderRadius: "1.5rem",
                  outline: "4px solid white",
                  rotate: "-3deg",
                }}
              />
            </div>
            <div className="hidden md:block relative w-full md:w-[calc(50%-0.5rem)] shrink-0 transform translate-y-4 rotate-0 transition-all duration-300 group-hover:translate-y-8 group-hover:rotate-2">
              <Image sizes="(max-width: 767px) 88vw, (max-width: 1280px) 40vw, 640px"
                src="/taleka-card2.png"
                alt="Taleka community stories and reading dashboard"
                width={1254}
                height={1254}
                quality={80}
                className="rounded-lg w-full object-cover translate-y-16 scale-95 md:-translate-x-2"
                style={{
                  aspectRatio: "4 / 3",
                  height: "auto",
                  objectPosition: "center top",
                  borderRadius: "1.5rem",
                  outline: "4px solid white",
                  rotate: "3deg",
                }}
              />
            </div>
          </div>
        </WorkCard>

        <WorkCard
          slug="gep2025"
          title="Ganesha Exhibition Programme 2025"
          description="A digital front door to LFM ITB's annual exhibition, celebrating creativity and storytelling."
          icon={
            <>
              <Image sizes="72px"
                src="/ludic-black.svg"
                alt="GEP 2025 icon"
                width={96}
                height={96}
                quality={80}
                style={{
                  width: "clamp(2rem, 2.5vw, 3rem)",
                  height: "clamp(2rem, 2.5vw, 3rem)",
                }}
              />
            </>
          }
        >
          <div className="flex flex-col md:flex-row gap-4 mt-2 -mb-16 sm:-mb-24 justify-center items-center">
            <div
              className="relative w-full md:w-1/2
                        transform
                        translate-x-0
                        rotate-0
                        transition-all
                        duration-300
                        group-hover:translate-y-4
                        group-hover:-rotate-3"
            >
              <Image sizes="(max-width: 767px) 88vw, (max-width: 1280px) 40vw, 640px"
                src="/ludic_pic1.webp"
                alt="Ludic Interface 1"
                width={1200}
                height={900}
                quality={80}
                className="rounded-lg w-full object-cover scale-90"
              />
            </div>
            <div
              className="hidden md:block
                        relative
                        w-full
                        md:w-1/2
                        transform
                        -translate-x-8
                        translate-y-6
                        rotate-0
                        transition-all
                        duration-300
                        group-hover:translate-y-8
                        group-hover:rotate-2"
            >
              <Image sizes="(max-width: 767px) 88vw, (max-width: 1280px) 40vw, 640px"
                src="/ludic_pic4.webp"
                alt="Ludic Interface 2"
                width={1600}
                height={1200}
                quality={80}
                className="rounded-lg w-full object-cover scale-110"
              />
            </div>
          </div>
        </WorkCard>

        <WorkCard
          slug="8ehradioitb"
          title="8EH Radio ITB"
          description="Modern radio streaming and content platform for ITB students"
          icon={
            <>
              <Image sizes="72px"
                src="/8eh.webp"
                alt="8EH Radio ITB icon"
                width={96}
                height={96}
                quality={80}
                style={{
                  width: "clamp(2rem, 2.5vw, 3rem)",
                  height: "clamp(2rem, 2.5vw, 3rem)",
                }}
              />
            </>
          }
        >
          <div className="flex flex-col md:flex-row gap-4 mt-2 -mb-16 sm:-mb-24 justify-center items-center">
            <div className="relative w-full md:w-1/2 transform translate-x-0 rotate-0 transition-all duration-300 group-hover:-translate-y-2 group-hover:-rotate-3">
              <Image sizes="(max-width: 767px) 88vw, (max-width: 1280px) 40vw, 640px"
                src="/8eh-card1.webp"
                alt="8EH Interface 1"
                width={3840}
                height={2880}
                quality={80}
                className="rounded-lg w-full object-cover translate-x-0 md:-translate-x-2 translate-y-10"
              />
            </div>
            <div className="hidden md:block relative w-full md:w-1/2 transform translate-y-4 rotate-0 transition-all duration-300 group-hover:translate-y-8 group-hover:rotate-2">
              <Image sizes="(max-width: 767px) 88vw, (max-width: 1280px) 40vw, 640px"
                src="/8eh-card2.webp"
                alt="8EH Interface 2"
                width={2400}
                height={1800}
                quality={80}
                className="rounded-lg w-full object-cover scale-110 -translate-x-5 translate-y-7"
              />
            </div>
          </div>
        </WorkCard>

        <WorkCard
          slug="meddocs-wjc"
          title="Meddocs West Java Chapter"
          description="All-in-one operational platform for motorcycle communities"
          icon={
            <>
              <Image sizes="72px"
                src="/meddocs.webp"
                alt="Meddocs icon"
                width={96}
                height={96}
                quality={80}
                style={{
                  width: "clamp(2rem, 2.5vw, 3rem)",
                  height: "clamp(2rem, 2.5vw, 3rem)",
                }}
              />
            </>
          }
        >
          <div className="flex flex-col md:flex-row gap-4 mt-2 -mb-16 sm:-mb-24 justify-center items-center">
            <div className="relative w-full md:w-1/2 transform translate-x-0 rotate-0 transition-all duration-300 group-hover:-translate-y-2 group-hover:-rotate-3">
              <Image sizes="(max-width: 767px) 88vw, (max-width: 1280px) 40vw, 640px"
                src="/wjc-card1.webp"
                alt="Meddocs Interface 1"
                width={3840}
                height={2880}
                quality={80}
                className="rounded-lg w-full object-cover translate-x-0 md:translate-x-5 translate-y-10"
              />
            </div>
            <div className="hidden md:block relative w-full md:w-1/2 transform translate-y-4 rotate-0 transition-all duration-300 group-hover:translate-y-8 group-hover:rotate-2">
              <Image sizes="(max-width: 767px) 88vw, (max-width: 1280px) 40vw, 640px"
                src="/wjc-card2.webp"
                alt="Meddocs Interface 2"
                width={3840}
                height={2880}
                quality={80}
                className="rounded-lg w-full object-cover translate-x-0 md:-translate-x-10 scale-105"
              />
            </div>
          </div>
        </WorkCard>

        <WorkCard
          slug="spakbor-hills"
          title="Spakbor Hills"
          description="A farming life simulation game inspired by Stardew Valley built with Java"
          icon={
            <>
              <Image sizes="72px"
                src="/spakbor.webp"
                alt="Spakbor Hills icon"
                width={96}
                height={96}
                quality={80}
                style={{
                  width: "clamp(2rem, 2.5vw, 3rem)",
                  height: "clamp(2rem, 2.5vw, 3rem)",
                }}
              />
            </>
          }
        >
          <div className="flex flex-col md:flex-row gap-4 mt-2 -mb-16 sm:-mb-24 justify-center items-center">
            <div className="relative w-full md:w-1/2 transform translate-x-0 rotate-0 transition-all duration-300 group-hover:-translate-y-2 group-hover:-rotate-3">
              <Image sizes="(max-width: 767px) 88vw, (max-width: 1280px) 40vw, 640px"
                src="/spakbor-card1.webp"
                alt="Spakbor Hills Interface 1"
                width={3840}
                height={2880}
                quality={80}
                className="rounded-lg w-full object-cover translate-x-0 md:translate-x-5 translate-y-10"
              />
            </div>
            <div className="hidden md:block relative w-full md:w-1/2 transform translate-y-4 rotate-0 transition-all duration-300 group-hover:translate-y-8 group-hover:rotate-2">
              <Image sizes="(max-width: 767px) 88vw, (max-width: 1280px) 40vw, 640px"
                src="/spakbor-card2.webp"
                alt="Spakbor Hills Interface 2"
                width={3840}
                height={2880}
                quality={80}
                className="rounded-lg w-full object-cover translate-y-16 scale-105 -translate-x-5"
              />
            </div>
          </div>
        </WorkCard>
      </div>
    </section>
  );
}
