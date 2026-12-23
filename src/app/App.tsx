import image_ChatGPT_Image_Jul_22__2026__03_15_14_PM_1 from '@/imports/ChatGPT_Image_Jul_22__2026__03_15_14_PM-1.png'
import image_ChatGPT_Image_Jul_22__2026__03_15_14_PM from '@/imports/ChatGPT_Image_Jul_22__2026__03_15_14_PM.png'
import { useState } from "react";
import { Menu, X, ArrowRight, ChevronDown, Check, Users, Sprout, User, TrendingUp, Linkedin } from "lucide-react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import heroImage from "@/imports/home-cover.webp";
import dandemoLogo from "@/imports/DandeMo_logo_web_transparent_clean.png";
import linaLamHeadshot from "@/imports/lina-lam-headshot.jpg";
import cathyWeiHeadshot from "@/imports/cathy-wei-headshot.jpg";
import avelineTehHeadshot from "@/imports/aveline-teh-headshot.jpg";

const NAV_LINKS = [
  { label: "Our Approach", href: "#services" },
  { label: "For Her", href: "#programs" },
  { label: "For Organizations", href: "#corporate" },
  { label: "Insights", href: "#resources" },
  { label: "About", href: "#about" },
  { label: "Membership", href: "#membership" },
];

// ── Resources data ──────────────────────────────────────────────
const RESILIENCE_QUESTIONS = [
  { q: "When faced with a major setback, I am generally able to recover within a reasonable time.", category: "resilience" },
  { q: "I have people in my life I can turn to for emotional support in difficult times.", category: "resilience" },
  { q: "I believe I have the inner strength to handle unexpected challenges.", category: "resilience" },
  { q: "I can identify at least three coping strategies that work for me when I am stressed.", category: "resilience" },
  { q: "I maintain a sense of purpose even when life in South Korea feels overwhelming.", category: "resilience" },
];

const ADAPTABILITY_QUESTIONS = [
  { q: "I am comfortable navigating everyday Korean systems (e.g. banking, healthcare, government services).", category: "adaptability" },
  { q: "I can communicate my needs in Korean, or have strategies for when language is a barrier.", category: "adaptability" },
  { q: "I have built at least some meaningful social connections since arriving in South Korea.", category: "adaptability" },
  { q: "I feel I can maintain my cultural identity while adapting to life in South Korea.", category: "adaptability" },
  { q: "I feel broadly safe and settled in my local community.", category: "adaptability" },
];

const CERT_MODULES = [
  {
    code: "CE-01",
    title: "Professional Identity in a New Culture",
    desc: "Reframe your global experience as a competitive advantage in the Korean job market. Learn to articulate your value across cultural contexts.",
    duration: "1.5 hours",
    level: "Foundational",
  },
  {
    code: "CE-02",
    title: "Navigating Korean Workplace Culture",
    desc: "Understand hierarchy, communication norms, and unspoken expectations. Build confidence to contribute fully from your first day.",
    duration: "2 hours",
    level: "Intermediate",
  },
  {
    code: "CE-03",
    title: "Career Pivoting Strategies for Multicultural Women",
    desc: "A practical framework for identifying transferable skills, mapping new career paths, and executing a pivot in an unfamiliar market.",
    duration: "2.5 hours",
    level: "Intermediate",
  },
  {
    code: "CE-04",
    title: "Leadership & Negotiation Across Cultures",
    desc: "Develop your leadership voice and negotiation approach with a clear awareness of cultural dynamics and how to navigate them with confidence.",
    duration: "2 hours",
    level: "Advanced",
  },
];

const EXTERNAL_LINKS = [
  {
    category: "Legal & Residency",
    icon: "⚖️",
    links: [
      { label: "Korea Immigration Service (HiKorea)", url: "https://www.hikorea.go.kr", desc: "Visa status, residence permits, naturalisation applications" },
      { label: "Korea Legal Aid Corporation", url: "https://www.klac.or.kr", desc: "Free legal counseling for foreigners including family and labor law" },
      { label: "Multicultural Family Support Centre Directory", url: "https://www.liveinkorea.kr", desc: "Find your nearest Multicultural Family Support Centre (다문화가족지원센터)" },
    ],
  },
  {
    category: "Mental Health & Counseling",
    icon: "🧠",
    links: [
      { label: "Seoul Foreign Resident Center (서울외국인주민센터)", url: "https://www.facebook.com/SeoulForeignResidentCenter", desc: "Offer various information and supporting services for foreign residents" },
      { label: "Seoul Counseling Center for Migrant Women (서울이주여성상담센터)", url: "https://mcfamily.or.kr/en/guide/center/family", desc: "Free and low-cost multilingual counseling for migrants in Seoul" },
      { label: "Mental Health & Healing for Foreigners in South Korea — Dandelion Mindeulle", url: "https://www.instagram.com/dandelion.mindeulle/", desc: "Quiet moments of reflection and emotional wellbeing for life in Korea" },
    ],
  },
  {
    category: "Career & Employment",
    icon: "💼",
    links: [
      { label: "Korea Employment Information Service", url: "https://www.work.go.kr", desc: "Job listings, career counseling, and skills training programs" },
      { label: "Korea Work Opportunities for Foreigners (KOWORK)", url: "https://kowork.kr/", desc: "Job listings, jobs for foreigners in South Korea" },
      { label: "Jobs in Multi-national Companies (PeopleNJob)", url: "https://www.peoplenjob.com/", desc: "Job listings, multi-national companies' recruitment" },
    ],
  },
  {
    category: "Community & Integration",
    icon: "🤝",
    links: [
      { label: "Seoul International Women's Association (SIWA)", url: "https://siwakorea.com/", desc: "Social connection, volunteering, and advocacy for international women" },
      { label: "Seoul Foreigner Portal", url: "https://global.seoul.go.kr", desc: "Information, translation support, and community events for Seoul residents" },
      { label: "Immigration & Social Integration Network", url: "https://www.socinet.go.kr/", desc: "South Korea social integration program" },
    ],
  },
];

const SDGS = [
  { num: "SDG 3", label: "Good Health & Well-Being", color: "#4C9F38" },
  { num: "SDG 4", label: "Quality Education", color: "#C5192D" },
  { num: "SDG 5", label: "Gender Equality", color: "#FF3A21" },
  { num: "SDG 8", label: "Decent Work & Economic Growth", color: "#A21942" },
  { num: "SDG 10", label: "Reduced Inequalities", color: "#DD1367" },
  { num: "SDG 16", label: "Peace, Justice & Strong Institutions", color: "#00689D" },
  { num: "SDG 17", label: "Partnerships for the Goals", color: "#19486A" },
];

const CORPORATE_OFFERS = [
  {
    icon: "01",
    title: "Attract — Access Multicultural Talent",
    body:
      "Connect with a curated network of qualified multicultural and multilingual women professionals across South Korea. Whether you are hiring, building diverse talent pipelines or seeking specialist capabilities, DandeMo helps you connect with talent that may otherwise remain out of reach.",
    tags: ["Talent sourcing · Candidate referrals · Talent matching"],
  },
  {
    icon: "02",
    title: "Integrate — Build Inclusive Workplaces",
    body:
      "Help multicultural employees and teams navigate cultural differences, communication and workplace expectations with greater confidence. DandeMo works with HR and leaders to create practical, culturally informed approaches to inclusion and integration.",
    tags: ["Cross-cultural onboarding · Inclusive leadership training · Team workshops"],
  },
  {
    icon: "03",
    title: "Develop — Grow Multicultural Talent",
    body:
      "Turn multicultural talent into long-term organizational capability. DandeMo supports employees, managers and leaders with practical development that strengthens confidence, career growth and cross-cultural capability.",
    tags: ["Career development · Coaching · Mentoring · Multicultural leadership"],
  },
  {
    icon: "04",
    title: "Retain — Support Wellbeing & Belonging",
    body:
      "Help multicultural employees feel supported, connected and able to thrive. DandeMo brings culturally responsive wellbeing and psychosocial support into the workplace, helping organizations create the conditions where people want to stay.",
    tags: ["Employee wellbeing · Psychosocial support · Cultural adaptation · Career support"],
  },
];

const SERVICES = [
  {
    label: "Integration",
    tagline: "Find your footing in a new home",
    body:
      "Navigating life in South Korea as a multicultural woman means adapting to language, culture, systems, and identity, often all at once. Our integration support helps you build roots without losing yourself.",
    detail: "Cultural navigation · Language confidence · Community building · Identity anchoring",
    photo: "photo-1529156069898-49953e39b3ac",
  },
  {
    label: "Mental Wellbeing",
    tagline: "Tend your inner life",
    body:
      "The emotional labor of living between worlds is real. We provide evidence-informed support for isolation, burnout, identity conflict, and the quiet grief of displacement, in a safe and non-judgmental space.",
    detail: "Isolation support · Cross-cultural stress · Mindset coaching · Resilience building",
    photo: "photo-1506905925346-21bda4d32df4",
  },
  {
    label: "Career Empowerment",
    tagline: "Build a career that travels with you",
    body:
      "Your ambition does not stop at borders. We help multicultural women translate their global experience into Korean professional contexts and beyond, with confidence and strategic clarity.",
    detail: "Career pivots · Leadership coaching · Workplace navigation · Negotiation skills",
    photo: "photo-1573496359142-b8d87734a5a2",
  },
];

