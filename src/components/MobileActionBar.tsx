import { ArrowUpRight, CalendarDays, MessageCircle } from "lucide-react";
import { site } from "@/data/site";

export function MobileActionBar() {
  return (
    <div className="mobile-bar" aria-label="Ações rápidas">
      <a
        className="btn btn--primary mobile-bar__cta"
        href={site.bookingUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        <CalendarDays size={18} aria-hidden="true" />
        Agendar horário
        <ArrowUpRight size={17} aria-hidden="true" />
      </a>
      <a
        className="mobile-bar__wa"
        href={site.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar no WhatsApp (abre em nova aba)"
      >
        <MessageCircle size={22} aria-hidden="true" />
      </a>
    </div>
  );
}
