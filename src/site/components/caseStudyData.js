import znoxArtwork from "../../assets/portfolio/znox.png";
import formeArtwork from "../../assets/portfolio/forme.png";
import roamArtwork from "../../assets/portfolio/roam.png";

export const caseStudies = {
  znox: {
    slug: "znox", name: "ZNOX", number: "01", category: "CRYPTO", focus: "TRADING TERMINAL",
    summary: "A bold landing page for a crypto trading terminal.", image: znoxArtwork,
    accent: "#f5cb48", light: "#f8e4af", footer: "case-footer-yellow", figure: "LANDING PAGE",
    challenge: "Trading should feel fast, not frantic.",
    problem: "Crypto traders juggle charts, wallets, and chains across too many tabs. Important signals get lost and decisions slow down.",
    direction: "ZNOX brings trading into one terminal. A bold orange and black interface keeps the key numbers, markets, and actions in view.",
    decisions: [
      ["Show the numbers", "Lead with volume, traders, and speed so trust lands in seconds."],
      ["Make trading simple", "Group the terminal, explorer, scoring, and execution into clear cards."],
      ["Get started fast", "Show a three step path from connect to fund to trade."],
    ],
    takeaway: "Speed is a feeling as much as a metric.",
    question: "Can a new trader understand what ZNOX does and finish the connect step in under a minute?",
    next: "forme",
  },
  forme: {
    slug: "forme", name: "FORME", number: "02", category: "E-COMMERCE", focus: "LUXURY FASHION",
    summary: "The art of less, shaped into a calm luxury fashion store.", image: formeArtwork,
    accent: "#d7ec76", light: "#edf4ca", footer: "case-footer-green", figure: "STOREFRONT",
    challenge: "Luxury should feel quiet, not crowded.",
    problem: "Fashion stores often shout. Heavy banners and busy grids pull attention away from the product itself.",
    direction: "FORME removes the noise. Editorial layouts, generous space, and a calm palette let each piece take center stage.",
    decisions: [
      ["Lead with the product", "Give each item room with large imagery and simple labels."],
      ["Edit the layout", "Use an editorial grid so browsing feels like turning a page."],
      ["Keep checkout calm", "Reduce steps and visual noise so buying feels effortless."],
    ],
    takeaway: "Let the product speak and the interface step back.",
    question: "Can a shopper find a piece they love and reach checkout without a single moment of doubt?",
    next: "roam",
  },
  roam: {
    slug: "roam", name: "ROAM", number: "03", category: "TRAVEL", focus: "SLOW TRAVEL",
    summary: "A landing page that makes slow travel feel worth the wait.", image: roamArtwork,
    accent: "#c0ccf5", light: "#e4e9fb", footer: "case-footer-blue", figure: "LANDING PAGE",
    challenge: "Some trips are better when they take longer.",
    problem: "Most travel sites rush people toward a booking. They bury the story, the places, and the pace that make a trip memorable.",
    direction: "ROAM slows the page down. Large imagery, calm pacing, and clear sections invite people to explore before they book.",
    decisions: [
      ["Set the pace", "Open with a calm hero that sets the tone for slow travel."],
      ["Tell the story", "Pair full bleed photography with short, human copy."],
      ["Invite the booking", "Keep one clear action in view without breaking the mood."],
    ],
    takeaway: "Slow design can still be easy to act on.",
    question: "Can a new visitor feel the mood of the trip and still find how to start planning it?",
    next: "znox",
  },
};
