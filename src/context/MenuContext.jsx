import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  categories as seedCategories,
  menuItems as seedItems,
} from "../data/menuData";
import { isSupabaseConfigured, supabase } from "../lib/supabase";

const STORAGE_KEY = "abachainlagos-menu-v1";
const REMOTE = isSupabaseConfigured;

const MenuContext = createContext(null);

function slugify(value) {
  return String(value || "")
    .toLowerCase()
    .trim()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function uniqueSlug(base, categories, ignoreSlug = null) {
  const safeBase = slugify(base) || "category";
  let slug = safeBase;
  let suffix = 2;

  while (
    categories.some(
      (category) => category.slug === slug && category.slug !== ignoreSlug,
    )
  ) {
    slug = `${safeBase}-${suffix}`;
    suffix += 1;
  }

  return slug;
}

function uniqueItemId(name, items) {
  const base = slugify(name) || "dish";
  let id = base;
  let suffix = 2;

  while (items.some((item) => item.id === id)) {
    id = `${base}-${suffix}`;
    suffix += 1;
  }

  return id;
}

function cleanMenu(menu) {
  if (!menu || !Array.isArray(menu.categories) || !Array.isArray(menu.items)) {
    return null;
  }

  const categories = menu.categories
    .filter((category) => category && category.name)
    .map((category, index) => ({
      slug: slugify(category.slug || category.name) || `category-${index + 1}`,
      name: String(category.name).trim(),
      short: String(category.short || category.name).trim(),
      emoji: String(category.emoji || "🍽️").trim(),
      icon: String(category.icon || "bowl").trim(),
      blurb: String(category.blurb || "").trim(),
      image: String(category.image || "").trim(),
    }));

  const validSlugs = new Set(categories.map((category) => category.slug));

  const items = menu.items
    .filter((item) => item && item.name && item.category)
    .map((item, index) => {
      const price = Number(item.price);

      return {
        id: String(item.id || slugify(item.name) || `dish-${index + 1}`),
        name: String(item.name).trim(),
        category: String(item.category),
        price: Number.isFinite(price) && price >= 0 ? price : 0,
        priceNote: String(item.priceNote || "").trim(),
        priceLabel: String(item.priceLabel || "").trim(),
        badge: String(item.badge || "").trim(),
        description: String(item.description || "").trim(),
        image: String(item.image || "").trim(),
        featured: Boolean(item.featured),
      };
    })
    .filter((item) => validSlugs.has(item.category));

  return { categories, items };
}

function seedMenu() {
  return (
    cleanMenu({
      categories: seedCategories.map((category) => ({ ...category })),
      items: seedItems.map((item) => ({ ...item })),
    }) ?? { categories: [], items: [] }
  );
}

function loadLocalMenu() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return seedMenu();

    const parsed = JSON.parse(stored);
    return cleanMenu(parsed) ?? seedMenu();
  } catch {
    return seedMenu();
  }
}

function categoryFromRow(row, index = 0) {
  return {
    slug: row.slug,
    name: row.name,
    short: row.short || row.name,
    emoji: row.emoji || "🍽️",
    icon: row.icon || "bowl",
    blurb: row.blurb || "",
    image: row.image || "",
    sortOrder: row.sort_order ?? index,
  };
}

function itemFromRow(row, index = 0) {
  return {
    id: row.id,
    name: row.name,
    category: row.category_slug,
    price: Number(row.price) || 0,
    priceNote: row.price_note || "",
    priceLabel: row.price_label || "",
    badge: row.badge || "",
    description: row.description || "",
    image: row.image || "",
    featured: Boolean(row.featured),
    sortOrder: row.sort_order ?? index,
  };
}

function categoryToRow(category, index = 0) {
  return {
    slug: category.slug,
    name: category.name,
    short: category.short || category.name,
    emoji: category.emoji || "🍽️",
    icon: category.icon || "bowl",
    blurb: category.blurb || "",
    image: category.image || "",
    sort_order: category.sortOrder ?? index,
  };
}

function itemToRow(item, index = 0) {
  return {
    id: item.id,
    name: item.name,
    category_slug: item.category,
    price: item.price,
    price_note: item.priceNote || "",
    price_label: item.priceLabel || "",
    badge: item.badge || "",
    description: item.description || "",
    image: item.image || "",
    featured: Boolean(item.featured),
    sort_order: item.sortOrder ?? index,
  };
}

