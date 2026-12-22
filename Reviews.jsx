import { useState } from "react";
import { ArrowUpRight, Images } from "lucide-react";
import { GOOGLE_REVIEWS_URL } from "./business";

// Selected, verbatim excerpts from the customer reviews supplied for this website.
// The Google link opens the full review history, including additional feedback.
const customerReviews = [
  {
    name: "Neha Prasad",
    quote:
      "Absolutely loved the birthday decoration! Everything was beautifully done, from the colours and theme to the smallest details.",
    occasion: "Birthday decoration",
  },
  {
    name: "Swati Gupta",
    quote:
      "Everything was beautifully done, exactly as discussed. The team was punctual, professional, and paid attention to all the little details.",
    occasion: "Birthday decoration",
  },
  {
    name: "Saroh",
    quote:
      "The decoration looked amazing and matched our vision perfectly. Everything was neatly arranged, on time, and got lots of compliments.",
    occasion: "Event decoration",
  },
  {
    name: "Charvi Dholakia Nagar",
    quote:
      "Very accurate for timing and did decoration same as I asked to do. Highly recommend their work.",
    occasion: "Event decoration",
  },
  {
    name: "Prasanna Bhoite",
    quote:
      "They arranged everything perfectly for a welcome-home setup for our newborn son.",
    occasion: "Newborn welcome decoration",
  },
  {
    name: "Vandana Bahuguna",
    quote:
      "Very nice work. Cost effective and quick and cute. My mother cried with happiness. Thanks for making her 79 special.",
    occasion: "Birthday celebration",
  },
];

// Vite reads the public folder on start and on every build.
function CustomerPhotos() {
  const [failed, setFailed] = useState([]);
  const photos = __REVIEW_PHOTOS__.filter((file) => !failed.includes(file));
  if (!photos.length) return null;

  return (
    <div
      className="customer-photo-grid"
      role="group"
      aria-label="Customer celebration photos"
    >
      {photos.map((file) => {
        const src = "/images/customer-reviews/" + file;
        const [, number, caption] = file.match(
          /^review-photo-(\d+)(?:-([a-z0-9-]+))?\./i,
        );
        const alt = caption
          ? caption.replaceAll("-", " ")
          : "Customer celebration photo " + number;
        return (
          <a
            key={file}
            href={src}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open full photo in a new tab — ${alt}`}
          >
            <img
              src={src}
              alt={alt}
              loading="lazy"
              decoding="async"
              onError={() => setFailed((previous) => [...previous, file])}
            />
            <span aria-hidden="true">
              <ArrowUpRight size={18} />
            </span>
          </a>
        );
      })}
    </div>
  );
}

export default function Reviews() {
  return (
    <section className="reviews-section section" id="reviews">
      <div className="container">
        <div className="reviews-heading">
          <div>
            <div className="eyebrow">
              <span></span> CUSTOMER REVIEWS
            </div>
            <h2>
              In their <em>own words.</em>
            </h2>
            <p>
              Read excerpts from families who shared their experience on Google.
            </p>
          </div>
          <div className="google-rating-card">
            <div className="google-wordmark">
              <span>G</span> Google reviews
            </div>
            <div className="google-rating-line">
              <strong>4.9</strong>
              <span className="rating-out-of">/ 5</span>
            </div>
            <div
              className="review-stars"
              aria-label="Google rating 4.9 out of 5"
            >
              ★★★★★
            </div>
            <span className="review-count">
              From 177 reviews at last update
            </span>
            <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noreferrer">
              Read all Google reviews <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
        <div className="reviews-grid">
          {customerReviews.map((review) => (
            <article className="review-card" key={review.name}>
              <div className="review-card-top">
                <span className="quote-mark" aria-hidden="true">
                  “
                </span>
                <span className="review-source">Google review</span>
              </div>
              <blockquote>{review.quote}</blockquote>
              <div className="review-author">
                <span className="review-avatar">{review.name.charAt(0)}</span>
                <span>
                  <strong>{review.name}</strong>
                  <small>{review.occasion}</small>
                </span>
              </div>
            </article>
          ))}
        </div>
        <div className="customer-photos-panel">
          <div className="customer-photos-icon">
            <Images size={25} />
          </div>
          <div className="customer-photos-copy">
            <span>SHARED BY OUR CUSTOMERS</span>
            <h3>Photos from our customers</h3>
            <p>
              Browse photos and reviews on our Google Maps listing under Pranjal
              Decoration.
            </p>
          </div>
          <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noreferrer">
            Open photos & reviews <ArrowUpRight size={16} />
          </a>
        </div>
        <CustomerPhotos />
        <div className="reviews-footnote">
          Selected review excerpts. Open Google for the latest rating and
          feedback.
        </div>
      </div>
    </section>
  );
}
