import { useState, useRef } from "react";
import {
  Menu,
  X,
  ArrowUpRight,
  Phone,
  MessageCircle,
  MapPin,
} from "lucide-react";
import { phone1, phone2, WHATSAPP } from "./business";

const links = [
  ["services", "Services"],
  ["gallery", "Gallery"],
  ["reviews", "Reviews"],
  ["about", "About us"],
];

function Brand({ footer = false }) {
  return (
    <a
      className={footer ? "brand brand-footer" : "brand"}
      href="/"
      aria-label="Pranjal Events home"
    >
      <img
        src="/images/logo.webp"
        width="360"
        height="241"
        alt="Pranjal Events"
      />
      <span>
        Pranjal Events<small>Event decor · Pune</small>
      </span>
    </a>
  );
}
export function Header({ action = "#booking" }) {
  const [open, setOpen] = useState(false);
  const button = useRef(null);
  const home = action === "#booking" ? "" : "/";
  const nav = links.map(([id, text]) => (
    <a key={id} onClick={() => setOpen(false)} href={home + "#" + id}>
      {text}
    </a>
  ));
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header
        className="header"
        onKeyDown={(e) => {
          if (e.key === "Escape" && open) {
            setOpen(false);
            button.current?.focus();
          }
        }}
      >
        <div className="container nav-wrap">
          <Brand />
          <nav aria-label="Main" className="desktop-nav">
            {nav}
          </nav>
          <div className="header-actions">
            <a
              className="call"
              href={"tel:" + phone1}
              aria-label={"Call " + phone1}
            >
              <Phone size={16} />
              <span>{phone1}</span>
            </a>
            <a
              className="nav-cta btn"
              href={action}
              onClick={() => setOpen(false)}
            >
              Plan your event <ArrowUpRight size={17} />
            </a>
            <button
              className="menu-toggle"
              ref={button}
              type="button"
              aria-label="Toggle navigation"
              aria-expanded={open}
              aria-controls="menu"
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {open && (
          <nav aria-label="Mobile" className="mobile-nav" id="menu">
            {nav}
            <a href={action} onClick={() => setOpen(false)}>
              Plan your event <ArrowUpRight size={16} />
            </a>
            <a href={"tel:" + phone1}>
              <Phone size={16} />
              {phone1}
            </a>
          </nav>
        )}
      </header>
    </>
  );
}
export function Footer({ event = "event decoration", action = "#booking" }) {
  const url =
    "https://wa.me/" +
    WHATSAPP +
    "?text=" +
    encodeURIComponent(
      "Hello Pranjal Events! I would like to enquire about " + event + ".",
    );
  return (
    <>
      <footer className="footer">
        <div className="container footer-main">
          <div>
            <Brand footer />
            <p>Making your celebrations memorable.</p>
          </div>
          <div className="footer-links">
            <strong>Explore</strong>
            {links.map(([id, text]) => (
              <a key={id} href={"/#" + id}>
                {text}
              </a>
            ))}
            <a href={action}>Plan an event</a>
          </div>
          <div className="footer-links">
            <strong>Get in touch</strong>
            <a href={"tel:" + phone1}>{phone1}</a>
            <a href={"tel:" + phone2}>{phone2}</a>
            <a href={url} target="_blank" rel="noreferrer">
              WhatsApp us <ArrowUpRight size={14} />
            </a>
            <a
             href="https://maps.app.goo.gl/oTMoYM64FppSxPHR7"
              target="_blank"
              rel="noopener noreferrer"
              className="booking-location"
            >
              <MapPin size={14} /> Manjari Budruk, Pune 412307
            </a>
          </div>
        </div>
        <div className="container footer-bottom">
          © {new Date().getFullYear()} Pranjal Events. All rights reserved.
        </div>
      </footer>
      <a
        className="floating-whatsapp"
        href={url}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={25} />
      </a>
    </>
  );
}
