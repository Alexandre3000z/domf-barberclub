import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { serviceCount } from "@/data/site";

export function Experience() {
  return (
    <section id="clube" className="section experience" aria-labelledby="clube-title">
      <div className="wrap">
        <dl className="facts" aria-label="A Dom F em números">
          <div className="facts__item">
            <dt className="facts__label">Serviços no menu</dt>
            <dd className="facts__value">{serviceCount}</dd>
          </div>
          <div className="facts__item">
            <dt className="facts__label">Dias de atendimento por semana</dt>
            <dd className="facts__value">6</dd>
          </div>
          <div className="facts__item">
            <dt className="facts__label">Agendamento online</dt>
            <dd className="facts__value">
              24<span>h</span>
            </dd>
          </div>
        </dl>

        <div className="experience__grid">
          <div className="experience__copy">
            <p className="eyebrow">O clube</p>
            <h2 id="clube-title" className="display experience__title">
              Mais que um corte.
              <br />{" "}
              <em>Um ritual.</em>
            </h2>
            <p className="experience__lead">
              Na Dom F, tradição, modernidade e excelência se encontram para transformar
              cada visita em uma experiência única.
            </p>
            <p className="experience__body">
              Um espaço feito para receber bem, com profissionais dedicados ao que fazem e
              atenção a cada detalhe — do primeiro cumprimento ao acabamento final.
            </p>
            <a className="text-link text-link--dark" href="#servicos">
              Conhecer os serviços
              <ArrowDown size={16} aria-hidden="true" />
            </a>
          </div>

          <div className="experience__visual">
            <div className="experience__img experience__img--main">
              <Image
                src="/images/barboterapia.webp"
                alt="Profissional da Dom F aplicando espuma e cuidando da barba de um cliente na cadeira"
                fill
                sizes="(max-width: 960px) 92vw, 44vw"
                className="cover-img"
                style={{ objectPosition: "54% 46%" }}
              />
            </div>
            <div className="experience__img experience__img--small">
              <Image
                src="/images/corte-de-cabelo.webp"
                alt="Barbeiro finalizando um corte masculino com tesoura e pente na Dom F"
                fill
                sizes="(max-width: 960px) 46vw, 22vw"
                className="cover-img"
                style={{ objectPosition: "62% 40%" }}
              />
            </div>
            <div className="experience__seal" aria-hidden="true">
              <span className="experience__seal-mark" translate="no">
                F
              </span>
              <span className="experience__seal-text">
                Tradição
                <br />
                Modernidade
                <br />
                Excelência
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
