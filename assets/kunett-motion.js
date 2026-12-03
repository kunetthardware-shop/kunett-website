import { animate, scroll, inView, stagger, hover, press } from "https://cdn.jsdelivr.net/npm/motion@14.14.0/+esm";

(function initKunettMotion() {
    const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const springSnappy = { type: "spring", visualDuration: 0.24, bounce: 0.2 };
    const springPanel = { type: "spring", visualDuration: 0.36, bounce: 0.12 };
    const springReveal = { type: "spring", visualDuration: 0.44, bounce: 0.08 };

    function isBelowFold(el) {
        const rect = el.getBoundingClientRect();
        return rect.top > window.innerHeight * 0.92;
    }

    function setupScrollProgress() {
        if (document.querySelector(".kunett-scroll-progress")) return;
        const bar = document.createElement("div");
        bar.className = "kunett-scroll-progress";
        bar.setAttribute("aria-hidden", "true");
        document.body.appendChild(bar);

        scroll(
            animate(bar, { scaleX: [0, 1] }, { ease: "linear" })
        );
    }

    function setupHeroParallax() {
        const heroSection = document.querySelector(".hero-video-section");
        const heroBg = document.querySelector(".hero-video-bg");
        const heroContent = document.querySelector(".hero-video-content");
        if (!heroSection) return;

        if (heroBg) {
            scroll(
                animate(heroBg, { y: [0, 68], scale: [1, 1.06] }, { ease: "linear" }),
                { target: heroSection, offset: ["start start", "end start"] }
            );
        }

        if (heroContent && window.innerWidth > 768) {
            scroll(
                animate(heroContent, { y: [0, 32], opacity: [1, 0.35] }, { ease: "linear" }),
                { target: heroSection, offset: ["start start", "end start"] }
            );
        }

        const heroPill = heroSection.querySelector(".hero-tag-pill");
        const heroButtons = heroSection.querySelector(".hero-buttons-row");
        if (heroPill) {
            animate(heroPill, { y: [8, 0] }, { duration: 0.35, ease: "easeOut" });
        }
        if (heroButtons) {
            animate(heroButtons, { y: [10, 0] }, { duration: 0.4, ease: "easeOut" });
        }
    }

    function setupMetricsCounter() {
        const metricsBar = document.querySelector(".metrics-bar");
        if (!metricsBar) return;

        const cards = metricsBar.querySelectorAll(".metrics-inner > div");
        if (cards.length && isBelowFold(metricsBar)) {
            cards.forEach((card) => {
                card.style.opacity = "0";
            });
        }

        inView(metricsBar, () => {
            if (cards.length) {
                animate(
                    cards,
                    { opacity: 1, y: [14, 0] },
                    { delay: stagger(0.07), duration: 0.4, ease: "easeOut" }
                );
            }

            const nums = metricsBar.querySelectorAll(".metric-num");
            nums.forEach((el) => {
                const raw = el.textContent.trim();
                const match = raw.match(/^(\d+)(.*)$/);
                if (!match) return;
                const target = parseInt(match[1], 10);
                const suffix = match[2] || "";
                animate(0, target, {
                    duration: 1.05,
                    ease: "easeOut",
                    onUpdate: (latest) => {
                        el.textContent = Math.round(latest) + suffix;
                    }
                });
            });
        }, { amount: 0.25 });
    }

    function setupSectionReveals() {
        const singleSelectors = [
            ".homeowner-card",
            ".showcase-header-card",
            ".series-hero-banner .banner-inner-card",
            ".section-header-box",
            ".founder-card",
            ".calc-box",
            ".export-banner",
            ".cta-banner",
            ".guides-hub-box",
            ".form-card",
            ".inquiry-sidebar-card"
        ];

        singleSelectors.forEach((sel) => {
            document.querySelectorAll(sel).forEach((el) => {
                if (isBelowFold(el)) {
                    el.style.opacity = "0";
                }
                inView(el, () => {
                    animate(el, { opacity: 1, y: [18, 0] }, springReveal);
                }, { amount: 0.1 });
            });
        });

        const gridGroups = [
            { parent: ".intent-grid", item: ".intent-item", step: 0.06 },
            { parent: ".process-grid", item: ".process-card", step: 0.07 },
            { parent: ".finishes-grid", item: ".finish-box-card", step: 0.045 },
            { parent: ".reviews-grid", item: ".review-card", step: 0.08 },
            { parent: ".export-hub-grid", item: ".export-hub-card", step: 0.06 },
            { parent: ".series-jump-bar", item: ".series-jump-card", step: 0.05 },
            { parent: ".blog-grid", item: ".blog-card", step: 0.07 },
            { parent: "#guides", item: ".journal-card", step: 0.07 },
            { parent: ".related-articles-grid", item: ".article-thumb-card", step: 0.07 },
            { parent: ".faq-container", item: ".faq-item", step: 0.04 },
            { parent: ".scan-card-grid", item: ".scan-card", step: 0.06 }
        ];

        gridGroups.forEach(({ parent, item, step }) => {
            document.querySelectorAll(parent).forEach((container) => {
                const items = Array.from(container.querySelectorAll(item));
                if (!items.length) return;
                if (isBelowFold(container)) {
                    items.forEach((el) => {
                        el.style.opacity = "0";
                    });
                }
                inView(container, () => {
                    animate(
                        items,
                        { opacity: 1, y: [16, 0] },
                        { delay: stagger(step), ...springReveal }
                    );
                }, { amount: 0.08 });
            });
        });

        // Collection pages with large 46-model grids: reveal per-card smoothly
        document.querySelectorAll(".products-grid .product-card-modern").forEach((card, idx) => {
            if (isBelowFold(card)) {
                card.style.opacity = "0";
            }
            inView(card, () => {
                const colDelay = (idx % 4) * 0.04;
                animate(card, { opacity: 1, y: [14, 0] }, { delay: colDelay, ...springReveal });
            }, { amount: 0.05 });
        });
    }

    function setupGestures() {
        const pressTargets = [
            ".btn-hero-explore",
            ".btn-hero-wa",
            ".btn-wa",
            ".btn-catalog",
            ".btn-catalog-sm",
            ".btn-all-series",
            ".btn-card-wa",
            ".btn-card-inspect",
            ".btn-card-page-link",
            ".btn-submit-main",
            ".btn-slider-pill",
            ".slider-nav-arrow",
            ".series-pill",
            ".guide-tab-btn",
            ".filter-btn",
            ".mobile-quick-wa",
            ".mobile-hamburger-btn",
            ".mobile-btn-wa",
            ".mobile-btn-catalog"
        ].join(", ");

        press(pressTargets, (element) => {
            animate(element, { scale: 0.96 }, { type: "spring", visualDuration: 0.14, bounce: 0.2 });
            return () => {
                animate(element, { scale: 1 }, springSnappy);
            };
        });

        hover(".finish-box-card", (card) => {
            const swatch = card.querySelector(".finish-swatch-large");
            animate(card, { y: -4 }, springSnappy);
            if (swatch) {
                animate(swatch, { scale: 1.1, rotate: 8 }, springSnappy);
            }
            return () => {
                animate(card, { y: 0 }, springSnappy);
                if (swatch) {
                    animate(swatch, { scale: 1, rotate: 0 }, springSnappy);
                }
            };
        });

        hover(".process-card, .series-jump-card, .journal-card, .blog-card", (card) => {
            animate(card, { y: -4 }, springSnappy);
            return () => {
                animate(card, { y: 0 }, springSnappy);
            };
        });
    }

    function setupOverlaysAndFaq() {
        const drawer = document.getElementById("mobileNavDrawer");
        if (drawer) {
            const drawerObserver = new MutationObserver(() => {
                if (drawer.classList.contains("open")) {
                    const items = drawer.querySelectorAll(".mobile-nav-link, .mobile-accordion");
                    animate(
                        items,
                        { x: [20, 0], opacity: [0, 1] },
                        { delay: stagger(0.03, { startDelay: 0.05 }), ...springPanel }
                    );
                }
            });
            drawerObserver.observe(drawer, { attributes: true, attributeFilter: ["class"] });
        }

        const modals = [
            { id: "productModal", cardSel: ".modal-card" },
            { id: "catalogueModal", cardSel: ".catalogue-modal-card" }
        ];

        modals.forEach(({ id, cardSel }) => {
            const overlay = document.getElementById(id);
            if (!overlay) return;
            const card = overlay.querySelector(cardSel);
            if (!card) return;

            const modalObserver = new MutationObserver(() => {
                if (overlay.classList.contains("active")) {
                    animate(card, { scale: [0.95, 1], y: [14, 0], opacity: [0, 1] }, springPanel);
                }
            });
            modalObserver.observe(overlay, { attributes: true, attributeFilter: ["class"] });
        });

        document.querySelectorAll(".faq-item").forEach((item) => {
            const answer = item.querySelector(".faq-answer");
            if (!answer) return;
            const faqObserver = new MutationObserver(() => {
                if (item.classList.contains("active")) {
                    animate(answer, { opacity: [0, 1], y: [-6, 0] }, { duration: 0.25, ease: "easeOut" });
                }
            });
            faqObserver.observe(item, { attributes: true, attributeFilter: ["class"] });
        });
    }

    function setupMobileFloatingWa() {
        if (window.innerWidth > 768) return;
        if (document.querySelector(".kunett-mobile-fab")) return;

        const fab = document.createElement("a");
        fab.className = "kunett-mobile-fab";
        fab.href = "https://wa.me/919924637640?text=Hello%20Sanjay%2C%20I%20am%20interested%20in%20KUNETT%20Architectural%20Hardware.";
        fab.target = "_blank";
        fab.rel = "noopener noreferrer";
        fab.setAttribute("aria-label", "Chat on WhatsApp with KUNETT Factory");
        fab.innerHTML = '<svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M12.031 0C5.385 0 0 5.385 0 12.031c0 2.12.553 4.192 1.604 6.015L.302 24l6.108-1.6c1.764.957 3.754 1.464 5.62 1.464 6.646 0 12.031-5.385 12.031-12.031S18.677 0 12.031 0zm3.834 17.203c-.161.455-.93.853-1.312.894-.383.042-.87.126-2.505-.55-1.974-.816-3.238-2.825-3.338-2.961-.101-.136-.798-1.061-.798-2.023 0-.962.5-1.436.682-1.638.181-.202.392-.253.523-.253.131 0 .262 0 .373.01.111.011.262-.042.413.323.151.364.514 1.253.554 1.344.041.091.071.192.01.293-.061.101-.091.162-.181.263-.091.101-.192.222-.272.303-.091.091-.192.192-.081.384.111.192.494.818 1.059 1.323.731.653 1.343.853 1.534.944.192.091.303.081.413-.041.111-.121.484-.565.615-.757.131-.192.262-.162.434-.091.171.071 1.089.515 1.27.606.181.091.303.136.343.212.041.071.041.424-.12.879z"/></svg><span>Factory Quote</span>';
        document.body.appendChild(fab);

        press(fab, () => {
            animate(fab, { scale: 0.93 }, { type: "spring", visualDuration: 0.12, bounce: 0.2 });
            return () => animate(fab, { scale: 1 }, springSnappy);
        });

        let shown = false;
        scroll((_progress, info) => {
            const shouldShow = info.y.current > 320;
            if (shouldShow && !shown) {
                shown = true;
                fab.classList.add("is-visible");
                animate(fab, { opacity: 1, y: 0, scale: 1 }, springSnappy);
            } else if (!shouldShow && shown) {
                shown = false;
                fab.classList.remove("is-visible");
                animate(fab, { opacity: 0, y: 18, scale: 0.92 }, { duration: 0.2, ease: "easeIn" });
            }
        });
    }

    function boot() {
        setupScrollProgress();
        setupHeroParallax();
        setupMetricsCounter();
        setupSectionReveals();
        setupGestures();
        setupOverlaysAndFaq();
        setupMobileFloatingWa();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", boot);
    } else {
        boot();
    }
})();
