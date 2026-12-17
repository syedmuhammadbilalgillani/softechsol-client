"use client";
import { ChevronDownIcon } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export type ServiceLink = { name: string; slug: string; description: string };

// Desktop: opens on mouse hover, or with the arrow button (keyboard / touch).
export const DesktopServicesMenu = ({
  services,
  textClass,
}: {
  services: ServiceLink[];
  textClass: string;
}) => {
  const [open, setOpen] = useState(false);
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
      <Link
        href="/services"
        className={`text-sm font-medium ${textClass}`}
        onClick={() => setOpen(false)}
      >
        Services
      </Link>
      <button
        ref={buttonRef}
        type="button"
        className={`p-1 -m-0.5 rounded ${textClass}`}
        aria-label="Show services"
        aria-expanded={open}
        aria-controls="desktop-services-menu"
        onClick={(e) => {
          cancelClose();
          // A mouse has already opened it on hover, so its click must not close it.
          // Touch and keyboard have no hover, so for them the click toggles.
          const isMouse = (e.nativeEvent as PointerEvent).pointerType === "mouse";
          setOpen((v) => (isMouse ? true : !v));
        }}
      >
        <ChevronDownIcon
          className={`w-4 h-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {/* pt-4 keeps the hover area connected between the link and the panel */}
      <div
        id="desktop-services-menu"
        className={`absolute left-1/2 top-full -translate-x-1/2 pt-4 transition-all duration-200 ${
          open ? "visible opacity-100" : "invisible opacity-0 -translate-y-1"
        }`}
      >
        <div className="w-[560px] rounded-xl border border-slate-200 bg-white p-3 shadow-xl">
          <ul className="grid grid-cols-2 gap-1">
            {services.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group block h-full rounded-lg p-3 hover:bg-slate-50 focus-visible:bg-slate-50"
                  onClick={() => setOpen(false)}
                >
                  <span className="block text-sm font-bold text-gray-950 group-hover:text-primary">
                    {service.name}
                  </span>
                  <span className="mt-1 line-clamp-2 text-xs text-slate-500">
                    {service.description}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/services"
            className="mt-2 block border-t border-slate-100 px-3 pt-3 pb-1 text-sm font-semibold text-primary"
            onClick={() => setOpen(false)}
          >
            View all services
          </Link>
        </div>
      </div>
    </li>
  );
};

// Mobile: tap the row to expand or collapse the list.
export const MobileServicesMenu = ({
  services,
  onNavigate,
}: {
  services: ServiceLink[];
  onNavigate: () => void;
}) => {
  const [expanded, setExpanded] = useState(false);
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
        aria-controls="mobile-services-menu"
        onClick={() => setExpanded((v) => !v)}
      >
        Services
        <ChevronDownIcon
          className={`w-5 h-5 transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
        />
      </button>
      <ul
        id="mobile-services-menu"
        hidden={!expanded}
        className="ml-3 border-l border-slate-200 pl-3"
      >
        {[
          { name: "All Services", href: "/services" },
          ...services.map((s) => ({ name: s.name, href: `/services/${s.slug}` })),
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
