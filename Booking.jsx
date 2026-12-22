import { useState } from "react";
import { MessageCircle, MapPin, CalendarDays } from "lucide-react";
import { phone1, phone2, WHATSAPP, services } from "./business";
import { albums, preview } from "./eventPhotos";

const puneDate = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Asia/Kolkata",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});
const puneToday = () => puneDate.format(new Date());

export default function Booking() {
  const query = new URLSearchParams(window.location.search);
  const requestedEvent =
    query.get("event") === "Opening Ceremony"
      ? "Shop Opening"
      : query.get("event");
  const service = services.find((s) => s.name === requestedEvent);
  const validEvent = service?.name ?? services[0].name;
  const eventSlug = service?.slug;
  const design = albums[eventSlug]?.photos.find(
    (photo) => photo.title === query.get("design"),
  );
  const initialMessage = design
    ? "I like the " +
      design.title +
      " design. Please share its price and availability."
    : "";
  const [form, setForm] = useState({
    name: "",
    phone: "",
    event: validEvent,
    date: "",
    venue: "",
    message: initialMessage,
  });
  const [draft, setDraft] = useState("");

  const update = (e) => {
    const { name, value } = e.target;
    setDraft("");
    setForm({
      ...form,
      [name]: value,
      ...(name === "event" && form.message === initialMessage
        ? { message: "" }
        : {}),
    });
  };
  const submitBooking = (e) => {
    e.preventDefault();
    const message = [
      "Hello Pranjal Events! I'd like to enquire about a booking.",
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone}`,
      `Event: ${form.event}`,
      `Event date: ${form.date || "Not decided"}`,
      `Venue: ${form.venue || "Not specified"}`,
      `Requirements: ${form.message || "Please share available packages."}`,
    ].join("\n");
    const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setDraft(url);
  };

  return (
    <section className="booking-section section" id="booking">
      <div className="container booking-grid">
        <div className="booking-copy">
          <div className="eyebrow light">
            <span></span> ENQUIRE WITH PRANJAL EVENTS
          </div>
          <h2>
            Have a date
            <br />
            in <em>mind?</em>
          </h2>
          <p>
            Share your date, venue and favourite design. Send the draft in
            WhatsApp so we can check availability and discuss pricing.
          </p>
          <div className="booking-contact">
            <div className="contact-icon">
              <MessageCircle />
            </div>
            <div>
              <small>Prefer to talk?</small>
              <a href={`tel:${phone1}`}>{phone1}</a>
              <a href={`tel:${phone2}`}>{phone2}</a>
            </div>
          </div>
          <a
            className="booking-location"
            href="https://maps.app.goo.gl/oTMoYM64FppSxPHR7"
            target="_blank"
            rel="noopener noreferrer"
          >
          <MapPin size={17} />
          Manjari Budruk, Pune, Maharashtra
          </a>
        </div>
        <form className="booking-form" onSubmit={submitBooking}>
          <div className="form-title">
            <div>
              <span>START PLANNING</span>
              <h3>Tell us about your event</h3>
            </div>
            <CalendarDays size={25} />
          </div>
          <div className="form-row">
            <label>
              Your name *
              <input
                name="name"
                title="Enter your name"
                autoComplete="name"
                pattern=".*\S.*"
                maxLength={70}
                value={form.name}
                onChange={update}
                placeholder="Enter your name"
                required
              />
            </label>
            <label>
              Phone number *
              <input
                name="phone"
                autoComplete="tel"
                type="tel"
                value={form.phone}
                onChange={update}
                placeholder="10-digit mobile number"
                pattern="(?:[+]91[ ]?)?[0-9]{10}"
                title="Enter 10 digits, optionally preceded by +91"
                required
              />
            </label>
          </div>
          <label>
            What are you celebrating? *
            <select name="event" value={form.event} onChange={update}>
              {services.map((s) => (
                <option key={s.name}>{s.name}</option>
              ))}
            </select>
          </label>
          <div className="form-row">
            <label>
              Event date
              <input
                name="date"
                type="date"
                min={puneToday()}
                value={form.date}
                onChange={update}
              />
            </label>
            <label>
              Event location
              <input
                name="venue"
                maxLength={120}
                value={form.venue}
                onChange={update}
                placeholder="Area / venue in Pune"
              />
            </label>
          </div>
          {design &&
            form.event === validEvent &&
            form.message.includes(design.title) && (
              <div className="chosen-design">
                <img src={preview(design)} alt={design.alt} />
                <div>
                  <small>
                    {design.source ? "Inspiration" : "Selected design"}
                  </small>
                  <strong>{design.title}</strong>
                </div>
              </div>
            )}
          <label>
            Any theme or special request?
            <textarea
              name="message"
              maxLength={500}
              value={form.message}
              onChange={update}
              placeholder="Tell us about your ideas, colours or requirements..."
              rows="3"
            />
          </label>
          <button className="btn btn-submit" type="submit">
            Continue to WhatsApp <MessageCircle size={18} />
          </button>
          {draft && (
            <p className="success-note" role="status">
              Tap Send in WhatsApp to finish your enquiry.{" "}
              <a href={draft} target="_blank" rel="noreferrer">
                Open draft again
              </a>
            </p>
          )}
          <small className="privacy-note">
            An enquiry does not reserve a date or take payment.
          </small>
        </form>
      </div>
    </section>
  );
}
