import { cn } from "@/lib/utils";

export const WHATSAPP_NUMBER = "917386865856";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hi Mind3.ai, I'd like to know more about your services.",
)}`;

/** WhatsApp-style glyph: speech bubble with a phone handset. Uses currentColor. */
export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path
        d="M32 7.5C18.5 7.5 7.5 18.4 7.5 31.8c0 4.6 1.3 8.9 3.6 12.6L8 56.5l12.4-3.2c3.5 1.9 7.5 3 11.6 3 13.5 0 24.5-10.9 24.5-24.3S45.5 7.5 32 7.5Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <g transform="translate(20 20)">
        <path
          fill="currentColor"
          d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
        />
      </g>
    </svg>
  );
}

/** Round green button that opens a WhatsApp chat with Mind3.ai. */
export function WhatsAppButton({ className, size = "md" }: { className?: string; size?: "sm" | "md" }) {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      title="Chat on WhatsApp"
      className={cn(
        "grid shrink-0 place-items-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105 hover:bg-[#1EBE5A]",
        size === "md" ? "h-14 w-14" : "h-9 w-9",
        className,
      )}
    >
      <WhatsAppIcon className={size === "md" ? "h-8 w-8" : "h-5 w-5"} />
    </a>
  );
}
