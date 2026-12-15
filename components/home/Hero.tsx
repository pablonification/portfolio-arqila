"use client";

import { useState } from "react";
import Image from "@/components/OptimizedImage";
import { useRecord } from "@/components/home/useRecord";
import BoringHero from "./BoringHero";
import BoringSwitch from "./BoringSwitch";
import s from "./Hero.module.css";

const LETTERBOXD = "https://letterboxd.com/meninblacked/";

function Star() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.6 7.7l5.8-.8z" />
    </svg>
  );
}

export default function Hero() {
  const [kid, setKid] = useState(false);
  const { playing, recordRef, toggleMusic } = useRecord();

  return (
    <div id="hola">
      <div className={s.hero} data-mode="fun">
        {/* The striped sheet everything is stuck on. */}
        <div className={s.sheet} aria-hidden="true" />

        {/* The poster lockup: the name, with one line about me tucked beside it. */}
        <div className={s.lockup}>
          <p className={s.blurb}>
            <span className={`font-rubik ${s.kicker}`}>Just a tech nerd</span>{" "}
            <span className={`font-serif ${s.smallPrint}`}>
              who loves problem-solving, optimizing systems, and learning new
              things!
            </span>
          </p>
          <h1 className={`font-rubik ${s.name}`}>
            <span>Arqila</span> <span>Surya</span> <span>Putra</span>
          </h1>
        </div>

        {/* Stickers that only decorate. */}
        <Image
          src="/stickers/reel.webp"
          alt=""
          aria-hidden="true"
          width={940}
          height={933}
          sizes="(max-width: 639px) 60vw, 30vw"
          className={`${s.sticker} ${s.reel}`}
        />
        <Image
          src="/stickers/disco.webp"
          alt=""
          aria-hidden="true"
          width={450}
          height={450}
          sizes="(max-width: 639px) 40vw, 20vw"
          className={`${s.sticker} ${s.disco}`}
        />
        <Image
          src="/stickers/cassette.webp"
          alt=""
          aria-hidden="true"
          width={936}
          height={517}
          sizes="(max-width: 639px) 50vw, 24vw"
          className={`${s.sticker} ${s.cassette}`}
        />

        {/* Him, rising from the bottom edge of the sheet. */}
        <div className={s.window}>
          <div className={s.me} data-kid={kid}>
            <Image
              src="/me/now.webp"
              alt="Arqila laughing, arms wide, taking a selfie"
              width={1738}
              height={1157}
              priority
              sizes="(max-width: 639px) 150vw, (max-width: 1023px) 96vw, 62vw"
              className={s.now}
            />
            <Image
              src="/me/kid.webp"
              alt="Arqila as a kid in 2014, taking the same wide selfie"
              width={1738}
              height={1157}
              sizes="(max-width: 639px) 150vw, (max-width: 1023px) 96vw, 62vw"
              className={s.kid}
            />
          </div>
        </div>

        <div className={s.flip}>
          <span className={`font-caveat ${s.flipNote}`} aria-hidden="true">
            same pose since 2014
          </span>
          <button
            type="button"
            className={s.flipSwitch}
            role="switch"
            aria-checked={kid}
            aria-label="Show me in 2014"
            onClick={() => setKid((value) => !value)}
          >
            <span data-on={kid}>2014</span>
            <span data-on={!kid}>now</span>
          </button>
        </div>

        <div className={s.boring}>
          <span className={`font-caveat ${s.boringNote}`} aria-hidden="true">
            too much?
          </span>
          <BoringSwitch />
        </div>

        <a
          href={LETTERBOXD}
          target="_blank"
          rel="noopener noreferrer"
          className={s.ticket}
          aria-label="Eternal Sunshine of the Spotless Mind, 5 stars. See my Letterboxd"
        >
          <span className={s.ticketPaper}>
            <Image
              src="/me/eternal-sunshine.jpg"
              alt=""
              width={400}
              height={600}
              sizes="120px"
              className={s.poster}
            />
            <span className={s.ticketText}>
              <b>Eternal Sunshine of the Spotless Mind</b>
              <span className={s.stars}>
                <Star />
                <Star />
                <Star />
                <Star />
                <Star />
              </span>
            </span>
            <span className={s.stub}>
              <svg viewBox="0 0 46 20" aria-hidden="true">
                <circle cx="10" cy="10" r="9" fill="#FF8000" />
                <circle cx="36" cy="10" r="9" fill="#40BCF4" />
                <circle cx="23" cy="10" r="9" fill="#00E054" />
              </svg>
            </span>
          </span>
          <span className={`font-caveat ${s.caption}`}>
            5 stars. rewatched anyway.
          </span>
        </a>

        <button
          ref={recordRef}
          type="button"
          className={s.record}
          aria-pressed={playing}
          aria-label={
            playing
              ? "Pause Bittersweet Poetry"
              : "Play Bittersweet Poetry from Graduation by Kanye West"
          }
          onClick={toggleMusic}
        >
          <span className={s.platter}>
            <span className={s.disc} />
            <Image
              src="/me/graduation.jpg"
              alt=""
              width={640}
              height={640}
              sizes="160px"
              className={s.sleeve}
            />
          </span>
          <span className={`font-caveat ${s.caption}`}>
            {playing ? "now playing. tap to stop." : "Graduation, on repeat"}
          </span>
        </button>
      </div>
      <BoringHero />
    </div>
  );
}
