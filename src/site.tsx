import { useEffect, useRef, type ReactNode } from "react";
import {
  Armchair,
  Briefcase,
  CalendarCheck,
  Car,
  Clock,
  Compass,
  Earth,
  Fuel,
  Handshake,
  Heart,
  Landmark,
  Lightbulb,
  Megaphone,
  Mountain,
  Network,
  Palette,
  Rocket,
  Route,
  ShieldCheck,
  Snowflake,
  Sparkles,
  TrendingUp,
  Users,
  Wallet,
  WavesHorizontal,
  Wrench,
  type LucideIcon,
} from "lucide-react";

/* ------------------------------------------------------------------ *
 * Business details
 * ------------------------------------------------------------------ */
export const PHONES = ["9964290139", "9743865929"];
export const EMAIL = "callroute5toursandtravels@gmail.com";
export const WHATSAPP = "919964290139";

export const NAV: [string, string][] = [
  ["About", "#about"],
  ["Services", "#services"],
  ["Vehicle", "#vehicle"],
  ["Journey", "#journey"],
  ["Vision", "#vision"],
  ["Contact", "#contact"],
];

import heroImg from "./assets/hero.jpg";
import interiorImg from "./assets/interior.jpg";
import familyImg from "./assets/family.jpg";
import templeImg from "./assets/temple.jpg";
import beachImg from "./assets/beach.jpg";
import hillsImg from "./assets/hills.jpg";
import heritageImg from "./assets/heritage.jpg";
import roadImg from "./assets/road.jpg";
import mistImg from "./assets/mist.jpg";

export const IMG = {
  hero: heroImg,
  interior: interiorImg,
  family: familyImg,
  temple: templeImg,
  beach: beachImg,
  hills: hillsImg,
  heritage: heritageImg,
  road: roadImg,
  mist: mistImg,
};

type Item = { icon: LucideIcon; title: string; text: string };

export const SERVICES: (Item & { img: string })[] = [
  {
    icon: Sparkles,
    title: "Temple Tours",
    img: IMG.temple,
    text: "Spiritual journeys and religious destinations for individuals, families and groups.",
  },
  {
    icon: WavesHorizontal,
    title: "Beach Trips",
    img: IMG.beach,
    text: "Relaxing coastal trips and visits to beautiful beaches.",
  },
  {
    icon: Mountain,
    title: "Hill Station Tours",
    img: IMG.hills,
    text: "Explore mountain destinations, scenic locations and nature attractions.",
  },
  {
    icon: Landmark,
    title: "Historical Places",
    img: IMG.heritage,
    text: "Discover India's heritage, historical monuments and cultural destinations.",
  },
  {
    icon: Users,
    title: "Group Tours",
    img: IMG.road,
    text: "Convenient transportation for families, friends and small groups.",
  },
  {
    icon: Compass,
    title: "Custom Travel Packages",
    img: IMG.family,
    text: "Travel arrangements based on customer requirements and preferred destinations.",
  },
];

export const STRENGTHS: Item[] = [
  {
    icon: Users,
    title: "Seven-Seater Capacity",
    text: "Suitable for families and small groups travelling together.",
  },
  {
    icon: Briefcase,
    title: "Ample Luggage Space",
    text: "Convenient space for passengers' travel belongings.",
  },
  {
    icon: Snowflake,
    title: "AC Comfort",
    text: "Air-conditioned travelling for a comfortable ride.",
  },
  {
    icon: Wrench,
    title: "Well-Maintained Vehicle",
    text: "Cleanliness, regular maintenance and passenger safety.",
  },
  {
    icon: Fuel,
    title: "Mileage and Economy",
    text: "A vehicle chosen with economical travelling in mind.",
  },
];

export const VEHICLE_SPECS: [string, string][] = [
  ["Vehicle Model", "Maruti Suzuki Ertiga ZXi"],
  ["Seating Capacity", "7 Seater"],
  ["Air Conditioning", "Available"],
  ["Luggage Space", "Ample luggage space"],
  ["Vehicle Category", "Multi-Purpose Vehicle (MPV)"],
  ["Usage", "Family Tours and Tourist Transportation"],
  ["Service Coverage", "All India"],
];

