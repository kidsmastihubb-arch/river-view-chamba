import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  BedDouble,
  BusFront,
  CalendarDays,
  CarFront,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleAlert,
  Clock3,
  Compass,
  DoorOpen,
  HeartHandshake,
  House,
  Landmark,
  Map,
  MapPin,
  MapPinned,
  Maximize2,
  Menu,
  MessageCircle,
  Mountain,
  Navigation,
  Phone,
  Quote,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  WalletCards,
  Utensils,
  Waves,
  X,
} from "lucide-react";
import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";

import imageExterior from "../assets/image.png";
import imageRoomClassic from "../assets/image-2.png";
import imageBathClassic from "../assets/image-3.png";
import imageRoomContemporary from "../assets/image-4.png";
import imageRoomFamily from "../assets/image-5.png";
import imageBathModern from "../assets/image-6.png";
import imageBathDark from "../assets/image-7.png";
import imageRoomBright from "../assets/image-8.png";
import imageRiver from "../assets/image-9.png";
import imageRoomWarm from "../assets/image-10.png";
import {
  bookingEnquirySchema,
  buildBookingWhatsAppUrl,
  type BookingEnquiryValues,
} from "../lib/booking-enquiry";

export const Route = createFileRoute("/")({
  component: Index,
});

type BookingFormState = {
  guestName: string;
  guestPhone: string;
  checkIn: string;
  checkOut: string;
  adults: string;
  children: string;
  accommodationPreference: BookingEnquiryValues["accommodationPreference"];
  additionalMessage: string;
};

type IconComponent = typeof Waves;

type GalleryImage = {
  src: string;
  alt: string;
  label: string;
};

const phoneNumber = "+91 88941 33094";
const phoneHref = "tel:+918894133094";
const directionsUrl =
  "https://www.google.com/maps/search/?api=1&query=River+View+Guest+House+Jansali+Chamba+Himachal+Pradesh";
const mapEmbedUrl =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d430463.79976015625!2d75.51418158906249!3d32.552887!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391cbd63cc3c6bc9%3A0xb7f66d3ae60acc03!2sRiver%20view%20guest%20house%20%F0%9F%8F%A0!5e0!3m2!1sen!2sin!4v1797222272385!5m2!1sen!2sin";

const heroSlides = [
  { src: imageRiver, eyebrow: "Riverside mornings", title: "Stay close to the quiet rhythm of Chamba." },
  { src: imageExterior, eyebrow: "Warmly welcoming", title: "A familiar, comfortable base for your mountain days." },
  { src: imageRoomContemporary, eyebrow: "Simple comforts", title: "Rest well, then step out into the hills." },
];

const galleryImages: GalleryImage[] = [
  { src: imageExterior, alt: "River View Guest House exterior lit at night", label: "A warm welcome" },
  { src: imageRiver, alt: "Ravi River and green hills viewed from nearby", label: "The river nearby" },
  { src: imageRoomContemporary, alt: "Bright guest room with a wooden bed", label: "A restful room" },
  { src: imageRoomClassic, alt: "Classic guest room with patterned bedding", label: "Simple comforts" },
  { src: imageRoomFamily, alt: "Spacious room with multiple sleeping arrangements", label: "Room to settle in" },
  { src: imageRoomBright, alt: "Contemporary guest room with a wide window", label: "Light-filled stays" },
  { src: imageRoomWarm, alt: "Warm-toned guest room with a large bed", label: "Feel at home" },
  { src: imageBathModern, alt: "Clean modern bathroom with white fixtures", label: "Fresh details" },
];

const navItems = [
  { label: "About", target: "about" },
  { label: "Stay", target: "stay" },
  { label: "Gallery", target: "gallery" },
  { label: "Nearby", target: "nearby" },
  { label: "Contact", target: "contact" },
];

