"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { Menu, Phone, X } from "lucide-react";
import ButtonLink from "@/components/ui/button-link";
import WhatsAppIcon from "@/components/icons/whatsapp-icon";
import { company } from "@/data/company";
import { mainNavigation, quoteCta } from "@/data/navigation";
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from "@/lib/whatsapp";

const MENU_ID = "mobile-menu";
const DESKTOP_QUERY = "(min-width: 64rem)";

const MobileNav = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const closeMenu = (): void => setIsOpen(false);

  /*
   * Fecha o menu antes de rolar: enquanto aberto, o scroll do body fica
   * travado e interromperia a rolagem suave até a âncora.
   */
  const handleAnchorClick = (event: MouseEvent<HTMLAnchorElement>): void => {
    const hash = event.currentTarget.hash;
    const target = document.getElementById(hash.slice(1));

    if (!target) {
      closeMenu();
      return;
    }

    event.preventDefault();
    closeMenu();
    requestAnimationFrame(() => {
      target.scrollIntoView();
      window.history.pushState(null, "", hash);
    });
  };

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") {
        setIsOpen(false);
        toggleRef.current?.focus();
      }
    };

    const desktopMedia = window.matchMedia(DESKTOP_QUERY);
    const handleViewportChange = (event: MediaQueryListEvent): void => {
      if (event.matches) {
        setIsOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    desktopMedia.addEventListener("change", handleViewportChange);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      desktopMedia.removeEventListener("change", handleViewportChange);
    };
  }, [isOpen]);

  return (
    <div className="lg:hidden">
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls={MENU_ID}
        aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
        onClick={() => setIsOpen((current) => !current)}
        className="inline-flex size-11 items-center justify-center rounded-control text-brand-navy transition-colors hover:bg-surface"
      >
        {isOpen ? (
          <X className="size-6" aria-hidden="true" />
        ) : (
          <Menu className="size-6" aria-hidden="true" />
        )}
      </button>

      {isOpen && (
        <div className="fixed inset-x-0 top-(--header-height) bottom-0 z-40">
          <button
            type="button"
            tabIndex={-1}
            aria-hidden="true"
            onClick={closeMenu}
            className="absolute inset-0 size-full cursor-default bg-brand-navy/40"
          />

          <div
            id={MENU_ID}
            className="relative max-h-full overflow-y-auto border-t border-border bg-white shadow-[0_12px_24px_-12px_rgb(16_31_70/0.35)] motion-safe:animate-menu-in"
          >
            <nav aria-label="Navegação principal" className="container-site">
              <ul className="divide-y divide-border">
                {mainNavigation.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={handleAnchorClick}
                      className="flex min-h-14 items-center font-display text-[1.625rem] font-semibold text-brand-navy transition-colors hover:text-brand-orange-hover"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="container-site flex flex-col gap-3 border-t border-border bg-surface py-5">
              <ButtonLink
                href={quoteCta.href}
                size="lg"
                onClick={handleAnchorClick}
              >
                {quoteCta.label}
              </ButtonLink>
              <div className="grid grid-cols-2 gap-3">
                <ButtonLink
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.seller)}
                  variant="whatsapp"
                  external
                  icon={<WhatsAppIcon className="size-5" />}
                >
                  WhatsApp
                </ButtonLink>
                <ButtonLink
                  href={company.phone.href}
                  variant="secondary"
                  icon={<Phone className="size-4.5" aria-hidden="true" />}
                >
                  Ligar
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MobileNav;