export const JOURNEY: Item[] = [
  {
    icon: Lightbulb,
    title: "The Idea",
    text: "Identifying the need for comfortable and affordable tourist transportation.",
  },
  {
    icon: Palette,
    title: "The Identity",
    text: "Creating the Route 5 Tours & Travels name, logo and brand identity.",
  },
  {
    icon: Car,
    title: "The Vehicle",
    text: "Selecting the Maruti Suzuki Ertiga ZXi as the main vehicle for tourist transportation.",
  },
  {
    icon: Route,
    title: "The Services",
    text: "Organising travel services for temple tours, beaches, hill stations, historical destinations and group tours.",
  },
  {
    icon: Megaphone,
    title: "The Promotion",
    text: "Creating professional promotional materials and promoting the business to reach potential customers.",
  },
  {
    icon: Rocket,
    title: "The Future",
    text: "Working towards expanding services, reaching more customers and building a trusted travel brand.",
  },
];

export const PHILOSOPHY: Item[] = [
  {
    icon: Heart,
    title: "Customer First",
    text: "Understanding customer needs and providing helpful service.",
  },
  {
    icon: ShieldCheck,
    title: "Safety Always",
    text: "Giving importance to vehicle condition and safe travel.",
  },
  {
    icon: Wallet,
    title: "Affordable Travel",
    text: "Providing reasonable transportation options.",
  },
  {
    icon: Clock,
    title: "Time Matters",
    text: "Focusing on punctual pickup and drop arrangements.",
  },
];

export const SNAPSHOT: [string, string][] = [
  ["Business Name", "Route 5 Tours & Travels"],
  ["Industry", "Tourism and Transportation"],
  ["Business Category", "Tourist Taxi Service"],
  ["Main Vehicle", "Maruti Suzuki Ertiga ZXi"],
  ["Seating Capacity", "7 Passengers"],
  ["Air Conditioning", "Available"],
  ["Main Services", "Tourist Transportation and Travel Packages"],
  ["Service Coverage", "All India"],
  ["Location", "Mangaluru, Karnataka, India"],
];

export const VISION: { icon: LucideIcon; text: string }[] = [
  { icon: Car, text: "Expanding the vehicle fleet." },
  { icon: Compass, text: "Introducing more travel packages." },
  { icon: Earth, text: "Serving more destinations." },
  {
    icon: Handshake,
    text: "Developing partnerships with hotels and tourism businesses.",
  },
  {
    icon: TrendingUp,
    text: "Improving digital marketing and online visibility.",
  },
  { icon: Network, text: "Providing convenient booking facilities." },
  {
    icon: CalendarCheck,
    text: "Building a strong network of satisfied customers.",
  },
];

export const ABOUT_CARDS: Item[] = [
  {
    icon: Armchair,
    title: "Comfort",
    text: "Making every journey enjoyable.",
  },
  {
    icon: ShieldCheck,
    title: "Reliability",
    text: "Providing dependable transportation.",
  },
  {
    icon: Wallet,
    title: "Affordability",
    text: "Offering reasonable travel options.",
  },
];

export const STATS: [string, string][] = [
  ["7", "Seater Ertiga ZXi"],
  ["All India", "Service Coverage"],
  ["AC", "Comfortable Rides"],
  ["24×7", "Call & WhatsApp"],
];

/* ------------------------------------------------------------------ *
 * Primitives
 * ------------------------------------------------------------------ */
export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("in");
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={`reveal ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export function SectionHeading({
  no,
  label,
  title,
  light = false,
  center = false,
}: {
  no: string;
  label: string;
  title: string;
  light?: boolean;
  center?: boolean;
}) {
  return (
    <Reveal className={center ? "text-center mx-auto max-w-3xl" : "max-w-3xl"}>
      <div
        className={`flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] ${
          center ? "justify-center" : ""
        } ${light ? "text-saffron-400" : "text-saffron-600"}`}
      >
        <span className="h-px w-8 bg-current" />
        {no}
        {" · "}
        {label}
      </div>
      <h2
        className={`mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl ${
          light ? "text-white" : "text-navy-900"
        }`}
      >
        {title}
      </h2>
    </Reveal>
  );
}

export function Logo({ light = true }: { light?: boolean }) {
  return (
    <a href="#top" className="flex items-center gap-3">
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-saffron-500 font-display text-xl font-extrabold text-navy-950 shadow-lg shadow-saffron-500/30">
        5
      </span>
      <span className="leading-none">
        <span
          className={`block font-display text-lg font-bold tracking-wide ${
            light ? "text-white" : "text-navy-900"
          }`}
        >
          ROUTE 5
        </span>
        <span
          className={`block text-[10px] font-semibold uppercase tracking-[0.22em] ${
            light ? "text-saffron-400" : "text-saffron-600"
          }`}
        >
          Tours &amp; Travels
        </span>
      </span>
    </a>
  );
}


