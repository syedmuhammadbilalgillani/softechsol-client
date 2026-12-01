"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";

/**
 * SoftechSol chat assistant (chat.softechsol.com widget, v0.1.0).
 *
 * - Loaded with `lazyOnload` so it never competes with page content (Core Web Vitals).
 * - Hidden on /admin, like the Navbar and Footer.
 * - The CSP in next.config.ts must allow https://chat.softechsol.com in script-src.
 *
 * NOTE: data-adapter="mock" + data-bot-id="softechsol-demo" is a DEMO configuration: the widget
 * answers from canned sample data bundled in widget.js and makes no network calls, so anything a
 * visitor types (including the lead form: name/phone/email) is not sent anywhere. Switch to the
 * live adapter/bot id before relying on it in production, and add its API origin to connect-src.
 */
export default function ChatWidget() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  return (
    <Script
      id="softechsol-chat-widget"
      src="https://chat.softechsol.com/widget/0.1.0/widget.js"
      strategy="lazyOnload"
      data-bot-id="softechsol-demo"
      data-adapter="mock"
      data-name="SoftechSol Assistant"
      data-name-ur="سوفٹیک سول اسسٹنٹ"
      data-supported-locales="en,ur"
      data-language-switcher="true"
      data-cfasync="false"
    />
  );
}
