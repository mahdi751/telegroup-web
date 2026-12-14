import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import Button from "../components/Button";
import Icon from "../components/Icon";
import Reveal from "../components/Reveal";
import CtaBand from "../components/CtaBand";
import { getService, services, type ServiceSlug } from "../data/services";
import { areasServed, businessId, company, SITE_URL } from "../data/site";
import { imgSize } from "../data/images";
import "./ServicePage.css";

export default function ServicePage({ slug }: { slug: ServiceSlug }) {
  const service = getService(slug);
  const path = `/${service.slug}`;
  const [hero, ...gallery] = service.images;
  const related = service.related
    .map((s) => services.find((x) => x.slug === s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.h1,
      serviceType: service.serviceType,
      description: service.description,
      url: `${SITE_URL}${path}`,
      provider: { "@id": businessId },
      areaServed: areasServed.map((name) => ({ "@type": "City", name })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: service.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  return (
    <>
      <Seo title={service.title} description={service.description} path={path} jsonLd={jsonLd} />

      <section className="pagehero">
        <div className="pagehero__grid" aria-hidden="true" />
        <div className="container pagehero__inner pagehero__inner--split">
          <div className="pagehero__copy">
            <span className="eyebrow">{service.eyebrow}</span>
            <h1 className="display svc-hero__title">{service.h1}</h1>
            <p className="lead">{service.intro[0]}</p>
            <div className="pagehero__actions svc-hero__actions">
              <Button to="/contact#contact-form">Request a Quote</Button>
              <Button href={company.phoneHref} variant="ghost" icon="phone">
                {company.phone}
              </Button>
            </div>
          </div>
          <div className="pagehero__visual">
            <figure className="svc-hero__media">
              <img
                src={hero.src}
                alt={hero.alt}
                {...imgSize(hero.src)}
                loading="eager"
                decoding="async"
              />
            </figure>
          </div>
        </div>
      </section>

      <section className="section svc-body">
        <div className="container svc-body__grid">
          <div className="svc-body__copy">
            <Reveal>
              {service.intro.slice(1).map((p) => (
                <p key={p} className="svc-body__p">
                  {p}
                </p>
              ))}
            </Reveal>

            <Reveal className="svc-block">
              <h2 className="svc-block__title">{service.installsHeading}</h2>
              <ul className="checklist svc-block__list">
                {service.installs.map((item) => (
                  <li key={item}>
                    <Icon name="check" size={17} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="svc-block">
              <h2 className="svc-block__title">{service.audienceHeading}</h2>
              <ul className="tags svc-tags">
                {service.audiences.map((a) => (
                  <li key={a} className="tag">
                    {a}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <aside className="svc-aside">
            <div className="svc-card">
              <h2 className="svc-card__title">Areas we serve</h2>
              <p className="svc-card__text">{areasServed.join(", ")}.</p>
              {service.brands && (
                <>
                  <h2 className="svc-card__title">Brands we work with</h2>
                  <p className="svc-card__text">{service.brands.join(", ")}</p>
                </>
              )}
              <h2 className="svc-card__title">Talk to us</h2>
              <p className="svc-card__text">
                Call <a href={company.phoneHref}>{company.phone}</a> or{" "}
                <Link to="/contact#contact-form">send us your project details</Link>.
              </p>
            </div>
          </aside>
        </div>
      </section>

      {gallery.length > 0 && (
        <section className="section--tight svc-gallery" aria-label="Photos">
          <div className={`container svc-gallery__grid svc-gallery__grid--${gallery.length}`}>
            {gallery.map((img) => (
              <figure key={img.src} className="svc-gallery__item">
                <img src={img.src} alt={img.alt} {...imgSize(img.src)} loading="lazy" decoding="async" />
              </figure>
            ))}
          </div>
        </section>
      )}

      <section className="section svc-faq">
        <div className="container svc-faq__inner">
          <Reveal className="sectionhead">
            <span className="eyebrow">FAQ</span>
            <h2 className="h2">Questions about {service.navLabel.toLowerCase()}</h2>
          </Reveal>
          <div className="svc-faq__list">
            {service.faqs.map((f) => (
              <details key={f.q} className="svc-faq__item">
                <summary>
                  <span>{f.q}</span>
                  <Icon name="arrow" size={18} />
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section--tight svc-related">
        <div className="container">
          <h2 className="svc-related__title">Related services</h2>
          <ul className="svc-related__list">
            {related.map((r) => (
              <li key={r.slug}>
                <Link to={`/${r.slug}`} className="svc-related__link">
                  <Icon name={r.icon} size={22} />
                  <span>
                    <strong>{r.navLabel}</strong>
                    <small>{r.summary}</small>
                  </span>
                  <Icon name="arrow" size={18} />
                </Link>
              </li>
            ))}
            <li>
              <Link to="/contact" className="svc-related__link">
                <Icon name="mail" size={22} />
                <span>
                  <strong>Contact us</strong>
                  <small>Request a quote or ask a question.</small>
                </span>
                <Icon name="arrow" size={18} />
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
