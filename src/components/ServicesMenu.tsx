"use client";

import { useId, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Clock3 } from "lucide-react";
import type { ServiceCategory } from "@/data/site";

type ServicesMenuProps = {
  categories: ServiceCategory[];
  bookingUrl: string;
};

export function ServicesMenu({ categories, bookingUrl }: ServicesMenuProps) {
  const uid = useId().replace(/:/g, "");
  const [activeId, setActiveId] = useState(categories[0]?.id ?? "");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const selectTab = (index: number) => {
    const count = categories.length;
    if (count === 0) return;
    const nextIndex = (index + count) % count;
    setActiveId(categories[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  };

  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        event.preventDefault();
        selectTab(index + 1);
        break;
      case "ArrowLeft":
      case "ArrowUp":
        event.preventDefault();
        selectTab(index - 1);
        break;
      case "Home":
        event.preventDefault();
        selectTab(0);
        break;
      case "End":
        event.preventDefault();
        selectTab(categories.length - 1);
        break;
      default:
        break;
    }
  };

  return (
    <div className="menu">
      <div className="menu__tabs" role="tablist" aria-label="Categorias de serviços">
        {categories.map((category, index) => {
          const selected = category.id === activeId;
          return (
            <button
              key={category.id}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              id={`tab-${uid}-${category.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`panel-${uid}-${category.id}`}
              tabIndex={selected ? 0 : -1}
              className={`menu__tab${selected ? " is-active" : ""}`}
              onClick={() => setActiveId(category.id)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
            >
              {category.tabLabel}
            </button>
          );
        })}
      </div>

      {categories.map((category) => {
        const isActive = category.id === activeId;

        return (
          <div
            key={category.id}
            id={`panel-${uid}-${category.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${uid}-${category.id}`}
            hidden={!isActive}
            tabIndex={0}
            className={`menu__body${isActive ? " is-active" : ""}`}
          >
            <figure className="menu__visual">
              <Image
                src={category.image}
                alt={category.imageAlt}
                fill
                sizes="(max-width: 900px) 92vw, (max-width: 1360px) 42vw, 540px"
                className="cover-img menu__img"
                style={{ objectPosition: category.imagePosition }}
              />
              <span className="menu__visual-shade" aria-hidden="true" />
              <figcaption className="menu__visual-caption">
                <span className="menu__visual-kicker">Menu Dom F</span>
                <span className="menu__visual-name">{category.name}</span>
                <span className="menu__visual-note">Hora marcada · Agende online</span>
              </figcaption>
            </figure>

            <div className="menu__panel">
              <div className="menu__panel-head">
                <h3 className="menu__panel-title">{category.name}</h3>
                <span className="menu__panel-count">
                  {category.services.length}{" "}
                  {category.services.length === 1 ? "serviço" : "serviços"}
                </span>
              </div>

              <ul className="menu__list">
                {category.services.map((service) => (
                  <li key={service.id}>
                    <a
                      className="menu__item"
                      href={bookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Agendar ${service.name}: ${service.durationMin} minutos`}
                    >
                      <span className="menu__item-main">
                        <span className="menu__item-name">{service.name}</span>
                        <span className="menu__item-duration">
                          <Clock3 size={14} aria-hidden="true" />
                          {service.durationMin} min
                        </span>
                      </span>
                      <span className="menu__item-go" aria-hidden="true">
                        <ArrowUpRight size={18} />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>

              <div className="menu__foot">
                <a
                  className="btn btn--primary"
                  href={bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Abrir agenda online
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
                <p>O agendamento é feito pelo app Orbeauty, usado pela Dom F.</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
