import {
  ArrowUpRight,
  Clock3,
  MapPin,
  MessageCircle,
  Navigation,
} from "lucide-react";
import { InstagramIcon } from "@/components/icons";
import { site } from "@/data/site";

export function Visit() {
  return (
    <section id="contato" className="section visit texture" aria-labelledby="contato-title">
      <div className="wrap visit__grid">
        <div className="visit__copy">
          <p className="eyebrow">Onde ficar</p>
          <h2 id="contato-title" className="display visit__title">
            Venha para a <em>Cônego Braveza.</em>
          </h2>
          <p className="visit__lead">
            Estamos na Rua Cônego Braveza, 526, no bairro Cidade dos Funcionários, em
            Fortaleza. Chegue com tempo para o seu ritual — o resto fica por nossa conta.
          </p>

          <div className="visit__details">
            <div className="visit__detail">
              <span className="visit__icon" aria-hidden="true">
                <MapPin size={20} />
              </span>
              <div>
                <span className="visit__label">Endereço</span>
                <address className="visit__value">
                  Rua Cônego Braveza, 526
                  <br />
                  Cidade dos Funcionários · Fortaleza — CE
                </address>
              </div>
            </div>

            <div className="visit__detail">
              <span className="visit__icon" aria-hidden="true">
                <Clock3 size={20} />
              </span>
              <div>
                <span className="visit__label">Horários</span>
                <p className="visit__value">
                  Segunda a sexta · 09h às 19h
                  <br />
                  Sábado · 09h às 17h
                </p>
              </div>
            </div>
          </div>

          <div className="visit__actions">
            <a
              className="btn btn--primary btn--lg"
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Navigation size={18} aria-hidden="true" />
              Traçar rota
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a
              className="btn btn--ghost btn--lg"
              href={site.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={18} aria-hidden="true" />
              WhatsApp
              <span className="visit__btn-detail">{site.whatsappDisplay}</span>
            </a>
          </div>

          <a
            className="visit__ig"
            href={site.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <InstagramIcon size={18} />
            <span>
              Ver o dia a dia no Instagram{" "}
              <strong translate="no">{site.instagramHandle}</strong>
            </span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>

        <div className="visit__map">
          <div className="visit__map-frame">
            <iframe
              title="Mapa da Dom F Barber Club na Rua Cônego Braveza, 526, Fortaleza"
              src={site.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <div className="visit__map-meta">
            <span className="visit__map-name" translate="no">
              Dom F Barber Club
            </span>
            <span>Rua Cônego Braveza, 526 · Cidade dos Funcionários</span>
          </div>
        </div>
      </div>
    </section>
  );
}
