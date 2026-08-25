import { categoryLabel } from "@/lib/catalog";
import type {
  BusinessGoalId,
  GrowthSuggestion,
  MerchantProfile,
  PlanFeature,
  PlanPage,
  PlanSection,
  WebsitePlan,
} from "@/lib/types";

/**
 * PHASE 1 MOCK.
 *
 * This is the seam where the AI planning service will live. `generatePlan` is
 * intentionally pure and synchronous-in-spirit so that swapping it for
 * `await fetch("/api/plan", ...)` in phase 2 is a one-line change at the call
 * site — see `requestPlan` at the bottom of this file.
 */

type CategoryBlueprint = {
  positioning: (p: MerchantProfile) => string;
  hero: { headline: (p: MerchantProfile) => string; subline: string };
  corePages: PlanPage[];
  homepage: PlanSection[];
  features: PlanFeature[];
  growth: GrowthSuggestion[];
  tone: string;
  /** Goals we assume when the merchant says "recommend it for me". */
  impliedGoals: BusinessGoalId[];
};

const nameOf = (p: MerchantProfile) => p.businessName.trim() || "Your business";
const cityOf = (p: MerchantProfile) =>
  p.location.trim().split(",")[0]?.trim() || "your area";

const SERVICE_BUSINESS_GROWTH: GrowthSuggestion[] = [
  {
    title: "Create or improve your Google Business Profile",
    detail:
      "This is where most local customers find you before they ever see a website. Add hours, photos and your service list.",
    impact: "High",
  },
  {
    title: "Turn on online booking",
    detail:
      "Customers who can book at 11pm without calling you book more often. It also cuts down no-shows with reminders.",
    impact: "High",
  },
  {
    title: "Collect customer reviews consistently",
    detail:
      "Ask every happy customer for a review with a single link. Aim for a few new reviews every month.",
    impact: "Medium",
  },
  {
    title: "Add location-specific wording to your pages",
    detail:
      "Mentioning your neighborhood and nearby areas in your headings helps you show up in \"near me\" searches.",
    impact: "Medium",
  },
  {
    title: "Connect your Instagram photos to the website",
    detail:
      "Fresh work photos keep the page feeling alive without you rebuilding anything.",
    impact: "Quick win",
  },
];

