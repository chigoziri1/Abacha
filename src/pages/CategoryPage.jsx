import { Link, useParams } from "react-router-dom";
import MenuCard from "../components/MenuCard";
import Icon from "../components/Icon";
import { useMenu } from "../context/MenuContext";
import { whatsappLink } from "../data/menuData";

export default function CategoryPage() {
  const {
    categories,
    countItems,
    loading,
    getCategory,
    getItemsByCategory,
  } = useMenu();
  const { slug } = useParams();
  const category = getCategory(slug);
  const items = category ? getItemsByCategory(category.slug) : [];
  const otherCategories = categories.filter(
    (item) => item.slug !== category?.slug,
  );

  if (loading) {
    return (
      <section className="page-loading">
        <span className="admin-eyebrow">AbachainLagos</span>
        <h1>Loading this category…</h1>
        <p>Fetching the latest dishes and prices.</p>
      </section>
    );
  }

  if (!category) {
    return (
      <section className="section">
        <div className="container">
          <div className="empty-state">
            <Icon name="bowl" size={44} />
            <h3>Category not found</h3>
            <p>That menu category doesn&apos;t exist, or it may have moved.</p>
            <Link className="btn btn-solid" to="/menu">
              Back to the full menu
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="page-hero">
        {category.image ? (
          <img
            className="page-hero-photo"
            src={category.image}
            alt={`${category.name} dishes`}
          />
        ) : (
          <Icon
            className="page-hero-icon"
            name={category.icon || "bowl"}
            size={220}
          />
        )}
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="sep">/</span>
            <Link to="/menu">Menu</Link>
            <span className="sep">/</span>
            <span>{category.name}</span>
          </nav>

          <h1>{category.name}</h1>
          <p>{category.blurb}</p>

          <ul className="page-facts">
            <li>
              <Icon name="bowl" size={15} />
              {items.length} {items.length === 1 ? "dish" : "dishes"}
            </li>
            {category.slug === "event-menu" ? (
              <li>
                <Icon name="spark" size={15} />
                Priced per person
              </li>
            ) : (
              <li>
                <Icon name="flame" size={15} />
                Made fresh daily
              </li>
            )}
            <li>
              <Icon name="truck" size={15} />
              Delivery across Lagos
            </li>
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div>
            {items.map((item) => (
              <MenuCard key={item.id} item={item} headingLevel={2} />
            ))}
          </div>

          {category.slug === "event-menu" && (
            <div className="menu-note">
              <Icon name="info" size={18} />
              <p>
                Event plates are exclusive of services such as waiters and
                rentals. Minimum order applies. Message us with your headcount
                for a custom quote.
              </p>
            </div>
          )}

          <div className="menu-cta">
            <div>
              <h2>Ordering for a group?</h2>
              <p>
                Send your headcount and we&apos;ll confirm pricing and delivery
                in minutes.
              </p>
            </div>
            <a
              className="btn btn-cream"
              href={whatsappLink(
                `Hi AbachainLagos, I want to order from the ${category.name} menu.`,
              )}
              target="_blank"
              rel="noreferrer"
            >
              <Icon name="whatsapp" size={16} />
              Order on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Keep browsing.</h2>
            <p>There is more than one way to eat well in Lagos.</p>
          </div>

          <div className="index-list">
            {otherCategories.map((item) => (
              <Link
                key={item.slug}
                to={`/menu/${item.slug}`}
                className="index-row"
              >
                <Icon
                  className="index-icon"
                  name={item.icon || "bowl"}
                  size={22}
                />
                <span className="index-name">{item.name}</span>
                <span className="index-blurb">{item.blurb}</span>
                <span className="index-count">
                  {countItems(item.slug)} dishes
                </span>
                <span className="index-go">
                  <Icon name="arrowUpRight" size={16} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
