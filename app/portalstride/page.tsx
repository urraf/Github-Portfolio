import type { Metadata } from "next"
import { Sofia_Sans, Sofia_Sans_Extra_Condensed } from "next/font/google"
import Link from "next/link"
import { DEMO_URL, MORE, OWN, PROJECTS, type Project } from "./projects"
import { Contact } from "./contact"
import s from "./portalstride.module.css"

const text = Sofia_Sans({ subsets: ["latin"], variable: "--ps-text", display: "swap" })
const display = Sofia_Sans_Extra_Condensed({ subsets: ["latin"], weight: "800", variable: "--ps-display", display: "swap" })

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.nahraf.tech"
const title = "Portalstride - Nahraf: websites and apps for bookings and orders"
const description = "Online stores, booking sites, agent portals and mobile apps, each with one screen to run it all. See ten live client projects."
const image = { url: `${SITE_URL}/portalstride/share.png`, width: 1200, height: 630, alt: "Portalstride - Nahraf. Portals that take bookings, orders and payments." }

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: `${SITE_URL}/portalstride` },
  openGraph: { title, description, url: `${SITE_URL}/portalstride`, siteName: "Portalstride - Nahraf", type: "website", images: [image] },
  twitter: { card: "summary_large_image", title, description, images: [image.url] },
}

function Details({ p }: { p: Project }) {
  return (
    <div className={s.details}>
      <p className={s.kind}><b>{p.name}</b><span>{p.kind}</span></p>
      <h3>{p.title}</h3>
      <p>{p.text}</p>
      {p.points.length > 0 && <ul>{p.points.map((x) => <li key={x}>{x}</li>)}</ul>}
      {p.url
        ? <a className={s.plain} href={p.url} target="_blank" rel="noopener noreferrer">Visit {p.name}<span className="sr-only"> (opens in a new tab)</span></a>
        : <p className={s.note}>{p.note}</p>}
    </div>
  )
}

/** Ready-made sizes: resizing on request takes the host several seconds per picture. */
function Picture({ name, sizes, eager }: { name: string; sizes: string; eager?: boolean }) {
  const file = (w: number) => `/portalstride/${name}-${w}.webp`
  return <img src={file(960)} srcSet={[640, 960, 1360].map((w) => `${file(w)} ${w}w`).join(", ")} sizes={sizes} alt="" width={1360} height={850} loading={eager ? "eager" : "lazy"} decoding="async" />
}

function Shot({ p, sizes, eager }: { p: Project; sizes: string; eager?: boolean }) {
  if (!p.image) return <div className={s.panel} aria-hidden="true"><span>{p.name}</span></div>
  const picture = <Picture name={p.image} sizes={sizes} eager={eager} />
  return p.url
    ? <a className={s.shot} href={p.url} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">{picture}</a>
    : <div className={s.shot} aria-hidden="true">{picture}</div>
}

/** Pictures in the hero, back to front. */
const HERO = ["sneh-travel", "kittukun", "asli-attar"]
/** What it is, what it does, and the client project that shows it. */
const BUILD = [
  ["Online stores", "Your products and prices, with orders, tracking and offers. Sell in several currencies and languages.", "Asli Attar"],
  ["Booking sites", "Customers choose a session, pay for it and find the receipt in their own account.", "Life of KittuKun"],
  ["Portals for agents and partners", "Each one signs in, builds a quote from the prices you control and books with you.", "Sneh Travel"],
  ["Request inboxes", "Every request, form and photo lands in one place, where your team can work through it.", "Thyrocare Lucknow"],
  ["Application systems", "People apply online. Your team assigns each application, and partners update it.", "MyLoanWala"],
  ["Android and iPhone apps", "Your service on your customer's phone, to match your website.", "LoanSparrow"],
] as const

export default function PortalstridePage() {
  const [big, rest] = [PROJECTS.slice(0, 4), PROJECTS.slice(4)]
  return (
    <div className={`${s.page} ${text.variable} ${display.variable}`}>
      <header className={s.top}>
        <a href="#top" className={s.brand}>
          <svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#d6370f" d="M18 0h28v29H18z" /><path fill="currentColor" d="M18 33h28L28 48H0z" /></svg>
          Portalstride - Nahraf
        </a>
        <nav aria-label="Main"><a className={s.wide} href="#work">Projects</a><Link className={s.wide} href="/">About</Link><a className={s.talk} href="#contact">Contact</a></nav>
      </header>

      <main id="main">
        <section className={s.hero}>
          <div>
            <h1>Websites and apps that take bookings, orders and payments.</h1>
            <p>I&rsquo;m Nahraf, and Portalstride is my company. I build the site your customers use, a login for each of them, and one screen where you run it all.</p>
            <p className={s.cta}>
              <a className={s.go} href="#work">See ten live projects</a>
              {DEMO_URL ? <a className={s.plain} href={DEMO_URL}>Try a working portal</a> : <a className={s.plain} href="#contact">Tell me what you need</a>}
            </p>
          </div>
          <div className={s.stack} aria-hidden="true">
            {HERO.map((name) => <Picture key={name} name={name} sizes="(max-width: 900px) 80vw, 38vw" eager />)}
          </div>
        </section>

        <section className={s.build} aria-labelledby="build-title">
          <h2 id="build-title">What I can build for you</h2>
          <ul>
            {BUILD.map(([name, what, seen]) => (
              <li key={name}>
                <h3>{name}</h3>
                <p>{what}</p>
                <a className={s.plain} href={PROJECTS.find((p) => p.name === seen)?.url} target="_blank" rel="noopener noreferrer">See it on {seen}<span className="sr-only"> (opens in a new tab)</span></a>
              </li>
            ))}
          </ul>
          <p className={s.terms}>You get one fixed price in writing before I start, a launch on your own domain, and the code and data are yours.</p>
        </section>

        <section id="work" aria-labelledby="work-title">
          <h2 id="work-title" className={s.lead}>Built for clients. Open any of them.</h2>
          {big.map((p, i) => (
            <article key={p.name} className={s.big} data-paint={i}>
              <Shot p={p} sizes="(max-width: 900px) 100vw, 58vw" eager />
              <Details p={p} />
            </article>
          ))}
          <div className={s.grid}>
            {rest.map((p) => (
              <article key={p.name}>
                <Shot p={p} sizes="(max-width: 900px) 100vw, 46vw" eager />
                <Details p={p} />
              </article>
            ))}
          </div>
        </section>

        <section className={s.more} aria-labelledby="more-title">
          <h2 id="more-title" className={s.lead}>More client work</h2>
          <div className={s.quad}>
            {MORE.map((p) => (
              <article key={p.name}>
                <Shot p={p} sizes="(max-width: 900px) 100vw, 46vw" />
                <Details p={p} />
              </article>
            ))}
          </div>
        </section>

        <section className={s.own} aria-labelledby="own-title">
          <h2 id="own-title" className={s.lead}>My own apps</h2>
          <div className={s.trio}>
            {OWN.map((p) => (
              <article key={p.name}>
                <Shot p={p} sizes="(max-width: 900px) 100vw, 30vw" />
                <Details p={p} />
              </article>
            ))}
          </div>
        </section>

        <Contact />
      </main>
    </div>
  )
}