const BLUEPRINTS: Record<string, CategoryBlueprint> = {
  barber: {
    positioning: (p) =>
      `A neighborhood barber shop in ${cityOf(p)} that wins on walk-ins, repeat clients and word of mouth. The website's job is to make booking a cut effortless and to show the quality of the work.`,
    hero: {
      headline: () => "Fresh cuts. Clean fades. Your neighborhood barber.",
      subline: "Book in seconds. Walk out sharp.",
    },
    corePages: [
      { name: "Home", purpose: "First impression, best work, one clear way to book" },
      { name: "Services", purpose: "Cuts, fades, beard work and grooming explained" },
      { name: "Pricing", purpose: "Straightforward price list so nobody has to ask" },
      { name: "About", purpose: "Your barbers, your story, why people keep coming back" },
      { name: "Gallery", purpose: "Real photos of real cuts — your strongest sales tool" },
      { name: "Contact / Location", purpose: "Map, hours, phone and directions" },
      { name: "Book Appointment", purpose: "Pick a barber, pick a time, done" },
    ],
    homepage: [
      { name: "Hero Section", detail: "Headline, a strong photo and a Book Now button" },
      { name: "Services", detail: "Your main service categories at a glance" },
      { name: "Popular Cuts", detail: "The three or four styles you're known for" },
      { name: "Why Choose Us", detail: "Experience, walk-ins welcome, no rushed cuts" },
      { name: "Gallery", detail: "A scrollable strip of your best recent work" },
      { name: "Customer Reviews", detail: "Google reviews pulled in automatically" },
      { name: "Location and Opening Hours", detail: "Map, hours and one-tap directions" },
      { name: "Book an Appointment", detail: "The closing call to action" },
    ],
    features: [
      { name: "Click-to-call", why: "Most barber shop traffic is on a phone, mid-decision" },
      { name: "Google Maps", why: "Walk-in customers need directions, not an address" },
      { name: "Appointment booking", why: "Fills quiet hours without you answering the phone" },
      { name: "WhatsApp messaging", why: "The channel your customers already use" },
      { name: "Service pricing", why: "Removes the awkward \"how much?\" phone call" },
      { name: "Photo gallery", why: "Your work sells the cut better than any copy" },
      { name: "Mobile-first design", why: "Nearly all your visitors arrive on a phone" },
      { name: "Customer reviews", why: "New customers trust other customers first" },
    ],
    growth: SERVICE_BUSINESS_GROWTH,
    tone: "Confident, local and friendly — like a barber who knows your name.",
    impliedGoals: [
      "more-customers",
      "show-services",
      "show-prices",
      "accept-bookings",
      "show-location",
      "build-trust",
    ],
  },
  salon: {
    positioning: (p) =>
      `A beauty business in ${cityOf(p)} where the decision is visual and the booking is personal. The website should showcase results and let clients reserve a stylist without a phone call.`,
    hero: {
      headline: (p) => `Look and feel your best at ${nameOf(p)}.`,
      subline: "Browse our treatments and book your appointment online.",
    },
    corePages: [
      { name: "Home", purpose: "Set the mood and get people to book" },
      { name: "Services", purpose: "Treatments grouped so they're easy to scan" },
      { name: "Pricing", purpose: "Clear prices per treatment and length" },
      { name: "Our Team", purpose: "The stylists, their specialities and their work" },
      { name: "Gallery", purpose: "Before-and-after results" },
      { name: "Contact / Location", purpose: "Map, hours, parking and phone" },
      { name: "Book Appointment", purpose: "Choose a treatment, stylist and time" },
    ],
    homepage: [
      { name: "Hero Section", detail: "Signature image with a Book Now button" },
      { name: "Signature Treatments", detail: "Your three highest-value services" },
      { name: "Meet the Team", detail: "Faces build bookings" },
      { name: "Results Gallery", detail: "Before-and-after photos" },
      { name: "Client Reviews", detail: "Social proof near the booking button" },
      { name: "Pricing Snapshot", detail: "Starting prices, no surprises" },
      { name: "Location and Hours", detail: "Map, hours and directions" },
      { name: "Book an Appointment", detail: "Closing call to action" },
    ],
    features: [
      { name: "Appointment booking", why: "Clients book outside your opening hours" },
      { name: "Stylist selection", why: "Regulars want their own stylist" },
      { name: "Photo gallery", why: "Beauty decisions are made with the eyes" },
      { name: "Click-to-call", why: "For the questions a form can't answer" },
      { name: "Service pricing", why: "Filters out mismatched enquiries" },
      { name: "Google Maps", why: "Helps first-time clients arrive on time" },
      { name: "Customer reviews", why: "Trust is the biggest barrier for a new client" },
      { name: "Mobile-first design", why: "Booking happens on a phone, usually in the evening" },
    ],
    growth: SERVICE_BUSINESS_GROWTH,
    tone: "Warm, polished and reassuring.",
    impliedGoals: [
      "more-customers",
      "show-services",
      "accept-bookings",
      "build-trust",
      "show-location",
    ],
  },
  restaurant: {
    positioning: (p) =>
      `A restaurant in ${cityOf(p)} competing for a decision that's usually made in under a minute. The website has one job: make people hungry, then make it easy to come in or order.`,
    hero: {
      headline: (p) => `${nameOf(p)} — made fresh, served warm.`,
      subline: "See the menu, book a table or order for pickup.",
    },
    corePages: [
      { name: "Home", purpose: "Appetite first, then the next step" },
      { name: "Menu", purpose: "The full menu, readable on a phone" },
      { name: "About", purpose: "Your kitchen, your story, your people" },
      { name: "Gallery", purpose: "Food and room photography" },
      { name: "Reservations", purpose: "Book a table" },
      { name: "Order Online", purpose: "Pickup and delivery" },
      { name: "Contact / Location", purpose: "Map, hours and parking" },
    ],
    homepage: [
      { name: "Hero Section", detail: "One irresistible dish photo and a clear action" },
      { name: "Today's Highlights", detail: "Specials and signature plates" },
      { name: "Menu Preview", detail: "A taste of the menu with a link to the full one" },
      { name: "The Room", detail: "Photos of the space and the atmosphere" },
      { name: "Reviews", detail: "What guests say" },
      { name: "Hours and Location", detail: "Map, hours and directions" },
      { name: "Reserve or Order", detail: "The closing call to action" },
    ],
    features: [
      { name: "Digital menu", why: "Always current, no PDF to download" },
      { name: "Table reservations", why: "Captures bookings while you're serving" },
      { name: "Online ordering", why: "Pickup orders you don't pay commission on" },
      { name: "Click-to-call", why: "For last-minute questions and large parties" },
      { name: "Google Maps", why: "Getting there is part of the decision" },
      { name: "Photo gallery", why: "Food photography converts better than copy" },
      { name: "Opening hours", why: "The single most-searched detail about a restaurant" },
      { name: "Mobile-first design", why: "Almost every visit starts on a phone" },
    ],
    growth: [
      SERVICE_BUSINESS_GROWTH[0],
      {
        title: "Keep your menu and hours identical everywhere",
        detail:
          "Google, delivery apps and your site should agree. Mismatches cost you walk-ins and reviews.",
        impact: "High",
      },
      SERVICE_BUSINESS_GROWTH[2],
      {
        title: "Post your specials weekly",
        detail: "A simple weekly rhythm gives regulars a reason to come back.",
        impact: "Medium",
      },
      SERVICE_BUSINESS_GROWTH[4],
    ],
    tone: "Appetising, generous and local.",
    impliedGoals: [
      "more-customers",
      "show-services",
      "show-prices",
      "show-location",
      "get-calls",
    ],
  },
  cafe: {
    positioning: (p) =>
      `A café in ${cityOf(p)} that lives on regulars and passing trade. The website should make the place feel worth walking into and make hours and location impossible to miss.`,
    hero: {
      headline: (p) => `${nameOf(p)} — your morning, done properly.`,
      subline: "Fresh coffee, fresh baking, right around the corner.",
    },
    corePages: [
      { name: "Home", purpose: "Atmosphere and the essentials" },
      { name: "Menu", purpose: "Drinks, food and daily baking" },
      { name: "About", purpose: "Your beans, your bakers, your story" },
      { name: "Gallery", purpose: "The room, the counter, the coffee" },
      { name: "Contact / Location", purpose: "Map, hours and directions" },
    ],
    homepage: [
      { name: "Hero Section", detail: "A warm photo and today's hours" },
      { name: "What We Serve", detail: "Coffee, food, baking" },
      { name: "Menu Preview", detail: "Highlights with prices" },
      { name: "The Space", detail: "Photos and what it's good for — work, catch-ups, takeaway" },
      { name: "Reviews", detail: "Regulars in their own words" },
      { name: "Hours and Location", detail: "Map and one-tap directions" },
      { name: "Visit Us", detail: "The closing call to action" },
    ],
    features: [
      { name: "Opening hours", why: "The number one thing people check" },
      { name: "Google Maps", why: "Passing trade needs directions now" },
      { name: "Digital menu", why: "Easy to update when the baking changes" },
      { name: "Click-to-call", why: "Large orders and catering questions" },
      { name: "Photo gallery", why: "The room sells the visit" },
      { name: "Customer reviews", why: "First-time visitors compare before walking in" },
      { name: "Mobile-first design", why: "Searched on the move" },
      { name: "Social links", why: "Where your daily specials already live" },
    ],
    growth: SERVICE_BUSINESS_GROWTH,
    tone: "Warm, unfussy and neighbourly.",
    impliedGoals: ["more-customers", "show-services", "show-location", "build-trust"],
  },
  retail: {
    positioning: (p) =>
      `A retail business in ${cityOf(p)} where the website has to do the work of a shop window — show the range, build confidence, and get people to buy or visit.`,
    hero: {
      headline: (p) => `${nameOf(p)} — pieces worth coming in for.`,
      subline: "Browse the collection online or visit us in store.",
    },
    corePages: [
      { name: "Home", purpose: "Show the range and the character of the shop" },
      { name: "Shop", purpose: "Products, grouped and filterable" },
      { name: "About", purpose: "Who you are and what you stand for" },
      { name: "Gallery", purpose: "Product and in-store photography" },
      { name: "Contact / Location", purpose: "Map, hours and directions" },
      { name: "Cart & Checkout", purpose: "Buy without leaving the site" },
    ],
    homepage: [
      { name: "Hero Section", detail: "Featured product or collection" },
      { name: "Shop by Category", detail: "Let people self-select fast" },
      { name: "Best Sellers", detail: "Your proven products first" },
      { name: "Why Shop With Us", detail: "Returns, local delivery, personal service" },
      { name: "Customer Reviews", detail: "Proof before the purchase" },
      { name: "Visit the Store", detail: "Map, hours and directions" },
      { name: "Shop Now", detail: "The closing call to action" },
    ],
    features: [
      { name: "Product catalog", why: "The core of a retail site" },
      { name: "Online payments", why: "Capture the sale at the moment of interest" },
      { name: "Stock and pricing", why: "Avoids disappointed visits" },
      { name: "Photo gallery", why: "Product photography drives conversion" },
      { name: "Google Maps", why: "Many shoppers still want to come in" },
      { name: "Click-to-call", why: "For sizing, stock and reservations" },
      { name: "Customer reviews", why: "Reduces the risk of a first purchase" },
      { name: "Mobile-first design", why: "Most browsing happens on a phone" },
    ],
    growth: [
      SERVICE_BUSINESS_GROWTH[0],
      {
        title: "Add your products to Google Shopping",
        detail: "Free listings put your stock in front of people already searching to buy.",
        impact: "High",
      },
      SERVICE_BUSINESS_GROWTH[2],
      SERVICE_BUSINESS_GROWTH[3],
      SERVICE_BUSINESS_GROWTH[4],
    ],
    tone: "Considered, honest and welcoming.",
    impliedGoals: [
      "more-customers",
      "sell-products",
      "show-prices",
      "show-location",
      "build-trust",
    ],
  },
  fitness: {
    positioning: (p) =>
      `A fitness business in ${cityOf(p)} selling a change, not a product. The website should remove hesitation — show the space, the coaches, the prices, and offer an easy first step.`,
    hero: {
      headline: (p) => `Start where you are. ${nameOf(p)} takes it from there.`,
      subline: "Book a free intro session and see if we're a fit.",
    },
    corePages: [
      { name: "Home", purpose: "Motivate, then offer a low-risk first step" },
      { name: "Classes & Training", purpose: "What you offer and who it's for" },
      { name: "Pricing & Memberships", purpose: "Plans, clearly compared" },
      { name: "Coaches", purpose: "Credentials and personality" },
      { name: "Gallery", purpose: "The facility and the community" },
      { name: "Timetable", purpose: "When classes actually run" },
      { name: "Contact / Location", purpose: "Map, hours and parking" },
      { name: "Book a Free Session", purpose: "The conversion page" },
    ],
    homepage: [
      { name: "Hero Section", detail: "Strong image and a free-trial call to action" },
      { name: "What We Offer", detail: "Classes, personal training, programs" },
      { name: "Timetable Preview", detail: "This week at a glance" },
      { name: "Meet the Coaches", detail: "Trust is built person to person" },
      { name: "Member Results", detail: "Stories and transformations" },
      { name: "Membership Pricing", detail: "Transparent plans" },
      { name: "Location and Hours", detail: "Map and directions" },
      { name: "Book Your Free Session", detail: "The closing call to action" },
    ],
    features: [
      { name: "Class booking", why: "Fills sessions and manages capacity" },
      { name: "Membership pricing", why: "Price is the number one objection" },
      { name: "Timetable", why: "Schedule fit decides whether they join" },
      { name: "Click-to-call", why: "For questions before committing" },
      { name: "Photo gallery", why: "People want to see the space first" },
      { name: "Customer reviews", why: "Results from real members persuade" },
      { name: "Google Maps", why: "Proximity is a deciding factor" },
      { name: "Mobile-first design", why: "Bookings happen on a phone" },
    ],
    growth: SERVICE_BUSINESS_GROWTH,
    tone: "Encouraging, direct and non-intimidating.",
    impliedGoals: [
      "more-customers",
      "show-services",
      "show-prices",
      "accept-bookings",
      "build-trust",
    ],
  },
  trades: {
    positioning: (p) =>
      `A home services business in ${cityOf(p)} where jobs are won by being reachable, credible and local. The website exists to turn an urgent search into a phone call.`,
    hero: {
      headline: (p) => `${cityOf(p)}'s reliable ${p.businessType || "local"} team.`,
      subline: "Fast response, fair pricing, work we stand behind.",
    },
    corePages: [
      { name: "Home", purpose: "Credibility and an immediate way to call" },
      { name: "Services", purpose: "Every job you take, plainly described" },
      { name: "Service Areas", purpose: "The neighborhoods you cover" },
      { name: "Pricing / Quotes", purpose: "How pricing works and how to get a quote" },
      { name: "Our Work", purpose: "Before-and-after project photos" },
      { name: "About", purpose: "Licenses, insurance, years in business" },
      { name: "Contact", purpose: "Phone, form and hours including emergencies" },
    ],
    homepage: [
      { name: "Hero Section", detail: "Headline with a large call button" },
      { name: "Services", detail: "The jobs you take, in the words customers use" },
      { name: "Why Choose Us", detail: "Licensed, insured, guaranteed, on time" },
      { name: "Recent Work", detail: "Before-and-after photos" },
      { name: "Service Areas", detail: "Neighborhoods and travel radius" },
      { name: "Customer Reviews", detail: "Proof from local jobs" },
      { name: "Request a Quote", detail: "Short form: name, phone, what's wrong" },
    ],
    features: [
      { name: "Click-to-call", why: "Urgent jobs are won by whoever answers first" },
      { name: "Quote request form", why: "Captures leads outside working hours" },
      { name: "WhatsApp messaging", why: "Customers can send a photo of the problem" },
      { name: "Service area map", why: "Stops calls you'd have to turn down" },
      { name: "Before-and-after gallery", why: "Quality of work is hard to describe in words" },
      { name: "Trust badges", why: "License and insurance details close the deal" },
      { name: "Customer reviews", why: "Letting a stranger into your home needs trust" },
      { name: "Mobile-first design", why: "Emergency searches happen on a phone" },
    ],
    growth: [
      SERVICE_BUSINESS_GROWTH[0],
      {
        title: "Add a page for each service area",
        detail:
          "A short page per neighborhood is the single most effective local SEO move for trades.",
        impact: "High",
      },
      SERVICE_BUSINESS_GROWTH[2],
      {
        title: "Photograph every completed job",
        detail: "Two minutes on site becomes months of proof on your website.",
        impact: "Quick win",
      },
      SERVICE_BUSINESS_GROWTH[1],
    ],
    tone: "Straight-talking, dependable and local.",
    impliedGoals: [
      "more-customers",
      "show-services",
      "get-calls",
      "get-messages",
      "build-trust",
    ],
  },
  auto: {
    positioning: (p) =>
      `An auto services business in ${cityOf(p)}. Customers arrive worried about cost and honesty — the website should answer both before they call.`,
    hero: {
      headline: (p) => `Honest work on your car, done right at ${nameOf(p)}.`,
      subline: "Straight answers, clear pricing, no surprises.",
    },
    corePages: [
      { name: "Home", purpose: "Trust first, then a way to book or call" },
      { name: "Services", purpose: "Repairs and servicing explained plainly" },
      { name: "Pricing", purpose: "Common jobs with indicative prices" },
      { name: "Book a Service", purpose: "Drop-off scheduling" },
      { name: "About", purpose: "Certifications, warranty, experience" },
      { name: "Reviews", purpose: "Proof from local drivers" },
      { name: "Contact / Location", purpose: "Map, hours and phone" },
    ],
    homepage: [
      { name: "Hero Section", detail: "Headline with call and book buttons" },
      { name: "Services", detail: "Your most requested jobs" },
      { name: "Pricing Guide", detail: "Indicative prices build trust before contact" },
      { name: "Why Choose Us", detail: "Certified, warranty-backed, transparent" },
      { name: "Customer Reviews", detail: "Local drivers vouching for you" },
      { name: "Location and Hours", detail: "Map and directions" },
      { name: "Book Your Service", detail: "The closing call to action" },
    ],
    features: [
      { name: "Click-to-call", why: "Breakdowns don't wait for a form reply" },
      { name: "Service booking", why: "Smooths out your workshop schedule" },
      { name: "Service pricing", why: "Cost uncertainty is the main hesitation" },
      { name: "Google Maps", why: "Drivers need to know it's convenient" },
      { name: "Customer reviews", why: "Trust is the whole purchase decision" },
      { name: "WhatsApp messaging", why: "Send photos and quotes back and forth" },
      { name: "Photo gallery", why: "A clean workshop reassures people" },
      { name: "Mobile-first design", why: "Often searched roadside" },
    ],
    growth: SERVICE_BUSINESS_GROWTH,
    tone: "Plain-spoken, competent and trustworthy.",
    impliedGoals: [
      "more-customers",
      "show-services",
      "show-prices",
      "get-calls",
      "build-trust",
    ],
  },
  health: {
    positioning: (p) =>
      `A health and wellness practice in ${cityOf(p)}. Patients need reassurance and an easy first appointment — the website should feel calm, credible and simple.`,
    hero: {
      headline: (p) => `Care you can rely on at ${nameOf(p)}.`,
      subline: "Book an appointment in under a minute.",
    },
    corePages: [
      { name: "Home", purpose: "Reassure, then make booking obvious" },
      { name: "Treatments", purpose: "What you treat and how it works" },
      { name: "Our Team", purpose: "Qualifications and experience" },
      { name: "Pricing & Insurance", purpose: "Fees and what's covered" },
      { name: "New Patients", purpose: "What to expect on the first visit" },
      { name: "Contact / Location", purpose: "Map, hours, parking and accessibility" },
      { name: "Book Appointment", purpose: "The conversion page" },
    ],
    homepage: [
      { name: "Hero Section", detail: "Calm image with a Book Appointment button" },
      { name: "How We Help", detail: "Conditions and treatments in plain language" },
      { name: "Meet the Practitioners", detail: "Credentials and a human face" },
      { name: "What to Expect", detail: "Removes first-visit anxiety" },
      { name: "Patient Reviews", detail: "Reassurance from people like them" },
      { name: "Location and Hours", detail: "Map, parking and accessibility" },
      { name: "Book an Appointment", detail: "The closing call to action" },
    ],
    features: [
      { name: "Appointment booking", why: "Patients prefer booking without a phone call" },
      { name: "Click-to-call", why: "For urgent or complex questions" },
      { name: "Practitioner profiles", why: "Credentials are the trust signal" },
      { name: "Treatment pricing", why: "Cost clarity reduces drop-off" },
      { name: "Google Maps", why: "Accessibility and parking matter here" },
      { name: "Patient reviews", why: "Health decisions lean heavily on proof" },
      { name: "Secure contact form", why: "Enquiries handled with care" },
      { name: "Mobile-first design", why: "Booked on a phone, often after hours" },
    ],
    growth: SERVICE_BUSINESS_GROWTH,
    tone: "Calm, clear and professional.",
    impliedGoals: [
      "more-customers",
      "show-services",
      "accept-bookings",
      "build-trust",
      "show-location",
    ],
  },
  professional: {
    positioning: (p) =>
      `A professional services firm serving ${cityOf(p)}. Clients are buying judgement, so the website has to demonstrate expertise and make the first conversation easy to start.`,
    hero: {
      headline: (p) => `${nameOf(p)} — advice you can act on.`,
      subline: "Book a free consultation and let's talk about your situation.",
    },
    corePages: [
      { name: "Home", purpose: "Establish expertise and offer a first conversation" },
      { name: "Services", purpose: "What you do and who it's for" },
      { name: "About", purpose: "Credentials, experience and approach" },
      { name: "Case Studies", purpose: "Proof that your work produces results" },
      { name: "Pricing / Engagement", purpose: "How working together actually works" },
      { name: "Contact", purpose: "Consultation booking and enquiry form" },
    ],
    homepage: [
      { name: "Hero Section", detail: "Clear value proposition and a consultation button" },
      { name: "How We Help", detail: "Services framed around client problems" },
      { name: "Who We Work With", detail: "Helps the right clients self-identify" },
      { name: "Results", detail: "Case studies and outcomes" },
      { name: "About the Team", detail: "Credentials and experience" },
      { name: "Client Testimonials", detail: "Proof from named clients" },
      { name: "Book a Consultation", detail: "The closing call to action" },
    ],
    features: [
      { name: "Consultation booking", why: "The first conversation is the whole funnel" },
      { name: "Contact form", why: "Captures detail before you spend time on a call" },
      { name: "Case studies", why: "Expertise has to be shown, not claimed" },
      { name: "Click-to-call", why: "Some clients still prefer the phone" },
      { name: "Team profiles", why: "Clients hire people, not companies" },
      { name: "Client testimonials", why: "Third-party credibility" },
      { name: "Mobile-first design", why: "Read on the move between meetings" },
      { name: "Newsletter signup", why: "Keeps you present until they're ready" },
    ],
    growth: [
      SERVICE_BUSINESS_GROWTH[0],
      {
        title: "Publish one useful article a month",
        detail:
          "Answering the questions clients actually ask brings in people already looking for help.",
        impact: "Medium",
      },
      SERVICE_BUSINESS_GROWTH[2],
      {
        title: "Add a LinkedIn presence linked to the site",
        detail: "For professional services this is where referrals check you out.",
        impact: "Medium",
      },
      SERVICE_BUSINESS_GROWTH[3],
    ],
    tone: "Credible, precise and approachable.",
    impliedGoals: [
      "more-customers",
      "show-services",
      "get-messages",
      "build-trust",
      "accept-bookings",
    ],
  },
  events: {
    positioning: (p) =>
      `A visual, project-based business in ${cityOf(p)}. Clients decide from the portfolio and then need availability and pricing fast.`,
    hero: {
      headline: (p) => `${nameOf(p)} — moments worth keeping.`,
      subline: "See the work, check availability, get a quote.",
    },
    corePages: [
      { name: "Home", purpose: "Lead with the work" },
      { name: "Portfolio", purpose: "Full galleries by type of event" },
      { name: "Packages & Pricing", purpose: "What's included at each level" },
      { name: "About", purpose: "Your style and how you work" },
      { name: "Availability", purpose: "Check dates before enquiring" },
      { name: "Contact / Enquire", purpose: "Enquiry form with date and event type" },
    ],
    homepage: [
      { name: "Hero Section", detail: "Your single strongest image, full width" },
      { name: "Featured Work", detail: "Three or four recent projects" },
      { name: "Packages", detail: "Clear tiers with starting prices" },
      { name: "How It Works", detail: "Enquiry to delivery in a few steps" },
      { name: "Client Reviews", detail: "Testimonials with photos" },
      { name: "Check Availability", detail: "Date-first enquiry form" },
      { name: "Get in Touch", detail: "The closing call to action" },
    ],
    features: [
      { name: "Portfolio gallery", why: "The portfolio is the product" },
      { name: "Enquiry form with date", why: "Availability is the first question" },
      { name: "Package pricing", why: "Filters enquiries to serious clients" },
      { name: "WhatsApp messaging", why: "Fast back-and-forth while planning" },
      { name: "Client testimonials", why: "One-off events are high-trust purchases" },
      { name: "Instagram feed", why: "Keeps the site fresh between projects" },
      { name: "Mobile-first design", why: "Portfolios get shared and viewed on phones" },
      { name: "Fast image loading", why: "Heavy galleries lose impatient visitors" },
    ],
    growth: [
      SERVICE_BUSINESS_GROWTH[4],
      SERVICE_BUSINESS_GROWTH[0],
      SERVICE_BUSINESS_GROWTH[2],
      {
        title: "Ask for a testimonial with every delivery",
        detail: "Attach the request to handing over the final gallery — the best possible moment.",
        impact: "Quick win",
      },
      SERVICE_BUSINESS_GROWTH[3],
    ],
    tone: "Visual, personal and calm.",
    impliedGoals: [
      "more-customers",
      "show-services",
      "show-prices",
      "get-messages",
      "build-trust",
    ],
  },
};