const features: { icon: IconComponent; title: string; text: string }[] = [
  { icon: Waves, title: "Riverside surroundings", text: "Enjoy the scenic natural setting around the Ravi River and green hills." },
  { icon: BusFront, title: "Convenient location", text: "Near the New Bus Stand on NH 154A, making arrival and onward travel easy." },
  { icon: BedDouble, title: "Comfortable rooms", text: "Simple, welcoming accommodation for travellers taking in Chamba." },
  { icon: ShieldCheck, title: "Clean accommodation", text: "Guest feedback highlights clean rooms and a cared-for stay." },
  { icon: WalletCards, title: "Budget-friendly", text: "An economical choice for overnight stays and longer explorations." },
  { icon: HeartHandshake, title: "Helpful hospitality", text: "Guests have reported friendly and helpful hosts during their stay." },
];

const accommodationCards: { image: string; title: string; text: string; tag: string }[] = [
  { image: imageRoomContemporary, title: "Standard guest rooms", text: "A relaxed space to recharge between walks, errands, and days around town.", tag: "Everyday ease" },
  { image: imageRoomFamily, title: "Family accommodation", text: "A welcoming option for families looking for a convenient base in Chamba.", tag: "Together time" },
  { image: imageRoomBright, title: "Spacious multi-bedroom options", text: "Explore descriptive options for groups; please enquire about current arrangements.", tag: "Room to gather" },
];

const destinations: { icon: IconComponent; title: string; text: string; number: string }[] = [
  { icon: Landmark, title: "Chaugan Ground", text: "A historic open ground known for local atmosphere, cultural activities, and heritage surroundings.", number: "01" },
  { icon: Compass, title: "Bhuri Singh Museum", text: "Discover Chamba’s art, history, traditions, and rich cultural heritage.", number: "02" },
  { icon: Waves, title: "Ravi River", text: "Take in the river surroundings and the beautiful natural landscapes around Jansali.", number: "03" },
  { icon: House, title: "Chamba town", text: "Wander traditional markets, architecture, and the distinctive cultural character of Chamba.", number: "04" },
  { icon: CarFront, title: "Local travel & sightseeing", text: "Local taxi and travel services may be available nearby for exploring the region.", number: "05" },
];

const essentials = [
  { icon: BusFront, title: "New Bus Stand", distance: "Nearby location", note: "A practical arrival point close to the property." },
  { icon: CarFront, title: "Bhdrkali Taxi Service", distance: "Approx. 130 m", note: "For local travel enquiries; availability may vary." },
  { icon: Navigation, title: "Aroma Travel Desk", distance: "Approx. 360 m", note: "A nearby travel convenience, subject to current operations." },
  { icon: Utensils, title: "New Light Punjabi Dhaba", distance: "Approx. 490 m", note: "A nearby food option; please confirm current availability." },
  { icon: Utensils, title: "Grill Inn", distance: "Approx. 510 m", note: "A nearby dining option; please confirm current availability." },
  { icon: MapPinned, title: "Chamba town attractions", distance: "Approx. 1.5–2 km", note: "Approximate location guidance for town exploration." },
];

const amenityItems: { icon: IconComponent; title: string; detail: string }[] = [
  { icon: Sparkles, title: "Clean guest rooms", detail: "Reported by guests" },
  { icon: ShieldCheck, title: "Clean accommodation", detail: "A simple, cared-for stay" },
  { icon: BusFront, title: "Bus stand access", detail: "Near the New Bus Stand" },
  { icon: Map, title: "NH 154A location", detail: "Easy road access" },
  { icon: Waves, title: "Riverside surroundings", detail: "Scenic natural setting" },
  { icon: WalletCards, title: "Budget-friendly", detail: "For practical travel" },
  { icon: Users, title: "Family-friendly options", detail: "Please enquire directly" },
];

