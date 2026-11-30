import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";

const DRAG_THRESHOLD = 8;

function getCards(track) {
  return track ? Array.from(track.children) : [];
}

function getLeadingEdge(track) {
  const styles = window.getComputedStyle(track);
  const padding = parseFloat(styles.paddingInlineStart || "0") || 0;
  return track.getBoundingClientRect().left + padding;
}

function getNearestIndex(track) {
  if (!track) return 0;

  const edge = getLeadingEdge(track);
  let nearest = 0;
  let distance = Infinity;

  getCards(track).forEach((card, index) => {
    const current = Math.abs(card.getBoundingClientRect().left - edge);
    if (current < distance) {
      distance = current;
      nearest = index;
    }
  });

  return nearest;
}

export default function PlateCarousel({ items, renderItem, label }) {
  const trackRef = useRef(null);
  const frameRef = useRef(0);
  const dragRef = useRef({
    active: false,
    moved: false,
    pointerId: null,
    startX: 0,
    startScroll: 0,
  });
  const [active, setActive] = useState(0);

  useEffect(() => {
    return () => window.cancelAnimationFrame(frameRef.current);
  }, []);

  const scrollToIndex = (index) => {
    const track = trackRef.current;
    const cards = getCards(track);
    const card = cards[Math.max(0, Math.min(index, cards.length - 1))];
    if (!track || !card) return;

    track.scrollTo({
      left: track.scrollLeft + card.getBoundingClientRect().left - getLeadingEdge(track),
      behavior: "smooth",
    });
  };

  const handleScroll = () => {
    if (frameRef.current) return;

    frameRef.current = window.requestAnimationFrame(() => {
      frameRef.current = 0;
      setActive(getNearestIndex(trackRef.current));
    });
  };

  const handlePointerDown = (event) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;

    const track = trackRef.current;
    dragRef.current = {
      active: true,
      moved: false,
      pointerId: event.pointerId,
      startX: event.clientX,
      startScroll: track.scrollLeft,
    };
    track.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event) => {
    const drag = dragRef.current;
    if (!drag.active || event.pointerId !== drag.pointerId) return;

    const delta = event.clientX - drag.startX;
    if (!drag.moved && Math.abs(delta) < DRAG_THRESHOLD) return;

    if (!drag.moved) {
      drag.moved = true;
      trackRef.current.classList.add("is-dragging");
    }

    trackRef.current.scrollLeft = drag.startScroll - delta;
  };

  const endDrag = (event) => {
    const drag = dragRef.current;
    if (!drag.active || (event && event.pointerId !== drag.pointerId)) return;

    const track = trackRef.current;
    drag.active = false;

    if (track.hasPointerCapture?.(drag.pointerId)) {
      track.releasePointerCapture(drag.pointerId);
    }

    if (!drag.moved) return;

    track.classList.remove("is-dragging");
    scrollToIndex(getNearestIndex(track));
  };

  const handleClickCapture = (event) => {
    if (!dragRef.current.moved) return;

    // The browser fires a click after a drag; don't let it open an order link.
    event.preventDefault();
    event.stopPropagation();
    dragRef.current.moved = false;
  };

  const handleKeyDown = (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;

    event.preventDefault();
    const offset = event.key === "ArrowRight" ? 1 : -1;
    scrollToIndex(getNearestIndex(trackRef.current) + offset);
  };

  return (
    <div className="plate-carousel">
      <div
        className="plate-grid"
        ref={trackRef}
        role="region"
        aria-roledescription="carousel"
        aria-label={label}
        tabIndex={0}
        onScroll={handleScroll}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onDragStart={(event) => event.preventDefault()}
        onClickCapture={handleClickCapture}
        onKeyDown={handleKeyDown}
      >
        {items.map(renderItem)}
      </div>

      <div className="carousel-bar">
        <span className="carousel-hint">
          Swipe to browse
          <Icon name="arrow" size={13} />
        </span>
        <div className="carousel-dots" role="group" aria-label="Choose a plate">
          {items.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className={`carousel-dot${index === active ? " is-active" : ""}`}
              aria-label={`Show ${item.name}`}
              aria-current={index === active ? "true" : undefined}
              onClick={() => scrollToIndex(index)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