const GENERIC_BLUEPRINT: CategoryBlueprint = {
  positioning: (p) =>
    `A local business serving ${cityOf(p)}. The website's job is to explain clearly what you do, build enough trust for a first contact, and make getting in touch effortless.`,
  hero: {
    headline: (p) => `${nameOf(p)} — here to help, right here in ${cityOf(p)}.`,
    subline: "Find out what we do and get in touch in one tap.",
  },
  corePages: [
    { name: "Home", purpose: "Explain the business and offer a next step" },
    { name: "Services", purpose: "What you offer, in plain language" },
    { name: "About", purpose: "Your story and why people should trust you" },
    { name: "Gallery", purpose: "Photos of your work or your space" },
    { name: "Contact / Location", purpose: "Phone, hours, map and a form" },
  ],
  homepage: [
    { name: "Hero Section", detail: "Headline, supporting line and a clear action" },
    { name: "What We Do", detail: "Your main services at a glance" },
    { name: "Why Choose Us", detail: "The reasons customers pick you" },
    { name: "Gallery", detail: "Photos that prove the quality" },
    { name: "Customer Reviews", detail: "Social proof" },
    { name: "Location and Opening Hours", detail: "Map, hours and directions" },
    { name: "Get in Touch", detail: "The closing call to action" },
  ],
  features: [
    { name: "Click-to-call", why: "The fastest path from interest to conversation" },
    { name: "Contact form", why: "Captures enquiries outside opening hours" },
    { name: "Google Maps", why: "Local customers need to find you" },
    { name: "Photo gallery", why: "Photos do the persuading" },
    { name: "Customer reviews", why: "New customers trust other customers" },
    { name: "Opening hours", why: "One of the most-checked details" },
    { name: "Mobile-first design", why: "Most local searches happen on a phone" },
    { name: "WhatsApp messaging", why: "Low-friction way to start a conversation" },
  ],
  growth: SERVICE_BUSINESS_GROWTH,
  tone: "Clear, friendly and trustworthy.",
  impliedGoals: ["more-customers", "show-services", "get-calls", "build-trust"],
};

