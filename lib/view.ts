import { useSyncExternalStore } from "react";
import { DEFAULT_LAYOUT, DEFAULT_STYLE, type LayoutId, type StyleId } from "@/lib/view-init";

const CHANGE_EVENT = "portfolio-view-change";

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => window.removeEventListener(CHANGE_EVENT, onChange);
}

function setView(key: "style" | "layout", value: string) {
  document.documentElement.dataset[key] = value;
  try {
    localStorage.setItem(`portfolio-${key}`, value);
  } catch {
    /* storage can be blocked; the view still changes for this visit */
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export const setStyle = (id: StyleId) => setView("style", id);
export const setLayout = (id: LayoutId) => setView("layout", id);

export function useStyle() {
  return useSyncExternalStore(
    subscribe,
    () => (document.documentElement.dataset.style ?? DEFAULT_STYLE) as StyleId,
    () => DEFAULT_STYLE,
  );
}

export function useLayout() {
  return useSyncExternalStore(
    subscribe,
    () => (document.documentElement.dataset.layout ?? DEFAULT_LAYOUT) as LayoutId,
    () => DEFAULT_LAYOUT,
  );
}
