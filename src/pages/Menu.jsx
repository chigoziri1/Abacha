import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import MenuCard from "../components/MenuCard";
import Icon from "../components/Icon";
import { useMenu } from "../context/MenuContext";
import { whatsappLink } from "../data/menuData";

export default function Menu() {
  const { categories, items, loading, getCategory, getItemsByCategory } =
    useMenu();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState("all");

  const search = query.trim().toLowerCase();
  const activeCategory = getCategory(active);

  const filtered = useMemo(
    () =>
      items.filter((item) => {
        const matchesCategory = active === "all" || item.category === active;
        if (!matchesCategory) return false;
        if (!search) return true;

        return [item.name, item.description, item.categoryName]
          .join(" ")
          .toLowerCase()
          .includes(search);
      }),
    [active, items, search],
  );

  const showGrouped = active === "all" && !search;

  function resetFilters() {
    setQuery("");
    setActive("all");
  }

  if (loading) {
    return (
      <section className="page-loading">
        <span className="admin-eyebrow">AbachainLagos</span>
        <h1>Loading the full menu…</h1>
        <p>Fetching the latest dishes and prices.</p>
      </section>
    );
  }

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="sep">/</span>
            <span>Menu</span>
          </nav>

          <h1>The full menu.</h1>
          <p>
            Not just abacha: the full Eastern street food experience, cooked
            fresh the same day. Every dish is made to order and delivered hot.
          </p>

          <ul className="page-facts">
            <li>
              <Icon name="bowl" size={15} />
              {items.length} dishes
            </li>
            <li>
              <Icon name="flame" size={15} />
              Cooked to order
            </li>
            <li>
              <Icon name="truck" size={15} />
              Delivery across Lagos
            </li>
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="menu-toolbar">
            <div
              className="filter-bar"
              role="group"
              aria-label="Filter menu by category"
            >
              <button
                type="button"
                className={`filter-btn${active === "all" ? " active" : ""}`}
                onClick={() => setActive("all")}
                aria-pressed={active === "all"}
              >
                All
              </button>
              {categories.map((category) => (
                <button
                  key={category.slug}
                  type="button"
                  className={`filter-btn${
                    active === category.slug ? " active" : ""
                  }`}
                  onClick={() => setActive(category.slug)}
                  aria-pressed={active === category.slug}
                >
                  {category.name}
                </button>
              ))}
            </div>

            <div className="search-box">
              <Icon name="search" size={17} />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search dishes…"
                aria-label="Search dishes"
              />
            </div>
          </div>

          {showGrouped &&
            categories.map((category) => {
              const categoryItems = getItemsByCategory(category.slug);
              if (categoryItems.length === 0) return null;

              return (
                <section className="cat-section" key={category.slug}>
                  <div className="cat-section-head">
                    <div>
                      <h2>{category.name}</h2>
                      <p>{category.blurb}</p>
                    </div>
                    <Link
                      className="cat-section-link"
                      to={`/menu/${category.slug}`}
                    >
                      View category
                      <Icon name="arrow" size={12} />
                    </Link>
                  </div>

                  <div>
                    {categoryItems.map((item) => (
                      <MenuCard key={item.id} item={item} />
                    ))}
                  </div>
                </section>
              );
            })}

          {!showGrouped && filtered.length > 0 && (
            <>
              <div className="results-head">
                <p className="result-count">
                  {filtered.length} {filtered.length === 1 ? "dish" : "dishes"}
                  {activeCategory ? ` in ${activeCategory.name}` : ""}
                  {search ? ` matching “${query.trim()}”` : ""}
                </p>
                <button
                  type="button"
                  className="text-link-btn"
                  onClick={resetFilters}
                >
                  Clear filters
                </button>
              </div>

              <div>
                {filtered.map((item) => (
                  <MenuCard key={item.id} item={item} headingLevel={2} />
                ))}
              </div>
            </>
          )}

          {!showGrouped && filtered.length === 0 && (
            <div className="empty-state">
              <Icon name="bowl" size={44} />
              <h3>No dishes found</h3>
              <p>
                Nothing matched that search. Try another dish or clear the
                filters.
              </p>
              <button
                type="button"
                className="btn btn-solid"
                onClick={resetFilters}
              >
                Clear filters
              </button>
            </div>
          )}

          <div className="menu-cta">
            <div>
              <h2>Can&apos;t decide?</h2>
              <p>
                Tell us what you&apos;re craving and we&apos;ll put a plate
                together for you.
              </p>
            </div>
            <a
              className="btn btn-cream"
              href={whatsappLink(
                "Hi AbachainLagos, I want help choosing an order.",
              )}
              target="_blank"
              rel="noreferrer"
            >
              <Icon name="whatsapp" size={16} />
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