/** Extra pages we add when a merchant explicitly asks for something. */
const GOAL_PAGES: Partial<Record<BusinessGoalId, PlanPage>> = {
  "accept-bookings": {
    name: "Book Appointment",
    purpose: "Pick a service and a time without calling",
    reason: "You said you want to accept bookings",
  },
  "sell-products": {
    name: "Shop",
    purpose: "Browse and buy your products online",
    reason: "You said you want to sell products",
  },
  "show-prices": {
    name: "Pricing",
    purpose: "Clear prices so nobody has to ask",
    reason: "You said you want to show your prices",
  },
  "show-services": {
    name: "Services",
    purpose: "Everything you offer, plainly described",
    reason: "You said you want to show your services",
  },
  "show-location": {
    name: "Contact / Location",
    purpose: "Map, hours, phone and directions",
    reason: "You said you want to show your location",
  },
  "build-trust": {
    name: "Reviews",
    purpose: "Customer reviews collected in one place",
    reason: "You said you want to build trust online",
  },
};

const GOAL_FEATURES: Partial<Record<BusinessGoalId, PlanFeature>> = {
  "get-calls": {
    name: "Click-to-call",
    why: "You said you want more calls — this makes the number one tap away",
  },
  "get-messages": {
    name: "WhatsApp messaging",
    why: "You said you want messages — this is the channel customers already use",
  },
  "accept-bookings": {
    name: "Appointment booking",
    why: "You said you want bookings — customers can reserve a time themselves",
  },
  "sell-products": {
    name: "Online payments",
    why: "You said you want to sell — checkout happens on your site",
  },
  "show-location": {
    name: "Google Maps",
    why: "You said location matters — an embedded map with directions",
  },
  "build-trust": {
    name: "Customer reviews",
    why: "You said you want to build trust — reviews do that faster than copy",
  },
};