type TeamMember = { name: string; title: string; bio: string[]; languages?: string; photo?: string; linkedin?: string };

const TEAM: TeamMember[] = [
  {
    name: "Lina Lam",
    title: "Founder & Lead Consultant",
    bio: [
      "Organizational, People Management &\nCross-Cultural Leadership Consulting",
      "Certified Business Leadership Coach",
      "Multicultural Psychological Counselor",
      "Master of Counselor Education",
    ],
    languages: "English · Korean · Mandarin · Cantonese",
    photo: linaLamHeadshot,
    linkedin: "https://www.linkedin.com/in/linalam/",
  },
  {
    name: "Cathy Wei (Taiwan)",
    title: "Principal Consultant",
    bio: [
      "Career Development Consulting",
      "Certified Business & Executive Wellness Coach",
      "Licensed Counseling Psychologist (Taiwan)",
      "Master of Arts, Counselor Education",
    ],
    languages: "Mandarin Chinese",
    photo: cathyWeiHeadshot,
    linkedin: "https://www.linkedin.com/in/mao-wen-cathy-wei-02aa98406/",
  },
  {
    name: "Aveline Teh (Malaysia)",
    title: "Principal Consultant",
    bio: [
      "People Management Consulting",
      "Master Performance Coach",
      "Registered and Licensed Counselor (Malaysia)",
      "Master of Education, Guidance and Counseling",
    ],
    languages: "English · Mandarin Chinese",
    photo: avelineTehHeadshot,
    linkedin: "https://www.linkedin.com/in/aveline-teh-34ab122b/",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "DandeMo helped me stop feeling like I was failing at life in South Korea and start seeing everything I was actually building. I found community, direction, and myself again.",
    name: "Maria C.",
    role: "Multicultural mother of two, Seoul",
  },
  {
    quote:
      "After years of putting my career on hold for my family's move, DandeMo gave me the tools and confidence to start over, on my own terms, in a new country.",
    name: "Aisha T.",
    role: "Operations Manager, Busan",
  },
  {
    quote:
      "I didn't expect coaching to feel so personal. They understood the double life I was living, Korean by marriage and foreign by origin, and helped me honor both.",
    name: "Elena V.",
    role: "Educator & Entrepreneur, Incheon",
  },
];

const PROGRAMS = [
  {
    name: "Compass",
    duration: "4 weeks",
    format: "1-1 professional counseling or career coaching weekly",
    description:
      "A focused sprint for women newly arrived or at a crossroads. Gain clarity on your priorities, barriers, and your next concrete step in South Korea.",
  },
  {
    name: "Horizon",
    duration: "6 months",
    format: "1-1 professional counseling or career coaching bi-weekly + individual profile assessment + peer group coaching",
    description:
      "Deep-dive empowerment program combining career, wellbeing, and integration coaching with a supportive cohort of multicultural women across South Korea.",
    featured: true,
  },
  {
    name: "Roots",
    duration: "3 months",
    format: "1-1 professional counseling or career coaching bi-weekly + individual profile assessment",
    description:
      "Holistic integration and wellbeing work for women managing the complexity of bicultural family life, identity, and professional ambitions in South Korea.",
  },
];

const MEMBERSHIP_TIERS = [
  {
    name: "Connect",
    price: "₩9,900",
    period: "/month",
    tagline: "For women finding their footing",
    description: "Community access and foundational resources to help you feel less alone and more informed.",
    features: [
      "Monthly virtual live group Q&A",
      "Welcome integration guide",
      "Monthly newsletter",
      "Job & career information",
      "Member resource library",
    ],
    cta: "Register Your Interest",
    accent: false,
  },
  {
    name: "Grow",
    price: "₩39,000",
    period: "/month",
    tagline: "For women ready to invest in themselves",
    description: "Regular expert-led sessions and personalized support to build momentum across all three pillars.",
    features: [
      "Includes all Connect benefits",
      "1x group coaching session per month",
      "1x wellbeing & mind care session per month",
      "Career & wellbeing resource toolkit",
      "Priority registration & member discounts for workshops and events",
    ],
    cta: "Register Your Interest",
    accent: true,
  },
  {
    name: "Thrive",
    price: "₩69,000",
    period: "/month",
    tagline: "For women building something significant",
    description: "High-touch monthly support combining individual coaching, leadership development, and deep community.",
    features: [
      "Includes all Grow benefits",
      "Individual development check-in (30 min)",
      "Personalized career development plan",
      "CV/resume review & LinkedIn profile review",
      "Preferred rates for individual counselling, coaching & image consulting sessions",
      "Exclusive networking events & annual retreat invitation",
    ],
    cta: "Register Your Interest",
    accent: false,
  },
];

function NavBar() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 h-28 flex items-center justify-between">
        <a href="#" className="flex items-center">
          <img
            src={dandemoLogo}
            alt="DandeMo"
            className="h-[92px] w-auto object-contain"
            style={{ mixBlendMode: "multiply" }}
          />
        </a>

        <div className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm tracking-wide text-foreground/70 hover:text-accent transition-colors duration-200 whitespace-nowrap"
              style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400 }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="ml-4 px-5 py-2 bg-primary text-primary-foreground text-sm tracking-wide hover:bg-accent transition-colors duration-200"
            style={{ fontFamily: "'Jost', sans-serif", fontWeight: 500 }}
          >
            Book a Call
          </a>
        </div>

        <button
          className="md:hidden text-foreground"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-background px-6 py-6 flex flex-col gap-5">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-base text-foreground/80 hover:text-accent transition-colors"
              style={{ fontFamily: "'Jost', sans-serif" }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="mt-2 px-5 py-3 bg-primary text-primary-foreground text-center text-sm tracking-wide"
            style={{ fontFamily: "'Jost', sans-serif", fontWeight: 500 }}
          >
            Book a Call
          </a>
        </div>
      )}
    </nav>
  );
}

function Hero() {
  return (
    <section className="pt-28 min-h-screen grid grid-cols-1 lg:grid-cols-[1fr_42%]">
      <div className="flex flex-col justify-center px-8 lg:px-16 xl:px-24 py-20 lg:py-32">
        

        <h1
          className="text-5xl lg:text-6xl xl:text-7xl text-primary leading-[1.08] mb-6"
          style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400 }}
        >
          Transforming<br />
          Resilience<br />
          <em>into Opportunity.</em>
        </h1>

        <p
          className="text-foreground/70 max-w-md leading-relaxed mb-6 text-[20px] text-left"
          style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
        >Resilience is where every journey begins.</p>
        <p
          className="text-foreground/70 max-w-md leading-relaxed mb-12 text-[20px] text-left"
          style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
        >DandeMo walks alongside multicultural and migrant women as they build a life in South Korea, and partners with organizations ready to turn that resilience into lasting opportunity.</p>

        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="#programs"
            className="inline-flex items-center gap-3 px-7 py-4 bg-primary text-primary-foreground text-sm tracking-wide hover:bg-accent transition-colors duration-300 group"
            style={{ fontFamily: "'Jost', sans-serif", fontWeight: 500 }}
          >For Women<ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" /></a>
          <a
            href="#corporate"
            className="inline-flex items-center gap-3 px-7 py-4 border border-primary text-primary text-sm tracking-wide hover:bg-primary hover:text-primary-foreground transition-colors duration-300"
            style={{ fontFamily: "'Jost', sans-serif", fontWeight: 500 }}
          >
            For Organizations →
          </a>
        </div>

        

        <div className="mt-8 pt-12 border-t border-border flex flex-row items-start gap-10">
          {[
            { num: "Cross-Cultural Expertise", label: "Marriage migrants, multicultural families & international professionals" },
            { num: "Personalized Pathways", label: "Personalized support for every stage of your journey" },
            { num: "Integrated Approach", label: "One solution across life, wellbeing, and career" },
          ].map(({ num, label }) => (
            <div key={label}>
              <p
                className="text-primary mb-1.5 leading-snug text-[14px]"
                style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500 }}
              >
                {num}
              </p>
              
            </div>
          ))}
        </div>
        <p className="mt-4 text-[14px] leading-snug text-primary" style={{ fontFamily: "'Playfair Display', 'Noto Sans KR', 'Noto Sans SC', serif", fontWeight: 500 }}>
          Founded in Seoul · English · <span lang="ko">한국어</span> · <span lang="zh">中文</span> · <span lang="vi">Tiếng Việt</span>.
        </p>
      </div>

      {/* Image side */}
      <div className="relative hidden lg:block bg-muted">
        <ImageWithFallback
          src={heroImage}
          alt="Four women with their arms around each other by the water at sunset"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/15 mix-blend-multiply" />
        <div className="absolute bottom-10 left-8 right-8 bg-background/88 backdrop-blur-sm p-6">
          <p
            className="text-foreground/80 italic leading-relaxed text-[20px]"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            "You brought your whole world with you when you came here. We help you build a new one, without losing the one you carried."
          </p>
          <p
            className="mt-3 text-sm leading-relaxed text-foreground/80"
            style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400 }}
          >- Coaching, counseling and career support for multicultural and migrant women in one integrated path. -</p>
        </div>
      </div>
    </section>
  );
}

