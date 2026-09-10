import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState, type FormEvent, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import {
  ArrowLeft, ArrowRight, BarChart3, Check, ChevronRight, Dumbbell, Expand,
  ExternalLink, Instagram, MapPin, Menu, MessageCircle, Phone, Play, Quote,
  Snowflake, Star, UserRoundCheck, Users, X, Youtube,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { benefits, business, navItems, plans, reviews, training } from "@/lib/arena-data";
import heroImage from "@/assets/arena-hero.jpg";
import interiorImage from "@/assets/arena-interior.jpg";
import trainingImage from "@/assets/arena-training.jpg";
import equipmentImage from "@/assets/arena-equipment.jpg";
import socialAsset from "@/assets/fitnesswithsumit-followers.png.asset.json";

const description = "Arena Zone Fitness Club in Kasna, Greater Noida. Train with quality equipment, supportive trainers and a motivating fitness environment.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Arena Zone Fitness Club | Gym in Kasna, Greater Noida" },
      { name: "description", content: description },
      { name: "keywords", content: "Arena Zone Fitness Club, Arena Zone Gym, Gym in Kasna, Gym in Greater Noida, Fitness Club in Kasna, Gym near Rao Kasal Public School, Fitness Centre Greater Noida" },
      { property: "og:title", content: "Arena Zone Fitness Club | Gym in Kasna, Greater Noida" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Arena Zone Fitness Club | Gym in Kasna" },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": ["HealthClub", "LocalBusiness"],
        name: business.name,
        description,
        telephone: business.phoneDisplay,
        address: { "@type": "PostalAddress", streetAddress: "Gharbhare Road, Near Rao Kasal Public School, Block E", addressLocality: "Kasna, Greater Noida", addressRegion: "Uttar Pradesh", postalCode: "201312", addressCountry: "IN" },
        aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", reviewCount: "63", bestRating: "5" },
        sameAs: [business.instagram, business.youtube],
      }),
    }],
  }),
  component: Index,
});

const iconMap = { Dumbbell, UserRoundCheck, ChartNoAxesCombined: BarChart3, Users, Expand, Snowflake } as const;
const imageMap = { hero: heroImage, interior: interiorImage, training: trainingImage, equipment: equipmentImage } as const;

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) { setVisible(true); observer.disconnect(); }
    }, { threshold: 0.12 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={`${className} reveal ${visible ? "is-visible" : ""}`}>{children}</div>;
}

function Brand() {
  return <a href="#home" className="brand" aria-label="Arena Zone Fitness Club home"><span>ARENA <b>ZONE</b></span><small>FITNESS CLUB</small></a>;
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
    const sections = Array.from(document.querySelectorAll<HTMLElement>("section[id]"));
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) setActive(entry.target.id);
    }), { rootMargin: "-35% 0px -55%" });
    sections.forEach((section) => observer.observe(section));
    return () => { window.removeEventListener("scroll", onScroll); observer.disconnect(); };
  }, []);
  return (
    <header className={`site-nav ${scrolled ? "is-scrolled" : ""}`}>
      <div className="nav-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map(([label, id]) => <a key={`${label}-${id}`} href={`#${id}`} className={active === id ? "active" : ""}>{label}</a>)}
        </nav>
        <Button asChild className="desktop-join"><a href="#membership">Join now</a></Button>
        <Button variant="ghost" size="icon" className="menu-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((value) => !value)}>{open ? <X /> : <Menu />}</Button>
      </div>
      <nav className={`mobile-nav ${open ? "is-open" : ""}`} aria-label="Mobile navigation">
        {navItems.map(([label, id]) => <a key={`${label}-${id}`} href={`#${id}`} onClick={() => setOpen(false)}>{label}<ChevronRight /></a>)}
        <Button asChild><a href="#membership" onClick={() => setOpen(false)}>Join now</a></Button>
      </nav>
    </header>
  );
}