const BACKEND_TOOLS: Record<string, string[]> = {
  booking: [
    "Online booking calendar with reminders",
    "Staff and availability management",
  ],
  commerce: ["Product catalog and stock", "Online payments and checkout"],
  base: [
    "Contact form inbox with notifications",
    "Customer list with visit history",
    "Lead tracking from first enquiry to won job",
    "Simple admin dashboard you can actually use",
  ],
};

function buildBackendTools(profile: MerchantProfile, goals: BusinessGoalId[]) {
  const tools = [...BACKEND_TOOLS.base];
  if (goals.includes("accept-bookings")) tools.unshift(...BACKEND_TOOLS.booking);
  if (goals.includes("sell-products")) tools.push(...BACKEND_TOOLS.commerce);
  if (profile.location.trim()) {
    tools.push("Opening hours and holiday closures you can edit yourself");
  }
  return tools;
}

function buildMarketingPlan(profile: MerchantProfile): string[] {
  const city = cityOf(profile);
  const type = profile.businessType
    ? categoryLabel(profile.businessType).toLowerCase()
    : "local business";
  return [
    `Claim and complete your Google Business Profile for "${type} in ${city}"`,
    "Local SEO: city and neighborhood wording across your page headings",
    "A review request link you can text to customers after every visit",
    "A simple monthly social calendar — four posts, reusing your website photos",
    "One seasonal promotion to bring back past customers",
    "Track which channel each new customer came from, so you spend where it works",
  ];
}

