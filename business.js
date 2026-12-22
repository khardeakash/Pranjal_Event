export const phone1 = "7620010722";
export const phone2 = "9763040450";
export const WHATSAPP = "91" + phone1;
export const GOOGLE_REVIEWS_URL =
  "https://www.google.com/maps/place/Pranjal+Decoration/@18.5332103,73.9302338,17z/data=!4m18!1m9!3m8!1s0x3bc2c38eb5af8689:0x375798c235f7c80b!2sPranjal+Decoration!8m2!3d18.5332052!4d73.9328087!9m1!1b1!16s%2Fg%2F11l308knr1!3m7!1s0x3bc2c38eb5af8689:0x375798c235f7c80b!8m2!3d18.5332052!4d73.9328087!9m1!1b1!16s%2Fg%2F11l308knr1?entry=ttu";

export const services = [
  {
    name: "Birthday Celebrations",
    slug: "birthday",
    marathi: "वाढदिवस समारंभ",
  },
  {
    name: "Anniversary",
    slug: "anniversary",
    marathi: "अॅनिव्हर्सरी",
  },
  {
    name: "Baby Shower",
    slug: "baby-shower",
    marathi: "डोहाळे जेवण",
  },
  {
    name: "Ring Ceremony",
    slug: "ring-ceremony",
    marathi: "रिंग सेरेमनी",
  },
  {
    name: "Naming Ceremony",
    slug: "naming-ceremony",
    marathi: "नामकरण समारंभ",
  },
  {
    name: "Shop Opening",
    slug: "opening-ceremony",
    marathi: "दुकान उद्घाटन",
  },
  {
    name: "Surprise Decoration",
    slug: "surprise-decoration",
    marathi: "सरप्राइज डेकोरेशन",
  },
  {
    name: "Corporate Events",
    slug: "corporate-events",
    marathi: "कंपनी समारंभ",
  },
];

export function bookingUrl(event, design) {
  const params = new URLSearchParams({ event });
  if (design) params.set("design", design);
  return "/?" + params + "#booking";
}
