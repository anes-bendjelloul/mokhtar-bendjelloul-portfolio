import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { navigationItems } from "../data/navigation";
import professorPortrait from "../../images/mokhtar-bendjelloul.jpg";

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(
    () => window.matchMedia("(max-width: 58rem)").matches,
  );
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const pendingNavigationRef = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 8);
    const restoreHashTarget = () => {
      const target = document.getElementById(window.location.hash.slice(1));
      target?.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start",
      });
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("popstate", restoreHashTarget);

    const observedSections = navigationItems
      .map(({ href }) => document.getElementById(href.slice(1)))
      .filter((section): section is HTMLElement => section !== null);
    const sectionObserver =
      observedSections.length > 0 && "IntersectionObserver" in window
        ? new IntersectionObserver(
            (entries) => {
              const visibleSection = entries
                .filter((entry) => entry.isIntersecting)
                .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

              if (visibleSection) {
                setActiveHref(`#${visibleSection.target.id}`);
              }
            },
            { rootMargin: "-20% 0px -55% 0px", threshold: [0, 0.25, 0.5] },
          )
        : null;

    observedSections.forEach((section) => sectionObserver?.observe(section));

    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("popstate", restoreHashTarget);
      sectionObserver?.disconnect();
    };
  }, [reduceMotion]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 58rem)");
    const updateViewport = (event: MediaQueryListEvent) => {
      setIsMobile(event.matches);
      if (!event.matches) setMenuOpen(false);
    };

    mediaQuery.addEventListener("change", updateViewport);
    return () => mediaQuery.removeEventListener("change", updateViewport);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const closeMenuOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuToggleRef.current?.focus();
    };

    document.addEventListener("keydown", closeMenuOnEscape);
    return () => document.removeEventListener("keydown", closeMenuOnEscape);
  }, [menuOpen]);

  const scrollToTarget = (target: HTMLElement) => {
    target.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
    window.requestAnimationFrame(() => target.focus({ preventScroll: true }));
  };

  const handleNavigation = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    setMenuOpen(false);
    const target = document.getElementById(href.slice(1));
    if (!target) return;

    event.preventDefault();
    setActiveHref(href);
    window.history.pushState(null, "", href);
    if (isMobile) {
      pendingNavigationRef.current = target;
      return;
    }

    scrollToTarget(target);
  };

  const handleNavigationAnimationComplete = () => {
    if (menuOpen || !pendingNavigationRef.current) return;

    const target = pendingNavigationRef.current;
    pendingNavigationRef.current = null;
    scrollToTarget(target);
  };

  return (
    <header
      className={`site-header portfolio-header${isScrolled ? " is-scrolled" : ""}`}
      data-menu-open={menuOpen}
    >
      <div className="container site-header__inner portfolio-header__inner">
        <a className="brand" href="#home" aria-label="مختار بن جلول، الرئيسية">
          <img
            className="brand__portrait"
            src={professorPortrait}
            alt=""
            aria-hidden="true"
            width="1080"
            height="1080"
            loading="eager"
            decoding="async"
          />
          <span className="brand__text">
            <span className="brand__name">مختار بن جلول</span>
            <span className="brand__rank">أستاذ التعليم العالي</span>
          </span>
        </a>

        <button
          ref={menuToggleRef}
          className="menu-toggle"
          type="button"
          aria-controls="primary-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <motion.nav
          className="site-nav portfolio-nav"
          id="primary-navigation"
          aria-label="التنقل الرئيسي"
          aria-hidden={isMobile && !menuOpen}
          inert={isMobile && !menuOpen}
          initial={false}
          animate={{
            height: isMobile && !menuOpen ? 0 : "auto",
            opacity: isMobile && !menuOpen ? 0 : 1,
            y: isMobile && !menuOpen ? -8 : 0,
          }}
          transition={{ duration: reduceMotion ? 0 : 0.22, ease: "easeOut" }}
          onAnimationComplete={handleNavigationAnimationComplete}
        >
          <ul className="site-nav__list">
            {navigationItems.map(({ label, href }) => (
              <li key={href}>
                <motion.a
                  className="site-nav__link"
                  href={href}
                  aria-current={activeHref === href ? "page" : undefined}
                  onClick={(event) => handleNavigation(event, href)}
                  whileHover={reduceMotion ? undefined : { y: -1 }}
                  transition={{ duration: reduceMotion ? 0 : 0.16 }}
                >
                  {label}
                  {activeHref === href && (
                    <motion.span
                      className="site-nav__active-indicator"
                      layoutId="site-nav-active-indicator"
                      aria-hidden="true"
                      transition={{
                        duration: reduceMotion ? 0 : 0.24,
                        ease: "easeOut",
                      }}
                    />
                  )}
                </motion.a>
              </li>
            ))}
          </ul>
        </motion.nav>
      </div>
    </header>
  );
}