function dedupePages(pages: PlanPage[]): PlanPage[] {
  const seen = new Map<string, PlanPage>();
  for (const page of pages) {
    const key = page.name.toLowerCase();
    const existing = seen.get(key);
    // A goal-driven page wins over a default one so the "why" is shown.
    if (!existing || (!existing.reason && page.reason)) seen.set(key, page);
  }
  return [...seen.values()];
}

function dedupeFeatures(features: PlanFeature[]): PlanFeature[] {
  const seen = new Map<string, PlanFeature>();
  for (const feature of features) {
    const key = feature.name.toLowerCase();
    const existing = seen.get(key);
    if (!existing || feature.why.startsWith("You said")) seen.set(key, feature);
  }
  return [...seen.values()];
}

/**
 * Resolve the goals we plan against. When the merchant said "recommend it for
 * me" we fall back to the goals implied by their category — the whole point of
 * the product is that they never have to know.
 */
export function resolveGoals(profile: MerchantProfile): BusinessGoalId[] {
  const blueprint = BLUEPRINTS[profile.businessType] ?? GENERIC_BLUEPRINT;
  if (profile.goalsAutoRecommended || profile.goals.length === 0) {
    return blueprint.impliedGoals;
  }
  return profile.goals;
}

export function generatePlan(profile: MerchantProfile): WebsitePlan {
  const blueprint = BLUEPRINTS[profile.businessType] ?? GENERIC_BLUEPRINT;
  const goals = resolveGoals(profile);

  const goalPages = goals
    .map((g) => GOAL_PAGES[g])
    .filter((p): p is PlanPage => Boolean(p));
  const pages = dedupePages([...blueprint.corePages, ...goalPages]);

  const goalFeatures = goals
    .map((g) => GOAL_FEATURES[g])
    .filter((f): f is PlanFeature => Boolean(f));
  const features = dedupeFeatures([...goalFeatures, ...blueprint.features]).slice(0, 10);

  const homepageSections = [...blueprint.homepage];
  if (goals.includes("sell-products") && !homepageSections.some((s) => /shop|product/i.test(s.name))) {
    homepageSections.splice(2, 0, {
      name: "Featured Products",
      detail: "A few products people can buy straight from the homepage",
    });
  }

  return {
    positioning: blueprint.positioning(profile),
    heroHeadline: blueprint.hero.headline(profile),
    heroSubline: blueprint.hero.subline,
    pages,
    homepageSections,
    features,
    growth: blueprint.growth,
    backendTools: profile.addons.includes("backend")
      ? buildBackendTools(profile, goals)
      : [],
    marketingPlan: profile.addons.includes("marketing")
      ? buildMarketingPlan(profile)
      : [],
    estimatedPages: pages.length,
    toneOfVoice: blueprint.tone,
  };
}

/**
 * PHASE 2 SEAM. Replace the body with a call to the planning API. The UI only
 * ever awaits this function, so nothing downstream needs to change.
 */
export async function requestPlan(profile: MerchantProfile): Promise<WebsitePlan> {
  return generatePlan(profile);
}
