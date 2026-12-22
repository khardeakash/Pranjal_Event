import { useEffect } from "react";

import { bookingUrl as eventLink } from "./business";
import { Header, Footer } from "./Layout";
import { albums } from "./eventPhotos";
import { EventGallery } from "./EventGallery";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Heart,
  MessageCircle,
  Sparkles,
} from "lucide-react";

const pageContent = {
  birthday: {
    title: albums["birthday"].heading,
    kicker: "MAKE THEIR DAY EXTRA SPECIAL",
    subtitle: albums["birthday"].intro,
    intro:
      "From a first birthday to a milestone celebration, we design joyful birthday setups with colours, balloons and thoughtful details that make every picture special.",
    highlights: [
      "Theme-based balloon decoration",
      "Name and age welcome backdrops",
      "Cake table and photo corner styling",
      "Custom colour combinations and props",
    ],
    packages: [
      "Kids birthday themes",
      "Elegant adult birthday setups",
      "Surprise room and home decoration",
    ],
  },
  "baby-shower": {
    title: albums["baby-shower"].heading,
    kicker: "A BEAUTIFUL WAY TO WELCOME NEW LIFE",
    subtitle: albums["baby-shower"].intro,
    intro:
      "We create welcoming baby shower settings for intimate family gatherings and larger celebrations, with a look that reflects your preferred theme and traditions.",
    highlights: [
      "Floral and balloon backdrops",
      "Mom-to-be seating and stage decor",
      "Welcome boards and name signage",
      "Coordinated dessert and photo tables",
    ],
    packages: [
      "Traditional baby shower decor",
      "Pastel and floral themes",
      "Custom themes for family functions",
    ],
  },
  "surprise-decoration": {
    title: albums["surprise-decoration"].heading,
    kicker: "SURPRISE DECORATION",
    subtitle: albums["surprise-decoration"].intro,
    intro:
      "Plan a romantic surprise, a birthday room makeover or a special welcome. We help create a memorable setting at home, in a room or at your chosen venue.",
    highlights: [
      "Romantic room and bed decoration",
      "Birthday and anniversary surprises",
      "Balloon, flower and LED styling",
      "Personalised messages and photo details",
    ],
    packages: [
      "Romantic room surprises",
      "Midnight birthday decoration",
      "Personalised celebration setups",
    ],
  },
  "naming-ceremony": {
    title: albums["naming-ceremony"].heading,
    kicker: "NAMING CEREMONIES IN PUNE",
    subtitle: albums["naming-ceremony"].intro,
    intro:
      "Celebrate this precious family milestone with decor inspired by your traditions, favourite colours and the atmosphere you want for the day.",
    highlights: [
      "Traditional and modern stage decoration",
      "Floral, fabric and balloon backdrops",
      "Baby seating and name display",
      "Welcome signage and photo area",
    ],
    packages: [
      "Traditional naming ceremony themes",
      "Floral and pastel backdrops",
      "Personalised baby name setups",
    ],
  },
  "opening-ceremony": {
    title: albums["opening-ceremony"].heading,
    kicker: "OPENING CEREMONY",
    subtitle: albums["opening-ceremony"].intro,
    intro:
      "For a new shop, office, showroom or business launch, we create a neat and celebratory setup that makes guests feel welcome and gives your opening day a professional look.",
    highlights: [
      "Ribbon-cutting and entrance decor",
      "Floral arrangements and balloon arches",
      "Welcome boards and branded backdrops",
      "Stage and guest photo area styling",
    ],
    packages: [
      "Shop and showroom openings",
      "Office and business launches",
      "Inauguration and ribbon-cutting decor",
    ],
  },
  anniversary: {
    title: albums["anniversary"].heading,
    kicker: "CELEBRATE THE STORY YOU SHARE",
    subtitle: albums["anniversary"].intro,
    intro:
      "Whether it is your first anniversary or a golden milestone, we style a special atmosphere with romantic details, elegant colours and personal touches.",
    highlights: [
      "Romantic balloon and floral decor",
      "LED numbers and personalised messages",
      "Photo memories and backdrop styling",
      "Dinner table and room decoration",
    ],
    packages: [
      "Wedding anniversary stage decor",
      "Romantic room decoration",
      "Surprise anniversary setups",
    ],
  },
  "ring-ceremony": {
    title: albums["ring-ceremony"].heading,
    kicker: "ENGAGEMENTS IN PUNE",
    subtitle: albums["ring-ceremony"].intro,
    intro:
      "We design elegant ring ceremony backdrops and stage decor for couples and families, with the flexibility to match traditional, floral, contemporary or minimal themes.",
    highlights: [
      "Couple stage and backdrop decoration",
      "Floral arches and elegant entrances",
      "Ring ceremony seating and photo zones",
      "Custom theme colours and name signage",
    ],
    packages: [
      "Classic floral engagement decor",
      "Contemporary ring ceremony stage",
      "Intimate family celebration setups",
    ],
  },
  "corporate-events": {
    title: albums["corporate-events"].heading,
    kicker: "MAKE YOUR BRAND EVENT STAND OUT",
    subtitle: albums["corporate-events"].intro,
    intro:
      "From office celebrations and annual functions to product launches and business events, we help create a clean, coordinated event environment that suits your brand and venue.",
    highlights: [
      "Stage, entrance and backdrop styling",
      "Brand-colour balloon and floral decor",
      "Welcome and photo opportunity areas",
      "Launch, annual day and office celebration decor",
    ],
    packages: [
      "Office celebrations and annual days",
      "Product and showroom launches",
      "Corporate gatherings and award events",
    ],
  },
};

