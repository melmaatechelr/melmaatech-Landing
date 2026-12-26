/**
 * Privacy-safe, environment-driven analytics helper.
 *
 * No third-party tracking scripts are loaded automatically. Events are only
 * forwarded when an authorized analytics tag (such as GA4 `gtag`) has been
 * explicitly enabled by the site owner via `VITE_GA4_MEASUREMENT_ID` or an
 * externally reviewed hosting tag. Never pass personal identifiers (names,
 * emails, phones, resumes, or message bodies) to `trackEvent`.
 */

type AllowedEventName =
  | "cta_click"
  | "phone_click"
  | "email_click"
  | "whatsapp_click"
  | "schedule_meeting_click"
  | "outbound_platform_click"
  | "enquiry_review"
  | "enquiry_sent";

type EventParams = Record<string, string | number | boolean>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export function trackEvent(name: AllowedEventName, params: EventParams = {}): void {
  if (typeof window === "undefined") return;
  if (typeof window.gtag === "function") {
    window.gtag("event", name, params);
  }
}
