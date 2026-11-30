import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Icon from "../components/Icon";
import ImageField from "../components/admin/ImageField";
import { useAuth } from "../context/AuthContext";
import { useMenu } from "../context/MenuContext";
import { formatPrice, itemPrice } from "../data/menuData";

const ICON_OPTIONS = [
  { value: "bowl", label: "Bowl" },
  { value: "flame", label: "Flame" },
  { value: "leaf", label: "Leaf" },
  { value: "seed", label: "Seed" },
  { value: "pot", label: "Pot" },
  { value: "spark", label: "Spark" },
  { value: "fish", label: "Fish" },
  { value: "plus", label: "Plus" },
];

const TABS = [
  { id: "dishes", label: "Dishes & prices", icon: "bowl" },
  { id: "categories", label: "Categories", icon: "plus" },
];

function PriceControl({ item, onSave }) {
  const [draft, setDraft] = useState(String(item.price));
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);

  async function commit() {
    const next = Number(String(draft).replace(/,/g, ""));

    if (!Number.isFinite(next) || next < 0) {
      setDraft(String(item.price));
      setDirty(false);
      return;
    }

    if (next === item.price) {
      setDraft(String(item.price));
      setDirty(false);
      return;
    }

    setSaving(true);

    try {
      const result = await onSave(next);

      if (result?.ok) {
        setDirty(false);
      } else {
        setDraft(String(item.price));
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="admin-price-block">
      <label className="admin-price-control">
        <span>₦</span>
        <input
          type="number"
          min="0"
          step="1"
          inputMode="numeric"
          value={draft}
          onChange={(event) => {
            setDraft(event.target.value);
            setDirty(true);
          }}
          onBlur={commit}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.currentTarget.blur();
            }
          }}
          aria-label={`Price for ${item.name}`}
          disabled={saving}
        />
      </label>
      <small>
        {saving
          ? "Saving…"
          : dirty
            ? "Press Enter to save"
            : `Shows as ${itemPrice(item)}`}
      </small>
    </div>
  );
}

function AdminModal({ title, kicker, children, onClose, wide = false }) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="admin-modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className={`admin-modal${wide ? " is-wide" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="admin-modal-title"
      >
        <div className="admin-modal-head">
          <div>
            <span className="admin-eyebrow">{kicker}</span>
            <h2 id="admin-modal-title">{title}</h2>
          </div>
          <button
            type="button"
            className="admin-icon-btn"
            onClick={onClose}
            aria-label="Close"
          >
            <Icon name="close" size={18} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