export default function ServicePage({ services, slug }) {
  const page = pageContent[slug];
  const album = albums[slug];
  const service = services.find((item) => item.slug === slug);

  useEffect(() => {
    if (window.location.hash === "#photos" && album) {
      document
        .getElementById("photos")
        ?.scrollIntoView({ behavior: "instant" });
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
    document.title = page ? `${page.title} | Pranjal Events` : "Pranjal Events";
  }, [slug, page, album]);

  if (!page || !service || !album) {
    return (
      <main className="service-not-found">
        <h1>Service not found</h1>
        <a href="/">Back to home</a>
      </main>
    );
  }

  const bookingUrl = eventLink(service.name);

  return (
    <div className="service-detail-page">
      <Header action={bookingUrl} />
      <main id="main">
        <section className="service-hero album-hero">
          <div className="container album-lead">
            <div className="service-hero-content">
              <a className="service-back" href="/">
                <ArrowLeft size={15} /> Back to home
              </a>
              <div className="eyebrow light">
                <span />
                {album.inspiration ? "DECOR INSPIRATION" : page.kicker}
              </div>
              <h1>{page.title}</h1>
              <p>{page.subtitle}</p>
              <div className="album-actions">
                <a className="btn btn-primary" href={bookingUrl}>
                  Enquire on WhatsApp <MessageCircle size={17} />
                </a>
                <a className="btn btn-ghost" href="#photos">
                  View {album.photos.length} photos <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
            <a
              className="album-cover"
              href="#photos"
              aria-label={"Browse " + album.label + " photos"}
            >
              <img
                src={album.photos[0].src}
                alt={album.photos[0].alt}
                width={album.photos[0].width}
                height={album.photos[0].height}
              />
              {album.inspiration && (
                <span className="cover-source">
                  Inspiration · {album.photos[0].author} / Unsplash
                </span>
              )}
            </a>
          </div>
        </section>

        <EventGallery album={album} slug={slug} />

        <section className="service-intro section">
          <div className="container service-intro-grid">
            <div>
              <div className="eyebrow">
                <span></span> HOW WE PLAN
              </div>
              <h2>
                Planning your <em>setup.</em>
              </h2>
            </div>
            <div>
              <p>{page.intro}</p>
              <div className="service-mini-note">
                <Heart size={17} /> Thoughtfully styled for your special day.
              </div>
            </div>
          </div>
        </section>

        <section className="service-details-section">
          <div className="container service-details-grid">
            <div className="service-detail-panel">
              <div className="eyebrow">
                <span></span> WHAT WE CAN CREATE
              </div>
              <h2>
                Decor <em>options.</em>
              </h2>
              <ul>
                {page.highlights.map((text) => (
                  <li key={text}>
                    <CheckCircle2 size={18} />
                    {text}
                  </li>
                ))}
              </ul>
            </div>
            <div className="service-package-panel">
              <div className="package-icon">
                <Sparkles size={22} />
              </div>
              <h3>Popular decor ideas</h3>
              <p>
                Share your preferred theme and we can plan a setup around your
                occasion, venue and requirements.
              </p>
              {page.packages.map((text) => (
                <div className="package-line" key={text}>
                  {text}
                </div>
              ))}
              <a href={bookingUrl} className="text-link">
                Ask about this service <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </section>

        <section className="service-book-cta">
          <div className="container service-book-inner">
            <div>
              <div className="eyebrow light">
                <span></span> LET'S PLAN YOUR EVENT
              </div>
              <h2>
                Have a date in <em>mind?</em>
              </h2>
              <p>
                Send us your event details and we'll discuss the decoration
                options with you on WhatsApp.
              </p>
            </div>
            <a className="btn btn-primary" href={bookingUrl}>
              Check availability <ArrowUpRight size={17} />
            </a>
          </div>
        </section>
      </main>
      <Footer event={service.name} action={bookingUrl} />
    </div>
  );
}
