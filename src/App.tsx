import { useEffect, useState } from "react";
import {
  Car,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Send,
  Star,
  X,
} from "lucide-react";
import Reviews from "./Reviews";
import {
  ABOUT_CARDS,
  IMG,
  JOURNEY,
  Logo,
  NAV,
  PHILOSOPHY,
  PHONES,
  Reveal,
  SERVICES,
  SNAPSHOT,
  SectionHeading,
  STATS,
  STRENGTHS,
  VEHICLE_SPECS,
  VISION,
  WHATSAPP,
} from "./site";

/* ------------------------------------------------------------------ */
function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? "bg-navy-950/95 shadow-xl backdrop-blur" : ""
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Logo />

        <nav className="hidden items-center gap-8 lg:flex">
          {NAV.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="text-sm font-medium text-white/80 transition hover:text-saffron-400"
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          {/* primary + secondary contact numbers */}
          <div className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-saffron-500 px-5 py-2.5 text-sm font-semibold text-navy-950 transition hover:bg-saffron-400">
            <Phone size={16} />
            <a href={`tel:+91${PHONES[0]}`} className="hover:underline">
              {PHONES[0]}
            </a>
            <span aria-hidden="true" className="h-4 w-px bg-navy-950/30" />
            <a href={`tel:+91${PHONES[1]}`} className="hover:underline">
              {PHONES[1]}
            </a>
          </div>
        </div>

        <button
          className="grid h-11 w-11 place-items-center rounded-lg text-white lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-navy-950 px-5 pb-6 pt-3 lg:hidden">
          {NAV.map(([label, href]) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="block border-b border-white/5 py-3 text-white/85"
            >
              {label}
            </a>
          ))}
          <a
            href="#reviews"
            onClick={() => setOpen(false)}
            className="block border-b border-white/5 py-3 text-white/85"
          >
            Reviews
          </a>
          <div className="mt-4 overflow-hidden rounded-full bg-saffron-500 text-navy-950">
            <a
              href={`tel:+91${PHONES[0]}`}
              className="flex items-center justify-center gap-2 py-3 font-semibold"
            >
              <Phone size={16} /> Call {PHONES[0]}
            </a>
            <a
              href={`tel:+91${PHONES[1]}`}
              className="block border-t border-navy-950/20 py-3 text-center font-semibold"
            >
              {PHONES[1]}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

/* ------------------------------------------------------------------ */
function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden bg-navy-950"
    >
      <img
        src={IMG.hero}
        alt="Maruti Suzuki Ertiga on a coastal road at sunset"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/80 to-navy-950/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-navy-950/50" />

      <div className="relative mx-auto w-full max-w-7xl px-5 pb-24 pt-32 sm:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-saffron-400/40 bg-saffron-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-saffron-400">
            <MapPin size={14} /> Mangaluru · Serving All India
          </span>

          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.08] text-white sm:text-5xl lg:text-7xl">
            Every Road Has a Story.{" "}
            <span className="italic text-saffron-400">
              Let's Make Yours Memorable.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
            Route 5 Tours &amp; Travels is an all-India tourist taxi service
            focused on making every journey comfortable, safe and affordable —
            from family vacations and temple visits to beaches, hill stations and
            historical destinations.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-saffron-500 px-7 py-3.5 font-semibold text-navy-950 shadow-lg shadow-saffron-500/30 transition hover:-translate-y-0.5 hover:bg-saffron-400"
            >
              Book Your Journey <Send size={18} />
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-3.5 font-semibold text-white transition hover:bg-white/10"
            >
              Explore Services
            </a>
          </div>

          <p className="mt-10 font-display text-xl italic text-white/70">
            Your Journey... Our Priority...
          </p>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-1.5 road-line opacity-80" />
    </section>
  );
}