function Hero() {
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStart = useRef<number | null>(null);
  const change = useCallback((next: number) => setSlide((next + 2) % 2), []);
  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => setSlide((current) => (current + 1) % 2), 6000);
    return () => window.clearInterval(timer);
  }, [paused]);
  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowLeft") change(slide - 1);
    if (event.key === "ArrowRight") change(slide + 1);
  };
  const onPointerDown = (event: ReactPointerEvent) => { touchStart.current = event.clientX; setPaused(true); };
  const onPointerUp = (event: ReactPointerEvent) => {
    if (touchStart.current !== null && Math.abs(event.clientX - touchStart.current) > 50) change(slide + (event.clientX < touchStart.current ? 1 : -1));
    touchStart.current = null; window.setTimeout(() => setPaused(false), 1200);
  };
  return (
    <section id="home" className="hero" aria-roledescription="carousel" aria-label="Arena Zone highlights" tabIndex={0} onKeyDown={onKeyDown} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)} onPointerDown={onPointerDown} onPointerUp={onPointerUp}>
      <div className={`hero-slide slide-one ${slide === 0 ? "active" : ""}`} aria-hidden={slide !== 0}>
        <img src={heroImage} alt="Athlete standing among strength equipment in a dark gym" width={1920} height={1088} fetchPriority="high" />
        <div className="hero-shade" />
        <div className="page-shell hero-content">
          <p className="eyebrow"><MapPin /> Kasna, Greater Noida</p>
          <h1><span>Build your</span><strong>strength.</strong><span>Define your limits.</span></h1>
          <p className="hero-copy">Your fitness journey starts here. Train harder, move better, and become stronger at Arena Zone Fitness Club.</p>
          <div className="hero-rating"><b>4.9</b><span className="stars">★★★★★</span><small>63 Google Reviews</small></div>
          <div className="button-row"><Button size="lg" asChild><a href="#membership">Join Arena Zone <ArrowRight /></a></Button><Button size="lg" variant="outline" asChild><a href={business.phoneHref}><Phone /> Call now</a></Button></div>
        </div>
      </div>
      <div className={`hero-slide slide-two ${slide === 1 ? "active" : ""}`} aria-hidden={slide !== 1}>
        <img src={socialAsset.url} alt="Sumit Sharma celebrating more than two thousand Instagram followers" width={1672} height={941} />
        <div className="hero-shade social-shade" />
        <div className="page-shell social-hero-content">
          <p className="eyebrow">Thank you for the support</p><h2>2K+ <span>Followers</span></h2>
          <p>Follow the journey.<br />Stay consistent.<br />Keep growing.</p>
          <div className="button-row"><Button size="lg" asChild><a href={business.instagram} target="_blank" rel="noreferrer"><Instagram /> Follow on Instagram</a></Button><Button size="lg" variant="outline" asChild><a href={business.youtube} target="_blank" rel="noreferrer"><Youtube /> Watch on YouTube</a></Button></div>
        </div>
      </div>
      <Button size="icon" variant="outline" className="hero-arrow prev" aria-label="Previous slide" onClick={() => change(slide - 1)}><ArrowLeft /></Button>
      <Button size="icon" variant="outline" className="hero-arrow next" aria-label="Next slide" onClick={() => change(slide + 1)}><ArrowRight /></Button>
      <div className="hero-dots" role="tablist" aria-label="Choose slide">{[0, 1].map((item) => <button key={item} type="button" role="tab" aria-selected={slide === item} aria-label={`Show slide ${item + 1}`} className={slide === item ? "active" : ""} onClick={() => change(item)} />)}</div>
    </section>
  );
}

function SectionHeading({ label, title, text, align = "center" }: { label: string; title: string; text?: string; align?: "center" | "left" }) {
  return <div className={`section-heading ${align}`}><p className="eyebrow">{label}</p><h2>{title}</h2>{text && <p className="section-copy">{text}</p>}</div>;
}

function TrustStats() {
  const stats = [
    { icon: Star, value: "4.9★", label: "Google Rating" }, { icon: Users, value: "63+", label: "Google Reviews" },
    { icon: Dumbbell, value: "Quality", label: "Equipment" }, { icon: UserRoundCheck, value: "Friendly", label: "Training Environment" },
  ];
  return <section className="stats-band" aria-label="Arena Zone highlights"><div className="page-shell stats-grid">{stats.map(({ icon: Icon, value, label }, index) => <Reveal key={label} className={`stat delay-${index}`}><Icon /><strong>{value}</strong><span>{label}</span></Reveal>)}</div></section>;
}