const faqs = [
  { question: "Where is River View Guest House located?", answer: "It is at H43F+3CW, NH 154A, near New Bus Stand, Jansali, Chamba, Himachal Pradesh 176310, India." },
  { question: "Is the guest house near Chamba New Bus Stand?", answer: "Yes. The guest house is described as being near the New Bus Stand along NH 154A." },
  { question: "How can I contact the property?", answer: "Call +91 88941 33094 directly. You can also use the enquiry form to prepare a WhatsApp message." },
  { question: "How can I enquire about room availability?", answer: "Send your dates and preferences through the enquiry form, then complete the conversation on WhatsApp with the property." },
  { question: "Does the property offer family accommodation?", answer: "Family accommodation options are presented as a descriptive grouping. Please contact the property to confirm current arrangements." },
  { question: "Are rooms budget-friendly?", answer: "The property is described as budget accommodation. Please contact the property directly for current availability and arrangements." },
  { question: "Can I request a riverside or scenic-view room?", answer: "You may ask directly in your enquiry, but scenic views or specific room placement are not guaranteed." },
  { question: "How can I get directions to the guest house?", answer: "Use the Get Directions buttons on this page to open the property location in Google Maps." },
];

const initialForm: BookingFormState = {
  guestName: "",
  guestPhone: "",
  checkIn: "",
  checkOut: "",
  adults: "1",
  children: "0",
  accommodationPreference: "unsure",
  additionalMessage: "",
};

