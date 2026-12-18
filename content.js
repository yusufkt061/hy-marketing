/* =====================================================================
   HY MARKETING — ALL SITE TEXT AND PRICES LIVE IN THIS FILE
   ---------------------------------------------------------------------
   How to edit:
   - Change anything between quotes "like this". Keep the quotes.
   - Prices are plain numbers (no $ sign, no commas): 1000, not "$1,000".
   - Lists use [ ... ] with items separated by commas.
   - Save the file and refresh the page to see your change.
   - Anything marked  // PLACEHOLDER  is waiting for your real info.
   ===================================================================== */

window.SITE = {

  /* ---------- Basics ---------- */
  brand: "HY Marketing",
  area: "North Jersey",
  ctaLabel: "Get a free sample video",   // the main button, used all over the page

  instagramHandle: "@hymarketing",                       // PLACEHOLDER: your real handle
  instagramUrl: "https://instagram.com/hymarketing",     // PLACEHOLDER: link to your profile
  email: "hello@hymarketing.com",                        // PLACEHOLDER: where form messages go

  /* Paste a form service URL here (for example Formspree: "https://formspree.io/f/abcdwxyz")
     so the contact form sends straight to your inbox. Leave it "" and the form
     opens the visitor's email app with everything filled in instead. See README.md. */
  formEndpoint: "",

  /* ---------- 1. Hero ---------- */
  hero: {
    kicker: "Short-form video for local businesses",
    headline: "Get your business seen by everyone scrolling nearby.",
    sub: "We film, edit and post Reels, TikToks and Shorts for North Jersey restaurants, barbershops, gyms, shops and cafes. You run your business. We handle the videos.",
    note: "Free sample. No long contract."
  },
  businessTypes: ["Restaurants", "Barbershops", "Gyms", "Shops", "Cafes"],

  /* ---------- 2. How it works ---------- */
  howTitle: "How it works",
  steps: [
    { title: "We film at your business", text: "We come to you. No studio, no set-up, nothing to prepare." },
    { title: "We edit", text: "We cut it into short videos with captions, music and a strong first second." },
    { title: "We post", text: "We post to your accounts on a steady schedule, so you never have to think about it." }
  ],
  approveNote: "You approve every video before it goes up.",
  aboutNote: "HY Marketing is Hadi and Yusuf. The people you talk to are the people who film and edit your videos.",

  /* ---------- 3. Our work ----------
     Hidden for now. Change showWork to true to put the section back
     (and its "Work" link in the top menu).
     To add a real video: put the file in the "videos" folder, then set
     video: "videos/your-file.mp4"  (and optionally a cover image in poster).
     Vertical 9:16 MP4 works best. Keep files small (under ~15 MB). */
  showWork: false,
  workTitle: "Our work",
  workSub: "Real videos for real local spots. More coming soon.",
  caseStudy: {
    label: "Case study #1",
    client: "Local store",            // PLACEHOLDER: the store's name, once they say it's OK
    video: "",                        // e.g. "videos/case-study-1.mp4"
    poster: "",                       // e.g. "videos/case-study-1.jpg"
    period: "",                       // PLACEHOLDER: e.g. "First 30 days"
    // PLACEHOLDER numbers. Leave "" to show an empty "to fill in" box.
    stats: [
      { name: "Views",     before: "", after: "" },
      { name: "Followers", before: "", after: "" }
    ]
  },
  work: [
    { label: "Restaurant", video: "", poster: "" },
    { label: "Barbershop", video: "", poster: "" },
    { label: "Gym",        video: "", poster: "" },
    { label: "Cafe",       video: "", poster: "" },
    { label: "Shop",       video: "", poster: "" }
  ],

  /* ---------- 4. Packages ---------- */
  packagesTitle: "Packages",
  packagesSub: "Monthly. Filming, editing and posting all included.",
  popularLabel: "Most popular",
  packages: [
    {
      name: "Starter", price: 450,
      videos: "6 videos", shoots: "2 shoots a month (every other week)",
      platforms: "Instagram Reels + TikTok",
      extras: ["Captions and hashtags"]
    },
    {
      name: "Meta", price: 650,
      videos: "8 videos", shoots: "2 shoots a month",
      platforms: "Instagram Reels, Instagram Stories, Facebook",
      extras: ["Captions", "Posting schedule"]
    },
    {
      name: "Growth", price: 1000, popular: true,
      videos: "12 videos", shoots: "Weekly shoots",
      platforms: "Instagram Reels, TikTok, YouTube Shorts, Facebook",
      extras: ["Captions", "Posting schedule", "Monthly results report"]
    },
    {
      name: "Full", price: 1500,
      videos: "20 videos", shoots: "Weekly shoots",
      platforms: "Every platform: Instagram Reels and Stories, TikTok, YouTube Shorts, Facebook",
      extras: ["Everything in Growth", "1 promo video for a sale or event", "Monthly planning call", "48-hour turnaround"]
    }
  ],

  /* ---------- 5. Add-ons ---------- */
  addonsTitle: "Add-ons",
  addons: [
    { name: "Extra video", price: 75 },
    { name: "15 edited photos from a shoot", price: 150 },
    { name: "Event or grand opening coverage", detail: "1 visit, 3 videos", price: 250 },
    { name: "Rush edit, posted within 24 hours", price: 50, unit: "per video" }
  ],

  /* ---------- 6. Founding client offer ----------
     Change spotsTaken as you sign founding clients (0, 1, 2 or 3).
     When all spots are taken the section says so and stops offering it. */
  founding: {
    title: "Founding client offer",
    spots: 3,
    spotsTaken: 0,
    package: "Growth",       // must match a package name above
    price: 700,
    months: 2,
    text: "We're taking on our first 3 clients at a lower price. In return, we ask for an honest testimonial once you've seen the results.",
    button: "Claim a founding spot",
    fullText: "All founding spots are taken. Thank you! Our regular packages are above."
  },

  /* ---------- 7. FAQ ---------- */
  faqTitle: "Questions",
  faq: [
    { q: "Do I have to be on camera?", a: "No. We can film your food, your space, your work and your team. If you want to be in the videos, great, but it's your call." },
    { q: "Do I approve videos before they post?", a: "Yes. We send you every video first, and you have 24 hours to approve it or ask for changes." },
    { q: "Is there a contract?", a: "No long contract. It's month to month. Just give us 2 weeks' notice to cancel." },
    { q: "When do I pay?", a: "On the 1st of each month, before filming." },
    { q: "Which areas do you cover?", a: "North Jersey. Not sure if you're close enough? Just ask." }
  ],

  /* ---------- 8. Contact ---------- */
  contact: {
    title: "Let's make your first video.",
    sub: "Tell us about your business. We'll reach out to set up a free sample video, no strings attached.",
    businessTypes: ["Restaurant", "Barbershop", "Gym", "Shop", "Cafe", "Other"],
    sampleOption: "Just the free sample for now",
    unsureOption: "Not sure yet",
    thanks: "Got it, thanks! We'll be in touch soon.",
    dmLine: "Or DM us on Instagram"
  },

  footer: "Short-form video for local businesses in North Jersey."
};