function About() {
  return <section id="about" className="section band"><div className="page-shell split-grid"><Reveal className="media-frame"><img src={interiorImage} alt="Premium dark gym floor with racks and free weights" width={1600} height={1008} loading="lazy" /></Reveal><Reveal className="about-copy"><SectionHeading label="About Arena Zone" title="More than a gym. It's your training ground." align="left" /><p>Arena Zone Fitness Club is a welcoming fitness space in Kasna, Greater Noida, where you can focus on building a stronger, fitter and healthier you.</p><p>With quality equipment, a spacious workout area, air-conditioned environment and supportive trainers, we help you stay consistent and make real progress.</p><p>Whether you're a beginner or a fitness enthusiast, Arena Zone is a place to train, grow and feel your best.</p><Button asChild><a href="#trainer">Discover more <ArrowRight /></a></Button></Reveal></div></section>;
}

function Trainer() {
  return <section id="trainer" className="section trainer-section"><div className="page-shell trainer-grid"><Reveal className="trainer-visual"><img src={socialAsset.url} alt="Fitness trainer Sumit Sharma flexing in a 2K followers celebration graphic" width={1672} height={941} loading="lazy" /></Reveal><Reveal className="trainer-copy"><SectionHeading label="Meet your trainer" title="Train with purpose. Grow with consistency." align="left" /><h3>Sumit Sharma</h3><p className="trainer-role">Fitness Trainer · <a href={business.instagram} target="_blank" rel="noreferrer">@fitnesswithsumit__</a></p><p className="trainer-bio">🏋️ Fitness | Discipline | Growth<br />Consistency is the key 🔑</p><blockquote>Follow the journey.<br />Stay consistent.<br />Keep growing.</blockquote><div className="button-row"><Button asChild><a href={business.instagram} target="_blank" rel="noreferrer"><Instagram /> Follow on Instagram</a></Button><Button variant="outline" asChild><a href={business.youtube} target="_blank" rel="noreferrer"><Youtube /> Watch on YouTube</a></Button></div><p className="managed">Managed by <a href={business.management} target="_blank" rel="noreferrer">@yashxrathi1_</a></p></Reveal></div></section>;
}

function Benefits() {
  return <section className="section band"><div className="page-shell"><SectionHeading label="Why choose Arena Zone" title="A better you starts here" /><div className="benefit-grid">{benefits.map((item, index) => { const Icon = iconMap[item.icon]; return <Reveal key={item.title} className={`feature-card delay-${index % 4}`}><Icon /><h3>{item.title}</h3><p>{item.text}</p></Reveal>; })}</div></div></section>;
}

function Membership() {
  return <section id="membership" className="section"><div className="page-shell"><SectionHeading label="Membership plans" title="Choose a plan that fits your goals" text="Flexible options for every fitness journey. Contact us for current membership fees and available offers." /><div className="plan-grid">{plans.map((plan, index) => <Reveal key={plan.name} className={`plan-card ${plan.popular ? "featured" : ""} delay-${index}`}>{plan.popular && <span className="popular">Most popular</span>}<h3>{plan.name}</h3><strong>Contact for price</strong><p>{plan.description}</p><ul>{plan.features.map((feature) => <li key={feature}><Check />{feature}</li>)}</ul><Button variant={plan.popular ? "default" : "social"} asChild><a href="#contact">{plan.name === "Custom Plan" ? "Contact us" : "Enquire now"}</a></Button></Reveal>)}</div></div></section>;
}

function Training() {
  return <section id="training" className="section band"><div className="page-shell"><SectionHeading label="Training" title="Train with purpose" text="A range of training options to help you reach your fitness goals. Contact us to confirm current availability." /><div className="training-grid">{training.map((item, index) => <Reveal key={item.title} className={`training-card delay-${index % 4}`}><img src={imageMap[item.image]} alt={`${item.title} training environment`} width={1600} height={1008} loading="lazy" /><div className="training-overlay"><h3>{item.title}</h3><p>{item.description}</p><a href="#contact">Learn more <ArrowRight /></a></div></Reveal>)}</div></div></section>;
}

