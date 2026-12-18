import Image from "next/image";
import { ArrowUpRight, CalendarDays, MessageCircle } from "lucide-react";
import { InstagramIcon } from "@/components/icons";
import { navLinks, site } from "@/data/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <a
              className="brand brand--footer"
              href="#inicio"
              aria-label="Dom F Barber Club — voltar ao início"
            >
              <Image
                src="/images/logo-mark.png"
                alt=""
                width={46}
                height={46}
                className="brand__mark"
              />
              <span className="brand__text">
                <span className="brand__name" translate="no">
                  Dom F
                </span>
                <span className="brand__sub" translate="no">
                  Barber Club
                </span>
              </span>
            </a>
            <p className="site-footer__about">
              Barbearia premium em Fortaleza. Corte, barba e cuidado masculino com hora
              marcada, na Rua Cônego Braveza, 526 — Cidade dos Funcionários.
            </p>
            <div className="site-footer__social">
              <a
                className="site-footer__social-link"
                href={site.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram da Dom F Barber Club (abre em nova aba)"
              >
                <InstagramIcon size={18} />
                <span translate="no">{site.instagramHandle}</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <a
                className="site-footer__social-link"
                href={site.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp da Dom F Barber Club (abre em nova aba)"
              >
                <MessageCircle size={18} aria-hidden="true" />
                <span>{site.whatsappDisplay}</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>

          <nav className="site-footer__nav" aria-label="Navegação do rodapé">
            <div className="site-footer__col">
              <h2 className="site-footer__heading">Navegar</h2>
              <ul>
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="site-footer__col">
              <h2 className="site-footer__heading">Atendimento</h2>
              <ul>
                <li>Segunda a sexta · 09h às 19h</li>
                <li>Sábado · 09h às 17h</li>
                <li>Com hora marcada</li>
              </ul>
            </div>

            <div className="site-footer__col">
              <h2 className="site-footer__heading">Agende</h2>
              <p className="site-footer__col-text">
                A agenda online fica aberta 24 horas pelo app Orbeauty.
              </p>
              <a
                className="btn btn--primary btn--sm"
                href={site.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <CalendarDays size={16} aria-hidden="true" />
                Agendar horário
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </nav>
        </div>

        <div className="site-footer__bottom">
          <p>
            © {new Date().getFullYear()} Dom F Barber Club. Todos os direitos reservados.
          </p>
          <p>Imagens: acervo Dom F Barber Club.</p>
          <p>Feito em Fortaleza, CE.</p>
        </div>
      </div>
    </footer>
  );
}
