import { lazy, Suspense, useEffect, useState } from "react";
import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Check,
  MoveDown,
} from "lucide-react";
import { Header, Footer } from "./Layout";
import { services } from "./business";
import { albums, preview } from "./eventPhotos";
import { banner } from "./inspiration";
import { DesignFinder } from "./EventGallery";
import Booking from "./Booking";
import Reviews from "./Reviews";

const ServicePage = lazy(() => import("./ServicePage"));
const slides = [
  {
    photo: banner,
    title: "Your celebration,",
    accent: "beautifully styled.",
    copy: "From a first birthday at home to a floral stage for your engagement, we design decor around your venue and colours.",
  },
  {
    slug: "birthday",
    title: "Birthday parties,",
    accent: "full of colour.",
    copy: "Choose a theme, add their name and age, and pick colours for the balloon arch and cake table.",
  },
  {
    slug: "anniversary",
    title: "Just the two of you,",
    accent: "or everyone.",
    copy: "Plan a surprise for two or a milestone anniversary with family, from a floral heart to a candlelit dinner.",
  },
  {
    slug: "ring-ceremony",
    title: "Your engagement,",
    accent: "framed in flowers.",
    copy: "Choose a floral arch, candle lights and a seat for two. Add your initials for a personal touch.",
  },
  {
    slug: "baby-shower",
    title: "A family welcome,",
    accent: "in full bloom.",
    copy: "Pair a traditional Dohale Jevan swing with fresh colours, soft lights and a canopy of flowers.",
  },
];

function Showcase() {
  const [position, setPosition] = useState(0);
  const { slug, title, accent, copy, photo } = slides[position];
  const image = photo || albums[slug].photos[0];
  const move = (change) =>
    setPosition(
      (current) => (current + change + slides.length) % slides.length,
    );
  return (
    <section
      className="hero"
      id="home"
      aria-label="Featured decorations"
      aria-roledescription="carousel"
    >
      <img
        key={image.src}
        className="hero-photo"
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        fetchpriority="high"
      />
      <div className="container hero-inner">
        <div className="hero-content" aria-live="polite" aria-atomic="true">
          <div className="eyebrow light">
            <span />
            Event decoration in Pune
          </div>
          <h1>
            {title}
            <br />
            <em>{accent}</em>
          </h1>
          <p>{copy}</p>
          <div className="hero-actions">
            <a
              className="btn btn-primary"
              href={slug ? "/services/" + slug : "#gallery"}
            >
              {slug ? "View this collection" : "Explore designs"}{" "}
              <ArrowUpRight size={18} />
            </a>
            <a className="btn btn-ghost" href="#booking">
              Request a quote
            </a>
          </div>
        </div>
        <div className="hero-base">
          {image.source ? (
            <a
              className="hero-credit"
              href={image.source}
              target="_blank"
              rel="noreferrer"
            >
              Inspiration · {image.author} / Unsplash <ArrowUpRight size={12} />
            </a>
          ) : (
            <a className="hero-credit" href={"/services/" + slug + "#photos"}>
              {image.title} <MoveDown size={13} />
            </a>
          )}
          <div className="show-controls">
            <span
              aria-label={"Slide " + (position + 1) + " of " + slides.length}
            >
              0{position + 1}
              <i>
                <b
                  style={{
                    width: (100 * (position + 1)) / slides.length + "%",
                  }}
                />
              </i>
              0{slides.length}
            </span>
            <button
              type="button"
              aria-label="Previous feature"
              onClick={() => move(-1)}
            >
              <ArrowLeft size={20} />
            </button>
            <button
              type="button"
              aria-label="Next feature"
              onClick={() => move(1)}
            >
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="section services-section" id="services">
      <div className="container">
        <div className="section-heading">
          <div>
            <div className="eyebrow">
              <span />
              Our services
            </div>
            <h2>
              Choose your <em>occasion.</em>
            </h2>
          </div>
          <a href="#gallery" className="text-link">
            Browse all designs <ArrowUpRight size={17} />
          </a>
        </div>
        <div className="service-grid">
          {services.map((service) => {
            const album = albums[service.slug];
            const cover = album.photos[album.preview];
            return (
              <article className="service-card" key={service.slug}>
                <a
                  href={"/services/" + service.slug}
                  aria-label={"Explore " + service.name}
                >
                  <img
                    src={preview(cover)}
                    loading="lazy"
                    decoding="async"
                    alt={cover.alt}
                    width={cover.width}
                    height={cover.height}
                  />
                  <div className="service-label">
                    <div lang="mr">{service.marathi}</div>
                    <h3>{service.name}</h3>
                    <ArrowUpRight size={20} />
                  </div>
                </a>
                <a
                  className="album-link"
                  href={"/services/" + service.slug + "#photos"}
                  aria-label={"See " + album.label + " photos"}
                >
                  {/* {album.inspiration ? "Inspiration · " : ""} */}
                  {album.photos.length} photos
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
function About() {
  const photo = albums["baby-shower"].photos[2];
  return (
    <section className="about-section section" id="about">
      <div className="container about-grid">
        <img
          src={photo.src}
          alt={photo.alt}
          loading="lazy"
          width={photo.width}
          height={photo.height}
        />
        <div className="about-copy">
          <div className="eyebrow">
            <span />
            About Pranjal Events
          </div>
          <h2>
            Made for <em>your space.</em>
          </h2>
          <p>
            A living room, a garden entrance and a banquet hall all need
            different setups. Start with a photo you love and tell us where in
            Pune you’re celebrating.
          </p>
          <ul>
            {[
              "Pick a backdrop or share a theme.",
              "Tell us your venue, date and budget.",
              "Discuss colours, props and setup time on WhatsApp.",
            ].map((step) => (
              <li key={step}>
                <Check size={18} />
                {step}
              </li>
            ))}
          </ul>
          <a className="text-link" href="#booking">
            Tell us about your event <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}

function Home() {
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id)
      document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  }, []);
  return (
    <>
      <Header />
      <main id="main">
        <Showcase />
        <Services />
        <DesignFinder />
        <Reviews />
        <About />
        <Booking />
      </main>
      <Footer />
    </>
  );
}
export default function App() {
  const path = location.pathname.replace(/\/+$/, "");
  if (path.startsWith("/services/"))
    return (
      <Suspense
        fallback={
          <p role="status" className="container">
            Opening collection…
          </p>
        }
      >
        <ServicePage
          services={services}
          slug={
            path === "/services/shop-opening"
              ? "opening-ceremony"
              : path.slice("/services/".length)
          }
        />
      </Suspense>
    );
  return <Home />;
}
