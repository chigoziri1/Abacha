import { Link } from "react-router-dom";
import { useMenu } from "../context/MenuContext";
import { site, whatsappLink } from "../data/menuData";
import Icon from "./Icon";

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const { categories, getCategory } = useMenu();
  const eventCategory = getCategory("event-menu");

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link className="brand" to="/">
              <span className="brand-word">
                Abacha<span>inLagos</span>
              </span>
              <span className="brand-sub">Eastern kitchen · Lagos</span>
            </Link>
            <p className="footer-tagline">{site.tagline}</p>
            <p>{site.description}</p>
            <div className="footer-socials">
              {site.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  title={social.handle}
                >
                  {social.label}
                  <Icon name="arrowUpRight" size={12} />
                </a>
              ))}
            </div>
          </div>

          <div className="footer-col">
            <h4>Explore</h4>
            <ul>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/menu">Full menu</Link>
              </li>
              {eventCategory && (
                <li>
                  <Link to={`/menu/${eventCategory.slug}`}>Event catering</Link>
                </li>
              )}
              <li>
                <Link to="/#how">How it works</Link>
              </li>
              <li>
                <Link to="/#about">About us</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>On the menu</h4>
            <ul>
              {categories.slice(0, 5).map((category) => (
                <li key={category.slug}>
                  <Link to={`/menu/${category.slug}`}>{category.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Order &amp; contact</h4>
            <ul>
              <li>
                <a href={whatsappLink()} target="_blank" rel="noreferrer">
                  Message on WhatsApp
                </a>
              </li>
              <li>
                <a href={`tel:+${site.whatsapp}`}>Call {site.phone}</a>
              </li>
              <li>{site.hours}</li>
              <li>{site.location}</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {CURRENT_YEAR} {site.name}. All rights reserved.
          </span>
          <span className="footer-mark">
            Made fresh in Lagos
            <Link className="footer-admin-link" to="/admin">
              Staff login
            </Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
