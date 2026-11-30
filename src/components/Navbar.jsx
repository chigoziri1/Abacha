import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { whatsappLink } from "../data/menuData";
import Icon from "./Icon";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/menu", label: "Full Menu" },
  { to: "/menu/event-menu", label: "Events" },
  { to: "/#about", label: "About" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);

  return (
    <header className="site-nav">
      <nav className="container nav-inner" aria-label="Main navigation">
        <Link className="brand" to="/" aria-label="AbachainLagos home">
          <span className="brand-word">
            Abacha<span>inLagos</span>
          </span>
          <span className="brand-sub">Eastern kitchen · Lagos</span>
        </Link>

        <div className="nav-links">
          {links.map((link) =>
            link.to.includes("#") ? (
              <Link key={link.to} className="nav-link" to={link.to}>
                {link.label}
              </Link>
            ) : (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `nav-link${isActive ? " active" : ""}`
                }
              >
                {link.label}
              </NavLink>
            ),
          )}
          <a
            className="nav-cta"
            href={whatsappLink()}
            target="_blank"
            rel="noreferrer"
          >
            Order now
          </a>
        </div>

        <button
          type="button"
          className="nav-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <Icon name={open ? "close" : "menu"} size={20} />
        </button>
      </nav>

      {open && (
        <div className="nav-mobile" id="mobile-nav">
          {links.map((link) =>
            link.to.includes("#") ? (
              <Link
                key={link.to}
                to={link.to}
                className="nav-mobile-link"
                onClick={closeMenu}
              >
                {link.label}
              </Link>
            ) : (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className="nav-mobile-link"
                onClick={closeMenu}
              >
                {link.label}
              </NavLink>
            ),
          )}
          <a
            className="btn btn-solid nav-mobile-cta"
            href={whatsappLink()}
            target="_blank"
            rel="noreferrer"
            onClick={closeMenu}
          >
            <Icon name="whatsapp" size={17} />
            Order on WhatsApp
          </a>
        </div>
      )}
    </header>
  );
}