const gallery = [interiorImage, equipmentImage, trainingImage, heroImage];
function Facilities() {
  const [active, setActive] = useState<number | null>(null);
  const touchStart = useRef<number | null>(null);
  const close = useCallback(() => setActive(null), []);
  const move = useCallback((delta: number) => setActive((current) => current === null ? null : (current + delta + gallery.length) % gallery.length), []);
  useEffect(() => {
    if (active === null) return;
    const key = (event: KeyboardEvent) => { if (event.key === "Escape") close(); if (event.key === "ArrowLeft") move(-1); if (event.key === "ArrowRight") move(1); };
    document.body.style.overflow = "hidden"; window.addEventListener("keydown", key);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", key); };
  }, [active, close, move]);
  return <section id="facilities" className="section"><div className="page-shell"><div className="facilities-intro"><SectionHeading label="Our facilities" title="A premium workout experience" text="Well-maintained equipment, spacious workout areas and an air-conditioned environment designed for a focused workout." align="left" /><Button variant="outline" onClick={() => setActive(0)}>View gallery <Expand /></Button></div><div className="gallery-grid">{gallery.map((image, index) => <button type="button" key={image} onClick={() => setActive(index)} aria-label={`Open gym photo ${index + 1}`}><img src={image} alt={`Cinematic gym facility view ${index + 1}`} width={1600} height={1008} loading="lazy" /><span><Expand /> View</span></button>)}</div></div>{active !== null && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Facility image viewer" onPointerDown={(event) => { touchStart.current = event.clientX; }} onPointerUp={(event) => { if (touchStart.current !== null && Math.abs(event.clientX - touchStart.current) > 50) move(event.clientX < touchStart.current ? 1 : -1); touchStart.current = null; }}><Button variant="outline" size="icon" className="lightbox-close" aria-label="Close gallery" onClick={close}><X /></Button><Button variant="outline" size="icon" className="lightbox-prev" aria-label="Previous photo" onClick={() => move(-1)}><ArrowLeft /></Button><img src={gallery[active]} alt={`Expanded gym facility view ${active + 1}`} width={1600} height={1008} /><Button variant="outline" size="icon" className="lightbox-next" aria-label="Next photo" onClick={() => move(1)}><ArrowRight /></Button><p>{active + 1} / {gallery.length}</p></div>}</section>;
}

function Reviews() {
  return <section id="reviews" className="section band"><div className="page-shell"><div className="reviews-head"><SectionHeading label="Google reviews" title="What our members say" align="left" /><div className="review-score"><strong>4.9 / 5 <span>★</span></strong><small>63 Google Reviews</small></div></div><div className="review-grid">{reviews.map((review, index) => <Reveal key={review.name} className={`review-card delay-${index}`}><Quote /><div className="stars" aria-label="5 out of 5 stars">★★★★★</div><p>{review.text}</p><strong>{review.name}</strong></Reveal>)}</div><div className="center-action"><Button variant="outline" asChild><a href={`https://www.google.com/search?q=${encodeURIComponent("Arena Zone Fitness Club Kasna Greater Noida reviews")}`} target="_blank" rel="noreferrer">View more on Google <ExternalLink /></a></Button></div></div></section>;
}

function SocialSection() {
  return <section className="section social-section"><div className="page-shell social-grid"><Reveal className="social-visual"><img src={socialAsset.url} alt="Sumit Sharma's 2K plus followers celebration" width={1672} height={941} loading="lazy" /></Reveal><Reveal className="social-copy"><SectionHeading label="@fitnesswithsumit__" title="Follow the fitness journey" text="Stay consistent. Stay motivated. Keep growing." align="left" /><strong>2K+ <span>followers</span></strong><div className="button-row"><Button asChild><a href={business.instagram} target="_blank" rel="noreferrer"><Instagram /> Instagram</a></Button><Button variant="outline" asChild><a href={business.youtube} target="_blank" rel="noreferrer"><Youtube /> YouTube</a></Button></div></Reveal></div></section>;
}

function FinalCTA() {
  return <section className="final-cta"><img src={trainingImage} alt="Athletes training together in a dark modern gym" width={1600} height={1008} loading="lazy" /><div className="final-shade" /><Reveal className="page-shell final-content"><p className="eyebrow">Train strong. Live strong.</p><h2>Your next level starts today.</h2><p>Stop waiting for the perfect time. Start building the stronger version of yourself.</p><div className="button-row"><Button size="lg" asChild><a href={business.phoneHref}><Phone /> Call now</a></Button><Button size="lg" variant="outline" asChild><a href={business.directions} target="_blank" rel="noreferrer"><MapPin /> Get directions</a></Button></div></Reveal></section>;
}

type FormErrors = Partial<Record<"name" | "phone", string>>;
function Contact() {
  const [errors, setErrors] = useState<FormErrors>({});
  const [notice, setNotice] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault(); const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim(); const phone = String(form.get("phone") ?? "").trim();
    const next: FormErrors = {};
    if (!name) next.name = "Please enter your name.";
    else if (name.length > 100) next.name = "Please keep your name under 100 characters.";
    if (!phone) next.phone = "Please enter your phone number.";
    else if (!/^[+\d][\d\s-]{7,17}$/.test(phone)) next.phone = "Please enter a valid phone number.";
    setErrors(next); setNotice(Object.keys(next).length === 0);
  };
  return <section id="contact" className="section contact-section"><div className="page-shell"><div className="contact-grid"><div className="contact-info"><SectionHeading label="Find us in Kasna" title="Arena Zone Fitness Club" align="left" /><p><MapPin />{business.address}</p><a href={business.phoneHref}><Phone />{business.phoneDisplay}</a><div className="button-row"><Button asChild><a href={business.phoneHref}>Call us</a></Button><Button variant="outline" asChild><a href={business.directions} target="_blank" rel="noreferrer">Get directions</a></Button></div></div><div className="map-wrap"><iframe title="Map to Arena Zone Fitness Club in Kasna" src={business.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div><form onSubmit={submit} noValidate><h2>Ready to start?</h2><p>Send us your details and we'll help you take the next step.</p><label htmlFor="name">Your name <span>*</span></label><input id="name" name="name" type="text" maxLength={100} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "name-error" : undefined} />{errors.name && <small id="name-error" className="field-error">{errors.name}</small>}<label htmlFor="phone">Phone number <span>*</span></label><input id="phone" name="phone" type="tel" maxLength={18} aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? "phone-error" : undefined} />{errors.phone && <small id="phone-error" className="field-error">{errors.phone}</small>}<label htmlFor="goal">Fitness goal</label><select id="goal" name="goal" defaultValue=""><option value="" disabled>Select a goal</option><option>Strength</option><option>General fitness</option><option>Weight training</option><option>Contact us for details</option></select><label htmlFor="time">Preferred time</label><select id="time" name="time" defaultValue=""><option value="" disabled>Select a time</option><option>Morning</option><option>Afternoon</option><option>Evening</option></select><label htmlFor="message">Message</label><textarea id="message" name="message" maxLength={1000} rows={3} /><Button type="submit">Request a callback <ArrowRight /></Button>{notice && <p className="form-notice" role="status">Thanks — the form is ready. Please call or WhatsApp us while online submissions are being connected.</p>}</form></div></div></section>;
}

function Footer() {
  return <footer><div className="page-shell footer-grid"><div><Brand /><p>{business.tagline}</p></div><div><h3>Quick links</h3><nav>{navItems.map(([label, id]) => <a key={`${label}-${id}-footer`} href={`#${id}`}>{label}</a>)}</nav></div><div><h3>Follow</h3><a href={business.instagram} target="_blank" rel="noreferrer"><Instagram /> Instagram</a><a href={business.youtube} target="_blank" rel="noreferrer"><Youtube /> YouTube</a></div><div><h3>Contact</h3><a href={business.phoneHref}><Phone />{business.phoneDisplay}</a><p>{business.address}</p></div></div><div className="page-shell footer-bottom"><span>© 2026 Arena Zone Fitness Club. All rights reserved.</span><span>Stronger people. A healthier community.</span></div></footer>;
}

function Index() {
  return <><Navbar /><Hero /><TrustStats /><About /><Trainer /><Benefits /><Membership /><Training /><Facilities /><Reviews /><SocialSection /><FinalCTA /><Contact /><Footer /><a className="whatsapp" href={business.whatsapp} target="_blank" rel="noreferrer" aria-label="Chat with Arena Zone on WhatsApp"><MessageCircle /></a></>;
}
