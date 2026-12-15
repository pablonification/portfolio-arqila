import Image from "@/components/OptimizedImage";
import SectionHeading from "./SectionHeading";
import s from "./About.module.css";

const photos = [
  {
    src: "/me/photo-2014.jpg",
    alt: "Arqila as a kid in 2014, grinning in a selfie",
    caption: "2014. day one.",
    width: 900,
    height: 675,
    position: "50% 40%",
  },
  {
    src: "/me/photo-medals.jpg",
    alt: "Arqila holding four medals in front of the ITB campus",
    caption: "4 medals, 0 sleep",
    width: 506,
    height: 900,
    position: "50% 42%",
  },
  {
    src: "/me/photo-ui.jpg",
    alt: "Arqila pretending to pat the top of the UI tower across the lake",
    caption: "competition day at UI",
    width: 506,
    height: 900,
    position: "78% 72%",
  },
  {
    src: "/me/photo-mirror.jpg",
    alt: "Arqila in a mirror selfie wearing headphones, next to a disco ball",
    caption: "music on, world off",
    width: 675,
    height: 900,
    position: "62% 58%",
  },
];

// The films he gave five stars on Letterboxd.
const films = [
  { src: "/me/films/12-angry-men.jpg", title: "12 Angry Men" },
  { src: "/me/films/inception.jpg", title: "Inception" },
  { src: "/me/films/the-odyssey.jpg", title: "The Odyssey" },
  { src: "/me/films/sentimental-value.jpg", title: "Sentimental Value" },
  { src: "/me/films/jonis-promise.jpg", title: "Joni's Promise" },
  { src: "/me/eternal-sunshine.jpg", title: "Eternal Sunshine of the Spotless Mind" },
];

const STAR = "M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.6 7.7l5.8-.8z";

function Stars({ count }: { count: number }) {
  const full = Math.floor(count);
  const half = count % 1 !== 0;
  return (
    <span className={s.stars} role="img" aria-label={`${count} stars`}>
      {Array.from({ length: full }, (_, index) => (
        <svg key={index} viewBox="0 0 20 20" aria-hidden="true">
          <path d={STAR} />
        </svg>
      ))}
      {half && (
        <svg viewBox="0 0 10 20" aria-hidden="true" className={s.half}>
          <path d={STAR} />
        </svg>
      )}
    </span>
  );
}

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className={s.about}>
      <div className={s.top}>
        <div className={s.words}>
          <div className={s.title}>
            <SectionHeading id="about-heading" aside="(the non-code parts)">
              A bit about me
            </SectionHeading>
          </div>
          <p className={s.lead}>
            I build things people actually use, sign up for too many
            competitions, and always have Kanye or a movie running in the
            background.
          </p>
          <figure className={s.instax}>
            <Image
              src="/me/instax.webp"
              alt="Instax photo of Arqila in a suit, looking down at his phone"
              width={741}
              height={504}
              sizes="260px"
            />
            <figcaption className="font-caveat">
              debugging from my phone. don&apos;t.
            </figcaption>
          </figure>
        </div>

        <ul className={s.photos}>
          {photos.map((photo) => (
            <li key={photo.src} className={s.polaroid}>
              <span className={s.tape} aria-hidden="true" />
              <div className={s.frame}>
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  sizes="(max-width: 639px) 44vw, 240px"
                  style={{ aspectRatio: "auto", objectPosition: photo.position }}
                />
              </div>
              <p className="font-caveat">{photo.caption}</p>
            </li>
          ))}
        </ul>
      </div>

      {/* A strip of 35 mm film holding the films he rated. */}
      <div className={s.reel}>
        <div
          className={s.film}
          tabIndex={0}
          role="group"
          aria-label="Films I gave five stars on Letterboxd"
        >
          <ul className={s.frames}>
            {films.map((film) => (
              <li key={film.src} className={s.cell}>
                <Image
                  src={film.src}
                  alt={`${film.title} poster`}
                  width={400}
                  height={600}
                  sizes="(max-width: 639px) 38vw, (max-width: 1023px) 22vw, 14vw"
                />
                <p className={s.print}>
                  <Stars count={5} />
                  <span className="font-serif">{film.title}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