export function MenuProvider({ children }) {
  const [menu, setMenu] = useState(() =>
    REMOTE ? { categories: [], items: [] } : loadLocalMenu(),
  );
  const [loading, setLoading] = useState(REMOTE);
  const [storageError, setStorageError] = useState("");

  const refreshRemote = useCallback(async (initial = false) => {
    if (!REMOTE || !supabase) return;

    try {
      const [categoriesResult, itemsResult] = await Promise.all([
        supabase
          .from("categories")
          .select("*")
          .order("sort_order", { ascending: true })
          .order("created_at", { ascending: true }),
        supabase
          .from("menu_items")
          .select("*")
          .order("sort_order", { ascending: true })
          .order("created_at", { ascending: true }),
      ]);

      if (categoriesResult.error) throw categoriesResult.error;
      if (itemsResult.error) throw itemsResult.error;

      setMenu({
        categories: (categoriesResult.data ?? []).map(categoryFromRow),
        items: (itemsResult.data ?? []).map(itemFromRow),
      });
      setStorageError("");
    } catch (error) {
      setStorageError(
        `Could not load the saved menu: ${error.message}. Check that supabase/schema.sql has been run.`,
      );

      if (initial) {
        setMenu(seedMenu());
      }
    } finally {
      if (initial) setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!REMOTE || !supabase) return undefined;

    refreshRemote(true);

    const channel = supabase
      .channel("abachainlagos-menu-live")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "categories" },
        () => refreshRemote(false),
      )
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "menu_items" },
        () => refreshRemote(false),
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [refreshRemote]);

  useEffect(() => {
    if (REMOTE) return;

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ version: 1, ...menu }),
      );
      setStorageError("");
    } catch {
      setStorageError(
        "That change is live on this screen, but the browser could not save it. Remove a large uploaded image or use an image URL instead.",
      );
    }
  }, [menu]);

  const categoryLookup = useMemo(
    () =>
      Object.fromEntries(
        menu.categories.map((category) => [category.slug, category]),
      ),
    [menu.categories],
  );

  const items = useMemo(
    () =>
      menu.items.map((item) => {
        const category = categoryLookup[item.category];

        return {
          ...item,
          categoryName: category?.name || "",
          categoryShort: category?.short || category?.name || "Dish",
          categoryEmoji: category?.emoji || "🍽️",
          categoryIcon: category?.icon || "bowl",
        };
      }),
    [categoryLookup, menu.items],
  );

  function reportError(error) {
    const message =
      error?.message || String(error) || "Something went wrong. Try again.";
    setStorageError(message);
    return { ok: false, message };
  }

  async function updatePrice(itemId, nextPrice) {
    const parsed = Number(String(nextPrice).replace(/,/g, ""));

    if (!Number.isFinite(parsed) || parsed < 0) {
      return { ok: false, message: "Enter a valid price of zero or more." };
    }

    if (REMOTE && supabase) {
      const { error } = await supabase
        .from("menu_items")
        .update({ price: parsed })
        .eq("id", itemId);

      if (error) return reportError(error);
    }

    setMenu((current) => ({
      ...current,
      items: current.items.map((item) =>
        item.id === itemId ? { ...item, price: parsed } : item,
      ),
    }));
    setStorageError("");

    return { ok: true };
  }

  async function saveItem(input) {
    const name = String(input.name || "").trim();
    const category = String(input.category || "").trim();
    const price = Number(input.price);

    if (!name || !category) {
      return { ok: false, message: "A dish needs a name and a category." };
    }

    if (!Number.isFinite(price) || price < 0) {
      return { ok: false, message: "Enter a valid price of zero or more." };
    }

    const existing = input.id
      ? menu.items.find((item) => item.id === input.id)
      : null;
    const id = existing ? input.id : uniqueItemId(name, menu.items);

    const item = {
      id,
      name,
      category,
      price,
      priceNote: String(input.priceNote || "").trim(),
      priceLabel: String(input.priceLabel || "").trim(),
      badge: String(input.badge || "").trim(),
      description: String(input.description || "").trim(),
      image: String(input.image || "").trim(),
      featured: Boolean(input.featured),
      sortOrder: existing?.sortOrder ?? menu.items.length,
    };

    if (REMOTE && supabase) {
      const { error } = await supabase
        .from("menu_items")
        .upsert(itemToRow(item), { onConflict: "id" });

      if (error) return reportError(error);
    }

    setMenu((current) => ({
      ...current,
      items: existing
        ? current.items.map((entry) => (entry.id === id ? item : entry))
        : [...current.items, item],
    }));
    setStorageError("");

    return { ok: true, id };
  }

  async function deleteItem(itemId) {
    if (REMOTE && supabase) {
      const { error } = await supabase
        .from("menu_items")
        .delete()
        .eq("id", itemId);

      if (error) return reportError(error);
    }

    setMenu((current) => ({
      ...current,
      items: current.items.filter((item) => item.id !== itemId),
    }));
    setStorageError("");

    return { ok: true };
  }

  async function saveCategory(input, editingSlug = null) {
    const name = String(input.name || "").trim();

    if (!name) {
      return { ok: false, message: "Give the category a name." };
    }

    const existing = editingSlug
      ? menu.categories.find((category) => category.slug === editingSlug)
      : null;
    const slug = editingSlug || uniqueSlug(name, menu.categories);

    const category = {
      slug,
      name,
      short: String(input.short || name).trim(),
      emoji: String(input.emoji || "🍽️").trim(),
      icon: String(input.icon || "bowl").trim(),
      blurb: String(input.blurb || "").trim(),
      image: String(input.image || "").trim(),
      sortOrder: existing?.sortOrder ?? menu.categories.length,
    };

    if (REMOTE && supabase) {
      const { error } = await supabase
        .from("categories")
        .upsert(categoryToRow(category), { onConflict: "slug" });

      if (error) return reportError(error);
    }

    setMenu((current) => ({
      ...current,
      categories: existing
        ? current.categories.map((entry) =>
            entry.slug === slug ? category : entry,
          )
        : [...current.categories, category],
    }));
    setStorageError("");

    return { ok: true, slug };
  }

  async function deleteCategory(slug) {
    const removedItems = menu.items.filter(
      (item) => item.category === slug,
    ).length;

    if (REMOTE && supabase) {
      const { error } = await supabase
        .from("categories")
        .delete()
        .eq("slug", slug);

      if (error) return reportError(error);
    }

    setMenu((current) => ({
      categories: current.categories.filter(
        (category) => category.slug !== slug,
      ),
      items: current.items.filter((item) => item.category !== slug),
    }));
    setStorageError("");

    return { ok: true, removedItems };
  }

  async function resetMenu() {
    const seed = seedMenu();

    if (REMOTE && supabase) {
      const { error: itemsDeleteError } = await supabase
        .from("menu_items")
        .delete()
        .neq("id", "__never__");

      if (itemsDeleteError) return reportError(itemsDeleteError);

      const { error: categoriesDeleteError } = await supabase
        .from("categories")
        .delete()
        .neq("slug", "__never__");

      if (categoriesDeleteError) return reportError(categoriesDeleteError);

      const { error: categoriesInsertError } = await supabase
        .from("categories")
        .insert(seed.categories.map(categoryToRow));

      if (categoriesInsertError) {
        await refreshRemote(false);
        return reportError(categoriesInsertError);
      }

      const { error: itemsInsertError } = await supabase
        .from("menu_items")
        .insert(seed.items.map(itemToRow));

      if (itemsInsertError) {
        await refreshRemote(false);
        return reportError(itemsInsertError);
      }
    }

    setMenu(seed);
    setStorageError("");

    return { ok: true };
  }

  const getCategory = (slug) =>
    menu.categories.find((category) => category.slug === slug);

  const getItemsByCategory = (slug) =>
    items.filter((item) => item.category === slug);

  const getFeaturedItems = () => items.filter((item) => item.featured);

  const countItems = (slug) =>
    items.filter((item) => item.category === slug).length;

  const value = {
    categories: menu.categories,
    items,
    loading,
    storageError,
    isRemote: REMOTE,
    updatePrice,
    saveItem,
    deleteItem,
    saveCategory,
    deleteCategory,
    resetMenu,
    getCategory,
    getItemsByCategory,
    getFeaturedItems,
    countItems,
  };

  return <MenuContext.Provider value={value}>{children}</MenuContext.Provider>;
}

export function useMenu() {
  const context = useContext(MenuContext);

  if (!context) {
    throw new Error("useMenu must be used inside a MenuProvider");
  }

  return context;
}
