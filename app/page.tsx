import Image from "next/image";
import { ContactForm } from "@/components/ContactForm";
import { siteContent } from "@/src/content/site-content";

function SectionHeading({ label, title }: { label: string; title: string }) {
  return (
    <div className="section-heading">
      <p>{label}</p>
      <h2>{title}</h2>
    </div>
  );
}

export default function Home() {
  const { company, hero, services, works, about, contact } = siteContent;

  return (
    <main className="min-h-screen">
      <header className="site-header">
        <a className="brand" href="#top" aria-label={`${company.name}のトップへ`}>
          {company.shortName}
        </a>
        <nav aria-label="ページ内メニュー">
          <a href="#services">できること</a>
          <a href="#works">実績</a>
          <a href="#about">私たちについて</a>
        </nav>
        <a className="header-contact" href="#contact">相談する</a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">{hero.eyebrow}</p>
          <h1>{hero.title}</h1>
          <p className="hero-description">{hero.description}</p>
          <a className="button-primary" href="#contact">{hero.ctaLabel}</a>
        </div>
        <div className="hero-image-wrap" aria-hidden="true">
          <Image
            src="/images/hero-team-workshop.jpg"
            alt=""
            fill
            priority
            sizes="(max-width: 800px) 100vw, 57vw"
          />
        </div>
      </section>

      <section className="services section-shell" id="services">
        <SectionHeading label="WHAT WE DO" title="できること" />
        <div className="service-list">
          {services.map((service, index) => (
            <article className="service-item" key={service.title}>
              <p className="item-number">0{index + 1}</p>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="works section-shell" id="works">
        <SectionHeading label="SELECTED WORK" title="実績" />
        <div className="work-list">
          {works.map((work) => (
            <article className="work-item" key={work.title}>
              <p>{work.category}</p>
              <h3>{work.title}</h3>
              <span>{work.description}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="about" id="about">
        <div className="section-shell about-grid">
          <p className="eyebrow">{about.label}</p>
          <h2>{about.title}</h2>
          <p>{about.description}</p>
        </div>
      </section>

      <section className="contact section-shell" id="contact">
        <div className="contact-copy">
          <p className="eyebrow">{contact.label}</p>
          <h2>{contact.title}</h2>
          <p>{contact.description}</p>
          <a href={`mailto:${company.contactEmail}`}>{company.contactEmail}</a>
          <span>{company.address}</span>
        </div>
        <ContactForm />
      </section>

      <footer className="site-footer">
        <span>{company.name}</span>
        <span>© {new Date().getFullYear()} {company.name}</span>
      </footer>
    </main>
  );
}
