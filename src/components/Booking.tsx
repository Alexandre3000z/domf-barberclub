import Image from "next/image";
import { ArrowUpRight, CalendarDays, Clock3, MapPin, MessageCircle } from "lucide-react";
import { site } from "@/data/site";

const steps = [
  {
    number: "01",
    title: "Escolha os serviços",
    text: "Corte, barba, terapia ou estética facial. Dá para combinar mais de um no mesmo horário.",
  },
  {
    number: "02",
    title: "Selecione o horário",
    text: "Veja os horários livres para o dia que preferir e escolha o profissional da casa.",
  },
  {
    number: "03",
    title: "Confirme pelo app",
    text: "Finalize a reserva direto na agenda online, sem ligação e sem espera.",
  },
];

export function Booking() {
  return (
    <section id="agendar" className="section booking" aria-labelledby="agendar-title">
      <div className="wrap booking__grid">
        <div className="booking__copy">
          <p className="eyebrow eyebrow--ink">Agendamento online</p>
          <h2 id="agendar-title" className="display booking__title">
            Reserve seu horário.
            <br />{" "}
            <em>Sem complicação.</em>
          </h2>
          <p className="booking__lead">
            A agenda da Dom F é online e fica aberta 24 horas. Escolha os serviços, veja os
            horários disponíveis e confirme pelo celular.
          </p>

          <ol className="steps">
            {steps.map((step) => (
              <li key={step.number} className="steps__item">
                <span className="steps__num" aria-hidden="true">
                  {step.number}
                </span>
                <div>
                  <h3 className="steps__title">{step.title}</h3>
                  <p className="steps__text">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <aside className="booking-card texture" aria-label="Agenda online da Dom F Barber Club">
          <div className="booking-card__content">
            <div className="booking-card__top">
              <div className="booking-card__brand">
                <Image
                  src="/images/logo-mark.png"
                  alt=""
                  width={54}
                  height={54}
                  className="booking-card__mark"
                />
                <div className="booking-card__brand-text">
                  <span className="booking-card__name" translate="no">
                    Dom F
                  </span>
                  <span className="booking-card__sub" translate="no">
                    Barber Club
                  </span>
                </div>
              </div>
              <span className="booking-card__chip">Agenda 24h</span>
            </div>

            <div className="booking-card__body">
              <p className="booking-card__kicker">Seu próximo horário</p>
              <p className="booking-card__headline">
                Reserve pelo celular, em poucos toques.
              </p>

              <dl className="booking-card__info">
                <div className="booking-card__info-item">
                  <dt>
                    <MapPin size={15} aria-hidden="true" />
                    Endereço
                  </dt>
                  <dd>
                    Rua Cônego Braveza, 526
                    <br />
                    Fortaleza, CE
                  </dd>
                </div>
                <div className="booking-card__info-item">
                  <dt>
                    <Clock3 size={15} aria-hidden="true" />
                    Atendimento
                  </dt>
                  <dd>
                    Seg a sex · 09h às 19h
                    <br />
                    Sábado · 09h às 17h
                  </dd>
                </div>
              </dl>
            </div>

            <div className="booking-card__actions">
              <a
                className="btn btn--primary btn--lg btn--full"
                href={site.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <CalendarDays size={18} aria-hidden="true" />
                Abrir agenda online
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
              <a
                className="booking-card__wa"
                href={site.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={17} aria-hidden="true" />
                <span>
                  Prefere falar no WhatsApp? <strong>{site.whatsappDisplay}</strong>
                </span>
              </a>
            </div>

            <p className="booking-card__note">
              Você será direcionado ao app Orbeauty, usado pela Dom F para gerenciar a agenda.
            </p>
          </div>

          <Image
            src="/images/logo-mark.png"
            alt=""
            width={320}
            height={320}
            className="booking-card__watermark"
            aria-hidden="true"
          />
        </aside>
      </div>
    </section>
  );
}
