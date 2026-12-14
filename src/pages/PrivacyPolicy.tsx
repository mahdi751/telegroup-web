import { Fragment, type ReactNode } from "react";
import Seo from "../components/Seo";
import { PRIVACY_PATH, policySections, type PolicyBlock } from "../data/privacyPolicy";
import "./PrivacyPolicy.css";

const LINKS: { match: string; href: string; external?: boolean }[] = [
  { match: "priv.gc.ca", href: "https://www.priv.gc.ca", external: true },
  { match: "info@telegroup.ca", href: "mailto:info@telegroup.ca" },
  { match: "(519) 258-1888", href: "tel:+15192581888" },
  { match: "1-800-282-1376", href: "tel:+18002821376" },
];

function linkify(text: string): ReactNode {
  const parts: ReactNode[] = [];
  let rest = text;
  let key = 0;
  while (rest.length) {
    let first: { index: number; link: (typeof LINKS)[number] } | null = null;
    for (const link of LINKS) {
      const index = rest.indexOf(link.match);
      if (index !== -1 && (!first || index < first.index)) first = { index, link };
    }
    if (!first) {
      parts.push(rest);
      break;
    }
    if (first.index > 0) parts.push(rest.slice(0, first.index));
    const { link } = first;
    parts.push(
      <a
        key={key++}
        href={link.href}
        {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {link.match}
      </a>
    );
    rest = rest.slice(first.index + link.match.length);
  }
  return parts;
}

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-CA", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${iso}T12:00:00Z`));
}

function Block({ block }: { block: PolicyBlock }) {
  switch (block.kind) {
    case "p":
      return <p>{linkify(block.text)}</p>;
    case "ul":
      return (
        <ul>
          {block.items.map((item) => (
            <li key={item}>{linkify(item)}</li>
          ))}
        </ul>
      );
    case "table":
      return (
        <div className="policy__table-wrap">
          <table className="policy__table">
            <caption className="sr-only">{block.caption}</caption>
            <thead>
              <tr>
                <th scope="col">{block.head[0]}</th>
                <th scope="col">{block.head[1]}</th>
              </tr>
            </thead>
            <tbody>
              {block.rows.map(([a, b]) => (
                <tr key={a}>
                  <th scope="row">{a}</th>
                  <td>{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "address":
      return (
        <address className="policy__address">
          {block.lines.map((line, i) => (
            <Fragment key={line}>
              {i > 0 && <br />}
              {linkify(line)}
            </Fragment>
          ))}
        </address>
      );
  }
}

function Toc() {
  return (
    <ol>
      {policySections.map((s) => (
        <li key={s.id}>
          <a href={`#${s.id}`}>{s.title}</a>
        </li>
      ))}
    </ol>
  );
}

export default function PrivacyPolicy() {
  const date = __POLICY_DATE__;
  return (
    <>
      <Seo
        title="Privacy Policy | TeleGroup Security"
        description="How TeleGroup Security collects, uses, shares and protects personal information under PIPEDA, and how to contact our Privacy Officer."
        path={PRIVACY_PATH}
        noindex={__DEPLOY_ENV__ === "preview"}
      />

      <section className="pagehero policy-hero">
        <div className="pagehero__grid" aria-hidden="true" />
        <div className="container pagehero__inner">
          <span className="eyebrow">Legal</span>
          <h1 className="display">Privacy Policy</h1>
          {date ? (
            <p
              className="policy-hero__date"
              data-policy-date={date}
              data-provisional={__POLICY_PROVISIONAL__ ? "true" : undefined}
            >
              Last updated: <time dateTime={date}>{formatDate(date)}</time>
            </p>
          ) : (
            <p className="policy-hero__date">Last updated: pending publication</p>
          )}
        </div>
      </section>

      <section className="section policy">
        <div className="container policy__layout">
          <aside className="policy__aside">
            <nav className="policy__toc policy__toc--desktop" aria-label="On this page">
              <p className="policy__toc-title">On this page</p>
              <Toc />
            </nav>
          </aside>

          <article className="policy__doc">
            <details className="policy__toc policy__toc--mobile">
              <summary>On this page</summary>
              <nav aria-label="On this page">
                <Toc />
              </nav>
            </details>

            {policySections.map((section) => (
              <section key={section.id} id={section.id} className="policy__section" aria-labelledby={`${section.id}-h`}>
                <h2 id={`${section.id}-h`}>
                  <a href={`#${section.id}`} className="policy__anchor">
                    {section.title}
                  </a>
                </h2>
                {section.blocks.map((block, i) => (
                  <Block key={i} block={block} />
                ))}
              </section>
            ))}
          </article>
        </div>
      </section>
    </>
  );
}
