import Logo from "@/components/ui/logo";
import ButtonLink from "@/components/ui/button-link";
import MobileNav from "@/components/layout/mobile-nav";
import { mainNavigation, quoteCta, SECTION_IDS } from "@/data/navigation";

const Header = () => (
  <header className="sticky top-0 z-40 border-b border-white/10 bg-brand-navy">
    <div className="container-site flex h-(--header-height) items-center justify-between gap-6">
      <a
        href={`#${SECTION_IDS.home}`}
        className="shrink-0 rounded-control"
        aria-label="VENDMAZ — voltar ao início"
      >
        <Logo tone="light" preload className="h-10 lg:h-12" />
      </a>

      <nav aria-label="Navegação principal" className="hidden lg:block">
        <ul className="flex items-center gap-9">
          {mainNavigation.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="relative py-2 text-[0.9375rem] font-medium text-white/85 transition-colors hover:text-white after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:-skew-x-20 after:bg-brand-orange after:transition-transform after:duration-200 hover:after:scale-x-100 focus-visible:after:scale-x-100"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex items-center gap-2">
        <div className="hidden sm:block">
          <ButtonLink href={quoteCta.href}>{quoteCta.label}</ButtonLink>
        </div>
        <MobileNav />
      </div>
    </div>
  </header>
);

export default Header;
