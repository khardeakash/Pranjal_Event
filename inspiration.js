// Inspiration photos are stored locally. Each source points to the original photographer.
const idea = (filename, title, alt, width, height, author, source) => ({
  src: "/images/inspiration/" + filename + ".webp",
  title,
  alt,
  width,
  height,
  author,
  source,
});

export const banner = idea(
  "evening-venue",
  // "Chandeliers and palms",
  "Warm chandeliers and flowers in an evening reception venue",
  1080,
  720,
  // "Konark Weddings",
  "https://unsplash.com/photos/elegant-wedding-venue-with-chandeliers-and-floral-arrangements-AzvGCVHGPCE",
);

export const inspiration = {
  "surprise-decoration": {
    inspiration: true,
    preview: 2,
    label: "Surprise Decoration",
    heading: "Surprise decorations",
    intro:
      "Plan a birthday reveal at home, a candlelit table for two or a room filled with roses.",
    photos: [
      idea(
        "surprise-decoration-01",
        "Rose petal surprise",
        "A heart balloon, red ribbons and rose petals on a white bed",
        1080,
        719,
        "Turnando Alzaman",
        "https://unsplash.com/photos/a-bed-decorated-with-red-rose-petals-and-heart-shaped-items-Qt-Lzw89n2o",
      ),
      idea(
        "surprise-decoration-02",
        "Golden birthday lights",
        "An illuminated number 18 inside a white and gold balloon hoop",
        1080,
        720,
        "Gabriel Tudor",
        "https://unsplash.com/photos/illuminated-number-18-with-balloon-decorations-V-yhwaT6JrY",
      ),
      idea(
        "surprise-decoration-03",
        "Candlelit dinner",
        "Candlelight and vases of pink flowers on a dinner table",
        1080,
        1620,
        "Filipp Romanovski",
        "https://unsplash.com/photos/a-table-setting-with-a-floral-centerpiece-and-lit-candles-JIcLfbDASXg",
      ),
      idea(
        "surprise-decoration-04",
        "Pink balloon party",
        "A birthday table framed with pink balloons and gold stars",
        1080,
        720,
        "Onkar Singh",
        "https://unsplash.com/photos/a-festive-birthday-celebration-decorated-with-balloons-D31ZvQgI9z8",
      ),
    ],
  },
  "corporate-events": {
    inspiration: true,
    preview: 0,
    label: "Corporate Events",
    heading: "Corporate event decor",
    intro:
      "Plan the lighting, seating and table styling for a conference, company dinner or awards night.",
    photos: [
      idea(
        "corporate-events-01",
        "Evening banquet",
        "Round dining tables, floral arrangements and pendant lighting in a warm hall",
        1080,
        720,
        "Filip Rankovic Grobgaard",
        "https://unsplash.com/photos/elegant-event-space-set-with-round-tables-for-dining-EJQnHC6GEe8",
      ),
      idea(
        "corporate-events-02",
        "Conference hall",
        "White tables and chairs facing projection screens in a modern meeting space",
        1080,
        721,
        "CHUTTERSNAP",
        "https://unsplash.com/photos/conference-room-with-round-tables-Q_KdjKxntH8",
      ),
      idea(
        "corporate-events-03",
        "Awards night",
        "Purple stage lighting above rows of banquet tables",
        1080,
        720,
        "Compagnons",
        "https://unsplash.com/photos/a-room-filled-with-lots-of-tables-and-chairs-Uhfb85y_B-U",
      ),
      idea(
        "corporate-events-04",
        "Table flowers",
        "Bright floral centrepieces and glassware along a dining table",
        1080,
        721,
        "CHUTTERSNAP",
        "https://unsplash.com/photos/elegant-table-setting-with-floral-centerpiece-aEnH4hJ_Mrs",
      ),
    ],
  },
};
