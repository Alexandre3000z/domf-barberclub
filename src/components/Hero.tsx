import Image from "next/image";
import { ArrowDown, ArrowUpRight, CalendarDays, Clock3, MapPin } from "lucide-react";
import { site } from "@/data/site";

export function Hero() {
  return (
    <section id="inicio" className="hero texture" aria-labelledby="hero-title">
      <div className="wrap hero__inner">
        <div className="hero__copy">
          <p className="eyebrow hero__eyebrow">Barbearia premium · Fortaleza, CE</p>

          <h1 id="hero-title" className="display hero__title">
            <span className="hero__line">
              <span className="hero__line-inner">Seu estilo</span>
            </span>{" "}
            <span className="hero__line">
              <span className="hero__line-inner">
                <em>fala por você.</em>
              </span>
            </span>
          </h1>

          <p className="hero__lead">
            Corte, barba e cuidado masculino com hora marcada. Tradição, modernidade e
            excelência em cada visita — na Cônego Braveza, 526.
          </p>

          <div className="hero__actions">
            <a
              className="btn btn--primary btn--lg"
              href={site.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <CalendarDays size={18} aria-hidden="true" />
              Agendar horário
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a className="btn btn--ghost btn--lg" href="#servicos">
              Conhecer os serviços
              <ArrowDown size={18} aria-hidden="true" />
            </a>
          </div>

          <ul className="hero__facts" aria-label="Horários e endereço">
            <li>
              <Clock3 size={15} aria-hidden="true" />
              <span>Seg a sex · 09h às 19h</span>
            </li>
            <li>
              <Clock3 size={15} aria-hidden="true" />
              <span>Sábado · 09h às 17h</span>
            </li>
            <li>
              <MapPin size={15} aria-hidden="true" />
              <span>Cônego Braveza, 526</span>
            </li>
          </ul>

          <div className="hero__cue" aria-hidden="true">
            <span>Role para descobrir</span>
            <span className="hero__cue-line" />
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__frame">
            <Image
              src="/images/corte-e-barba.webp"
              alt="Cliente da Dom F Barber Club com corte de cabelo e barba alinhados, sentado na cadeira da barbearia"
              fill
              preload
              fetchPriority="high"
              sizes="(max-width: 960px) 92vw, 46vw"
              className="cover-img hero__img"
            />
            <span className="hero__shade" aria-hidden="true" />

            <a
              className="hero__tag"
              href={site.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Agendar Corte e Barba: 60 minutos"
            >
              <span className="hero__tag-kicker">Destaque do menu</span>
              <span className="hero__tag-row">
                <span className="hero__tag-name">Corte + Barba</span>
                <span className="hero__tag-meta">60 min · Hora marcada</span>
              </span>
              <span className="hero__tag-go" aria-hidden="true">
                <ArrowUpRight size={18} />
              </span>
            </a>
          </div>

          <span className="hero__side-note" aria-hidden="true">
            Dom F Barber Club — Fortaleza, CE
          </span>
        </div>
      </div>
    </section>
  );
}