function DishEditor({ item, categories, defaultCategory, onClose, onSave }) {
  const editing = Boolean(item);
  const [form, setForm] = useState({
    id: item?.id || "",
    name: item?.name || "",
    category:
      item?.category || defaultCategory || categories[0]?.slug || "",
    price: item?.price ?? "",
    priceNote: item?.priceNote || "",
    priceLabel: item?.priceLabel || "",
    badge: item?.badge || "",
    description: item?.description || "",
    image: item?.image || "",
    featured: Boolean(item?.featured),
  });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function setField(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSaving(true);

    try {
      const result = await onSave(form);

      if (!result.ok) {
        setError(result.message || "Could not save this dish.");
        return;
      }

      onClose();
    } catch (saveError) {
      setError(saveError.message || "Could not save this dish.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <AdminModal
      title={editing ? "Edit dish" : "Add a new dish"}
      kicker={editing ? "Update the menu" : "Grow the menu"}
      onClose={onClose}
      wide
    >
      <form className="admin-form admin-modal-body" onSubmit={handleSubmit}>
        <div className="admin-form-grid">
          <label className="admin-field admin-span-2">
            <span>Dish name</span>
            <input
              value={form.name}
              onChange={(event) => setField("name", event.target.value)}
              placeholder="e.g. Special Abacha"
              autoFocus
              required
            />
          </label>

          <label className="admin-field">
            <span>Category</span>
            <select
              value={form.category}
              onChange={(event) => setField("category", event.target.value)}
              required
            >
              {categories.map((category) => (
                <option key={category.slug} value={category.slug}>
                  {category.name}
                </option>
              ))}
            </select>
          </label>

          <label className="admin-field">
            <span>Price (₦)</span>
            <input
              type="number"
              min="0"
              step="1"
              inputMode="numeric"
              value={form.price}
              onChange={(event) => setField("price", event.target.value)}
              placeholder="5000"
              required
            />
          </label>

          <label className="admin-field">
            <span>Badge (optional)</span>
            <input
              value={form.badge}
              onChange={(event) => setField("badge", event.target.value)}
              placeholder="Bestseller"
            />
          </label>

          <label className="admin-field">
            <span>Price suffix (optional)</span>
            <input
              value={form.priceNote}
              onChange={(event) => setField("priceNote", event.target.value)}
              placeholder="+"
              maxLength={4}
            />
          </label>

          <label className="admin-field admin-span-2">
            <span>Custom price label (optional)</span>
            <input
              value={form.priceLabel}
              onChange={(event) => setField("priceLabel", event.target.value)}
              placeholder="e.g. On the house"
            />
            <small>
              Overrides the price on the customer menu. Leave blank to show the
              price normally.
            </small>
          </label>

          <label className="admin-field admin-span-2">
            <span>Description</span>
            <textarea
              value={form.description}
              onChange={(event) => setField("description", event.target.value)}
              placeholder="What is in this dish? Who does it feed?"
              rows={3}
            />
          </label>
        </div>

        <ImageField
          label="Dish photo"
          value={form.image}
          onChange={(value) => setField("image", value)}
          hint="This photo appears on menu cards and featured sections."
        />

        <label className="admin-check">
          <input
            type="checkbox"
            checked={form.featured}
            onChange={(event) => setField("featured", event.target.checked)}
          />
          <span>
            Feature this dish on the home page
            <small>Featured dishes appear in the “Start with a favourite” row.</small>
          </span>
        </label>

        {error && (
          <p className="admin-form-error" role="alert">
            {error}
          </p>
        )}

        <div className="admin-modal-actions">
          <button
            type="button"
            className="admin-soft-btn"
            onClick={onClose}
            disabled={saving}
          >
            Cancel
          </button>
          <button className="btn btn-solid" type="submit" disabled={saving}>
            {saving ? "Saving…" : editing ? "Save changes" : "Add dish"}
            <Icon name="arrow" size={14} />
          </button>
        </div>
      </form>
    </AdminModal>
  );
}

function CategoryEditor({ category, onClose, onSave }) {
  const editing = Boolean(category);
  const [form, setForm] = useState({
    name: category?.name || "",
    short: category?.short || "",
    emoji: category?.emoji || "🍽️",
    icon: category?.icon || "bowl",
    blurb: category?.blurb || "",
    image: category?.image || "",
  });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function setField(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSaving(true);

    try {
      const result = await onSave(form);

      if (!result.ok) {
        setError(result.message || "Could not save this category.");
        return;
      }

      onClose();
    } catch (saveError) {
      setError(saveError.message || "Could not save this category.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <AdminModal
      title={editing ? "Edit category" : "Add a category"}
      kicker={editing ? "Update the storefront" : "New menu section"}
      onClose={onClose}
      wide
    >
      <form className="admin-form admin-modal-body" onSubmit={handleSubmit}>
        <div className="admin-form-grid">
          <label className="admin-field">
            <span>Category name</span>
            <input
              value={form.name}
              onChange={(event) => setField("name", event.target.value)}
              placeholder="e.g. Pepper Soup"
              autoFocus
              required
            />
          </label>

          <label className="admin-field">
            <span>Short name</span>
            <input
              value={form.short}
              onChange={(event) => setField("short", event.target.value)}
              placeholder="Pepper soup"
            />
            <small>Used on cards where space is tight.</small>
          </label>

          <label className="admin-field">
            <span>Emoji</span>
            <input
              value={form.emoji}
              onChange={(event) => setField("emoji", event.target.value)}
              placeholder="🍲"
              maxLength={4}
            />
          </label>

          <label className="admin-field">
            <span>URL</span>
            <input
              value={editing ? `/menu/${category.slug}` : "Created automatically"}
              readOnly
            />
          </label>

          <div className="admin-field admin-span-2">
            <span>Category icon</span>
            <div className="admin-icon-picker">
              {ICON_OPTIONS.map((option) => (
                <button
                  type="button"
                  key={option.value}
                  className={form.icon === option.value ? "is-active" : ""}
                  onClick={() => setField("icon", option.value)}
                  aria-pressed={form.icon === option.value}
                >
                  <Icon name={option.value} size={18} />
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <label className="admin-field admin-span-2">
            <span>Description</span>
            <textarea
              value={form.blurb}
              onChange={(event) => setField("blurb", event.target.value)}
              placeholder="A short line that tells customers what to expect."
              rows={3}
            />
          </label>
        </div>

        <ImageField
          label="Category photo (optional)"
          value={form.image}
          onChange={(value) => setField("image", value)}
          hint="Shown in the dark hero area on the category page."
        />

        {error && (
          <p className="admin-form-error" role="alert">
            {error}
          </p>
        )}

        <div className="admin-modal-actions">
          <button
            type="button"
            className="admin-soft-btn"
            onClick={onClose}
            disabled={saving}
          >
            Cancel
          </button>
          <button className="btn btn-solid" type="submit" disabled={saving}>
            {saving ? "Saving…" : editing ? "Save category" : "Add category"}
            <Icon name="arrow" size={14} />
          </button>
        </div>
      </form>
    </AdminModal>
  );
}

function PasswordEditor({ onClose, onSave }) {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (password.length < 6) {
      setError("Use at least 6 characters.");
      return;
    }

    if (password !== confirm) {
      setError("The passwords do not match.");
      return;
    }

    setSaving(true);

    try {
      const result = await onSave(password);

      if (!result.ok) {
        setError(result.message || "Could not change the password.");
        return;
      }

      onClose();
    } catch (saveError) {
      setError(saveError.message || "Could not change the password.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <AdminModal
      title="Change password"
      kicker="Account security"
      onClose={onClose}
    >
      <form className="admin-form admin-modal-body" onSubmit={handleSubmit}>
        <div className="admin-form-grid">
          <label className="admin-field admin-span-2">
            <span>New password</span>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="new-password"
              minLength={6}
              required
              autoFocus
            />
          </label>

          <label className="admin-field admin-span-2">
            <span>Confirm new password</span>
            <input
              type="password"
              value={confirm}
              onChange={(event) => setConfirm(event.target.value)}
              autoComplete="new-password"
              minLength={6}
              required
            />
          </label>
        </div>

        <p className="admin-form-hint">
          Use a strong password you don&apos;t use elsewhere. You&apos;ll need it
          next time you sign in.
        </p>

        {error && <span className="admin-form-error">{error}</span>}

        <div className="admin-modal-actions">
          <button
            type="button"
            className="admin-soft-btn"
            onClick={onClose}
            disabled={saving}
          >
            Cancel
          </button>
          <button className="btn btn-solid" type="submit" disabled={saving}>
            {saving ? "Saving…" : "Change password"}
            <Icon name="arrow" size={14} />
          </button>
        </div>
      </form>
    </AdminModal>
  );
}

export default function AdminDashboard() {
  const { logout, changePassword } = useAuth();
  const {
    categories,
    items,
    loading,
    storageError,
    isRemote,
    updatePrice,
    saveItem,
    deleteItem,
    saveCategory,
    deleteCategory,
    resetMenu,
    countItems,
  } = useMenu();
  const navigate = useNavigate();
  const [tab, setTab] = useState("dishes");
  const [activeCategory, setActiveCategory] = useState(
    () => categories[0]?.slug || "",
  );
  const [dishEditor, setDishEditor] = useState(null);
  const [categoryEditor, setCategoryEditor] = useState(null);
  const [passwordEditor, setPasswordEditor] = useState(false);
  const [notice, setNotice] = useState(null);
  const noticeTimer = useRef(null);

  useEffect(
    () => () => {
      if (noticeTimer.current) window.clearTimeout(noticeTimer.current);
    },
    [],
  );

  function notify(message, tone = "success") {
    setNotice({ message, tone });
    if (noticeTimer.current) window.clearTimeout(noticeTimer.current);
    noticeTimer.current = window.setTimeout(() => setNotice(null), 3200);
  }

  async function handleLogout() {
    await logout();
    navigate("/admin/login", { replace: true });
  }

  async function handlePasswordSave(nextPassword) {
    const result = await changePassword(nextPassword);

    if (result.ok) {
      notify("Password changed. Use it next time you sign in.");
    }

    return result;
  }

  async function handlePriceSave(item, price) {
    const result = await updatePrice(item.id, price);

    if (result.ok) {
      notify(`${item.name} is now ${formatPrice(price)}.`);
    } else {
      notify(result.message || "Could not save that price.", "error");
    }

    return result;
  }

  async function handleDishSave(form) {
    const editing = Boolean(form.id);
    const result = await saveItem(form);

    if (result.ok) {
      setActiveCategory(form.category);
      notify(
        editing
          ? "Dish updated on the store."
          : `${form.name} added to the store.`,
      );
    }

    return result;
  }

  async function handleDishDelete(item) {
    const confirmed = window.confirm(
      `Delete “${item.name}” from the customer menu?`,
    );
    if (!confirmed) return;

    const result = await deleteItem(item.id);

    if (result.ok) {
      notify(`${item.name} removed from the store.`);
    } else {
      notify(result.message || "Could not delete that dish.", "error");
    }
  }

  async function handleCategorySave(form) {
    const editingSlug = categoryEditor?.category?.slug || null;
    const result = await saveCategory(form, editingSlug);

    if (result.ok) {
      if (!editingSlug) {
        setActiveCategory(result.slug);
        notify("Category added. Add its first dish next.");
      } else {
        notify("Category updated on the store.");
      }
    }

    return result;
  }

  async function handleCategoryDelete(category) {
    const dishCount = countItems(category.slug);
    const message = dishCount
      ? `Delete “${category.name}” and its ${dishCount} dish${
          dishCount === 1 ? "" : "es"
        }? This cannot be undone.`
      : `Delete “${category.name}” from the store?`;

    if (!window.confirm(message)) return;

    const result = await deleteCategory(category.slug);

    if (result.ok) {
      notify(
        dishCount
          ? `${category.name} and ${dishCount} dish${
              dishCount === 1 ? "" : "es"
            } deleted.`
          : `${category.name} deleted.`,
      );
    } else {
      notify(result.message || "Could not delete that category.", "error");
    }
  }

  async function handleReset() {
    const confirmed = window.confirm(
      "Reset the whole menu, prices and photos to the original demo data?",
    );
    if (!confirmed) return;

    const result = await resetMenu();

    if (result.ok) {
      notify("Menu reset to the original demo data.");
    } else {
      notify(result.message || "Could not reset the menu.", "error");
    }
  }

  if (loading) {
    return (
      <div className="admin-loading">
        <span className="admin-eyebrow">Menu admin</span>
        <h1>Loading your menu…</h1>
        <p>Fetching the latest dishes and categories from Supabase.</p>
      </div>
    );
  }

  const selectedCategory = categories.some(
    (category) => category.slug === activeCategory,
  )
    ? activeCategory
    : categories[0]?.slug || "";
  const activeCategoryData = categories.find(
    (category) => category.slug === selectedCategory,
  );
  const visibleItems = items.filter(
    (item) => item.category === selectedCategory,
  );
  const featuredCount = items.filter((item) => item.featured).length;

  return (
    <div className="admin-app">
      <header className="admin-topbar">
        <div className="admin-wrap admin-topbar-inner">
          <Link className="admin-brand" to="/admin">
            <span className="admin-brand-word">
              Abacha<span>inLagos</span>
            </span>
            <span className="admin-brand-tag">Menu admin</span>
          </Link>

          <div className="admin-topbar-actions">
            <Link className="admin-store-link" to="/">
              <Icon name="arrowUpRight" size={14} />
              View storefront
            </Link>
            {isRemote && (
              <button
                type="button"
                className="admin-logout admin-password-btn"
                onClick={() => setPasswordEditor(true)}
              >
                Change password
              </button>
            )}
            <button
              type="button"
              className="admin-logout"
              onClick={handleLogout}
            >
              Log out
            </button>
          </div>
        </div>
      </header>

      <main className="admin-main">
        <div className="admin-wrap">
          {!isRemote && (
            <div className="admin-banner is-warning" role="status">
              <Icon name="info" size={18} />
              <p>
                <strong>Local demo mode.</strong> Add
                <code> VITE_SUPABASE_URL</code> and
                <code> VITE_SUPABASE_ANON_KEY</code> to your <code>.env</code>{" "}
                file to sync the menu with every customer device.
              </p>
            </div>
          )}

          {storageError && (
            <div className="admin-banner" role="alert">
              <Icon name="info" size={18} />
              <p>{storageError}</p>
            </div>
          )}

          <section className="admin-welcome">
            <div className="admin-welcome-copy">
              <span className="admin-eyebrow">Menu control room</span>
              <h1>
                Good food.
                <br />
                Good prices.
                <br />
                One dashboard.
              </h1>
              <p>
                Edit the live menu, add photos and publish new categories.
                {isRemote
                  ? " Changes sync to every customer through Supabase in real time."
                  : " Changes stay in this browser until Supabase is connected."}
              </p>
            </div>

            <div className="admin-stat-grid">
              <div className="admin-stat">
                <span>Dishes live</span>
                <b>{items.length}</b>
              </div>
              <div className="admin-stat">
                <span>Categories</span>
                <b>{categories.length}</b>
              </div>
              <div className="admin-stat">
                <span>Featured</span>
                <b>{featuredCount}</b>
              </div>
            </div>
          </section>

          <nav className="admin-tabs" aria-label="Admin sections">
            {TABS.map((entry) => (
              <button
                key={entry.id}
                type="button"
                className={tab === entry.id ? "is-active" : ""}
                onClick={() => setTab(entry.id)}
                aria-pressed={tab === entry.id}
              >
                <Icon name={entry.icon} size={16} />
                {entry.label}
              </button>
            ))}
          </nav>

          {tab === "dishes" && (
            <section className="admin-panel">
              <div className="admin-panel-head">
                <div>
                  <span className="admin-eyebrow">Prices &amp; images</span>
                  <h2>Your live dishes</h2>
                  <p>
                    Pick a category, change a price, or open a dish to update
                    its photo and details.
                  </p>
                </div>
                <button
                  type="button"
                  className="btn btn-solid"
                  onClick={() =>
                    setDishEditor({
                      mode: "new",
                      defaultCategory: selectedCategory,
                    })
                  }
                  disabled={categories.length === 0}
                >
                  <Icon name="plus" size={15} />
                  Add dish
                </button>
              </div>

              {categories.length > 0 ? (
                <>
                  <div className="admin-cat-chips">
                    {categories.map((category) => (
                      <button
                        key={category.slug}
                        type="button"
                        className={
                          selectedCategory === category.slug ? "is-active" : ""
                        }
                        onClick={() => setActiveCategory(category.slug)}
                        aria-pressed={selectedCategory === category.slug}
                      >
                        <span aria-hidden="true">{category.emoji}</span>
                        {category.name}
                        <em>{countItems(category.slug)}</em>
                      </button>
                    ))}
                  </div>

                  {activeCategoryData && (
                    <div className="admin-current-cat">
                      <div>
                        <h3>{activeCategoryData.name}</h3>
                        <p>{activeCategoryData.blurb}</p>
                      </div>
                      <Link
                        className="admin-inline-link"
                        to={`/menu/${activeCategoryData.slug}`}
                      >
                        Preview category
                        <Icon name="arrowUpRight" size={13} />
                      </Link>
                    </div>
                  )}

                  {visibleItems.length > 0 ? (
                    <div className="admin-dish-list">
                      {visibleItems.map((item) => (
                        <article className="admin-dish-row" key={item.id}>
                          <div className="admin-dish-thumb">
                            {item.image ? (
                              <img src={item.image} alt="" />
                            ) : (
                              <Icon name={item.categoryIcon} size={24} />
                            )}
                          </div>

                          <div className="admin-dish-copy">
                            <div className="admin-dish-title">
                              <h3>{item.name}</h3>
                              {item.badge && <span>{item.badge}</span>}
                              {item.featured && (
                                <span className="is-featured">Featured</span>
                              )}
                            </div>
                            <p>{item.description || "No description yet."}</p>
                          </div>

                          <PriceControl
                            key={`${item.id}-${item.price}`}
                            item={item}
                            onSave={(price) => handlePriceSave(item, price)}
                          />

                          <div className="admin-row-actions">
                            <button
                              type="button"
                              className="admin-soft-btn"
                              onClick={() =>
                                setDishEditor({ mode: "edit", item })
                              }
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              className="admin-text-danger"
                              onClick={() => handleDishDelete(item)}
                            >
                              Delete
                            </button>
                          </div>
                        </article>
                      ))}
                    </div>
                  ) : (
                    <div className="admin-empty">
                      <Icon name="bowl" size={38} />
                      <h3>No dishes here yet</h3>
                      <p>
                        Add the first dish to {activeCategoryData?.name ?? "this category"}.
                      </p>
                      <button
                        type="button"
                        className="btn btn-solid"
                        onClick={() =>
                          setDishEditor({
                            mode: "new",
                            defaultCategory: selectedCategory,
                          })
                        }
                      >
                        Add dish
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <div className="admin-empty">
                  <Icon name="plus" size={38} />
                  <h3>Start with a category</h3>
                  <p>Every dish lives inside a category. Add one first.</p>
                  <button
                    type="button"
                    className="btn btn-solid"
                    onClick={() => setTab("categories")}
                  >
                    Add category
                  </button>
                </div>
              )}
            </section>
          )}

          {tab === "categories" && (
            <section className="admin-panel">
              <div className="admin-panel-head">
                <div>
                  <span className="admin-eyebrow">Storefront sections</span>
                  <h2>Categories</h2>
                  <p>
                    Categories control the home page, menu filters and category
                    pages. Add a new one here.
                  </p>
                </div>
                <button
                  type="button"
                  className="btn btn-solid"
                  onClick={() => setCategoryEditor({ mode: "new" })}
                >
                  <Icon name="plus" size={15} />
                  Add category
                </button>
              </div>

              {categories.length > 0 ? (
                <div className="admin-category-grid">
                  {categories.map((category) => (
                    <article
                      className="admin-category-card"
                      key={category.slug}
                    >
                      <div className="admin-category-media">
                        {category.image ? (
                          <img src={category.image} alt="" />
                        ) : (
                          <Icon name={category.icon || "bowl"} size={28} />
                        )}
                        <span aria-hidden="true">{category.emoji}</span>
                      </div>

                      <div className="admin-category-copy">
                        <h3>{category.name}</h3>
                        <code>/menu/{category.slug}</code>
                        <p>{category.blurb || "No description yet."}</p>
                        <span className="admin-category-count">
                          {countItems(category.slug)} dishes
                        </span>
                      </div>

                      <div className="admin-category-actions">
                        <button
                          type="button"
                          className="admin-soft-btn"
                          onClick={() =>
                            setDishEditor({
                              mode: "new",
                              defaultCategory: category.slug,
                            })
                          }
                        >
                          Add dish
                        </button>
                        <button
                          type="button"
                          className="admin-soft-btn"
                          onClick={() =>
                            setCategoryEditor({ mode: "edit", category })
                          }
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className="admin-text-danger"
                          onClick={() => handleCategoryDelete(category)}
                        >
                          Delete
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="admin-empty">
                  <Icon name="plus" size={38} />
                  <h3>No categories yet</h3>
                  <p>Add your first category to start building the menu.</p>
                  <button
                    type="button"
                    className="btn btn-solid"
                    onClick={() => setCategoryEditor({ mode: "new" })}
                  >
                    Add category
                  </button>
                </div>
              )}
            </section>
          )}

          <footer className="admin-footnote">
            <p>
              <Icon name="info" size={15} />
              {isRemote
                ? "Menu changes are saved in Supabase and synced to the storefront for every customer."
                : "Menu changes are saved in this browser using local storage. Connect Supabase to share them with customers."}
            </p>
            <button type="button" onClick={handleReset}>
              Reset menu to original
            </button>
          </footer>
        </div>
      </main>

      {notice && (
        <div className={`admin-toast is-${notice.tone}`} role="status">
          <Icon
            name={notice.tone === "success" ? "check" : "info"}
            size={16}
          />
          {notice.message}
        </div>
      )}

      {dishEditor && (
        <DishEditor
          item={dishEditor.item}
          categories={categories}
          defaultCategory={dishEditor.defaultCategory}
          onClose={() => setDishEditor(null)}
          onSave={handleDishSave}
        />
      )}

      {categoryEditor && (
        <CategoryEditor
          category={categoryEditor.category}
          onClose={() => setCategoryEditor(null)}
          onSave={handleCategorySave}
        />
      )}

      {passwordEditor && (
        <PasswordEditor
          onClose={() => setPasswordEditor(false)}
          onSave={handlePasswordSave}
        />
      )}
    </div>
  );
}