function Stats() {
  return (
    <div className="relative z-10 mx-auto -mt-12 max-w-6xl px-5 sm:px-8">
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-navy-900/10 shadow-2xl shadow-navy-900/20 md:grid-cols-4">
        {STATS.map(([value, label]) => (
          <div key={label} className="bg-white px-6 py-7 text-center">
            <div className="font-display text-3xl font-bold text-navy-900">
              {value}
            </div>
            <div className="mt-1 text-xs font-semibold uppercase tracking-widest text-saffron-600">
              {label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
      <div className="grid items-center gap-14 lg:grid-cols-2">
        <Reveal className="relative">
          <img
            src={IMG.family}
            alt="Family enjoying a mountain tour"
            className="aspect-[4/3] w-full rounded-3xl object-cover shadow-2xl"
          />
          <div className="absolute -bottom-8 -right-2 hidden w-56 rounded-2xl bg-navy-900 p-5 text-white shadow-xl sm:block md:-right-8">
            <Star className="text-saffron-400" fill="currentColor" size={22} />
            <p className="mt-2 font-display text-lg font-semibold leading-snug">
              Same Roads... New Stories...
            </p>
          </div>
          <div className="pointer-events-none absolute inset-0 rounded-3xl border-2 border-saffron-500/40" />
        </Reveal>

        <div>
          <SectionHeading
            no="01"
            label="About Us"
            title="More Than Transportation. We Create Travel Experiences."
          />
          <Reveal delay={100} className="mt-6 space-y-4 text-lg leading-relaxed text-navy-800/80">
            <p>
              Route 5 Tours &amp; Travels was established with a simple idea: to
              make travelling easier, more comfortable and accessible for
              everyone.
            </p>
            <p>
              We understand that travelling is not just about reaching a
              destination. It is about spending quality time with family,
              exploring new places, enjoying beautiful journeys and creating
              memories.
            </p>
            <p>
              Our business focuses on providing tourist transportation using the
              Maruti Suzuki Ertiga ZXi, a spacious seven-seater vehicle suitable
              for families and small groups.
            </p>
          </Reveal>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {ABOUT_CARDS.map((card, i) => (
              <Reveal key={card.title} delay={i * 100}>
                <div className="h-full rounded-2xl border border-navy-900/10 bg-white p-5">
                  <card.icon className="text-saffron-600" />
                  <h3 className="mt-3 font-display text-lg font-bold">
                    {card.title}
                  </h3>
                  <p className="mt-1 text-sm text-navy-800/70">{card.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-8 text-navy-800/80">
            Our goal is to build customer relationships through quality service
            and make every trip a memorable experience.
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="bg-navy-950 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          no="02"
          label="Our Services"
          title="One Vehicle. Countless Destinations."
          light
        />
        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 100}>
              <article className="group relative h-[22rem] overflow-hidden rounded-3xl">
                <img
                  src={s.img}
                  alt={s.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/50 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <div className="mb-3 grid h-11 w-11 place-items-center rounded-xl bg-saffron-500 text-navy-950">
                    <s.icon size={22} />
                  </div>
                  <div className="text-xs font-bold tracking-widest text-saffron-400">
                    0{i + 1}
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">
                    {s.text}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Strengths() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
      <SectionHeading
        no="03"
        label="Our Strengths"
        title="The Little Things That Make Every Journey Better."
        center
      />
      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
        {STRENGTHS.map((s, i) => (
          <Reveal key={s.title} delay={i * 80}>
            <div className="group h-full rounded-3xl border border-navy-900/10 bg-white p-7 text-center transition hover:-translate-y-2 hover:border-saffron-500 hover:shadow-xl">
              <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-navy-900 text-saffron-400 transition group-hover:bg-saffron-500 group-hover:text-navy-950">
                <s.icon size={28} />
              </div>
              <h3 className="mt-5 font-display text-lg font-bold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-800/70">
                {s.text}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Vehicle() {
  return (
    <section
      id="vehicle"
      className="relative overflow-hidden bg-navy-900 py-24 lg:py-32"
    >
      <div className="absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-saffron-500/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          no="04"
          label="Our Vehicle"
          title="Meet the Vehicle Behind Every Journey."
          light
        />
        <div className="mt-14 grid gap-10 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <div className="overflow-hidden rounded-3xl shadow-2xl">
              <img
                src={IMG.hero}
                alt="Maruti Suzuki Ertiga ZXi exterior"
                className="aspect-[3/2] w-full object-cover"
              />
            </div>
            <div className="mt-5 overflow-hidden rounded-3xl shadow-2xl">
              <img
                src={IMG.interior}
                alt="Ertiga seven-seater interior"
                loading="lazy"
                className="aspect-[2/1] w-full object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={150} className="lg:col-span-2">
            <div className="rounded-3xl bg-white p-7 shadow-2xl sm:p-9">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-saffron-600">
                Primary Tourist Vehicle
              </span>
              <h3 className="mt-2 font-display text-3xl font-bold text-navy-900">
                Maruti Suzuki Ertiga ZXi
              </h3>
              <p className="mt-3 text-navy-800/75">
                Our primary tourist vehicle is selected to provide a balance of
                comfort, space and practicality.
              </p>
              <h4 className="mt-7 text-sm font-bold uppercase tracking-widest text-navy-900">
                Vehicle Specifications
              </h4>
              <dl className="mt-3 divide-y divide-navy-900/10">
                {VEHICLE_SPECS.map(([term, value]) => (
                  <div
                    key={term}
                    className="flex items-start justify-between gap-4 py-3"
                  >
                    <dt className="text-sm text-navy-800/60">{term}</dt>
                    <dd className="text-right text-sm font-semibold text-navy-900">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
              <a
                href="#contact"
                className="mt-7 flex items-center justify-center gap-2 rounded-full bg-navy-900 py-3.5 font-semibold text-white transition hover:bg-saffron-500 hover:text-navy-950"
              >
                Reserve This Vehicle <Send size={17} />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Journey() {
  return (
    <section
      id="journey"
      className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32"
    >
      <SectionHeading
        no="05"
        label="Our Journey So Far"
        title="From an Idea to a Travel Business."
      />
      <Reveal className="mt-5 max-w-2xl text-lg text-navy-800/75">
        Every business begins with an idea. Route 5 Tours &amp; Travels is built
        around the idea of providing convenient tourist transportation.
      </Reveal>

      <div className="relative mt-16">
        <div className="absolute bottom-0 left-6 top-0 w-px bg-gradient-to-b from-saffron-500 via-saffron-500/40 to-transparent lg:left-1/2" />
        <div className="space-y-10">
          {JOURNEY.map((step, i) => (
            <Reveal key={step.title}>
              <div
                className={`relative flex items-start gap-6 lg:w-1/2 ${
                  i % 2
                    ? "lg:ml-auto lg:pl-14"
                    : "lg:pr-14 lg:flex-row-reverse lg:text-right"
                }`}
              >
                <span
                  className={`absolute left-0 top-0 grid h-12 w-12 place-items-center rounded-full bg-navy-900 text-saffron-400 ring-4 ring-cream lg:left-auto ${
                    i % 2 ? "lg:-left-6" : "lg:-right-6"
                  }`}
                >
                  <step.icon size={20} />
                </span>
                <div className="ml-16 rounded-2xl border border-navy-900/10 bg-white p-6 shadow-sm lg:ml-0">
                  <div className="text-xs font-bold tracking-widest text-saffron-600">
                    STEP 0{i + 1}
                  </div>
                  <h3 className="mt-1 font-display text-xl font-bold uppercase">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-navy-800/75">{step.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Philosophy() {
  return (
    <section className="relative overflow-hidden py-24 lg:py-32">
      <img
        src={IMG.mist}
        alt=""
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-navy-950/85" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          no="06"
          label="Our Business Philosophy"
          title="Travel More. Worry Less."
          light
          center
        />
        <Reveal className="mx-auto mt-5 max-w-2xl text-center text-lg text-white/75">
          We believe that good transportation is an important part of a good
          travel experience. Our business is guided by four important principles:
        </Reveal>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PHILOSOPHY.map((p, i) => (
            <Reveal key={p.title} delay={i * 100}>
              <div className="h-full rounded-3xl border border-white/15 bg-white/10 p-7 backdrop-blur-md transition hover:bg-white/15">
                <p.icon className="text-saffron-400" size={32} />
                <h3 className="mt-4 font-display text-xl font-bold text-white">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  {p.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Snapshot() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
      <div className="grid gap-12 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <SectionHeading
            no="07"
            label="A Quick Business Snapshot"
            title="Small Details. One Big Vision."
          />
          <Reveal className="mt-8 hidden lg:block">
            <img
              src={IMG.hero}
              alt=""
              loading="lazy"
              className="aspect-[4/3] w-full rounded-3xl object-cover shadow-xl"
            />
          </Reveal>
        </div>
        <Reveal className="lg:col-span-3">
          <div className="overflow-hidden rounded-3xl border border-navy-900/10 bg-white shadow-lg">
            {SNAPSHOT.map(([term, value], i) => (
              <div
                key={term}
                className={`grid grid-cols-5 gap-4 px-6 py-4 sm:px-8 ${
                  i % 2 ? "bg-cream/60" : ""
                }`}
              >
                <div className="col-span-2 text-sm font-semibold uppercase tracking-wide text-saffron-600">
                  {term}
                </div>
                <div className="col-span-3 font-medium text-navy-900">
                  {value}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Vision() {
  return (
    <section id="vision" className="bg-navy-950 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              no="08"
              label="Our Vision for the Future"
              title="The Journey Doesn't End Here."
              light
            />
            <Reveal className="mt-6 space-y-4 text-lg leading-relaxed text-white/75">
              <p>
                Our ambition is to grow Route 5 Tours &amp; Travels into a
                well-established tourist transportation brand.
              </p>
              <p className="border-l-2 border-saffron-500 pl-5 font-display text-xl italic text-white">
                We believe that consistent service, customer trust and proper
                business management are the foundation of long-term success.
              </p>
            </Reveal>
          </div>

          <div>
            <Reveal>
              <p className="mb-5 text-sm font-semibold uppercase tracking-widest text-saffron-400">
                We plan to work towards
              </p>
            </Reveal>
            <ol className="space-y-3">
              {VISION.map((v, i) => (
                <Reveal key={v.text} delay={i * 60}>
                  <li className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-saffron-500/60 hover:bg-white/10">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-saffron-500 font-display text-lg font-bold text-navy-950">
                      {i + 1}
                    </span>
                    <span className="flex-1 text-white/90">{v.text}</span>
                    <v.icon
                      className="hidden text-saffron-400 sm:block"
                      size={20}
                    />
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    from: "",
    to: "",
    date: "",
    pax: "",
    note: "",
  });
  const [recipient, setRecipient] = useState(WHATSAPP);

  const set =
    (key: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm({ ...form, [key]: e.target.value });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const travelDate = form.date
      ? new Date(`${form.date}T00:00:00`).toLocaleDateString("en-IN", {
          day: "numeric",
          month: "long",
          year: "numeric",
        })
      : "Not specified";
    const message = [
      "Hello Route 5 Tours & Travels,",
      "Trip enquiry:",
      `Name: ${form.name.trim()}`,
      `Phone number: ${form.phone.trim()}`,
      `Pickup location: ${form.from.trim()}`,
      `Destination(s): ${form.to.trim()}`,
      `Travel date: ${travelDate}`,
      `Passengers: ${form.pax || "Not specified"}`,
      `Additional trip details: ${form.note.trim() || "Not provided"}`,
    ].join("\n\n");
    const whatsappUrl = new URL(`https://wa.me/${recipient}`);
    whatsappUrl.searchParams.set("text", message);
    window.open(whatsappUrl.toString(), "_blank", "noopener,noreferrer");
  };

  const input =
    "w-full rounded-xl border border-navy-900/15 bg-white px-4 py-3 text-sm outline-none transition focus:border-saffron-500 focus:ring-2 focus:ring-saffron-500/30";

  return (
    <section
      id="contact"
      className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32"
    >
      <SectionHeading
        no="09"
        label="Get In Touch"
        title="Contact Us"
      />
      <div className="mt-14 grid gap-8 lg:grid-cols-5">
        <Reveal className="lg:col-span-2">
          <div className="h-full rounded-3xl bg-navy-900 p-8 text-white shadow-2xl">
            <h3 className="font-display text-2xl font-bold">
              ROUTE 5 TOURS &amp; TRAVELS
            </h3>
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-saffron-400">
              All India Tourist Taxi Service
            </p>

            <ul className="mt-8 space-y-6">
              <li className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-saffron-500 text-navy-950">
                  <Phone size={20} />
                </span>
                <div>
                  <div className="text-xs uppercase tracking-widest text-white/50">
                    Phone Numbers
                  </div>
                  {PHONES.map((n) => (
                    <a
                      key={n}
                      href={`tel:+91${n}`}
                      className="block text-lg font-semibold hover:text-saffron-400"
                    >
                      {n}
                    </a>
                  ))}
                </div>
              </li>

              <li className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-saffron-500 text-navy-950">
                  <MapPin size={20} />
                </span>
                <div>
                  <div className="text-xs uppercase tracking-widest text-white/50">
                    Location
                  </div>
                  <div className="font-semibold">
                    Mangaluru, Karnataka, India.
                  </div>
                </div>
              </li>

              <li className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-saffron-500 text-navy-950">
                  <Car size={20} />
                </span>
                <div>
                  <div className="text-xs uppercase tracking-widest text-white/50">
                    Vehicle
                  </div>
                  <div className="font-semibold">
                    Maruti Suzuki Ertiga ZXi – 7 Seater
                  </div>
                </div>
              </li>
            </ul>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href={`tel:+91${PHONES[0]}`}
                className="inline-flex items-center gap-2 rounded-full bg-saffron-500 px-5 py-3 text-sm font-semibold text-navy-950 hover:bg-saffron-400"
              >
                <Phone size={16} /> Call Now
              </a>
              <a
                href={`https://wa.me/${WHATSAPP}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-semibold text-white hover:brightness-110"
              >
                <MessageCircle size={16} /> WhatsApp
              </a>
              <a
                href="https://www.instagram.com/route5toursandtravels?utm_source=qr&amp;avpt=OGl1ZWRoNXd4cHlv"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
                aria-label="Open Route 5 Tours and Travels on Instagram"
              >
                Instagram
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120} className="lg:col-span-3">
          <form
            onSubmit={submit}
            className="rounded-3xl border border-navy-900/10 bg-white p-7 shadow-xl sm:p-9"
          >
            <h3 className="font-display text-2xl font-bold">Plan Your Trip</h3>
            <p className="mt-1 text-sm text-navy-800/65">
              Choose a WhatsApp number. Your trip details will be filled into a message; review it and tap Send in WhatsApp.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <input
                required
                className={input}
                placeholder="Your name"
                value={form.name}
                onChange={set("name")}
              />
              <input
                required
                type="tel"
                className={input}
                placeholder="Phone number"
                value={form.phone}
                onChange={set("phone")}
              />
              <label className="block text-sm font-semibold text-navy-900 sm:col-span-2" htmlFor="trip-whatsapp-recipient">
                Send enquiry to
                <select
                  id="trip-whatsapp-recipient"
                  className={`${input} mt-2`}
                  value={recipient}
                  onChange={(event) => setRecipient(event.target.value)}
                >
                  {PHONES.map((number) => (
                    <option key={number} value={`91${number}`}>
                      +91 {number}
                    </option>
                  ))}
                </select>
              </label>
              <input
                required
                className={input}
                placeholder="Pickup location"
                value={form.from}
                onChange={set("from")}
              />
              <input
                required
                className={input}
                placeholder="Destination(s)"
                value={form.to}
                onChange={set("to")}
              />
              <input
                type="date"
                className={input}
                value={form.date}
                onChange={set("date")}
                aria-label="Travel date"
              />
              <select
                className={input}
                value={form.pax}
                onChange={set("pax")}
                aria-label="Passengers"
              >
                <option value="">Passengers</option>
                {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? "person" : "people"}
                  </option>
                ))}
              </select>
              <textarea
                rows={4}
                className={`${input} sm:col-span-2`}
                placeholder="Tell us about your trip (temples, beaches, hill stations, days...)"
                value={form.note}
                onChange={set("note")}
              />
            </div>

            <button
              type="submit"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-navy-900 py-4 font-semibold text-white transition hover:bg-saffron-500 hover:text-navy-950"
            >
              Send Enquiry on WhatsApp <Send size={18} />
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function FinalStatement() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-navy-900 via-navy-950 to-navy-800 py-24 text-center text-white lg:py-32">
      <div className="absolute inset-x-0 top-0 h-1.5 road-line opacity-80" />
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <Reveal>
          <div className="text-xs font-semibold uppercase tracking-[0.25em] text-saffron-400">
            10 · Our Final Statement
          </div>
          <p className="mt-6 font-display text-2xl font-semibold leading-snug sm:text-3xl lg:text-4xl">
            Route 5 Tours &amp; Travels is more than a transportation service. It
            represents an entrepreneurial vision to provide{" "}
            <span className="italic text-saffron-400">
              convenient, comfortable and affordable
            </span>{" "}
            travel experiences.
          </p>
        </Reveal>

        <Reveal delay={100} className="mt-8 space-y-4 text-lg leading-relaxed text-white/75">
          <p>
            Through proper planning, customer-focused service, effective
            promotion and continuous improvement, the business aims to establish
            a trusted identity in the tourism and transportation industry.
          </p>
          <p>
            Our purpose is not simply to take people from one destination to
            another, but to make their journeys enjoyable and memorable.
          </p>
        </Reveal>

        <Reveal delay={150} className="mt-14">
          <div className="mx-auto h-px w-24 bg-saffron-500" />
          <h3 className="mt-8 font-display text-3xl font-extrabold tracking-wide sm:text-4xl">
            ROUTE 5 TOURS &amp; TRAVELS
          </h3>
          <p className="mt-3 text-lg text-saffron-400">
            Explore India with Comfort, Safety &amp; Affordable Prices!
          </p>
          <p className="mt-2 font-display italic text-white/70">
            Your Journey... Our Priority...
          </p>
          <p className="font-display italic text-white/70">
            Same Roads... New Stories...
          </p>
          <a
            href="#contact"
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-saffron-500 px-8 py-4 font-semibold text-navy-950 transition hover:-translate-y-0.5 hover:bg-saffron-400"
          >
            Start Planning Your Trip <Send size={18} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-navy-950 pb-24 pt-14 text-white/70 sm:pb-14">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 border-b border-white/10 px-5 pb-10 sm:px-8 md:flex-row">
        <div>
          <Logo />
          <p className="mt-3 text-sm">
            All India Tourist Taxi Service · Mangaluru, Karnataka
          </p>
        </div>

        <nav className="flex flex-wrap justify-center gap-x-7 gap-y-2 text-sm">
          {NAV.map(([label, href]) => (
            <a key={href} href={href} className="hover:text-saffron-400">
              {label}
            </a>
          ))}
        </nav>

        <div className="text-center text-sm md:text-right">
          {PHONES.map((n) => (
            <a
              key={n}
              href={`tel:+91${n}`}
              className="block hover:text-saffron-400"
            >
              {n}
            </a>
          ))}
          <a
            href="https://www.instagram.com/route5toursandtravels?utm_source=qr&amp;avpt=OGl1ZWRoNXd4cHlv"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 block hover:text-saffron-400"
            aria-label="Visit Route 5 Tours and Travels on Instagram"
          >
            Instagram
          </a>
        </div>
      </div>

      <p className="mx-auto mt-8 max-w-7xl px-5 text-center text-xs sm:px-8">
        © {new Date().getFullYear()} Route 5 Tours &amp; Travels. All rights
        reserved. Same Roads... New Stories...
      </p>
      <p className="mt-3 text-center text-xs text-white/50">
        Made by{" "}
        <a
          href="https://github.com/vihaandk21"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-saffron-400 underline-offset-2 transition hover:text-saffron-300 hover:underline"
        >
          Vihaan DK
        </a>
        <a
          href="https://github.com/vihaandk21"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1 block text-[11px] text-white/45 transition hover:text-saffron-300 hover:underline"
        >
          github.com/vihaandk21
        </a>
      </p>
    </footer>
  );
}

function FloatingActions() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
      <a
        href={`https://wa.me/${WHATSAPP}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="floaty grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl shadow-black/30"
      >
        <MessageCircle size={26} />
      </a>
      <a
        href={`tel:+91${PHONES[0]}`}
        aria-label="Call now"
        className="grid h-14 w-14 place-items-center rounded-full bg-saffron-500 text-navy-950 shadow-xl shadow-black/30"
      >
        <Phone size={24} />
      </a>
    </div>
  );
}

/* ------------------------------------------------------------------ */
export default function App() {
  return (
    <div className="overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <Stats />
        <About />
        <Services />
        <Strengths />
        <Vehicle />
        <Journey />
        <Philosophy />
        <Snapshot />
        <Vision />
        <Contact />
        <Reviews />
        <FinalStatement />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
