import { useState, useRef, useEffect } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  Heart,
  Search,
  X,
  Plus,
} from "lucide-react";
import { albums, preview } from "./eventPhotos";
import { services, bookingUrl } from "./business";
import "./eventGallery.css";

const designs = services.flatMap((service) => {
  const album = albums[service.slug];
  return album.photos.map((photo, order) => ({
    ...photo,
    service,
    order,
    albumLabel: album.label,
    search: [
      service.name,
      service.marathi,
      album.label,
      photo.title,
      photo.alt,
      photo.source ? "inspiration" : "",
    ]
      .join(" ")
      .toLowerCase()
      .replaceAll("-", " "),
  }));
});
// Interleave occasions on the home page, retaining the supplied photos first.
const browseOrder = [...designs].sort(
  (a, b) =>
    Number(Boolean(a.source)) - Number(Boolean(b.source)) || a.order - b.order,
);
const storageKey = "pranjal-favourites-v1";
function getFavourites() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (Array.isArray(saved))
      return designs.filter((d) => saved.includes(d.src)).map((d) => d.src);
  } catch {
    /* Some browsers disable local storage. */
  }
  return [];
}
function useFavourites() {
  const [saved, setSaved] = useState(getFavourites);
  const [temporary, setTemporary] = useState(false);
  function toggle(src) {
    const next = saved.includes(src)
      ? saved.filter((id) => id !== src)
      : [...saved, src];
    setSaved(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      setTemporary(true);
    }
  }
  return { saved, toggle, temporary };
}

function SaveButton({ photo, favourites }) {
  const active = favourites.saved.includes(photo.src);
  return (
    <button
      type="button"
      aria-pressed={active}
      className="save"
      aria-label={"Save " + photo.title}
      onClick={() => favourites.toggle(photo.src)}
    >
      <Heart size={19} fill={active ? "currentColor" : "none"} />
    </button>
  );
}

function PhotoGrid({ photos, favourites, compact = false }) {
  const [selected, setSelected] = useState(null);
  return (
    <>
      <div className="event-photos">
        {photos.map((photo, index) => (
          <div
            className={
              "design" + (photo.width > 1.3 * photo.height ? " landscape" : "")
            }
            key={photo.src}
          >
            <button
              type="button"
              className="event-photo"
              aria-label={"View " + photo.title}
              onClick={() => setSelected(index)}
            >
              <span className="event-image">
                <img
                  className={
                    photo.height > 1.6 * photo.width ? "tall-photo" : undefined
                  }
                  src={preview(photo)}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                  width={photo.width}
                  height={photo.height}
                />
                <span className="expand">
                  <Expand size={16} />
                </span>
              </span>
              <span className="photo-caption">
                {compact && <small>{photo.albumLabel}</small>}
                {photo.title}
              </span>
            </button>
            <SaveButton photo={photo} favourites={favourites} />
            {photo.source && (
              <a
                className="source-link"
                href={photo.source}
                target="_blank"
                rel="noreferrer"
              >
                {photo.author} / Unsplash <ArrowUpRight size={12} />
              </a>
            )}
          </div>
        ))}
      </div>
      {selected !== null && (
        <PhotoViewer
          photos={photos}
          initial={selected}
          onDismiss={() => setSelected(null)}
        />
      )}
    </>
  );
}

export function DesignFinder() {
  const favourites = useFavourites();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [onlySaved, setOnlySaved] = useState(
    () => new URLSearchParams(location.search).get("saved") === "1",
  );
  const [limit, setLimit] = useState(8);
  const terms = query.trim().toLowerCase().replaceAll("-", " ").split(/\s+/);
  const results = browseOrder.filter(
    (item) =>
      (!onlySaved || favourites.saved.includes(item.src)) &&
      (!category || item.service.slug === category) &&
      terms.every((term) => item.search.includes(term)),
  );
  const visible = results.slice(0, limit);
  function reset() {
    setQuery("");
    setCategory("");
    setOnlySaved(false);
    setLimit(8);
  }
  return (
    <section className="section gallery-section" id="gallery">
      <div className="container">
        <div className="section-heading">
          <div>
            <div className="eyebrow light">
              <span />
              Photo gallery
            </div>
            <h2>
              Find a <em>design.</em>
            </h2>
          </div>
          <p>
            Search by colour, theme or occasion. Save ideas on this device with
            the heart. Open a photo to request a quote.
          </p>
        </div>
        <div className="filters">
          <label className="search-bar">
            <Search size={20} />
            <input
              type="search"
              value={query}
              placeholder="Try gold, butterfly or roses"
              aria-label="Search designs"
              onChange={(e) => {
                setQuery(e.target.value);
                setLimit(8);
              }}
            />
          </label>
          <select
            aria-label="Filter by occasion"
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setLimit(8);
            }}
          >
            <option value="">All occasions</option>
            {services.map((service) => (
              <option key={service.slug} value={service.slug}>
                {albums[service.slug].label}
              </option>
            ))}
          </select>
          <button
            className="saved-filter"
            type="button"
            aria-pressed={onlySaved}
            onClick={() => {
              setOnlySaved(!onlySaved);
              setLimit(8);
            }}
          >
            <Heart size={17} fill={onlySaved ? "currentColor" : "none"} />
            Saved ({favourites.saved.length})
          </button>
        </div>
        <p className="design-note">
          The gallery includes reference designs from other decorators. We can
          adapt a look to your venue.
        </p>
        <div className="result-tools">
          <span role="status">
            {visible.length} of {results.length} designs
            {favourites.temporary ? " · Saved for this visit only" : ""}
          </span>
          {(query || category || onlySaved) && (
            <button type="button" onClick={reset}>
              Reset filters <X size={14} />
            </button>
          )}
        </div>
        {!results.length && (
          <div className="empty">
            <h3>
              {onlySaved && !favourites.saved.length
                ? "No saved designs yet."
                : "No matching designs"}
            </h3>
            <p>
              {onlySaved && !favourites.saved.length
                ? "Tap the heart on a design to save it here."
                : "Try a different colour or clear your filters."}
            </p>
            <button type="button" className="btn btn-primary" onClick={reset}>
              Show all designs
            </button>
          </div>
        )}
        {[false, true].map((ideas) => {
          const photos = visible.filter(
            (item) => Boolean(item.source) === ideas,
          );
          if (!photos.length) return null;
          return (
            <div key={String(ideas)}>
              {ideas && (
                <div className="inspiration-intro">
                  <h3>
                    More decor <em>ideas</em>
                  </h3>
                  <p>
                    These Unsplash photos are for inspiration. Ask us how to
                    adapt a look for your venue.
                  </p>
                </div>
              )}
              <PhotoGrid photos={photos} favourites={favourites} compact />
            </div>
          );
        })}
        {limit < results.length && (
          <button
            type="button"
            className="btn btn-ghost show-more"
            onClick={() => setLimit((n) => n + 8)}
          >
            Show more designs <Plus size={17} />
          </button>
        )}
      </div>
    </section>
  );
}