function Services() {
  const [active, setActive] = useState(0);
  return (
    <section id="services" className="bg-card py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_44%] gap-12 lg:gap-24 mb-16">
          <div>
            <p
              className="text-xs tracking-[0.3em] text-accent uppercase mb-4"
              style={{ fontFamily: "'Jost', sans-serif", fontWeight: 500 }}
            >Our Approach</p>
            <h2
              className="text-4xl lg:text-5xl text-primary leading-tight"
              style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400 }}
            >Three pillars.<br /><em>One integrated approach.</em></h2>
          </div>
          <div className="flex items-end">
            <p
              className="text-foreground/70 leading-relaxed text-[20px]"
              style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
            >Every woman arrives with a different story, and no two paths look the same. DandeMo brings three pillars together in one integrated approach: Integration, Mental Wellbeing, and Career Empowerment, so no part of her journey is addressed in isolation. And for organizations ready to do the same internal work, we help build the conditions where that growth can take hold.</p>
          </div>
        </div>

        {/* Desktop: side-by-side */}
        <div className="hidden lg:grid grid-cols-3 gap-0 border border-border">
          {SERVICES.map((s, i) => (
            <div
              key={s.label}
              className={`p-10 cursor-pointer transition-colors duration-300 border-r border-border last:border-r-0 ${
                active === i ? "bg-primary text-primary-foreground" : "bg-background hover:bg-muted"
              }`}
              onClick={() => setActive(i)}
            >
              <span
                className={`text-xs tracking-[0.25em] uppercase mb-6 block transition-colors ${
                  active === i ? "text-primary-foreground/60" : "text-accent"
                }`}
                style={{ fontFamily: "'Jost', sans-serif", fontWeight: 500 }}
              >
                0{i + 1}
              </span>
              <h3
                className={`text-2xl mb-4 transition-colors ${
                  active === i ? "text-primary-foreground" : "text-primary"
                }`}
                style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400 }}
              >
                {s.label}
              </h3>
              <p
                className={`italic mb-5 transition-colors ${ active === i ? "text-primary-foreground/80" : "text-accent" } text-[18px]`}
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {s.tagline}
              </p>
              <p
                className={`leading-relaxed mb-8 transition-colors ${ active === i ? "text-primary-foreground/80" : "text-foreground/70" } text-[18px]`}
                style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
              >
                {s.body}
              </p>
              <p
                className={`leading-loose transition-colors ${ active === i ? "text-primary-foreground/50" : "text-muted-foreground" } text-[16px]`}
                style={{ fontFamily: "'Jost', sans-serif" }}
              >
                {s.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Mobile: stacked */}
        <div className="lg:hidden flex flex-col gap-4">
          {SERVICES.map((s, i) => (
            <div key={s.label} className="border border-border overflow-hidden">
              <button
                className="w-full text-left p-6 flex items-center justify-between bg-background"
                onClick={() => setActive(active === i ? -1 : i)}
              >
                <span
                  className="text-lg text-primary"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {s.label}
                </span>
                <ChevronDown
                  size={18}
                  className={`text-accent transition-transform ${active === i ? "rotate-180" : ""}`}
                />
              </button>
              {active === i && (
                <div className="px-6 pb-6 bg-card border-t border-border">
                  <p
                    className="text-sm italic text-accent mt-4 mb-3"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {s.tagline}
                  </p>
                  <p
                    className="text-sm leading-relaxed text-foreground/70"
                    style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
                  >
                    {s.body}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        <p
          className="mt-10 text-center text-sm text-muted-foreground"
          style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
        >
          Every journey begins with courage. Every opportunity begins with a first step.{" "}
          <a
            href="#contact"
            className="text-accent hover:text-primary transition-colors no-underline"
            style={{ fontWeight: 400 }}
          >
            Start yours with DandeMo
          </a>
        </p>
      </div>
    </section>
  );
}

function TeamProfile({ member }: { member: TeamMember }) {
  return (
    <li className="min-w-0 border-t border-border pt-6" style={{ fontFamily: "'Jost', sans-serif" }}>
      <div className="mb-5 grid size-28 place-items-center overflow-hidden rounded-full border border-border bg-primary/5 text-primary">
        {member.photo ? (
          <ImageWithFallback src={member.photo} alt="" className="size-full object-cover" />
        ) : (
          <span aria-hidden="true" className="text-2xl" style={{ fontFamily: "'Playfair Display', serif" }}>
            {member.name.split(" ").map((part) => part[0]).slice(0, 2).join("")}
          </span>
        )}
      </div>
      <h4 className="text-xl text-primary" style={{ fontFamily: "'Playfair Display', serif" }}>
        {member.name}
      </h4>
      <p className="mt-1 text-sm font-medium text-foreground">{member.title}</p>
      <div className="mt-3 space-y-2 text-sm leading-relaxed whitespace-pre-line text-foreground/80">
        {member.bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
      {member.languages && (
        <p className="mt-3 text-sm text-primary"><span className="sr-only">Languages: </span>{member.languages}</p>
      )}
      {member.linkedin && (
        <a
          href={member.linkedin}
          aria-label={`${member.name} on LinkedIn`}
          className="mt-2 inline-flex size-11 items-center justify-center border border-border text-primary transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <Linkedin size={18} aria-hidden="true" />
        </a>
      )}
    </li>
  );
}

function About() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_40%] lg:gap-16">
          <div>
            <p
              className="text-xs tracking-[0.3em] text-accent uppercase mb-4"
              style={{ fontFamily: "'Jost', sans-serif", fontWeight: 500 }}
            >
              Our Story
            </p>
            <h2
              className="text-4xl lg:text-5xl text-primary leading-tight mb-8"
              style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400 }}
            >
              Built from<br />
              <em>lived experience</em>
            </h2>
            <div
              className="space-y-5 text-foreground/70 text-base leading-relaxed"
              style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
            >
              <p className="text-primary"><strong>Rooted in Resilience. Driven by Momentum.</strong></p>
              <p>I founded DandeMo in Seoul after witnessing the challenges so many multicultural and migrant women face while building a life in South Korea. I believe resilience is not only a way to endure. Given the right support, it can grow into confidence, meaningful careers, and lasting impact beyond the individual.</p>
              <p>Through our team and network of affiliated professionals, DandeMo brings together expertise in intercultural psychology, counseling, coaching, career development, and organizational consulting. We understand what it means to live and work between cultures.</p>
              <div>
                <p>That same belief shapes how we work with organizations, helping build workplaces where people from different backgrounds are not just welcomed, but genuinely able to thrive.</p>
                <p className="mt-2 text-primary italic font-normal" style={{ fontFamily: "'Playfair Display', serif" }}>— Lina Lam, Founder</p>
              </div>
            </div>

          </div>

            {/* Experience behind DandeMo */}
            <div className="self-end">
              <p
                className="text-xs tracking-[0.25em] text-accent uppercase mb-2"
                style={{ fontFamily: "'Jost', sans-serif", fontWeight: 500 }}
              >
                The experience behind DandeMo
              </p>
              <p
                className="text-foreground/60 text-[16px] mb-8"
                style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
              >
                DandeMo brings together intersecting perspectives.
              </p>
              <div className="grid gap-5 sm:grid-cols-3 lg:grid-cols-1">
                {[
                  { label: "PROFESSIONAL", items: "HR & Organizational strategy" },
                  { label: "MULTIDISCIPLINARY", items: "People · Wellbeing · Career" },
                  { label: "MULTICULTURAL", items: "Korea · APAC · Cross-cultural" },
                ].map(({ label, items }) => (
                  <div key={label}>
                    <p
                      className="text-sm tracking-wide text-primary uppercase mb-1"
                      style={{ fontFamily: "'Jost', sans-serif", fontWeight: 500 }}
                    >
                      {label}
                    </p>
                    <p
                      className="text-foreground/60 text-[15px] leading-snug"
                      style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
                    >
                      {items}
                    </p>
                  </div>
                ))}
              </div>
            </div>
        </div>
        <div className="mt-14 lg:mt-20">
          <h3 className="mb-3 text-3xl text-primary" style={{ fontFamily: "'Playfair Display', serif" }}>
            Meet Our People
          </h3>
          <div className="mb-6 max-w-3xl space-y-3" style={{ fontFamily: "'Jost', sans-serif" }}>
            <p className="text-base italic text-accent" style={{ fontFamily: "'Playfair Display', serif" }}>Different backgrounds. Complementary expertise. A shared purpose.</p>
            <p className="text-base font-light leading-relaxed text-foreground/80">Our team and affiliated professionals bring together diverse cultural perspectives and professional expertise to help individuals and organizations thrive.</p>
          </div>
          <ul className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {TEAM.map((member) => <TeamProfile key={member.name} member={member} />)}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Programs() {
  return (
    <section id="programs" className="py-24 lg:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="mb-16 text-center">
          <p
            className="text-xs tracking-[0.3em] text-accent uppercase mb-4"
            style={{ fontFamily: "'Jost', sans-serif", fontWeight: 500 }}
          >For Her</p>
          <h2
            className="text-4xl lg:text-5xl text-primary"
            style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400 }}
          >
            Where would you like to begin?
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {PROGRAMS.map((prog) => (
            <div
              key={prog.name}
              className={`relative flex flex-col p-10 border transition-shadow duration-300 hover:shadow-lg ${
                prog.featured
                  ? "bg-primary border-primary text-primary-foreground"
                  : "bg-background border-border"
              }`}
            >
              <div className="flex-1 flex flex-col">
                <h3
                  className={`text-2xl mb-2 ${prog.featured ? "text-primary-foreground" : "text-primary"}`}
                  style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400 }}
                >
                  {prog.name}
                </h3>
                <p
                  className={`leading-relaxed mb-6 flex-1 ${prog.featured ? "text-primary-foreground/80" : "text-foreground/70"} text-[18px]`}
                  style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
                >
                  {prog.description}
                </p>
                <div
                  className={`flex flex-wrap gap-x-2 gap-y-1 text-xs pb-6 border-b ${prog.featured ? "text-primary-foreground/50 border-primary-foreground/20" : "text-muted-foreground border-border"}`}
                  style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
                >
                  <span>{prog.duration}</span>
                  <span>·</span>
                  <span>{prog.format}</span>
                </div>
              </div>

              <div className="mt-4 flex items-end justify-end">
                <a
                  href="#contact"
                  className={`inline-flex items-center gap-2 text-sm tracking-wide group transition-colors ${
                    prog.featured
                      ? "text-primary-foreground/80 hover:text-primary-foreground"
                      : "text-accent hover:text-primary"
                  }`}
                  style={{ fontFamily: "'Jost', sans-serif", fontWeight: 500 }}
                >
                  Enquire
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          ))}
        </div>

        <p
          className="mt-8 text-center text-sm text-muted-foreground"
          style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
        >Corporate and community group programs also available. <a href="#contact" className="text-accent"><strong>Get in touch</strong></a></p>

        {/* Certificate banner */}
        <div className="mt-12 border border-border bg-card overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-0">
            <div className="p-10 lg:bor.der-r border-border">
              <p
                className="text-xs tracking-[0.3em] text-accent uppercase mb-3"
                style={{ fontFamily: "'Jost', sans-serif", fontWeight: 500 }}
              >
                Professional Certification
              </p>
              <h3
                className="text-2xl lg:text-3xl text-primary mb-3"
                style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400 }}
              >
                Multicultural Talent Development<br />
                <em>Professional Certificate</em>
              </h3>
              <p
                className="text-foreground/70 leading-relaxed max-w-xl text-[18px]"
                style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
              >A structured learning pathway designed for multicultural women building careers in South Korea. Complete four focused modules covering Professional Identity, Korean Workplace Culture, Career Pivoting, and Leadership and Negotiation, and earn a DandeMo-issued certificate recognized by our corporate partners.</p>
              <div
                className="mt-5 flex gap-6 text-xs text-muted-foreground"
                style={{ fontFamily: "'Jost', sans-serif" }}
              >
                <span className="text-[15px] text-[16px]">4 modules</span>
                <span>·</span>
                <span className="text-[15px] text-[16px]">~8 hours</span>
                <span>·</span>
                <span className="text-[16px]">Digital certificate</span>
                
                
              </div>
            </div>
            <div className="p-10 flex items-center justify-center bg-background lg:bg-card">
              <a
                href="#resources"
                className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground text-sm tracking-wide hover:bg-accent transition-colors duration-300 group whitespace-nowrap"
                style={{ fontFamily: "'Jost', sans-serif", fontWeight: 500 }}
              >
                Explore the Certificate
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Membership() {
  const [billing, setBilling] = useState<"monthly" | "annual">("monthly");

  const annualMultiplier = 0.83;

  const formatPrice = (price: string) => {
    if (billing === "annual") {
      const num = parseInt(price.replace(/[₩,]/g, ""), 10);
      const annual = Math.round((num * annualMultiplier) / 1000) * 1000;
      return `₩${annual.toLocaleString()}`;
    }
    return price;
  };

  return (
    <section id="membership" className="py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="mb-6 text-center">
          <p
            className="text-xs tracking-[0.3em] text-accent uppercase mb-4"
            style={{ fontFamily: "'Jost', sans-serif", fontWeight: 500 }}
          >
            NURI Circle
          </p>
          <h2
            className="text-4xl lg:text-5xl text-primary mb-4"
            style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400 }}
          >
            Ongoing support,<br />
            <em>every step of the way</em>
          </h2>
          <p
            className="text-base text-muted-foreground max-w-lg mx-auto leading-relaxed"
            style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
          >For women who want consistent guidance, community, and coaching rather than a one-time program. Cancel anytime.</p>
        </div>

        {/* Billing toggle */}
        <div className="flex justify-center mb-14">
          <div className="inline-flex items-center border border-border bg-card p-1 gap-1">
            {(["monthly", "annual"] as const).map((b) => (
              <button
                key={b}
                onClick={() => setBilling(b)}
                className={`px-6 py-2 text-sm tracking-wide transition-colors duration-200 ${
                  billing === b
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
                style={{ fontFamily: "'Jost', sans-serif", fontWeight: 500 }}
              >
                {b === "monthly" ? "Monthly" : "Annual · Save 17%"}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-0 border border-border">
          {MEMBERSHIP_TIERS.map((tier, i) => (
            <div
              key={tier.name}
              className={`relative flex flex-col border-r border-border last:border-r-0 ${
                tier.accent ? "bg-primary text-primary-foreground" : "bg-background"
              }`}
            >
              {tier.accent && (
                <div
                  className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-4 py-1 bg-accent text-accent-foreground text-xs tracking-[0.15em] uppercase whitespace-nowrap"
                  style={{ fontFamily: "'Jost', sans-serif", fontWeight: 500 }}
                >
                  Recommended
                </div>
              )}

              <div className="p-10 flex-1">
                <p
                  className={`text-xs tracking-[0.25em] uppercase mb-3 ${tier.accent ? "text-primary-foreground/50" : "text-accent"}`}
                  style={{ fontFamily: "'Jost', sans-serif", fontWeight: 500 }}
                >
                  0{i + 1}
                </p>
                <h3
                  className={`text-3xl mb-1 ${tier.accent ? "text-primary-foreground" : "text-primary"}`}
                  style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400 }}
                >
                  {tier.name}
                </h3>
                <p
                  className={`text-sm italic mb-6 ${tier.accent ? "text-primary-foreground/70" : "text-accent"}`}
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {tier.tagline}
                </p>

                <div className="flex items-baseline gap-1 mb-2">
                  <span
                    className={`text-4xl ${tier.accent ? "text-primary-foreground" : "text-primary"}`}
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {formatPrice(tier.price)}
                  </span>
                  <span
                    className={`text-sm ${tier.accent ? "text-primary-foreground/60" : "text-muted-foreground"}`}
                    style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
                  >
                    {tier.period}
                  </span>
                </div>
                {billing === "annual" && (
                  <p
                    className={`text-xs mb-6 ${tier.accent ? "text-primary-foreground/50" : "text-muted-foreground"}`}
                    style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
                  >
                    Billed annually
                  </p>
                )}

                <p
                  className={`leading-relaxed mb-8 ${tier.accent ? "text-primary-foreground/80" : "text-foreground/70"} text-[17px]`}
                  style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
                >
                  {tier.description}
                </p>

                <ul className="space-y-3">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <Check
                        size={14}
                        className={`mt-0.5 flex-shrink-0 ${tier.accent ? "text-primary-foreground/70" : "text-accent"}`}
                      />
                      <span
                        className={`text-sm ${tier.accent ? "text-primary-foreground/80" : "text-foreground/70"}`}
                        style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
                      >
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-10 pt-0">
                <a
                  href="#contact"
                  className={`w-full py-4 flex items-center justify-center gap-3 text-sm tracking-wide transition-colors duration-300 group ${
                    tier.accent
                      ? "bg-primary-foreground text-primary hover:bg-accent hover:text-accent-foreground"
                      : "bg-primary text-primary-foreground hover:bg-accent"
                  }`}
                  style={{ fontFamily: "'Jost', sans-serif", fontWeight: 500 }}
                >
                  {tier.cta}
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          ))}
        </div>

        <p
          className="mt-8 text-center text-sm text-muted-foreground"
          style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
        >
          Every NURI Circle plan includes a free 20-minute onboarding call.{" "}
          <a href="#contact" className="text-accent">
            <strong>Questions? Let us know</strong>
          </a>
        </p>
      </div>
    </section>
  );
}

function Mission() {
  return (
    <section className="py-24 lg:py-32 bg-primary">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Mission statement */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_52%] gap-16 lg:gap-24 mb-20 pb-20 border-b border-primary-foreground/20">
          <div>
            <p
              className="text-xs tracking-[0.3em] text-primary-foreground/50 uppercase mb-4"
              style={{ fontFamily: "'Jost', sans-serif", fontWeight: 500 }}
            >
              Our Mission
            </p>
            <h2
              className="text-4xl lg:text-5xl text-primary-foreground leading-tight"
              style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400 }}
            >
              Purpose-driven.<br />
              <em>Impact-measured.</em>
            </h2>
          </div>
          <div className="flex items-center">
            <p
              className="text-base lg:text-lg text-primary-foreground/80 leading-relaxed"
              style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
            >DandeMo transforms resilience into opportunity. We bring together integration support, emotional wellbeing, and career empowerment into one pathway for multicultural and migrant women in South Korea. We also help organizations build genuinely inclusive workplaces, with every partnership aligned to the UN Sustainable Development Goals and measured for real impact.</p>
          </div>
        </div>

        {/* SDG grid */}
        <div>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {SDGS.map((sdg) => (
              <div
                key={sdg.num}
                className="flex flex-col items-center justify-center p-4 text-center group cursor-default transition-transform hover:scale-105 duration-200"
                style={{ backgroundColor: sdg.color }}
              >
                <span
                  className="text-xs text-white/80 mb-1 block"
                  style={{ fontFamily: "'Jost', sans-serif" }}
                >
                  {sdg.num}
                </span>
                <span
                  className="text-xs text-white leading-snug font-medium"
                  style={{ fontFamily: "'Jost', sans-serif", fontWeight: 500 }}
                >
                  {sdg.label}
                </span>
              </div>
            ))}
          </div>
          <p
            className="mt-8 text-primary-foreground/50 leading-relaxed max-w-2xl text-[18px] text-left"
            style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
          >
            Every service DandeMo delivers contributes to at least one of these goals. We track our impact through annual reporting and client outcome data, making our social contribution visible and verifiable for partners, funders, and the women we serve.
          </p>
        </div>
      </div>
    </section>
  );
}

function Corporate() {
  return (
    <section id="corporate" className="py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_44%] gap-12 lg:gap-24 mb-20 items-end">
          <div>
            <p
              className="text-xs tracking-[0.3em] text-accent uppercase mb-4"
              style={{ fontFamily: "'Jost', sans-serif", fontWeight: 500 }}
            >
              For Organizations
            </p>
            <h2
              className="text-4xl lg:text-5xl text-primary leading-tight"
              style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400 }}
            >Inclusion starts with belonging.<br /><em>People stay where they belong.</em></h2>
          </div>
          <div>
            <p
              className="text-foreground/70 leading-relaxed text-[19px]"
              style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
            >South Korea's workforce is becoming increasingly multicultural, creating new opportunities for organizations, but also new challenges for HR teams. DandeMo helps organizations attract, integrate, develop and retain multicultural talent through practical solutions across talent access, inclusion, wellbeing and career development.</p>
          </div>
        </div>

        {/* Does this sound familiar? */}
        <div className="mb-20 -mx-6 lg:-mx-12 px-6 lg:px-16 py-14 border-t border-b border-border">
          <div className="flex flex-col lg:flex-row gap-0">
            <div className="lg:pr-14 lg:border-r border-border flex-shrink-0 lg:w-80 mb-10 lg:mb-0">
              <div className="w-8 h-0.5 bg-accent mb-5" />
              <h3
                className="text-3xl text-primary mb-4"
                style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400 }}
              >
                Does this sound familiar?
              </h3>
              <p
                className="text-foreground/60 text-[16px] leading-relaxed"
                style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
              >
                You're not alone. Many organizations face similar challenges when it comes to multicultural talent.
              </p>
              <p className="mt-4" />
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:pl-14 flex-1">
              {[
                { icon: <Users size={22} />, text: "Finding the right multicultural talent is challenging." },
                { icon: <Sprout size={22} />, text: "New international employees need support to adapt and belong." },
                { icon: <User size={22} />, text: "Managers aren't always equipped to lead across cultures." },
                { icon: <TrendingUp size={22} />, text: "You want to develop and retain diverse talent — but don't know where to start." },
              ].map((item, i) => (
                <div key={i}>
                  <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center text-primary mb-4">
                    {item.icon}
                  </div>
                  <p
                    className="text-foreground/70 leading-relaxed text-[16px]"
                    style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
                  >
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="text-center pt-8 border-t border-border">
            <p
              className="text-xl text-primary mb-2 not-italic"
              style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400 }}
            >
              These challenges are connected.
            </p>
            <p
              className="italic text-accent text-[17px]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              DandeMo helps organizations address the full multicultural talent journey.
            </p>
          </div>
        </div>

        {/* Four offerings */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 border border-border">
          {CORPORATE_OFFERS.map((offer, i) => (
            <div
              key={offer.icon}
              className={`p-10 border-border hover:bg-card transition-colors duration-300 group flex flex-col ${
                i % 2 === 0 ? "border-r" : ""
              } ${i < 2 ? "border-b" : ""}`}
            >
              <span
                className="text-xs tracking-[0.25em] text-accent uppercase mb-5 block"
                style={{ fontFamily: "'Jost', sans-serif", fontWeight: 500 }}
              >
                {offer.icon}
              </span>
              <h3
                className="text-xl text-primary mb-4"
                style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400 }}
              >
                {offer.title}
              </h3>
              <p
                className="text-foreground/70 leading-relaxed mb-6 text-[18px] flex-grow"
                style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
              >
                {offer.body}
              </p>
              <p
                className="text-muted-foreground text-[16px]"
                style={{ fontFamily: "'Jost', sans-serif" }}
              >
                {offer.tags}
              </p>
            </div>
          ))}
        </div>

        {/* Measure what matters box */}
        <div className="mt-0 border border-border border-t-0 p-10 lg:p-12 bg-background">
          <h3
            className="text-2xl text-primary mb-3"
            style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400 }}
          >
            Measure what matters
          </h3>
          <p
            className="italic text-accent mb-5 text-[17px]"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Turn inclusion commitments into measurable impact.
          </p>
          <p
            className="text-foreground/70 leading-relaxed mb-6 text-[18px] max-w-3xl"
            style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
          >
            DandeMo helps organizations assess employee experience, wellbeing, belonging and development; translating people initiatives into meaningful outcomes and, where relevant, SDG-aligned impact.
          </p>
          <p
            className="italic text-accent mb-5 text-[17px]"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Flexible engagement, tailored to your needs.
          </p>
          <p
            className="text-foreground/70 leading-relaxed mb-6 text-[18px] max-w-3xl"
            style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
          >
            From a single workshop to ongoing support, DandeMo shapes each engagement around your organization's needs. Start with a scoping conversation to explore the right approach and scope.
          </p>
          <p
            className="text-muted-foreground text-[16px]"
            style={{ fontFamily: "'Jost', sans-serif" }}
          >
            Impact assessment · Employee insights · Inclusion metrics · SDG alignment
          </p>
        </div>
        {/* Corporate CTA */}
        <p
          className="mt-6 text-foreground/70 text-[17px] text-center"
          style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
        >
          Ready to partner with DandeMo? Explore what your organization needs.{" "}
          <a href="#contact" className="text-accent">
            <strong>Talk to our team</strong>
          </a>
        </p>
      </div>
    </section>
  );
}

function Resources() {
  // Assessment state
  const allQuestions = [...RESILIENCE_QUESTIONS, ...ADAPTABILITY_QUESTIONS];
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const score = (category: string) => {
    const qs = allQuestions.filter((q) => q.category === category);
    return qs.reduce((acc, q, i) => {
      const idx = allQuestions.indexOf(q);
      return acc + (answers[idx] ?? 0);
    }, 0);
  };

  const maxScore = 5 * 5;

  const label = (s: number) => {
    const pct = s / maxScore;
    if (pct >= 0.8) return { text: "Strong", color: "text-green-600" };
    if (pct >= 0.5) return { text: "Developing", color: "text-accent" };
    return { text: "Needs Support", color: "text-primary" };
  };

  const handleSubmit = () => {
    if (Object.keys(answers).length < allQuestions.length) return;
    setSubmitted(true);
  };

  // Cert tab
  const [activeModule, setActiveModule] = useState<number | null>(null);

  // Resources tab
  const [activeTab, setActiveTab] = useState<"assessment" | "certificate" | "links">("assessment");

  return (
    <section id="resources" className="py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="mb-12">
          <p
            className="text-xs tracking-[0.3em] text-accent uppercase mb-4"
            style={{ fontFamily: "'Jost', sans-serif", fontWeight: 500 }}
          >INSIGHTS</p>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_44%] gap-12 lg:gap-24">
            <h2
              className="text-4xl lg:text-5xl text-primary leading-tight"
              style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400 }}
            >Tools for your journey,<br /><em>thoughtfully curated</em></h2>
            <div className="flex items-end">
              <p
                className="text-muted-foreground leading-relaxed text-[20px]"
                style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
              >Assessments, learning modules, and trusted external links, curated specifically for multicultural and migrant women building their lives in South Korea.</p>
            </div>
          </div>
        </div>

        {/* Tab navigation */}
        <div className="flex border-b border-border mb-12 gap-0">
          {(["assessment", "certificate", "links"] as const).map((tab, i) => {
            const labels = ["Assessments", "Career Certificate", "External Resources"];
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-4 text-sm tracking-wide border-b-2 transition-colors duration-200 ${
                  activeTab === tab
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
                style={{ fontFamily: "'Jost', sans-serif", fontWeight: activeTab === tab ? 500 : 400 }}
              >
                {labels[i]}
              </button>
            );
          })}
        </div>

        {/* ── Assessments ── */}
        {activeTab === "assessment" && (
          <div>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-y-5">
              {/* Resilience Assessment */}
              <div className="lg:col-start-1 lg:row-start-1 lg:row-end-[span_6] lg:grid lg:grid-rows-subgrid">
                <div className="mb-6 lg:mb-1">
                  <span
                    className="text-xs tracking-[0.2em] text-accent uppercase"
                    style={{ fontFamily: "'Jost', sans-serif" }}
                  >
                    Assessment 1
                  </span>
                  <h3
                    className="text-2xl text-primary mt-2"
                    style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400 }}
                  >
                    Resilience Assessment
                  </h3>
                  <p
                    className="text-muted-foreground mt-2 leading-relaxed text-[17px]"
                    style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
                  >
                    Rate how true each statement is for you right now. 1 = Not at all true · 5 = Completely true
                  </p>
                </div>
                <div className="space-y-5 lg:contents lg:space-y-0">
                  {RESILIENCE_QUESTIONS.map((q, i) => (
                    <div key={i} className="flex flex-col bg-card border border-border p-5">
                      <p
                        className="text-sm text-foreground mb-4 leading-relaxed"
                        style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
                      >
                        {q.q}
                      </p>
                      <div className="mt-auto flex gap-2">
                        {[1, 2, 3, 4, 5].map((v) => (
                          <button
                            key={v}
                            onClick={() => !submitted && setAnswers((a) => ({ ...a, [i]: v }))}
                            disabled={submitted}
                            className={`w-9 h-9 text-sm border transition-colors duration-150 ${
                              answers[i] === v
                                ? "bg-primary text-primary-foreground border-primary"
                                : "border-border text-muted-foreground hover:border-accent hover:text-accent"
                            } ${submitted ? "cursor-default" : "cursor-pointer"}`}
                            style={{ fontFamily: "'Jost', sans-serif" }}
                          >
                            {v}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Cultural Adaptability */}
              <div className="lg:col-start-2 lg:row-start-1 lg:row-end-[span_6] lg:grid lg:grid-rows-subgrid">
                <div className="mb-6 lg:mb-1">
                  <span
                    className="text-xs tracking-[0.2em] text-accent uppercase"
                    style={{ fontFamily: "'Jost', sans-serif" }}
                  >
                    Assessment 2
                  </span>
                  <h3
                    className="text-2xl text-primary mt-2"
                    style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400 }}
                  >
                    Cultural Adaptability
                  </h3>
                  <p
                    className="text-muted-foreground mt-2 leading-relaxed text-[17px]"
                    style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
                  >
                    Rate how true each statement is for you right now. 1 = Not at all true · 5 = Completely true
                  </p>
                </div>
                <div className="space-y-5 lg:contents lg:space-y-0">
                  {ADAPTABILITY_QUESTIONS.map((q, localIdx) => {
                    const globalIdx = RESILIENCE_QUESTIONS.length + localIdx;
                    return (
                      <div key={localIdx} className="flex flex-col bg-card border border-border p-5">
                        <p
                          className="text-sm text-foreground mb-4 leading-relaxed"
                          style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
                        >
                          {q.q}
                        </p>
                        <div className="mt-auto flex gap-2">
                          {[1, 2, 3, 4, 5].map((v) => (
                            <button
                              key={v}
                              onClick={() => !submitted && setAnswers((a) => ({ ...a, [globalIdx]: v }))}
                              disabled={submitted}
                              className={`w-9 h-9 text-sm border transition-colors duration-150 ${
                                answers[globalIdx] === v
                                  ? "bg-primary text-primary-foreground border-primary"
                                  : "border-border text-muted-foreground hover:border-accent hover:text-accent"
                              } ${submitted ? "cursor-default" : "cursor-pointer"}`}
                              style={{ fontFamily: "'Jost', sans-serif" }}
                            >
                              {v}
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Submit / Results */}
            <div className="mt-10">
              {!submitted ? (
                <div className="flex items-center gap-6">
                  <button
                    onClick={handleSubmit}
                    disabled={Object.keys(answers).length < allQuestions.length}
                    className="px-8 py-4 bg-primary text-primary-foreground text-sm tracking-wide hover:bg-accent transition-colors duration-300 disabled:opacity-40 disabled:cursor-not-allowed"
                    style={{ fontFamily: "'Jost', sans-serif", fontWeight: 500 }}
                  >
                    See My Results
                  </button>
                  <p
                    className="text-xs text-muted-foreground"
                    style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
                  >
                    {Object.keys(answers).length}/{allQuestions.length} answered
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {[
                    { title: "Resilience", s: score("resilience") },
                    { title: "Cultural Adaptability", s: score("adaptability") },
                  ].map(({ title, s }) => {
                    const l = label(s);
                    const pct = Math.round((s / maxScore) * 100);
                    return (
                      <div key={title} className="bg-card border border-border p-8">
                        <p
                          className="text-xs tracking-[0.2em] text-muted-foreground uppercase mb-3"
                          style={{ fontFamily: "'Jost', sans-serif" }}
                        >
                          {title}
                        </p>
                        <div className="flex items-baseline gap-3 mb-4">
                          <span
                            className="text-4xl text-primary"
                            style={{ fontFamily: "'Playfair Display', serif" }}
                          >
                            {s}/{maxScore}
                          </span>
                          <span className={`text-sm font-medium ${l.color}`} style={{ fontFamily: "'Jost', sans-serif" }}>
                            {l.text}
                          </span>
                        </div>
                        <div className="w-full bg-muted h-2 mb-5">
                          <div
                            className="bg-primary h-2 transition-all duration-700"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <p
                          className="text-sm text-foreground/70 leading-relaxed"
                          style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
                        >
                          {pct >= 80
                            ? `Your ${title.toLowerCase()} score reflects real strength. DandeMo can help you leverage this as you pursue your next goals.`
                            : pct >= 50
                            ? `You have a foundation to build on. Targeted support in ${title.toLowerCase()} could meaningfully accelerate your progress.`
                            : `This area may benefit from dedicated attention. Our ${title.toLowerCase()} programs are designed exactly for this stage.`}
                        </p>
                        <a
                          href="#contact"
                          className="mt-5 inline-flex items-center gap-2 text-sm text-accent hover:text-primary transition-colors group"
                          style={{ fontFamily: "'Jost', sans-serif", fontWeight: 500 }}
                        >
                          Discuss with a consultant
                          <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                        </a>
                      </div>
                    );
                  })}
                </div>
              )}
              <p className="mt-4 text-sm font-normal leading-relaxed text-foreground/80" style={{ fontFamily: "'Jost', 'Noto Sans KR', 'Noto Sans SC', sans-serif" }}>
                Available in English, <span lang="ko">한국어</span> and <span lang="zh">中文</span>.{" "}
                <a
                  href="https://tools.dandemo.page/"
                  className="inline-flex min-h-11 items-center text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  Explore our multilingual self-check tools
                </a>
              </p>
            </div>
          </div>
        )}

        {/* ── Career Enhancement Certificate ── */}
        {activeTab === "certificate" && (
          <div>
            <div className="mb-10 grid grid-cols-1 lg:grid-cols-[1fr_40%] gap-8 items-end">
              <div>
                <h3
                  className="text-3xl text-primary mb-3"
                  style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400 }}
                >Multicultural Talent Development Professional</h3>
                <p
                  className="text-base text-foreground/70 leading-relaxed"
                  style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
                >A structured four-module program designed for multicultural women building or rebuilding their careers in South Korea. Complete all four modules to receive your DandeMo Multicultural Talent Development Professional Certificate, recognized by our corporate partners.</p>
              </div>
              <div className="lg:text-right">
                <div
                  className="inline-block border border-primary px-6 py-3 text-sm text-primary"
                  style={{ fontFamily: "'Jost', sans-serif" }}
                >4 modules · ~8 hours · Digital certificate</div>
              </div>
            </div>

            <div className="space-y-3">
              {CERT_MODULES.map((mod, i) => (
                <div key={mod.code} className="border border-border overflow-hidden">
                  <button
                    className={`w-full text-left p-6 flex items-center justify-between transition-colors ${
                      activeModule === i ? "bg-primary text-primary-foreground" : "bg-background hover:bg-card"
                    }`}
                    onClick={() => setActiveModule(activeModule === i ? null : i)}
                  >
                    <div className="flex items-center gap-6">
                      <span
                        className={`text-xs w-14 flex-shrink-0 ${activeModule === i ? "text-primary-foreground/50" : "text-accent"}`}
                        style={{ fontFamily: "'Jost', sans-serif" }}
                      >
                        {mod.code}
                      </span>
                      <span
                        className={`text-base ${activeModule === i ? "text-primary-foreground" : "text-primary"}`}
                        style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400 }}
                      >
                        {mod.title}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 flex-shrink-0 ml-4">
                      <span
                        className={`hidden sm:block text-xs ${activeModule === i ? "text-primary-foreground/50" : "text-muted-foreground"}`}
                        style={{ fontFamily: "'Jost', sans-serif" }}
                      >
                        {mod.duration}
                      </span>
                      <span
                        className={`hidden sm:block text-xs px-2 py-0.5 border ${
                          activeModule === i
                            ? "border-primary-foreground/30 text-primary-foreground/60"
                            : "border-border text-muted-foreground"
                        }`}
                        style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400 }}
                      >
                        {mod.level}
                      </span>
                      <ChevronDown
                        size={17}
                        className={`transition-transform ${activeModule === i ? "rotate-180 text-primary-foreground/70" : "text-muted-foreground"}`}
                      />
                    </div>
                  </button>
                  {activeModule === i && (
                    <div className="px-6 pb-6 bg-card border-t border-border">
                      <p
                        className="text-sm text-foreground/70 leading-relaxed mt-5 max-w-2xl"
                        style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
                      >
                        {mod.desc}
                      </p>
                      <div className="mt-5 flex flex-wrap gap-3">
                        <a
                          href="#programs"
                          className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground text-sm tracking-wide hover:bg-accent transition-colors group"
                          style={{ fontFamily: "'Jost', sans-serif", fontWeight: 500 }}
                        >
                          Enroll in this module
                          <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                        </a>
                        <a
                          href="#contact"
                          className="inline-flex items-center px-5 py-2.5 border border-primary text-primary text-sm hover:bg-primary hover:text-primary-foreground transition-colors"
                          style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400 }}
                        >
                          Ask a question
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-10 bg-primary p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div>
                <p
                  className="text-xl text-primary-foreground mb-1"
                  style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic" }}
                >
                  Complete all four modules
                </p>
                <p
                  className="text-sm text-primary-foreground/70"
                  style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
                >Earn your DandeMo Multicultural Talent Development Certificate and gain access to our corporate partner network.</p>
              </div>
              <a
                href="#contact"
                className="flex-shrink-0 inline-flex items-center gap-3 px-7 py-4 bg-primary-foreground text-primary text-sm tracking-wide hover:bg-accent hover:text-accent-foreground transition-colors group"
                style={{ fontFamily: "'Jost', sans-serif", fontWeight: 500 }}
              >Start the Full Program<ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" /></a>
            </div>
          </div>
        )}

        {/* ── External Resources ── */}
        {activeTab === "links" && (
          <div>
            <div className="mb-10">
              <h3
                className="text-3xl text-primary mb-3"
                style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400 }}
              >
                Trusted External Resources
              </h3>
              <p
                className="text-base text-foreground/70 leading-relaxed max-w-2xl"
                style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
              >
                A curated directory of government services, support organizations, and community networks for multicultural and migrant women living in South Korea. All resources have been reviewed by the DandeMo team.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {EXTERNAL_LINKS.map((cat) => (
                <div key={cat.category} className="border border-border">
                  <div className="px-7 py-5 border-b border-border bg-card flex items-center gap-3">
                    <span className="text-lg">{cat.icon}</span>
                    <h4
                      className="text-base text-primary"
                      style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400 }}
                    >
                      {cat.category}
                    </h4>
                  </div>
                  <ul className="divide-y divide-border">
                    {cat.links.map((link) => (
                      <li key={link.label} className="px-7 py-5 hover:bg-card transition-colors group">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <a
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-sm text-primary hover:text-accent transition-colors font-medium flex items-center gap-2 group-hover:gap-3 duration-200"
                              style={{ fontFamily: "'Jost', sans-serif", fontWeight: 500 }}
                            >
                              {link.label}
                              <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                            </a>
                            <p
                              className="text-xs text-muted-foreground mt-1 leading-relaxed"
                              style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
                            >
                              {link.desc}
                            </p>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-10 bg-card border border-border p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <p
                className="text-sm text-foreground/70 leading-relaxed"
                style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
              >
                Know a resource that should be listed here? We review submissions monthly.
              </p>
              <a
                href="#contact"
                className="flex-shrink-0 inline-flex items-center gap-2 text-sm text-accent hover:text-primary transition-colors group"
                style={{ fontFamily: "'Jost', sans-serif", fontWeight: 500 }}
              >
                Suggest a resource
                <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function Stories() {
  return (
    <section id="stories" className="py-24 lg:py-32 bg-primary">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="mb-16">
          <p
            className="text-xs tracking-[0.3em] text-primary-foreground/50 uppercase mb-4"
            style={{ fontFamily: "'Jost', sans-serif", fontWeight: 500 }}
          >
            Stories that shaped DandeMo
          </p>
          <h2
            className="text-4xl lg:text-5xl text-primary-foreground mb-4"
            style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400 }}
          >
            Every journey<br />
            <em>is different</em>
          </h2>
          <p
            className="text-primary-foreground/50 text-[15px] max-w-xl"
            style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
          >
            These stories reflect individual coaching and guidance experiences that helped shape the approach behind DandeMo.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-0 border-t border-primary-foreground/20">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={i}
              className="flex flex-col py-8 lg:px-8 lg:first:pl-0 lg:last:pr-0 border-b lg:border-b-0 lg:border-r border-primary-foreground/20 last:border-r-0"
            >
              <p
                className="text-base lg:text-lg text-primary-foreground/90 leading-relaxed italic mb-8"
                style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400 }}
              >
                "{t.quote}"
              </p>
              <div className="mt-auto">
                <p
                  className="text-sm text-primary-foreground"
                  style={{ fontFamily: "'Jost', sans-serif", fontWeight: 500 }}
                >
                  {t.name}
                </p>
                <p
                  className="text-sm text-primary-foreground mt-1"
                  style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
                >
                  {t.role}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center pt-16 mt-8 border-t border-primary-foreground/20">
          <p
            className="text-primary-foreground text-2xl mb-3 italic"
            style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400 }}
          >
            From individual experience to organizational impact.
          </p>
          <p
            className="text-primary-foreground/60 text-[17px]"
            style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
          >
            From finding the right talent to helping people thrive and stay, DandeMo supports the full multicultural employee journey.
          </p>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-24 lg:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_56%] gap-16 lg:gap-24">
          <div>
            <p
              className="text-xs tracking-[0.3em] text-accent uppercase mb-4"
              style={{ fontFamily: "'Jost', sans-serif", fontWeight: 500 }}
            >
              Get in Touch
            </p>
            <h2
              className="text-4xl lg:text-5xl text-primary leading-tight mb-8"
              style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400 }}
            >
              Let's start<br />
              <em>a conversation</em>
            </h2>
            <div className="space-y-4 text-foreground/70 leading-relaxed text-[18px]" style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}>
              <p>Every meaningful journey begins with a conversation.</p>
              <p>Whether you're exploring personal growth, career development, employee wellbeing or opportunities to collaborate, we'd love to hear from you.</p>
              <p>No pressure, no expectations — just an opportunity to connect, exchange ideas and explore what's possible.</p>
            </div>
          </div>

          <div className="border-t border-border lg:border-t-0 lg:border-l pt-8 lg:pt-0 lg:pl-12" style={{ fontFamily: "'Jost', sans-serif" }}>
            <h3 className="text-sm tracking-[0.2em] uppercase text-primary font-medium mb-6">Connect with us</h3>
            {[
              { title: "Start a conversation", description: "Have an idea, an enquiry or an interest in working together? Tell us a little about what you're looking for.", label: "Request a 20-minute discovery call", href: "https://docs.google.com/forms/d/e/1FAIpQLSfIyrDAYINBPCvpp2_QXgQxuowlKHWHIYO3F2LeIVWHeTlccg/viewform?usp=header", style: "border border-primary bg-primary text-primary-foreground hover:bg-transparent hover:text-primary active:bg-transparent active:text-primary" },
              { title: "Chat with us", description: "Prefer a more informal conversation? Connect with us directly through KakaoTalk.", label: "KakaoTalk 1:1 Chat", href: "http://pf.kakao.com/_xfDVxmX/chat", style: "border border-primary text-primary hover:bg-primary hover:text-primary-foreground" },
            ].map(({ title, description, label, href, style }) => (
              <div key={title} className="max-w-lg last:mt-8 last:border-t last:border-border last:pt-8">
                <h4 className="text-lg text-primary font-normal mb-2">{title}</h4>
                <p className="text-base text-foreground/70 leading-relaxed mb-4">{description}</p>
                <a
                  href={href}
                  className={`inline-flex min-h-11 items-center gap-3 px-6 py-3 text-sm font-medium tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary ${style}`}
                >
                  {label}
                  <ArrowRight size={16} aria-hidden="true" className="shrink-0" />
                </a>
              </div>
            ))}
          </div>
        </div>
        <dl className="mt-12 grid gap-6 border-t border-border pt-8 sm:grid-cols-3" style={{ fontFamily: "'Jost', sans-serif" }}>
          {[
            { label: "Email", value: "hello@dandemo.page" },
            { label: "Based in", value: "Seoul, South Korea · Connecting worldwide" },
            { label: "Languages", value: <>English · <span lang="ko" style={{ fontFamily: "'Noto Sans KR', sans-serif" }}>한국어</span> · <span lang="zh" style={{ fontFamily: "'Noto Sans SC', sans-serif" }}>中文</span> · <span lang="vi">Tiếng Việt</span>.</> },
          ].map(({ label, value }) => (
            <div key={label}>
              <dt className="text-sm font-normal text-accent">{label}</dt>
              <dd className="mt-1 text-sm text-foreground/70">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Footer() {
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [showDisclaimer, setShowDisclaimer] = useState(false);
  const [showTerms, setShowTerms] = useState(false);
  return (
    <><footer className="bg-foreground text-primary-foreground py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-10 mb-12 pb-12 border-b border-primary-foreground/10">
          <div>
            <p
              className="text-2xl mb-1"
              style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic" }}
            >
              DandeMo
            </p>
            <p
              className="text-xs tracking-[0.15em] text-primary-foreground/40 uppercase mb-4"
              style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
            >
              Transforming Resilience into Opportunity
            </p>
            <p
              className="text-sm text-primary-foreground/50 leading-relaxed max-w-xs"
              style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
            >
              DandeMo partners with multicultural and migrant women, and the organizations that support them, across South Korea.
            </p>
          </div>
          {[
            {
              heading: "Services",
              links: [
                { label: "Integration", href: "#services" },
                { label: "Mental Wellbeing", href: "#services" },
                { label: "Career Empowerment", href: "#services" },
                { label: "Organizational Partnerships", href: "#corporate" },
              ],
            },
            {
              heading: "Company",
              links: [
                { label: "About", href: "#about" },
                { label: "Stories", href: "#stories" },
                { label: "Membership", href: "#membership" },
                { label: "Insights", href: "#resources" },
              ],
            },
            {
              heading: "Follow",
              links: [
                { label: "LinkedIn", href: "https://www.linkedin.com/company/dandelion-momentum" },
                { label: "Facebook", href: "https://www.facebook.com/dandemo.official" },
                { label: "Instagram", href: "https://www.instagram.com/dandemo.official/" },
                { label: "KakaoTalk", href: "http://pf.kakao.com/_xfDVxmX" },
              ],
            },
          ].map(({ heading, links }) => (
            <div key={heading}>
              <p
                className="text-xs tracking-[0.2em] text-primary-foreground/40 uppercase mb-4"
                style={{ fontFamily: "'Jost', sans-serif", fontWeight: 500 }}
              >
                {heading}
              </p>
              <ul className="space-y-2">
                {links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                      style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p
            className="text-xs text-primary-foreground/30"
            style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
          >
            Copyright © 2026. This website and its content are copyright of DandeMo. All rights reserved.<br />Any redistribution or reproduction of part or all of the contents in any form is prohibited without written permission from DandeMo.
          </p>
          <p
            className="text-xs text-primary-foreground/30"
            style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
          >
            <button onClick={() => setShowPrivacy(true)} className="text-primary-foreground/30 underline underline-offset-2 hover:text-primary-foreground/60 transition-colors text-xs">Privacy Policy</button> · <button onClick={() => setShowDisclaimer(true)} className="text-primary-foreground/30 underline underline-offset-2 hover:text-primary-foreground/60 transition-colors text-xs">Disclaimer</button> · <button onClick={() => setShowTerms(true)} className="text-primary-foreground/30 underline underline-offset-2 hover:text-primary-foreground/60 transition-colors text-xs">Terms of Use</button>
          </p>
        </div>
      </div>
    </footer>
      {showPrivacy && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/40 backdrop-blur-sm" onClick={() => setShowPrivacy(false)}>
          <div
            className="bg-background max-w-2xl w-full max-h-[80vh] overflow-y-auto p-10 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button onClick={() => setShowPrivacy(false)} className="absolute top-5 right-5 text-muted-foreground hover:text-foreground transition-colors" aria-label="Close">
              <X size={20} />
            </button>
            <p className="text-xs tracking-[0.3em] text-accent uppercase mb-4" style={{ fontFamily: "'Jost', sans-serif", fontWeight: 500 }}>Privacy Policy</p>
            <h2 className="text-2xl text-primary mb-6" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400 }}>How we handle your information</h2>
            <div className="space-y-5 text-foreground/70 text-[16px] leading-relaxed" style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}>
              <p><strong className="text-foreground" style={{ fontWeight: 500 }}>Information we collect</strong><br />When you contact us through our website, we collect your name, email address, and any details you share in your message. If you select an area of interest or preferred language, we collect that too.</p>
              <p><strong className="text-foreground" style={{ fontWeight: 500 }}>How we use your information</strong><br />We use your information solely to respond to your enquiry and to provide the services you have requested. We do not sell, rent, or share your personal information with third parties for marketing purposes.</p>
              <p><strong className="text-foreground" style={{ fontWeight: 500 }}>Data storage</strong><br />Your information is stored securely and retained only for as long as necessary to fulfill the purpose for which it was collected, or as required by applicable law.</p>
              <p><strong className="text-foreground" style={{ fontWeight: 500 }}>Your rights</strong><br />You have the right to access, correct, or request deletion of your personal information at any time. To exercise these rights, please contact us at hello@dandemo.page.</p>
              <p><strong className="text-foreground" style={{ fontWeight: 500 }}>Contact</strong><br />If you have any questions about this Privacy Policy, please reach out to us at hello@dandemo.page.</p>
              <p className="text-muted-foreground text-[14px]">Last updated: September 2026</p>
            </div>
          </div>
        </div>
      )}
      {showDisclaimer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/40 backdrop-blur-sm" onClick={() => setShowDisclaimer(false)}>
          <div
            className="bg-background max-w-2xl w-full max-h-[80vh] overflow-y-auto p-10 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button onClick={() => setShowDisclaimer(false)} className="absolute top-5 right-5 text-muted-foreground hover:text-foreground transition-colors" aria-label="Close">
              <X size={20} />
            </button>
            <p className="text-xs tracking-[0.3em] text-accent uppercase mb-4" style={{ fontFamily: "'Jost', sans-serif", fontWeight: 500 }}>Disclaimer</p>
            <h2 className="text-2xl text-primary mb-6" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400 }}>Important information</h2>
            <div className="space-y-5 text-foreground/70 text-[16px] leading-relaxed" style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}>
              <p><strong className="text-foreground" style={{ fontWeight: 500 }}>General information only</strong><br />The content on this website is provided for general informational purposes only. It does not constitute professional legal, financial, medical, or psychological advice. DandeMo makes no representations or warranties of any kind, express or implied, about the completeness, accuracy, or suitability of the information on this site.</p>
              <p><strong className="text-foreground" style={{ fontWeight: 500 }}>No professional relationship</strong><br />Accessing this website or submitting an enquiry does not create a professional or contractual relationship between you and DandeMo. A formal engagement begins only upon signing a service agreement.</p>
              <p><strong className="text-foreground" style={{ fontWeight: 500 }}>External links</strong><br />This website may contain links to third-party websites for your convenience. DandeMo does not endorse or take responsibility for the content, privacy practices, or accuracy of any external sites.</p>
              <p><strong className="text-foreground" style={{ fontWeight: 500 }}>Limitation of liability</strong><br />To the fullest extent permitted by law, DandeMo shall not be liable for any loss or damage arising from your use of this website or reliance on any information contained herein.</p>
              <p><strong className="text-foreground" style={{ fontWeight: 500 }}>Changes to this disclaimer</strong><br />DandeMo reserves the right to update this disclaimer at any time. Continued use of the website following any changes constitutes your acceptance of the revised terms.</p>
              <p className="text-muted-foreground text-[14px]">Last updated: September 2026</p>
            </div>
          </div>
        </div>
      )}
      {showTerms && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/40 backdrop-blur-sm" onClick={() => setShowTerms(false)}>
          <div
            className="bg-background max-w-2xl w-full max-h-[80vh] overflow-y-auto p-10 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button onClick={() => setShowTerms(false)} className="absolute top-5 right-5 text-muted-foreground hover:text-foreground transition-colors" aria-label="Close">
              <X size={20} />
            </button>
            <p className="text-xs tracking-[0.3em] text-accent uppercase mb-4" style={{ fontFamily: "'Jost', sans-serif", fontWeight: 500 }}>Terms of Use</p>
            <h2 className="text-2xl text-primary mb-6" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400 }}>Terms and conditions of use</h2>
            <div className="space-y-5 text-foreground/70 text-[16px] leading-relaxed" style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}>
              <p><strong className="text-foreground" style={{ fontWeight: 500 }}>Acceptance of terms</strong><br />By accessing and using this website, you agree to be bound by these Terms of Use. If you do not agree, please do not use this website.</p>
              <p><strong className="text-foreground" style={{ fontWeight: 500 }}>Use of content</strong><br />All content on this website — including text, images, graphics, and design — is the property of DandeMo and is protected by applicable copyright laws. You may not reproduce, distribute, or use any content without prior written permission from DandeMo.</p>
              <p><strong className="text-foreground" style={{ fontWeight: 500 }}>Permitted use</strong><br />This website is intended for personal, non-commercial use only. You agree not to use it for any unlawful purpose, or in a way that could damage, disable, or impair the website or interfere with any other user's access.</p>
              <p><strong className="text-foreground" style={{ fontWeight: 500 }}>Intellectual property</strong><br />The DandeMo name, logo, and all associated marks are the intellectual property of DandeMo. Nothing on this website grants any licence to use these marks without express written consent.</p>
              <p><strong className="text-foreground" style={{ fontWeight: 500 }}>Enquiries and communications</strong><br />Information submitted through our contact form is used solely to respond to your enquiry. Please refer to our Privacy Policy for details on how we handle your personal information.</p>
              <p><strong className="text-foreground" style={{ fontWeight: 500 }}>Governing law</strong><br />These Terms of Use are governed by the laws of the Republic of Korea. Any disputes arising from use of this website shall be subject to the jurisdiction of the courts of South Korea.</p>
              <p><strong className="text-foreground" style={{ fontWeight: 500 }}>Changes to these terms</strong><br />DandeMo reserves the right to update these Terms of Use at any time. Continued use of the website after any changes constitutes your acceptance of the revised terms.</p>
              <p className="text-muted-foreground text-[14px]">Last updated: September 2026</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default function App() {
  return (
    <div className="bg-background text-foreground overflow-x-hidden">
      <NavBar />
      <Hero />
      <Mission />
      <Services />
      <Programs />
      <Corporate />
      <Resources />
      <About />
      <Stories />
      <Membership />
      <Contact />
      <Footer />
    </div>
  );
}
