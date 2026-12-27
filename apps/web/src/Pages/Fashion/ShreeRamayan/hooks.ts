import { createContext, useContext, useEffect, useState } from "react";
import type { Product, SectionId } from "./data";

export interface ModalEntry {
  id: string;
  type: "quickview" | "catalog" | "visit";
  product?: Product;
  preset?: string;
}

export interface ModalContextValue {
  stack: ModalEntry[];
  close: () => void;
  closeAll: () => void;
  openQuickView: (product: Product) => void;
  openCatalog: (initialSection?: "all" | SectionId) => void;
  openVisit: (preset?: string) => void;
  catalogInitialSection: "all" | SectionId;
}

export const ModalContext = createContext<ModalContextValue | null>(null);

export function useModal() {
  const ctx = useContext(ModalContext);
  if (!ctx) {
    throw new Error("useModal must be used inside <ModalProvider>");
  }
  return ctx;
}

export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null);
  const key = ids.join("|");

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const elements = key
      .split("|")
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [key]);

  return active;
}

export function usePageHead(
  pageTitle = "Shree Ramayan Vastralaya — Ethnic Wear & Clothing, Nagpur"
) {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = pageTitle;

    const htmlEl = document.documentElement;
    const bodyEl = document.body;
    htmlEl.classList.add("srv-page-active");
    bodyEl.classList.add("srv-page-active");

    const fontHref =
      "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600&family=Manrope:wght@300;400;500;600;700;800&family=Tiro+Devanagari+Hindi&display=swap";
    const addedLinks: HTMLLinkElement[] = [];

    if (!document.querySelector(`link[href="${fontHref}"]`)) {
      const preconnect1 = document.createElement("link");
      preconnect1.rel = "preconnect";
      preconnect1.href = "https://fonts.googleapis.com";
      const preconnect2 = document.createElement("link");
      preconnect2.rel = "preconnect";
      preconnect2.href = "https://fonts.gstatic.com";
      preconnect2.crossOrigin = "";
      const fontLink = document.createElement("link");
      fontLink.rel = "stylesheet";
      fontLink.href = fontHref;
      document.head.append(preconnect1, preconnect2, fontLink);
      addedLinks.push(preconnect1, preconnect2, fontLink);
    }

    const iconLink = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    const prevIconHref = iconLink?.href;
    if (iconLink) {
      iconLink.href =
        "data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><rect width=%22100%22 height=%22100%22 rx=%2222%22 fill=%22%231a0a12%22/><text x=%2250%22 y=%2268%22 font-size=%2258%22 text-anchor=%22middle%22 fill=%22%23d9a93f%22>श्री</text></svg>";
    }

    let themeMeta = document.querySelector<HTMLMetaElement>(
      'meta[name="theme-color"]'
    );
    const createdMeta = !themeMeta;
    const prevTheme = themeMeta?.content;
    if (!themeMeta) {
      themeMeta = document.createElement("meta");
      themeMeta.name = "theme-color";
      document.head.appendChild(themeMeta);
    }
    themeMeta.content = "#1a0a12";

    return () => {
      document.title = prevTitle;
      htmlEl.classList.remove("srv-page-active");
      bodyEl.classList.remove("srv-page-active");
      addedLinks.forEach((el) => el.remove());
      if (iconLink && prevIconHref) iconLink.href = prevIconHref;
      if (createdMeta && themeMeta) {
        themeMeta.remove();
      } else if (themeMeta && prevTheme !== undefined) {
        themeMeta.content = prevTheme;
      }
    };
  }, [pageTitle]);
}