export function EventGallery({ album, slug }) {
  const favourites = useFavourites();
  const photos = designs.filter((item) => item.service.slug === slug);
  return (
    <section
      className={
        "event-gallery section" +
        (album.inspiration || slug === "ring-ceremony" ? " wide-album" : "")
      }
      id="photos"
      aria-labelledby="album-title"
    >
      <div className="container">
        <div className="section-heading">
          <div>
            <div className="eyebrow">
              <span />
              {photos.length} photos
            </div>
            <h2 id="album-title">
              {album.label} <em>{album.inspiration ? "ideas" : "gallery"}</em>
            </h2>
          </div>
          <p>
            {album.inspiration
              ? "These Unsplash photos are inspiration for your event. Open a design to ask about a similar setup."
              : "Open a photo to ask about a similar setup, or tap the heart to save the design."}
          </p>
        </div>
        <PhotoGrid photos={photos} favourites={favourites} />
        {favourites.saved.length > 0 && (
          <p className="saved-note">
            {favourites.temporary ? (
              "Saved for this page only."
            ) : (
              <a className="text-link" href="/?saved=1#gallery">
                View saved designs ({favourites.saved.length}){" "}
                <ArrowUpRight size={16} />
              </a>
            )}
          </p>
        )}
      </div>
    </section>
  );
}

function PhotoViewer({ photos, initial, onDismiss }) {
  const dialog = useRef(null);
  const finger = useRef(null);
  const [index, setIndex] = useState(initial);
  const count = photos.length;
  const photo = photos[index];
  const step = (delta) => setIndex((i) => (i + delta + count) % count);

  useEffect(() => {
    const node = dialog.current;
    const trigger = document.activeElement;
    const previous = document.body.style.overflow;
    node.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      node.close();
      document.body.style.overflow = previous;
      trigger?.focus({ preventScroll: true });
    };
  }, []);

  function handleSwipe(e) {
    if (!finger.current) return;
    const dx = e.changedTouches[0].clientX - finger.current.clientX;
    const dy = e.changedTouches[0].clientY - finger.current.clientY;
    finger.current = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
  }

  return (
    <dialog
      ref={dialog}
      className="photo-viewer"
      aria-label={photo.albumLabel + " photo viewer"}
      onCancel={(e) => {
        e.preventDefault();
        onDismiss();
      }}
      onClick={(e) => {
        if (e.target === dialog.current) onDismiss();
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") step(-1);
        if (e.key === "ArrowRight") step(1);
      }}
    >
      <div className="viewer-inner">
        <div className="viewer-bar">
          <span>
            {photo.albumLabel}
            {photo.source ? " · Inspiration" : ""}
          </span>
          <button type="button" aria-label="Close photo" onClick={onDismiss}>
            <X />
          </button>
        </div>
        <div
          className={photo.source ? "viewer-stage credited" : "viewer-stage"}
          onTouchStart={(e) => {
            finger.current = e.touches.length === 1 ? e.touches[0] : null;
          }}
          onTouchEnd={handleSwipe}
        >
          <img key={photo.src} src={photo.src} alt={photo.alt} />
          <button
            type="button"
            className="prev"
            aria-label="Previous photo"
            onClick={() => step(-1)}
          >
            <ChevronLeft />
          </button>
          <button
            type="button"
            className="next"
            aria-label="Next photo"
            onClick={() => step(1)}
          >
            <ChevronRight />
          </button>
        </div>
        <div className="viewer-info">
          <div aria-live="polite" aria-atomic="true">
            <small>
              {index + 1} / {count}
            </small>
            <strong>{photo.title}</strong>
            {photo.source && (
              <a
                className="source-link"
                href={photo.source}
                target="_blank"
                rel="noopener noreferrer"
              >
                Photo by {photo.author} on Unsplash <ArrowUpRight size={13} />
              </a>
            )}
          </div>
          <a
            className="btn btn-primary"
            href={bookingUrl(photo.service.name, photo.title)}
          >
            Enquire about this design <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </dialog>
  );
}
