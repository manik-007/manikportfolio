import { useLayoutEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, ChevronDown, FileText, Heart, Mail, Mic, PenLine } from "lucide-react";
import HomeHeader from "@/components/home/HomeHeader";
import ImageSlideshow from "@/components/sections/ImageSlideshow";
import { AdminModal } from "@/components/admin/AdminModal";
import portrait from "@/assets/profile-bw.jpg";
import { FOOTER_SOCIALS } from "@/lib/socials";
import CompanyLogo from "@/components/CompanyLogo";
import { useSiteContent } from "@/hooks/useSiteContent";
import { STATS } from "@/lib/stats";
import { EVENTS_ATTENDED, EVENTS_ORGANISED, eventPath } from "@/lib/events";
import { PODCASTS } from "@/lib/podcasts";
import "./home.css";

const highlights = [
  EVENTS_ORGANISED.find((e) => e.name === "Devcon VIII"),
  EVENTS_ORGANISED.find((e) => e.name === "Hacktoberfest Hack Day Chandigarh"),
  EVENTS_ATTENDED.find((e) => e.name === "InBM 2024"),
].filter((e) => !!e);

function Heading({ title, to, link }: { title: string; to: string; link: string }) {
  return (
    <div className="home-heading">
      <h2>{title}</h2>
      <Link to={to}>
        {link} <ArrowUpRight size={15} />
      </Link>
    </div>
  );
}

const profiles = ["LinkedIn", "GitHub", "YouTube", "X", "Instagram"];

function SocialLinks({ all = false }: { all?: boolean }) {
  return FOOTER_SOCIALS.filter((s) => all || profiles.includes(s.label)).map((s) => (
    <a key={s.label} href={s.href} aria-label={s.label} title={s.label} target="_blank" rel="noreferrer">
      <s.icon size={18} />
    </a>
  ));
}

function Introduction() {
  return (
    <section className="profile-intro" id="about">
      <div className="profile-name">
        <img src={portrait} width="76" height="76" alt="Manik" />
        <div>
          <h1>
            Hey, I’m Manik <span aria-hidden="true">👋</span>
          </h1>
          <p>Community Builder, Developer Relations &amp; Content Creator</p>
        </div>
      </div>
      <p id="community">
        I started <Link to="/community">Girls Leading Tech</Link> as a WhatsApp group of five. Today, it
        connects {STATS.gltMembers} women across {STATS.gltColleges} colleges in India.
      </p>
      <p id="impact">
        I’m based in {STATS.city} and lead <Link to="/community#cmx">CMX Mohali</Link>. I’ve hosted{" "}
        <Link to="/events-organised">{STATS.eventsHosted} events</Link> and{" "}
        <Link to="/content#podcasts">{STATS.podcastsHosted} podcasts</Link>, including{" "}
        <Link to="/content#devrel-uni">The DevRel Uni Show</Link>.
      </p>
      <div className="profile-contact">
        <a href="mailto:hey@themanikdiaries.tech">
          <Mail size={16} />
          Email me
        </a>
        <Link to="/resume">
          <FileText size={16} />
          Resume
        </Link>
        <div className="socials">
          <SocialLinks />
        </div>
      </div>
    </section>
  );
}

function HomeFooter() {
  const [open, setOpen] = useState(false);
  return (
    <footer>
      <h2>Get in touch</h2>
      <p>
        I’m open to community and developer relations roles. <Link to="/connect">Let’s connect.</Link>
      </p>
      <div className="socials">
        <SocialLinks all />
      </div>
      <div className="flex items-center gap-2 text-sm">
        © {new Date().getFullYear()} Manik
        <button onClick={() => setOpen(true)} aria-label="Open admin panel">
          <Heart size={14} />
        </button>
      </div>
      <AdminModal isOpen={open} onClose={() => setOpen(false)} />
    </footer>
  );
}

function Index() {
  const { hash, key } = useLocation();
  const { work, articlesWritten, testimonials } = useSiteContent();
  useLayoutEffect(() => {
    const target = document.getElementById(hash.slice(1));
    if (target)
      target.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [hash, key]);

  // Several detail routes share this document and otherwise inherit the homepage scroll position.
  useLayoutEffect(() => () => window.scrollTo({ top: 0, behavior: "instant" }), []);

  return (
    <div className="portfolio-home no-justify">
      <HomeHeader />
      <main className="home-wrap">
        <Introduction />
        <ImageSlideshow />
        <section id="work" className="home-block">
          <Heading title="Experience" link="View résumé" to="/resume" />
          <div id="experience">
            {work.map((job) => (
              <details key={job.id}>
                <summary>
                  <CompanyLogo name={job.company} size={40} />
                  <h3>{job.company}</h3>
                  <span>{job.role}</span>
                  <span>{job.period}</span>
                  <ChevronDown size={18} />
                </summary>
                <ul>
                  {job.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
          <div className="home-links" id="whatido">
            <Link to="/community">Community work</Link>
            <Link to="/projects">Projects</Link>
            <Link to="/impact">Impact</Link>
          </div>
        </section>
        <section className="home-block" id="featured-events">
          <Heading title="Selected events" link="All events" to="/events-organised?category=all" />
          {highlights.map((event) => (
            <Link className="entry" key={event.slug} to={eventPath(event)}>
              <div>
                {event.name === "InBM 2024" ? "India Blockchain Month" : event.name}
                <small>
                  {event.kind === "attended"
                    ? "Attended"
                    : event.name === "Devcon VIII"
                      ? "Volunteer Lead"
                      : "Organised"}
                </small>
              </div>
              <span>{event.date?.split(",")[0]}</span>
              <ArrowUpRight size={16} />
            </Link>
          ))}
          <div className="home-links">
            <Link to="/events-organised">Organised</Link>
            <Link to="/events-attended">Attended</Link>
            <Link to="/events-speaking">Speaking</Link>
          </div>
        </section>
        <section className="home-block" id="featured-podcasts">
          <Heading title="Writing & podcasts" link="All content" to="/content" />
          {articlesWritten.slice(0, 2).map((article) => (
            <a className="entry" key={article.id} href={article.link} target="_blank" rel="noreferrer">
              <PenLine size={17} />
              <div>
                {article.title}
                <small>{article.platform}</small>
              </div>
              <ArrowUpRight size={16} />
            </a>
          ))}
          {PODCASTS.slice(0, 2).map((episode) => (
            <a
              className="entry"
              key={episode.youtube}
              href={episode.youtube}
              target="_blank"
              rel="noreferrer"
            >
              <Mic size={17} />
              <div>
                {episode.title}
                <small>Podcast with {episode.guest}</small>
              </div>
              <ArrowUpRight size={16} />
            </a>
          ))}
        </section>
        {testimonials.length > 0 && (
          <section className="home-block" id="testimonials">
            <Heading title="Kind words" link="Wall of love" to="/wall-of-love" />
            {testimonials.slice(0, 2).map((t) => (
              <blockquote key={t.id}>
                “{t.text}”
                <cite>
                  {t.person} · {t.role}
                </cite>
              </blockquote>
            ))}
          </section>
        )}
      </main>
      <HomeFooter />
    </div>
  );
}

export default Index;
