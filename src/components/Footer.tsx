import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Logo from "./Logo";
import Icon from "./Icon";
import { company, fullAddress, industries } from "../data/site";
import { services } from "../data/services";
import { PRIVACY_PATH } from "../data/privacyPolicy";
import "./Footer.css";

export default function Footer() {
  const [year, setYear] = useState(__BUILD_YEAR__);
  useEffect(() => setYear(new Date().getFullYear()), []);

  return (
    <footer className="footer">
      <div className="container footer__top">
        <div className="footer__brand">
          <Link to="/" className="footer__logo" aria-label="TeleGroup Security home">
            <Logo variant="on-dark" height={88} />
          </Link>
          <p className="footer__tag">
            Security technology and low-voltage infrastructure, designed,
            installed, and supported by one accountable team.
          </p>
          <p className="footer__region">{company.region}</p>
          <div className="footer__social" aria-label="Social media">
            <a href={company.social.facebook} aria-label="Facebook" className="footer__soc">
              <Icon name="facebook" size={17} />
            </a>
            <a href={company.social.instagram} aria-label="Instagram" className="footer__soc">
              <Icon name="instagram" size={17} />
            </a>
          </div>
        </div>

        <nav className="footer__col" aria-labelledby="footer-services">
          <h2 className="footer__heading" id="footer-services">Services</h2>
          <ul>
            {services.map((s) => (
              <li key={s.slug}>
                <Link to={`/${s.slug}`}>{s.navLabel}</Link>
              </li>
            ))}
            <li>
              <Link to="/solutions">All solutions</Link>
            </li>
          </ul>
        </nav>

        <nav className="footer__col" aria-labelledby="footer-industries">
          <h2 className="footer__heading" id="footer-industries">Industries</h2>
          <ul>
            {industries.map((i) => (
              <li key={i.slug}>
                <Link to={`/industries#${i.slug}`}>{i.title}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer__col footer__contact">
          <h2 className="footer__heading">Contact</h2>
          <address className="footer__nap">
            <span>{company.name}, </span>
            <a href={company.directionsUrl} target="_blank" rel="noopener noreferrer">
              {fullAddress}
            </a>
            <span>, </span>
            <a href={company.phoneHref}>{company.phone}</a>
          </address>
          <ul>
            <li>
              <a href={company.phoneHref}>
                <Icon name="phone" size={16} /> {company.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${company.email}`}>
                <Icon name="mail" size={16} /> {company.email}
              </a>
            </li>
            <li className="footer__addr">
              <Icon name="clock" size={16} />
              <span>Hours: {company.hours.display}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>
          © {year} {company.name}. All rights reserved.{" "}
          <span aria-hidden="true">·</span>{" "}
          <Link to={PRIVACY_PATH} className="footer__legal">
            Privacy Policy
          </Link>
        </p>
        <p className="footer__power">
          <span className="gold">The Power To Protect</span>
        </p>
      </div>
    </footer>
  );
}
