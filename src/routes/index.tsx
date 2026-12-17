import { createFileRoute } from "@tanstack/react-router";
import { CalendarPlus, ChevronsDown, Clock, MapPin, Pause, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

import bgm from "@/assets/Anbil Avan Bgm.mp3";
import exterior from "@/assets/church-exterior.webp";
import miraclesChurch from "@/assets/miracles-church.jpg";
import interior from "@/assets/church-interior.webp";
import hall from "@/assets/reception-hall.webp";
import couple from "@/assets/couple-portrait.webp";
import bouquet from "@/assets/rose-bouquet.webp";
import rings from "@/assets/wedding-rings-clean.webp";
import { OpenedContext, Reveal } from "@/components/Reveal";
import { ScratchCard } from "@/components/ScratchCard";
import { timeLeft, type TimeLeft } from "@/lib/countdown";
import { cn } from "@/lib/utils";

const TITLE = "Steffy & Jose Praveen — Wedding Invitation";
const DESCRIPTION =
  "Mr. A. Kaspar & Mrs. C. Leela invite you to the wedding of K. Steffy Grafh and B. Jose Praveen on Friday, 1 January 2027, 10.30 am at Our Lady of Miracles Church, Annai Nager.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const WEDDING = new Date("2027-01-01T10:30:00+05:30");
const CHURCH = "Our Lady of Miracles Church, Annai Nager";
const HALL = "Annai Community Hall, Annai Nager";

const mapsUrl = (place: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`;

const CALENDAR_URL =
  "https://calendar.google.com/calendar/render?action=TEMPLATE" +
  `&text=${encodeURIComponent("Wedding of Steffy Grafh & Jose Praveen")}` +
  "&dates=20270101T050000Z/20270101T090000Z" +
  `&location=${encodeURIComponent(CHURCH)}` +
  `&details=${encodeURIComponent(`Wedding at 10.30 am, followed by reception at ${HALL}.`)}`;

/** How long each step of the opening plays before the next: 1 walk to the door, 2 down the aisle, 3 envelope. */
const STEP_MS: Record<number, number> = { 1: 2600, 2: 2000, 3: 3500 };
const OPEN = 4;

// left %, seconds to fall, start offset in seconds, size in px
const PETALS: [number, number, number, number][] = [
  [4, 13, 0, 14],
  [14, 17, -6, 10],
  [26, 12, -3, 16],
  [38, 19, -11, 11],
  [49, 14, -8, 13],
  [60, 18, -2, 10],
  [70, 12, -9, 15],
  [80, 16, -5, 12],
  [89, 20, -13, 10],
  [95, 14, -7, 14],
];

function Petals() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden motion-reduce:hidden"
    >
      {PETALS.map(([left, seconds, delay, size]) => (
        <span
          key={left}
          className="absolute top-0 animate-petal rounded-[80%_0_80%_0] bg-primary/75"
          style={{
            left: `${left}%`,
            width: size,
            height: size,
            animationDuration: `${seconds}s`,
            animationDelay: `${delay}s`,
          }}
        />
      ))}
    </div>
  );
}

function Flourish() {
  return (
    <svg viewBox="0 0 160 20" className="mx-auto h-5 w-36 text-gold" aria-hidden="true">
      <path
        d="M4 10c10-9 20-9 28 0s18 9 26 0 14-9 22 0 14 9 22 0 18-9 26 0 18 9 28 0"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="80" cy="10" r="2.2" fill="currentColor" />
    </svg>
  );
}

function CrossMark() {
  return (
    <svg viewBox="0 0 24 32" className="mx-auto h-9 w-7 text-gold" aria-hidden="true">
      <path d="M12 2v28M4 10h16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function Countdown() {
  const [left, setLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    const tick = () => setLeft(timeLeft(WEDDING, new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const units: [string, number | undefined][] = [
    ["Days", left?.days],
    ["Hours", left?.hours],
    ["Minutes", left?.minutes],
    ["Seconds", left?.seconds],
  ];

  return (
    <div className="grid grid-cols-4 gap-1" role="timer" aria-label="Time left until the wedding">
      {units.map(([label, value]) => (
        <div key={label}>
          <div className="relative mx-auto aspect-square w-full max-w-20">
            <svg viewBox="0 0 100 92" className="absolute inset-0 size-full" aria-hidden="true">
              <path
                d="M50 88C20 64 4 48 4 28 4 14 15 4 28 4c9 0 17 5 22 13C55 9 63 4 72 4c13 0 24 10 24 24 0 20-16 36-46 60Z"
                className="fill-primary/10 stroke-gold"
                strokeWidth="2.5"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center pb-2 text-2xl font-semibold lining-nums tabular-nums text-primary">
              {value === undefined ? "--" : String(value).padStart(2, "0")}
            </div>
          </div>
          <div className="mt-1 text-[0.65rem] uppercase tracking-[0.18em] text-muted-foreground">
            {label}
          </div>
        </div>
      ))}
    </div>
  );
}

function PillLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="mt-5 inline-flex animate-shimmer items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold uppercase tracking-[0.15em] text-primary-foreground shadow-md transition-transform btn-shimmer hover:scale-105 motion-reduce:animate-none"
    >
      {children}
    </a>
  );
}

function Card({ children }: { children: ReactNode }) {
  return (
    <section className="relative overflow-hidden rounded-[2.25rem] bg-paper px-6 py-12 text-center shadow-2xl ring-1 ring-gold/70">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2 rounded-[1.8rem] border border-gold/60"
      />
      {children}
    </section>
  );
}

function ArchPhoto({ src, alt }: { src: string; alt: string }) {
  return (
    <img
      src={src}
      alt={alt}
      width={448}
      height={560}
      loading="lazy"
      className="mx-auto aspect-[4/5] w-56 rounded-t-full object-cover ring-2 ring-gold/80 ring-offset-4 ring-offset-paper"
    />
  );
}

function Envelope() {
  return (
    <div className="relative h-52 w-80 max-w-[85vw] animate-env-rise perspective-[900px]">
      <div className="absolute inset-0 rounded-md bg-foreground shadow-2xl" />
      <div className="absolute inset-x-3 bottom-2 top-2 z-2 flex animate-card-out flex-col items-center justify-start rounded-sm bg-paper pt-4 ring-1 ring-gold/70">
        <p className="text-[0.6rem] uppercase tracking-[0.3em] text-muted-foreground">
          Wedding Invitation
        </p>
        <p className="mt-1 font-script text-3xl text-primary">Steffy &amp; Praveen</p>
        <div className="mt-2 flex flex-col items-center gap-0.5 font-bold leading-none tracking-[0.25em] text-foreground">
          <span className="text-2xl">01</span>
          <span className="text-lg">JAN</span>
          <span className="text-lg">2027</span>
        </div>
      </div>
      <div className="absolute inset-0 z-3 rounded-md bg-primary [clip-path:polygon(0_0,50%_58%,100%_0,100%_100%,0_100%)]" />
      <div className="absolute inset-x-0 top-0 z-4 h-[62%] origin-top animate-flap-open bg-[color-mix(in_oklab,var(--primary)_82%,var(--gold))] [clip-path:polygon(0_0,100%_0,50%_100%)]" />
      <div className="absolute left-1/2 top-[60%] z-5 flex size-14 -translate-x-1/2 -translate-y-1/2 animate-seal-off items-center justify-center rounded-full bg-gold font-script text-xl text-foreground shadow-lg ring-2 ring-gold/50">
        S&amp;J
      </div>
    </div>
  );
}

function Intro({ stage, onOpen, onSkip }: { stage: number; onOpen: () => void; onSkip: () => void }) {
  const done = stage >= OPEN;
  return (
    <div
      aria-hidden={done}
      className={cn(
        "fixed inset-0 z-50 overflow-hidden bg-background transition-opacity duration-1000 motion-reduce:transition-none",
        done && "pointer-events-none invisible opacity-0",
      )}
    >
      <img
        src={interior}
        alt=""
        width={1008}
        height={1792}
        className="absolute inset-0 size-full object-cover object-center"
        style={{
          transform: stage >= 2 ? "scale(1.2)" : "scale(1)",
          transition: "transform 6s ease-out",
        }}
      />
      <img
        src={exterior}
        alt=""
        width={1008}
        height={1792}
        className="absolute inset-0 size-full origin-[50%_62%] object-cover object-center"
        style={{
          transform: stage >= 1 ? "scale(4.5)" : "scale(1)",
          opacity: stage >= 2 ? 0 : 1,
          transition: "transform 2.6s cubic-bezier(0.6, 0, 0.9, 0.6), opacity 0.9s ease",
        }}
      />

      <div
        className={cn(
          "absolute inset-0 flex flex-col items-center overflow-y-auto bg-paper text-center transition-opacity duration-700",
          stage >= 1 && "pointer-events-none opacity-0",
        )}
      >
        <img
          src={couple}
          alt="Steffy Grafh and Jose Praveen"
          width={1209}
          height={1301}
          fetchPriority="high"
          className="max-h-[56vh] w-full max-w-md shrink-0 object-cover object-top [mask-image:linear-gradient(to_bottom,black_78%,transparent)]"
        />
        <div className="-mt-1 flex grow flex-col items-center justify-between px-6 pb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">
              A new chapter begins
            </p>
            <p className="mt-3 font-script text-5xl leading-tight text-primary">Steffy Grafh</p>
            <p className="font-script text-3xl leading-none text-gold">&amp;</p>
            <p className="font-script text-5xl leading-tight text-primary">Jose Praveen</p>
            <p className="mt-2 text-lg tracking-[0.3em] text-foreground">01 . 01 . 2027</p>
          </div>
          <button
            type="button"
            onClick={onOpen}
            tabIndex={stage >= 1 ? -1 : 0}
            className="mt-5 inline-flex animate-shimmer items-center rounded-full px-8 py-3 text-sm font-semibold uppercase tracking-[0.25em] text-primary-foreground shadow-lg transition-transform btn-shimmer hover:scale-105 motion-reduce:animate-none"
          >
            Open Invitation
          </button>
        </div>
      </div>

      {stage === 3 && (
        <div className="absolute inset-0 flex items-center justify-center pt-24">
          <Envelope />
        </div>
      )}

      {stage >= 1 && !done && (
        <button
          type="button"
          onClick={onSkip}
          className="absolute right-4 top-4 rounded-full bg-foreground/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground"
        >
          Skip
        </button>
      )}
    </div>
  );
}

function Index() {
  const [stage, setStage] = useState(0);
  const [autoScroll, setAutoScroll] = useState(false);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const opened = stage >= OPEN;

  useEffect(() => {
    const ms = STEP_MS[stage];
    if (ms === undefined) return;
    const id = window.setTimeout(() => setStage((s) => s + 1), ms);
    return () => window.clearTimeout(id);
  }, [stage]);

  useEffect(() => {
    document.body.style.overflow = opened ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [opened]);

  useEffect(() => {
    if (!autoScroll) return;
    let last = performance.now();
    let pos = window.scrollY;
    let raf = 0;
    const step = (now: number) => {
      pos += (now - last) * 0.05;
      last = now;
      window.scrollTo(0, pos);
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        setAutoScroll(false);
        return;
      }
      raf = window.requestAnimationFrame(step);
    };
    raf = window.requestAnimationFrame(step);
    const stop = () => setAutoScroll(false);
    window.addEventListener("wheel", stop, { passive: true });
    window.addEventListener("touchstart", stop, { passive: true });
    window.addEventListener("keydown", stop);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchstart", stop);
      window.removeEventListener("keydown", stop);
    };
  }, [autoScroll]);

  const open = () => {
    const audio = audioRef.current;
    if (audio) {
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => {});
    }
    setStage(window.matchMedia("(prefers-reduced-motion: reduce)").matches ? OPEN : 1);
  };

  const toggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => {});
    }
  };

  return (
    <OpenedContext.Provider value={opened}>
      <audio ref={audioRef} src={bgm} loop preload="auto" />
      <Intro stage={stage} onOpen={open} onSkip={() => setStage(OPEN)} />

      <div aria-hidden="true" className="fixed inset-0 -z-10">
        <img
          src={interior}
          alt=""
          width={1008}
          height={1792}
          className="size-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-foreground/30" />
      </div>

      {opened && <Petals />}

      <main className="relative mx-auto flex min-h-screen max-w-md flex-col gap-8 px-3 py-10">
        <Card>
          <Reveal className="relative">
            <CrossMark />
            <div className="mx-auto w-24 bg-paper">
              <div
                role="img"
                aria-label="Wedding rings"
                className="h-16 w-24 mix-blend-multiply"
                style={{
                  backgroundImage: `url(${rings})`,
                  backgroundSize: "250%",
                  backgroundPosition: "50% 45%",
                }}
              />
            </div>
            <p className="mx-auto mt-3 max-w-[15rem] text-base italic leading-snug text-muted-foreground">
              This is the Lord&rsquo;s doing; it is marvellous in our eyes
              <span className="block not-italic">(Psalm 118 : 23)</span>
            </p>
            <h1 className="mt-6 whitespace-nowrap font-script text-[2.6rem] text-foreground">
              Wedding Invitation
            </h1>
            <div className="mt-3">
              <Flourish />
            </div>
          </Reveal>

          <Reveal className="relative mt-8" delay={200}>
            <p className="whitespace-nowrap text-[clamp(0.85rem,3.6vw,1.125rem)] font-medium uppercase tracking-wide">
              Mr. A. Kaspar &amp; Mrs. C. Leela
            </p>
            <p className="mt-2 text-lg text-muted-foreground">
              Cordially invite you to the wedding of their lovely daughter
            </p>
          </Reveal>

          <Reveal className="relative mt-8" delay={350}>
            <h2 className="whitespace-nowrap font-script text-[2.9rem] leading-tight text-primary">
              K. Steffy Grafh
            </h2>
            <p className="mt-1 text-sm tracking-widest text-muted-foreground">B.Sc., B.Ed.,</p>
            <p className="my-2 font-script text-4xl text-gold">&amp;</p>
            <h2 className="whitespace-nowrap font-script text-[2.9rem] leading-tight text-primary">
              B. Jose Praveen
            </h2>
            <p className="mt-1 text-sm tracking-widest text-muted-foreground">B.E.,</p>
            <p className="mt-3 text-lg text-muted-foreground">
              Son of (Late) Mr. A. Benny &amp; Mrs. L. Sunitha
            </p>
          </Reveal>
        </Card>

        <Card>
          <Reveal className="relative">
            <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">
              Save the date
            </p>
            <h2 className="mt-2 whitespace-nowrap font-script text-[2rem] leading-tight text-primary">
              Counting Down to Forever
            </h2>
            <ScratchCard
              label="Scratch to reveal the date"
              className="mx-auto mt-6 w-fit px-5 py-4"
            >
              <div className="flex items-center justify-center gap-5 text-foreground">
                <span className="border-y-2 border-gold px-4 py-2 text-xl font-semibold tracking-[0.3em]">
                  FRI
                </span>
                <span className="text-6xl font-semibold leading-none">01</span>
                <span className="border-y-2 border-gold px-4 py-2 text-xl font-semibold tracking-[0.3em]">
                  JAN
                </span>
              </div>
              <p className="mt-2 text-xl tracking-[0.3em]">2027</p>
            </ScratchCard>
            <p className="mt-3 inline-flex items-center gap-2 text-xl font-medium">
              <Clock className="size-5" aria-hidden="true" /> 10.30 am
            </p>
          </Reveal>
          <Reveal className="relative mt-8" delay={200}>
            <Countdown />
            <PillLink href={CALENDAR_URL}>
              <CalendarPlus className="size-4" aria-hidden="true" /> Save the date
            </PillLink>
          </Reveal>
        </Card>

        <Card>
          <Reveal className="relative">
            <ArchPhoto src={miraclesChurch} alt="Our Lady of Miracles Church, Annai Nager" />
            <p className="mt-8 text-sm uppercase tracking-[0.3em] text-muted-foreground">
              The Wedding
            </p>
            <p className="mt-2 text-2xl font-medium leading-snug">
              Our Lady of Miracles Church,
              <span className="block">Annai Nager</span>
            </p>
            <p className="mt-2 text-lg text-muted-foreground">Friday, 1 January 2027 · 10.30 am</p>
            <PillLink href={mapsUrl(CHURCH)}>
              <MapPin className="size-4" aria-hidden="true" /> Church on map
            </PillLink>
          </Reveal>
        </Card>

        <Card>
          <Reveal className="relative">
            <ArchPhoto src={hall} alt="A reception hall decorated with roses and lights" />
            <p className="mt-8 font-script text-4xl text-primary">Followed by Reception</p>
            <p className="mt-3 text-2xl font-medium leading-snug">
              Annai Community Hall,
              <span className="block">Annai Nager</span>
            </p>
            <PillLink href="https://maps.app.goo.gl/31uiEuR3pxgiHLh8A">
              <MapPin className="size-4" aria-hidden="true" /> Hall on map
            </PillLink>
          </Reveal>
        </Card>

        <Card>
          <Reveal className="relative">
            <div className="mx-auto w-40 bg-paper">
              <img
                src={bouquet}
                alt=""
                aria-hidden="true"
                width={1024}
                height={1024}
                loading="lazy"
                className="w-40 mix-blend-multiply"
              />
            </div>
            <p className="mt-4 font-script text-3xl text-foreground">With Best Compliments from</p>
            <p className="mt-3 text-xl font-medium">
              K. Ajin, <span className="text-sm tracking-widest">M.B.A.</span>
            </p>
            <p className="text-xl font-medium">
              K. Santra, <span className="text-sm tracking-widest">M.C.A.</span>
            </p>
            <div className="mt-6">
              <Flourish />
            </div>
          </Reveal>
        </Card>
      </main>

      {opened && (
        <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2">
          <button
            type="button"
            aria-label={playing ? "Mute music" : "Play music"}
            aria-pressed={playing}
            onClick={toggleAudio}
            className="inline-flex size-9 items-center justify-center rounded-full border border-gold bg-paper/95 text-primary shadow-lg"
          >
            {playing ? (
              <Volume2 className="size-4" aria-hidden="true" />
            ) : (
              <VolumeX className="size-4" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            aria-pressed={autoScroll}
            onClick={() => setAutoScroll((on) => !on)}
            className="inline-flex items-center gap-1.5 rounded-full border border-gold bg-paper/95 px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-primary shadow-lg"
          >
            {autoScroll ? (
              <Pause className="size-3.5" aria-hidden="true" />
            ) : (
              <ChevronsDown className="size-3.5" aria-hidden="true" />
            )}
            Auto scroll
          </button>
        </div>
      )}
    </OpenedContext.Provider>
  );
}