function Index() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [heroIndex, setHeroIndex] = useState(0);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [form, setForm] = useState<BookingFormState>(initialForm);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [formMessage, setFormMessage] = useState("");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 32);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setHeroIndex((current) => (current + 1) % heroSlides.length);
    }, 6500);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const revealElements = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    revealElements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (target: string) => {
    document.getElementById(target)?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  const handleFormChange = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setFormErrors((current) => ({ ...current, [name]: "" }));
    setFormMessage("");
  };

  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = bookingEnquirySchema.safeParse(form);
    if (!result.success) {
      const nextErrors: Record<string, string> = {};
      result.error.issues.forEach((issue) => {
        const field = issue.path[0];
        if (typeof field === "string" && !nextErrors[field]) nextErrors[field] = issue.message;
      });
      setFormErrors(nextErrors);
      setFormMessage("Please check the highlighted fields before continuing.");
      return;
    }

    setFormErrors({});
    setFormMessage("Your enquiry is ready to send. Please complete the conversation on WhatsApp to contact the property.");
    window.open(buildBookingWhatsAppUrl(result.data), "_blank", "noopener,noreferrer");
  };

  const currentHero = heroSlides[heroIndex] ?? heroSlides[0]!;
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: "River View Guest House",
    alternateName: ["River View Bhawan", "River View Sarai Bhawan"],
    telephone: "+91 88941 33094",
    address: {
      "@type": "PostalAddress",
      streetAddress: "H43F+3CW, NH 154A, Near New Bus Stand, Jansali",
      addressLocality: "Chamba",
      addressRegion: "Himachal Pradesh",
      postalCode: "176310",
      addressCountry: "IN",
    },
    aggregateRating: { "@type": "AggregateRating", ratingValue: "4.2", reviewCount: "45" },
    hasMap: directionsUrl,
  };

  return (
    <main className="site-shell">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <header className={`site-nav ${scrolled ? "site-nav-scrolled" : ""}`}>
        <div className="nav-inner">
          <button className="brand-mark" onClick={() => scrollTo("top")} aria-label="Back to the top">
            <span className="brand-symbol"><Waves size={17} strokeWidth={1.5} /></span>
            <span><strong>River View</strong><small>Guest House · Chamba</small></span>
          </button>
          <nav className="desktop-nav" aria-label="Primary navigation">
            {navItems.map((item) => <button key={item.target} onClick={() => scrollTo(item.target)}>{item.label}</button>)}
          </nav>
          <a className="nav-cta" href="#enquiry" onClick={() => setMobileMenuOpen(false)}>Book your stay <ArrowRight size={15} /></a>
          <button className="mobile-menu-button" onClick={() => setMobileMenuOpen((open) => !open)} aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"} aria-expanded={mobileMenuOpen}>
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        <div className={`mobile-nav ${mobileMenuOpen ? "mobile-nav-open" : ""}`}>
          {navItems.map((item) => <button key={item.target} onClick={() => scrollTo(item.target)}>{item.label}<ArrowRight size={16} /></button>)}
          <a href={phoneHref} onClick={() => setMobileMenuOpen(false)}><Phone size={16} /> Call the property</a>
        </div>
      </header>

      <section id="top" className="hero-section" style={{ backgroundImage: `linear-gradient(90deg, rgba(12, 28, 23, .88) 0%, rgba(12, 28, 23, .58) 45%, rgba(12, 28, 23, .2) 100%), url(${currentHero.src})` }}>
        <div className="hero-content page-width">
          <div className="hero-copy reveal is-visible">
            <div className="eyebrow hero-eyebrow"><span className="eyebrow-line" /> {currentHero.eyebrow} · Chamba</div>
            <h1>{currentHero.title}</h1>
            <p className="hero-description">Welcome to River View Guest House, a comfortable and welcoming stay near New Bus Stand, Jansali. Enjoy convenient access, peaceful surroundings, and the natural beauty of the Ravi River.</p>
            <div className="hero-actions">
              <button className="button button-primary" onClick={() => scrollTo("stay")}>Explore our stay <ArrowRight size={16} /></button>
              <a className="button button-light" href={phoneHref}><Phone size={16} /> Call now</a>
              <a className="button button-ghost-light" href={directionsUrl} target="_blank" rel="noreferrer"><Navigation size={16} /> Directions</a>
            </div>
            <div className="hero-proof"><div className="rating-stars"><Star size={15} fill="currentColor" /><strong>4.2</strong></div><span className="proof-divider" /><span>45 Google reviews</span><span className="proof-divider" /><span>Near New Bus Stand</span></div>
          </div>
          <div className="hero-aside reveal is-visible">
            <div className="hero-aside-card"><span className="hero-aside-label">The setting</span><strong>Where the hills meet the river.</strong><p>Jansali, Chamba · Himachal Pradesh</p></div>
          </div>
        </div>
        <div className="hero-footer page-width"><div className="hero-dots" aria-label="Hero slides">{heroSlides.map((slide, index) => <button key={slide.src} className={index === heroIndex ? "active" : ""} onClick={() => setHeroIndex(index)} aria-label={`Show slide ${index + 1}`} />)}</div><button className="scroll-cue" onClick={() => scrollTo("about")}><span>Scroll to explore</span><ArrowDown size={16} /></button><span className="hero-count">0{heroIndex + 1} <i>/ 0{heroSlides.length}</i></span></div>
      </section>

      <section id="about" className="about-section section-pad">
        <div className="page-width about-grid">
          <div className="about-visual reveal"><div className="image-frame about-image"><img src={imageExterior} alt="River View Guest House exterior at night" /></div><div className="image-caption"><MapPin size={15} /><span>Jansali, Chamba</span><span className="caption-rule" /><span>01 / 06</span></div><div className="about-stamp"><span>Riverside</span><strong>stay</strong><small>Est. Chamba</small></div></div>
          <div className="about-copy reveal"><div className="eyebrow"><span className="eyebrow-line" /> A place to arrive well</div><h2>A comfortable stay in the heart of Chamba.</h2><p className="lead-copy">River View Guest House, also known locally as River View Bhawan, offers a simple and welcoming accommodation experience in Jansali, Chamba.</p><p>Located along NH 154A near the New Bus Stand, the property is a convenient choice for travellers looking for comfortable accommodation and easy access to the town. Around you, the Ravi River and surrounding hills bring a quieter rhythm to every stay.</p><div className="about-list"><div><Check size={15} /><span>Conveniently near New Bus Stand</span></div><div><Check size={15} /><span>Easy access from NH 154A</span></div><div><Check size={15} /><span>Clean, basic accommodation</span></div><div><Check size={15} /><span>Friendly hospitality reported by guests</span></div></div><button className="text-link" onClick={() => scrollTo("contact")}>Find your way here <ArrowRight size={16} /></button></div>
        </div>
      </section>

      <section className="features-section section-pad section-paper">
        <div className="page-width"><div className="section-heading centered reveal"><div className="eyebrow"><span className="eyebrow-line" /> The River View difference</div><h2>Made for the way you travel.</h2><p>Everything you need for a restful, well-placed stay in Chamba — without the fuss.</p></div><div className="feature-grid">{features.map(({ icon: Icon, title, text }, index) => <article className="feature-card reveal" key={title} style={{ transitionDelay: `${index * 60}ms` }}><span className="feature-number">0{index + 1}</span><div className="feature-icon"><Icon size={22} strokeWidth={1.5} /></div><h3>{title}</h3><p>{text}</p><ArrowRight className="feature-arrow" size={18} /></article>)}</div></div>
      </section>

      <section id="stay" className="stay-section section-pad">
        <div className="page-width"><div className="section-heading split-heading reveal"><div><div className="eyebrow"><span className="eyebrow-line" /> Rest & reset</div><h2>Simple comforts for a relaxing stay.</h2></div><p>Find a comfortable place to rest after exploring the beautiful landscapes and attractions of Chamba. These are descriptive stay groupings — please enquire about current arrangements.</p></div><div className="stay-grid">{accommodationCards.map((card, index) => <article className={`stay-card stay-card-${index + 1} reveal`} key={card.title}><div className="stay-image"><img src={card.image} alt={card.title} loading="lazy" /><span className="stay-tag">{card.tag}</span></div><div className="stay-card-copy"><span className="card-kicker">0{index + 1} / Accommodation</span><h3>{card.title}</h3><p>{card.text}</p><button className="text-link" onClick={() => scrollTo("enquiry")}>Call to enquire <ArrowRight size={16} /></button></div></article>)}</div></div>
      </section>

      <section className="riverside-section" style={{ backgroundImage: `linear-gradient(90deg, rgba(15, 40, 31, .92), rgba(15, 40, 31, .38)), url(${imageRiver})` }}><div className="page-width riverside-inner reveal"><div className="riverside-copy"><div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> The natural setting</div><h2>Wake up to the beauty of Chamba.</h2><p>Surrounded by the peaceful landscapes of Himachal Pradesh, River View Guest House offers a convenient base for travellers who appreciate scenic surroundings and the charm of the mountains.</p><div className="riverside-points"><span><Waves size={15} /> Ravi River surroundings</span><span><Mountain size={15} /> Scenic hill landscapes</span><span><Sparkles size={15} /> Peaceful atmosphere</span></div></div><div className="riverside-note"><span>“</span><p>A slower morning. A wider view. A warmer welcome.</p><small>— The River View feeling</small></div></div></section>

      <section id="nearby" className="destinations-section section-pad section-paper">
        <div className="page-width"><div className="section-heading centered reveal"><div className="eyebrow"><span className="eyebrow-line" /> Step outside</div><h2>Discover the beauty of Chamba.</h2><p>From local heritage to river landscapes, let the town set the pace for your visit.</p></div><div className="destination-grid">{destinations.map(({ icon: Icon, title, text, number }, index) => <article className={`destination-card destination-card-${index + 1} reveal`} key={title}><div className="destination-number">{number}</div><Icon className="destination-icon" size={26} strokeWidth={1.4} /><h3>{title}</h3><p>{text}</p><span className="destination-link">Explore nearby <ArrowUp size={15} /></span></article>)}</div></div>
      </section>

      <section className="essentials-section section-pad"><div className="page-width essentials-layout"><div className="essentials-intro reveal"><div className="eyebrow"><span className="eyebrow-line" /> Well placed</div><h2>Everything you need, close by.</h2><p>Being near the New Bus Stand makes it easier to settle in, find your bearings, and step into Chamba’s local rhythm.</p><a className="text-link" href={directionsUrl} target="_blank" rel="noreferrer">Open in Google Maps <ArrowRight size={16} /></a></div><div className="essentials-list">{essentials.map(({ icon: Icon, title, distance, note }) => <div className="essential-row reveal" key={title}><div className="essential-icon"><Icon size={19} /></div><div><h3>{title}</h3><p>{note}</p></div><span>{distance}</span></div>)}</div></div></section>

      <section className="amenities-section section-pad section-dark"><div className="page-width amenities-layout"><div className="amenities-copy reveal"><div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> Stay essentials</div><h2>The basics, thoughtfully covered.</h2><p>Reported features and location conveniences to help you plan with confidence. For anything specific, please confirm directly with the property.</p><a className="button button-outline-light" href={phoneHref}><Phone size={16} /> Confirm details</a></div><div className="amenity-grid">{amenityItems.map(({ icon: Icon, title, detail }, index) => <div className="amenity-item reveal" key={title}><div className="amenity-icon"><Icon size={19} /></div><div><h3>{title}</h3><p>{detail}</p></div><span>0{index + 1}</span></div>)}</div></div></section>

      <section className="reviews-section section-pad"><div className="page-width review-layout"><div className="review-score reveal"><span className="eyebrow"><span className="eyebrow-line" /> Guest perspective</span><div className="score-number">4.2<span>/5</span></div><div className="score-stars">{[1, 2, 3, 4, 5].map((star) => <Star key={star} size={17} fill={star < 5 ? "currentColor" : "none"} />)}</div><strong>45 Google reviews</strong><a className="text-link" href={directionsUrl} target="_blank" rel="noreferrer">Find us on Google Maps <ArrowRight size={16} /></a></div><div className="review-copy reveal"><Quote className="quote-mark" size={46} strokeWidth={1} /><h2>Experiences that make every stay special.</h2><p>Guest feedback points to the things that matter most when you are travelling through the hills: room cleanliness, helpful hosts, good value, a convenient location, and comfortable basic accommodation.</p><div className="review-highlights"><span><Check size={14} /> Room cleanliness</span><span><Check size={14} /> Helpful hosts</span><span><Check size={14} /> Good value</span><span><Check size={14} /> Convenient location</span></div></div></div></section>

      <section id="gallery" className="gallery-section section-pad section-paper"><div className="page-width"><div className="section-heading split-heading reveal"><div><div className="eyebrow"><span className="eyebrow-line" /> A glimpse inside</div><h2>See the River View feeling.</h2></div><p>Real photographs from the guest house — the spaces, the details, and the landscape around it.</p></div><div className="gallery-grid">{galleryImages.map((image, index) => <button className={`gallery-tile gallery-tile-${index + 1} reveal`} key={image.src} onClick={() => setLightboxIndex(index)} aria-label={`Open ${image.label}`}><img src={image.src} alt={image.alt} loading="lazy" /><span className="gallery-overlay"><span>{image.label}</span><Maximize2 size={17} /></span></button>)}</div></div></section>

      <section id="enquiry" className="enquiry-section section-pad"><div className="page-width enquiry-card"><div className="enquiry-intro reveal"><div className="enquiry-image" style={{ backgroundImage: `linear-gradient(rgba(15, 40, 31, .5), rgba(15, 40, 31, .72)), url(${imageRiver})` }}><div><div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> Plan slowly</div><h2>Plan your stay at River View.</h2><p>Looking for a comfortable stay in Chamba? Get in touch directly with our team to enquire about room availability and your travel dates.</p><a href={phoneHref} className="enquiry-phone"><Phone size={17} /> {phoneNumber}</a></div><div className="enquiry-bottom"><span>River View Guest House</span><span>Jansali · Chamba</span></div></div></div><form className="booking-form reveal" onSubmit={handleFormSubmit} noValidate><div className="form-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> Direct enquiries</div><h2>Tell us about your stay.</h2></div><MessageCircle size={25} /></div><div className="form-grid"><FormField label="Guest name" name="guestName" value={form.guestName} onChange={handleFormChange} placeholder="Your full name" error={formErrors["guestName"]} required /><FormField label="Phone number" name="guestPhone" value={form.guestPhone} onChange={handleFormChange} placeholder="+91 ..." error={formErrors["guestPhone"]} required /><FormField label="Check-in" name="checkIn" type="date" value={form.checkIn} onChange={handleFormChange} error={formErrors["checkIn"]} required /><FormField label="Check-out" name="checkOut" type="date" value={form.checkOut} onChange={handleFormChange} error={formErrors["checkOut"]} required /><FormField label="Adults" name="adults" type="number" min="1" max="50" value={form.adults} onChange={handleFormChange} error={formErrors["adults"]} required /><FormField label="Children" name="children" type="number" min="0" max="50" value={form.children} onChange={handleFormChange} error={formErrors["children"]} required /><label className="form-field form-field-wide"><span>Accommodation preference</span><select name="accommodationPreference" value={form.accommodationPreference} onChange={handleFormChange}><option value="unsure">Please advise</option><option value="standard">Standard guest room</option><option value="family">Family accommodation</option><option value="multi-bedroom">Multi-bedroom option</option></select></label><label className="form-field form-field-wide"><span>Additional message <em>Optional</em></span><textarea name="additionalMessage" value={form.additionalMessage} onChange={handleFormChange} placeholder="Any questions or preferences?" rows={3} /></label></div>{formMessage && <div className={`form-message ${Object.keys(formErrors).length ? "form-message-error" : ""}`}><span>{Object.keys(formErrors).length ? <CircleAlert size={17} /> : <Check size={17} />}</span>{formMessage}</div>}<button className="button button-primary form-submit" type="submit">Send booking enquiry <Send size={16} /></button><p className="form-note">Your message will open in WhatsApp. Availability and arrangements are confirmed directly with the property.</p></form></div></section>

      <section className="checkin-section"><div className="page-width checkin-card reveal"><div className="checkin-icon"><Clock3 size={23} /></div><div><span className="eyebrow"><span className="eyebrow-line" /> Before you arrive</span><h2>Arrival made simple.</h2></div><div className="checkin-details"><div><strong>Check-in</strong><span>Please confirm directly with the property.</span></div><div><strong>Check-out</strong><span>Please confirm directly with the property.</span></div></div><a href={phoneHref} className="text-link">Confirm arrival <ArrowRight size={16} /></a></div></section>

      <section id="contact" className="contact-section section-pad section-dark"><div className="page-width contact-layout"><div className="contact-copy reveal"><div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> Come find us</div><h2>Find us in Jansali, Chamba.</h2><div className="contact-address"><MapPin size={19} /><p>H43F+3CW, NH 154A,<br />Near New Bus Stand, Jansali,<br />Chamba, Himachal Pradesh 176310, India.</p></div><div className="contact-actions"><a className="button button-primary" href={phoneHref}><Phone size={16} /> Call the property</a><a className="button button-outline-light" href={directionsUrl} target="_blank" rel="noreferrer"><Navigation size={16} /> Get directions</a></div></div><div className="map-wrap reveal"><iframe src={mapEmbedUrl} title="River View Guest House location on Google Maps" loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade" /></div></div></section>

      <section className="faq-section section-pad"><div className="page-width faq-layout"><div className="faq-intro reveal"><div className="eyebrow"><span className="eyebrow-line" /> Good to know</div><h2>Questions, answered.</h2><p>Planning a visit to Chamba? Here are the details we can share clearly. For anything not verified, the property team is the best source.</p><a className="text-link" href={phoneHref}>Ask the property directly <ArrowRight size={16} /></a></div><div className="faq-list">{faqs.map((faq, index) => <div className={`faq-item reveal ${activeFaq === index ? "faq-open" : ""}`} key={faq.question}><button onClick={() => setActiveFaq(activeFaq === index ? null : index)} aria-expanded={activeFaq === index}><span>{faq.question}</span><ChevronDown size={18} /></button><div className="faq-answer"><p>{faq.answer}</p></div></div>)}</div></div></section>

      <section className="final-cta" style={{ backgroundImage: `linear-gradient(rgba(15, 40, 31, .84), rgba(15, 40, 31, .84)), url(${imageExterior})` }}><div className="page-width final-cta-inner reveal"><div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> Your next chapter</div><h2>Your Chamba stay starts here.</h2><p>Enjoy convenient accommodation, welcoming hospitality, and the natural charm of Chamba.</p><div className="final-actions"><a className="button button-primary" href={phoneHref}><Phone size={16} /> Call now</a><button className="button button-light" onClick={() => scrollTo("enquiry")}>Send booking enquiry <ArrowRight size={16} /></button><a className="button button-ghost-light" href={directionsUrl} target="_blank" rel="noreferrer"><Navigation size={16} /> Get directions</a></div></div></section>

      <footer className="site-footer"><div className="page-width footer-grid"><div className="footer-brand"><button className="brand-mark" onClick={() => scrollTo("top")}><span className="brand-symbol"><Waves size={17} strokeWidth={1.5} /></span><span><strong>River View</strong><small>Guest House · Chamba</small></span></button><p>A welcoming guest house in Jansali, Chamba, Himachal Pradesh, conveniently located near New Bus Stand on NH 154A.</p></div><div className="footer-links"><h3>Explore</h3><button onClick={() => scrollTo("about")}>About</button><button onClick={() => scrollTo("stay")}>Accommodation</button><button onClick={() => scrollTo("gallery")}>Gallery</button><button onClick={() => scrollTo("nearby")}>Nearby places</button></div><div className="footer-links"><h3>Contact</h3><a href={phoneHref}>{phoneNumber}</a><a href={directionsUrl} target="_blank" rel="noreferrer">Google Maps directions</a><span>H43F+3CW, NH 154A,<br />Jansali, Chamba 176310</span></div></div><div className="page-width footer-bottom"><span>© 2026 River View Guest House. All Rights Reserved.</span><span>River View Bhawan · River View Sarai Bhawan</span></div></footer>

      <div className="floating-actions"><a className="floating-whatsapp" href="https://wa.me/918894133094" target="_blank" rel="noreferrer" aria-label="Open WhatsApp"><MessageCircle size={20} /></a><a className="floating-call" href={phoneHref} aria-label="Call River View Guest House"><Phone size={19} /><span>Call now</span></a>{scrolled && <button className="floating-top" onClick={() => scrollTo("top")} aria-label="Back to top"><ArrowUp size={18} /></button>}</div>

      {lightboxIndex !== null && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo gallery" onClick={() => setLightboxIndex(null)}><button className="lightbox-close" onClick={() => setLightboxIndex(null)} aria-label="Close gallery"><X size={22} /></button><button className="lightbox-nav lightbox-prev" onClick={(event) => { event.stopPropagation(); setLightboxIndex((lightboxIndex - 1 + galleryImages.length) % galleryImages.length); }} aria-label="Previous photo"><ChevronLeft size={26} /></button><div className="lightbox-content" onClick={(event) => event.stopPropagation()}><img src={galleryImages[lightboxIndex]!.src} alt={galleryImages[lightboxIndex]!.alt} /><span>{galleryImages[lightboxIndex]!.label} · {lightboxIndex + 1} / {galleryImages.length}</span></div><button className="lightbox-nav lightbox-next" onClick={(event) => { event.stopPropagation(); setLightboxIndex((lightboxIndex + 1) % galleryImages.length); }} aria-label="Next photo"><ChevronRight size={26} /></button></div>}
    </main>
  );
}

function FormField({ label, name, value, onChange, placeholder, type = "text", min, max, error, required }: { label: string; name: string; value: string; onChange: (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void; placeholder?: string; type?: string; min?: string; max?: string; error?: string | undefined; required?: boolean }) {
  return <label className="form-field"><span>{label} {required && <em>Required</em>}</span><input name={name} value={value} onChange={onChange} placeholder={placeholder} type={type} min={min} max={max} aria-invalid={Boolean(error)} />{error && <small>{error}</small>}</label>;
}
