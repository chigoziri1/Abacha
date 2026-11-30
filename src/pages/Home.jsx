import { Link } from "react-router-dom";
import MenuCard from "../components/MenuCard";
import PlateCarousel from "../components/PlateCarousel";
import Icon from "../components/Icon";
import { useMenu } from "../context/MenuContext";
import { formatPrice, site, whatsappLink } from "../data/menuData";

const abachaImg = "/abacha.jpg";
const nkwobiImg = "/nkwobi.jpg";

const steps = [
  {
    number: "01",
    title: "Pick your dish",
    text: "Browse the full menu — abacha, nkwobi, fiofio, okpa, ukwa and more.",
  },
  {
    number: "02",
    title: "Order on WhatsApp",
    text: "Tap order and we confirm your plate, delivery fee and timing in minutes.",
  },
  {
    number: "03",
    title: "We deliver hot",
    text: "Freshly packed, sealed and delivered across Lagos. No overnight food.",
  },
];

const tickerWords = [
  "Abacha",
  "Nkwobi",
  "Isiewu",
  "Fiofio",
  "Okpa",
  "Ukwa",
  "Ofeakwu",
  "Native jollof",
  "Event catering",
];

export default function Home() {
  const {
    categories,
    items,
    loading,
    countItems,
    getCategory,
    getFeaturedItems,
    getItemsByCategory,
  } = useMenu();

  if (loading) {
    return (
      <section className="page-loading">
        <span className="admin-eyebrow">AbachainLagos</span>
        <h1>Loading today&apos;s menu…</h1>
        <p>Fetching the latest dishes and prices.</p>
      </section>
    );
  }

  const featured = getFeaturedItems();
  const eventCategory = getCategory("event-menu");
  const eventItems = getItemsByCategory("event-menu");
  const eventFromPrice = eventItems.length
    ? Math.min(...eventItems.map((item) => item.price))
    : null;

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <h1 className="hero-title">
              <span>Real abacha.</span>
              <span className="line-green">Nkwobi. Fiofio.</span>
              <span className="line-red">Delivered hot.</span>
            </h1>

            <p className="hero-lede">
              The real Eastern flavours you grew up loving: abacha, nkwobi,
              fiofio, yam &amp; ugba sauce. Made fresh daily, sealed and
              delivered to your doorstep anywhere in Lagos.
            </p>

            <div className="hero-actions">
              <a
                className="btn btn-solid"
                href={whatsappLink()}
                target="_blank"
                rel="noreferrer"
              >
                <Icon name="whatsapp" size={16} />
                Order on WhatsApp
              </a>
              <Link className="btn btn-quiet" to="/menu">
                See the full menu
                <Icon name="arrow" size={14} />
              </Link>
            </div>

            <ul className="hero-facts">
              <li>
                <Icon name="truck" size={16} />
                Lagos-wide delivery
              </li>
              <li>
                <Icon name="clock" size={16} />
                Daily, 9am – 5pm
              </li>
              <li>
                <Icon name="flame" size={16} />
                Made fresh.
              </li>
            </ul>
          </div>

          <div className="hero-media">
            <img
              src={abachaImg}
              alt="Freshly packed Abacha with fish, pomo and onions"
            />
            <div className="hero-stamp" aria-hidden="true">
              Fresh
              <br />
              today
            </div>
            <div className="hero-caption">
              <span>Ngwogwo 2 · abacha, fish, pomo</span>
              <span>Lagos</span>
            </div>
          </div>
        </div>
      </section>

      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {tickerWords.map((word) => (
            <span className="ticker-item" key={word}>
              {word}
              <span className="ticker-star"> ✳</span>
            </span>
          ))}
        </div>
      </div>

      {/* ---------------------------- Categories --------------------------- */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>The whole Eastern table.</h2>
            <p>
              {categories.length} ways in: abacha, nkwobi, fiofio, okpa, ukwa
              and the soups that go with them. Cooked in small batches, the
              same day you order it.
            </p>
          </div>

          <div className="index-list">
            {categories.map((category) => (
              <Link
                key={category.slug}
                to={`/menu/${category.slug}`}
                className="index-row"
              >
                <Icon
                  className="index-icon"
                  name={category.icon || "bowl"}
                  size={22}
                />
                <span className="index-name">{category.name}</span>
                <span className="index-blurb">{category.blurb}</span>
                <span className="index-count">
                  {countItems(category.slug)} dishes
                </span>
                <span className="index-go">
                  <Icon name="arrowUpRight" size={16} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ----------------------------- Featured ---------------------------- */}
      <section className="section">
        <div className="container">
          <div className="section-head-row">
            <div className="section-head">
              <h2>Start with a favourite.</h2>
              <p>
                The plates Lagos keeps coming back for — packed hot, sealed and
                ready to travel.
              </p>
            </div>
            <Link className="link-arrow" to="/menu">
              Full menu
              <Icon name="arrow" size={13} />
            </Link>
          </div>

          <PlateCarousel
            items={featured}
            renderItem={(item) => (
              <MenuCard key={item.id} item={item} variant="plate" />
            )}
            label="Featured plates"
          />
        </div>
      </section>

      {/* --------------------------- How it works -------------------------- */}
      <section className="section how" id="how">
        <div className="container">
          <div className="section-head">
            <h2>From craving to doorstep.</h2>
            <p>Three steps. No app, no long forms.</p>
          </div>

          <div className="steps">
            {steps.map((step) => (
              <div className="step" key={step.number}>
                <span className="step-num">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------ About ------------------------------ */}
      <section className="section" id="about">
        <div className="container about-grid">
          <div className="about-media">
            <img
              src={nkwobiImg}
              alt="Nkwobi cowleg in spicy palm oil sauce"
              loading="lazy"
            />
            <div className="about-caption">
              <span>Nkwobi, plated</span>
              <span>Lagos kitchen</span>
            </div>
          </div>

          <div className="about-copy">
            <h2>Cooked the way home does it.</h2>

            <p className="about-quote">
              “No overnight food. No shortcuts. Just the flavours you grew up
              on.”
            </p>

            <p>
              We make every batch fresh, the same day. No overnight food, no
              shortcuts. Just clean, well-seasoned Eastern dishes made with
              fresh ingredients from Lagos markets.
            </p>

            <ul className="about-list">
              <li>
                <Icon name="check" size={16} />
                Fresh ingredients, bought and prepped daily
              </li>
              <li>
                <Icon name="check" size={16} />
                Hygienic, sealed packaging that travels well
              </li>
              <li>
                <Icon name="check" size={16} />
                Fast delivery across Lagos, island and mainland
              </li>
            </ul>

            <div className="about-stats">
              <div className="stat">
                <b>{items.length}</b>
                <span>dishes on the menu</span>
              </div>
              <div className="stat">
                <b>4.9</b>
                <span>average rating</span>
              </div>
              <div className="stat">
                <b>9am–5pm</b>
                <span>open every day</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------- Event catering ------------------------ */}
      {eventCategory && (
        <section className="section">
          <div className="container">
            <div className="event-panel">
              <div className="event-copy">
                <h2>Feeding a crowd?</h2>
                <p>
                  Per-person portions for parties, meetings and get-togethers.
                  Tell us the headcount and we&apos;ll build a menu around it.
                </p>
                <div className="event-actions">
                  <Link
                    className="btn btn-cream"
                    to={`/menu/${eventCategory.slug}`}
                  >
                    See event menu
                    <Icon name="arrow" size={14} />
                  </Link>
                  <a
                    className="btn btn-quiet"
                    href={whatsappLink(
                      "Hi AbachainLagos, I want to plan an event order.",
                    )}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Plan on WhatsApp
                  </a>
                </div>
              </div>

              <div className="event-price">
                <span>Event plates from</span>
                <b>
                  {eventFromPrice === null
                    ? "On request"
                    : formatPrice(eventFromPrice)}
                </b>
                <small>per person · minimum order applies</small>
              </div>

              <span className="event-watermark" aria-hidden="true">
                042
              </span>
            </div>
          </div>
        </section>
      )}

      {/* ------------------------------ Order ------------------------------ */}
      <section className="order-band">
        <div className="container order-grid">
          <div>
            <h2>
              Hungry?
              <br />
              Order now.
            </h2>
            <p>
              Send a message on WhatsApp and we&apos;ll confirm your order and
              delivery fee in minutes.
            </p>

            <div className="order-actions">
              <a
                className="btn btn-cream"
                href={whatsappLink()}
                target="_blank"
                rel="noreferrer"
              >
                <Icon name="whatsapp" size={16} />
                Chat on WhatsApp
              </a>
              <a className="btn btn-quiet" href={`tel:+${site.whatsapp}`}>
                Call {site.phone}
              </a>
            </div>

            <p className="order-note">
              <span>{site.location}</span>
              <span>{site.hours}</span>
              <span>{site.phone}</span>
            </p>
          </div>

          <div className="social-row">
            {site.socials.map((social) => (
              <a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noreferrer"
              >
                {social.label}
                <Icon name="arrowUpRight" size={12} />
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
