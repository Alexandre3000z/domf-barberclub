"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";
import { InstagramIcon } from "@/components/icons";
import type { GalleryItem } from "@/data/site";

type GalleryProps = {
  items: GalleryItem[];
  instagramUrl: string;
  instagramHandle: string;
};

export function Gallery({ items, instagramUrl, instagramHandle }: GalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const isOpen = activeIndex !== null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || activeIndex === null || dialog.open) return;
    document.documentElement.classList.add("lightbox-open");
    dialog.showModal();
  }, [activeIndex]);

  useEffect(
    () => () => {
      document.documentElement.classList.remove("lightbox-open");
    },
    [],
  );

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        setActiveIndex((index) =>
          index === null ? index : (index + 1) % items.length,
        );
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        setActiveIndex((index) =>
          index === null ? index : (index - 1 + items.length) % items.length,
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, items.length]);

  const openAt = (index: number, trigger: HTMLButtonElement) => {
    triggerRef.current = trigger;
    setActiveIndex(index);
  };

  const close = () => {
    dialogRef.current?.close();
  };

  const handleDialogClose = () => {
    document.documentElement.classList.remove("lightbox-open");
    setActiveIndex(null);
    triggerRef.current?.focus({ preventScroll: true });
  };

  const handleBackdropClick = (event: React.MouseEvent<HTMLDialogElement>) => {
    if (event.target === dialogRef.current) close();
  };

  const step = (direction: 1 | -1) => {
    setActiveIndex((index) =>
      index === null ? index : (index + direction + items.length) % items.length,
    );
  };

  const activeItem = activeIndex !== null ? items[activeIndex] : null;
  const activeStyle = activeItem
    ? ({ "--ar": activeItem.width / activeItem.height } as CSSProperties)
    : undefined;

  return (
    <>
      <div className="gallery__grid">
        {items.map((item, index) => (
          <button
            key={item.src}
            type="button"
            className="gallery__item"
            onClick={(event) => openAt(index, event.currentTarget)}
            aria-label={`Ampliar imagem: ${item.alt}`}
            aria-haspopup="dialog"
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes="(max-width: 640px) 46vw, (max-width: 960px) 44vw, 252px"
              className="cover-img gallery__img"
              style={{ objectPosition: item.objectPosition ?? "50% 50%" }}
            />
            <span className="gallery__overlay" aria-hidden="true" />
            <span className="gallery__icon" aria-hidden="true">
              <Maximize2 size={17} />
            </span>
          </button>
        ))}
      </div>

      <div className="gallery__foot">
        <p>
          Cenas reais do clube e dos serviços, direto do perfil da Dom F no Instagram.
        </p>
        <a
          className="btn btn--outline-dark"
          href={instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <InstagramIcon size={18} />
          <span translate="no">{instagramHandle}</span>
          <ArrowRight size={17} aria-hidden="true" />
        </a>
      </div>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label="Galeria de fotos da Dom F Barber Club"
        onClose={handleDialogClose}
        onClick={handleBackdropClick}
      >
        {activeItem && (
          <div className="lightbox__inner">
            <div className="lightbox__top">
              <span className="lightbox__label">Galeria Dom F</span>
              <button
                type="button"
                className="lightbox__close"
                onClick={close}
                aria-label="Fechar galeria"
              >
                <X size={22} aria-hidden="true" />
              </button>
            </div>

            <div className="lightbox__stage" style={activeStyle}>
              <Image
                key={activeItem.src}
                src={activeItem.src}
                alt={activeItem.alt}
                fill
                sizes="(max-width: 768px) 92vw, 680px"
                className="lightbox__img"
              />
            </div>

            <div className="lightbox__bar">
              <button
                type="button"
                className="lightbox__nav"
                onClick={() => step(-1)}
                aria-label="Imagem anterior"
              >
                <ArrowLeft size={20} aria-hidden="true" />
              </button>
              <span className="lightbox__counter" aria-live="polite">
                {activeIndex !== null ? activeIndex + 1 : 0} / {items.length}
              </span>
              <button
                type="button"
                className="lightbox__nav"
                onClick={() => step(1)}
                aria-label="Próxima imagem"
              >
                <ArrowRight size={20} aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
