"use client";
import { ChevronDownIcon } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

export type ServiceLink = { name: string; slug: string; description: string };
export type MenuItem = { name: string; href: string; description: string };
type MenuProps = {
  label: string;
  // Page behind the label. Without it the label only opens the dropdown.
  href?: string;
  items: MenuItem[];
};

// Desktop: opens on mouse hover, or with the arrow button (keyboard / touch).
export const DesktopNavMenu = ({
  label,
  href,
  items,
  textClass,
}: MenuProps & { textClass: string }) => {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const rootRef = useRef<HTMLLIElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const cancelClose = () => clearTimeout(closeTimer.current);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (rootRef.current?.contains(document.activeElement)) {
        buttonRef.current?.focus();
      }
      setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <li
      ref={rootRef}
      className="relative flex items-center gap-0.5"
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        cancelClose();
        setOpen(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        // Small delay so the menu does not vanish on a diagonal mouse move
        closeTimer.current = setTimeout(() => setOpen(false), 150);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      {href && (
        <Link
          href={href}
          className={`text-sm font-medium ${textClass}`}
          onClick={() => setOpen(false)}
        >
          {label}
        </Link>
      )}
      <button
        ref={buttonRef}
        type="button"
        className={`flex items-center gap-0.5 rounded text-sm font-medium ${href ? "p-1 -m-0.5" : ""} ${textClass}`}
        aria-label={href ? `Show ${label.toLowerCase()}` : undefined}
        aria-expanded={open}
        aria-controls={menuId}
        onClick={(e) => {
          cancelClose();
          // A mouse has already opened it on hover, so its click must not close it.
          // Touch and keyboard have no hover, so for them the click toggles.
          const isMouse = (e.nativeEvent as PointerEvent).pointerType === "mouse";
          setOpen((v) => (isMouse ? true : !v));
        }}
      >
        {!href && label}
        <ChevronDownIcon
          className={`w-4 h-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {/* pt-4 keeps the hover area connected between the link and the panel */}
      <div
        id={menuId}
        className={`absolute left-1/2 top-full -translate-x-1/2 pt-4 transition-all duration-200 ${
          open ? "visible opacity-100" : "invisible opacity-0 -translate-y-1"
        }`}
      >
        <div
          className={`${items.length > 1 ? "w-[560px]" : "w-72"} rounded-xl border border-slate-200 bg-white p-3 shadow-xl`}
        >
          <ul className={`grid gap-1 ${items.length > 1 ? "grid-cols-2" : ""}`}>
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="group block h-full rounded-lg p-3 hover:bg-slate-50 focus-visible:bg-slate-50"
                  onClick={() => setOpen(false)}
                >
                  <span className="block text-sm font-bold text-gray-950 group-hover:text-primary">
                    {item.name}
                  </span>
                  <span className="mt-1 line-clamp-2 text-xs text-slate-500">
                    {item.description}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          {href && (
            <Link
              href={href}
              className="mt-2 block border-t border-slate-100 px-3 pt-3 pb-1 text-sm font-semibold text-primary"
              onClick={() => setOpen(false)}
            >
              View all {label.toLowerCase()}
            </Link>
          )}
        </div>
      </div>
    </li>
  );
};

// Mobile: tap the row to expand or collapse the list.
export const MobileNavMenu = ({
  label,
  href,
  items,
  onNavigate,
}: MenuProps & { onNavigate: () => void }) => {
  const [expanded, setExpanded] = useState(false);
  const menuId = useId();
  const handleNavigate = () => {
    setExpanded(false);
    onNavigate();
  };

  return (
    <li>
      <button
        type="button"
        className="flex w-full items-center justify-between rounded-md p-2 text-gray-950 hover:bg-gray-100"
        aria-expanded={expanded}
        aria-controls={menuId}
        onClick={() => setExpanded((v) => !v)}
      >
        {label}
        <ChevronDownIcon
          className={`w-5 h-5 transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
        />
      </button>
      <ul
        id={menuId}
        hidden={!expanded}
        className="ml-3 border-l border-slate-200 pl-3"
      >
        {[
          ...(href ? [{ name: `All ${label}`, href }] : []),
          ...items,
        ].map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="block rounded-md p-2 text-sm text-gray-700 hover:bg-gray-100"
              onClick={handleNavigate}
            >
              {item.name}
            </Link>
          </li>
        ))}
      </ul>
    </li>
  );
};
