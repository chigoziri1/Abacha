import { itemPrice, orderLink } from "../data/menuData";
import Icon from "./Icon";

export default function MenuCard({ item, variant = "row", headingLevel = 3 }) {
  const icon = item.categoryIcon || "bowl";
  const Heading = `h${headingLevel}`;

  if (variant === "plate") {
    return (
      <article className="plate">
        <div className="plate-media">
          {item.image ? (
            <img src={item.image} alt={item.name} loading="lazy" />
          ) : (
            <div className="plate-placeholder" aria-hidden="true">
              <Icon name={icon} size={38} />
              <strong>{item.categoryShort}</strong>
              <small>Made fresh daily</small>
            </div>
          )}
          {item.badge && <span className="plate-badge">{item.badge}</span>}
        </div>

        <div className="plate-body">
          <div className="plate-top">
            <Heading>{item.name}</Heading>
            <span className="plate-price">
              {itemPrice(item)}
              {item.priceNote && <small>{item.priceNote}</small>}
            </span>
          </div>

          <p className="plate-desc">{item.description}</p>

          <a
            className="plate-link"
            href={orderLink(item)}
            target="_blank"
            rel="noreferrer"
          >
            Order
            <Icon name="arrow" size={12} />
          </a>
        </div>
      </article>
    );
  }

  return (
    <article className="dish">
      <div className="dish-thumb">
        {item.image ? (
          <img src={item.image} alt={item.name} loading="lazy" />
        ) : (
          <Icon name={icon} size={24} />
        )}
      </div>

      <div className="dish-copy">
        <div className="dish-title">
          <Heading>{item.name}</Heading>
          {item.badge && <span className="dish-badge">{item.badge}</span>}
        </div>
        <p className="dish-desc">{item.description}</p>
      </div>

      <div className="dish-side">
        <span className="dish-price">
          {itemPrice(item)}
          {item.priceNote && <small>{item.priceNote}</small>}
        </span>
        <a
          className="dish-order"
          href={orderLink(item)}
          target="_blank"
          rel="noreferrer"
        >
          Order
          <Icon name="arrow" size={12} />
        </a>
      </div>
    </article>
  );
}
