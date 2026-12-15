// ==========================================================================
// Youssef Haitham — Data Analyst Portfolio Interactions & Analytics Explorer
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    initScrollProgress();
    initScrollSpy();
    initRevealAnimations();
    initCounters();
    initKpiExplorer();
    initMethodologyTabs();
    initCredentialFilter();
    initSkillInspector();
    initMobileMenu();
    initSlideDeckControls();
});

// --------------------------------------------------------------------------
// 1. Top Scroll Progress Indicator
// --------------------------------------------------------------------------
function initScrollProgress() {
    const bar = document.getElementById('scroll-progress');
    if (!bar) return;

    const updateProgress = () => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
        bar.style.width = `${pct}%`;
    };

    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
}

// --------------------------------------------------------------------------
// 2. Desktop Navigation Scroll-Spy
// --------------------------------------------------------------------------
function initScrollSpy() {
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    if (!navLinks.length) return;

    const sections = Array.from(navLinks)
        .map((link) => document.querySelector(link.getAttribute('href')))
        .filter(Boolean);

    if (!('IntersectionObserver' in window) || !sections.length) return;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                const id = `#${entry.target.id}`;
                navLinks.forEach((link) => {
                    link.classList.toggle('active', link.getAttribute('href') === id);
                });
            });
        },
        { rootMargin: '-25% 0px -60% 0px', threshold: 0.01 }
    );

    sections.forEach((sec) => observer.observe(sec));
}

// --------------------------------------------------------------------------
// 3. Subtle Scroll Reveal Animations
// --------------------------------------------------------------------------
function initRevealAnimations() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!('IntersectionObserver' in window)) return;

    document.documentElement.classList.add('js-reveal');
    const items = document.querySelectorAll('.reveal-item');

    const observer = new IntersectionObserver(
        (entries, obs) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.remove('is-hidden-init');
                    obs.unobserve(entry.target);
                }
            });
        },
        { rootMargin: '0px 0px -40px 0px', threshold: 0.06 }
    );

    items.forEach((item) => {
        const rect = item.getBoundingClientRect();
        if (rect.top > window.innerHeight * 0.95) {
            item.classList.add('is-hidden-init');
            observer.observe(item);
        }
    });
}

// --------------------------------------------------------------------------
// 4. Animated KPI Counters
// --------------------------------------------------------------------------
function initCounters() {
    const counters = document.querySelectorAll('[data-count-target]');
    if (!counters.length) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        counters.forEach((el) => {
            el.textContent = el.getAttribute('data-count-final') || el.textContent;
        });
        return;
    }

    const animateEl = (el) => {
        const target = parseFloat(el.getAttribute('data-count-target'));
        const prefix = el.getAttribute('data-count-prefix') || '';
        const suffix = el.getAttribute('data-count-suffix') || '';
        const decimals = parseInt(el.getAttribute('data-count-decimals') || '0', 10);
        const duration = 950;
        const start = performance.now();

        const step = (now) => {
            const progress = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            const val = target * eased;
            const formatted = decimals > 0
                ? val.toFixed(decimals)
                : Math.round(val).toLocaleString('en-US');
            el.textContent = `${prefix}${formatted}${suffix}`;
            if (progress < 1) {
                requestAnimationFrame(step);
            } else {
                el.textContent = el.getAttribute('data-count-final') || `${prefix}${formatted}${suffix}`;
            }
        };

        requestAnimationFrame(step);
    };

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        animateEl(entry.target);
                        obs.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.3 }
        );
        counters.forEach((c) => observer.observe(c));
    } else {
        counters.forEach(animateEl);
    }
}

// --------------------------------------------------------------------------
// 5. Interactive Data Analytics KPI Explorer
// --------------------------------------------------------------------------
function initKpiExplorer() {
    const tabs = document.querySelectorAll('[data-explorer-tab]');
    const panels = document.querySelectorAll('[data-explorer-panel]');
    if (!tabs.length) return;

    tabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            const target = tab.getAttribute('data-explorer-tab');

            tabs.forEach((t) => {
                t.classList.remove('active');
                t.setAttribute('aria-selected', 'false');
            });
            tab.classList.add('active');
            tab.setAttribute('aria-selected', 'true');

            panels.forEach((panel) => {
                const match = panel.getAttribute('data-explorer-panel') === target;
                panel.classList.toggle('hidden', !match);
                if (match) {
                    // Re-trigger bar animations cleanly
                    panel.querySelectorAll('.chart-bar-fill').forEach((bar) => {
                        const finalW = bar.getAttribute('data-bar-width');
                        bar.style.width = '0%';
                        requestAnimationFrame(() => {
                            requestAnimationFrame(() => {
                                bar.style.width = finalW;
                            });
                        });
                    });
                }
            });
        });
    });
}

// --------------------------------------------------------------------------
// 6. Technical Blueprint Tabs (Validation Gate / DAX / T-SQL)
// --------------------------------------------------------------------------
function initMethodologyTabs() {
    const tabs = document.querySelectorAll('[data-method-tab]');
    const panels = document.querySelectorAll('[data-method-panel]');

    tabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            const target = tab.getAttribute('data-method-tab');

            tabs.forEach((t) => {
                t.classList.remove('active');
                t.setAttribute('aria-selected', 'false');
            });
            tab.classList.add('active');
            tab.setAttribute('aria-selected', 'true');

            panels.forEach((panel) => {
                panel.classList.toggle('hidden', panel.getAttribute('data-method-panel') !== target);
            });
        });
    });
}

// --------------------------------------------------------------------------
// 7. Credential Filter (All / Microsoft / Google / IBM)
// --------------------------------------------------------------------------
function initCredentialFilter() {
    const filterButtons = document.querySelectorAll('[data-cert-filter]');
    const cards = document.querySelectorAll('[data-cert-issuer]');

    filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-cert-filter');

            filterButtons.forEach((b) => {
                b.classList.remove('bg-blue-500/20', 'text-cyan-300', 'border-blue-500/50');
                b.classList.add('bg-slate-900/75', 'text-slate-300', 'border-slate-700/60');
                b.setAttribute('aria-pressed', 'false');
            });
            btn.classList.remove('bg-slate-900/75', 'text-slate-300', 'border-slate-700/60');
            btn.classList.add('bg-blue-500/20', 'text-cyan-300', 'border-blue-500/50');
            btn.setAttribute('aria-pressed', 'true');

            cards.forEach((card) => {
                const issuer = card.getAttribute('data-cert-issuer');
                card.classList.toggle('hidden', filter !== 'all' && issuer !== filter);
            });
        });
    });
}

// --------------------------------------------------------------------------
// 8. Interactive Skill Inspector
// --------------------------------------------------------------------------
function initSkillInspector() {
    const pills = document.querySelectorAll('[data-skill-detail]');
    const titleEl = document.getElementById('skill-inspector-title');
    const bodyEl = document.getElementById('skill-inspector-body');
    if (!pills.length || !titleEl || !bodyEl) return;

    pills.forEach((pill) => {
        pill.addEventListener('click', () => {
            pills.forEach((p) => {
                p.classList.remove('selected');
                p.setAttribute('aria-pressed', 'false');
            });
            pill.classList.add('selected');
            pill.setAttribute('aria-pressed', 'true');

            titleEl.textContent = pill.textContent.trim();
            bodyEl.textContent = pill.getAttribute('data-skill-detail');
        });
    });
}

// --------------------------------------------------------------------------
// 9. Mobile Navigation Drawer
// --------------------------------------------------------------------------
function initMobileMenu() {
    const toggleBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    if (!toggleBtn || !mobileMenu) return;

    const closeMenu = () => {
        mobileMenu.classList.add('hidden');
        toggleBtn.setAttribute('aria-expanded', 'false');
        const icon = toggleBtn.querySelector('i');
        if (icon) {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        }
    };

    toggleBtn.addEventListener('click', () => {
        const willOpen = mobileMenu.classList.contains('hidden');
        mobileMenu.classList.toggle('hidden');
        toggleBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
        const icon = toggleBtn.querySelector('i');
        if (icon) {
            icon.classList.toggle('fa-bars', !willOpen);
            icon.classList.toggle('fa-xmark', willOpen);
        }
    });

    mobileMenu.querySelectorAll('a, button').forEach((item) => {
        item.addEventListener('click', closeMenu);
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth >= 768) closeMenu();
    });
}

// --------------------------------------------------------------------------
// 10. Super Sales Slide Deck Interactive Controls inside Modal
// --------------------------------------------------------------------------
let currentSlideIndex = 1;
const totalSlides = 3;

function initSlideDeckControls() {
    const slideTabs = document.querySelectorAll('[data-slide-tab]');
    slideTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            const idx = Number(tab.getAttribute('data-slide-tab'));
            setActiveSlide(idx);
        });
    });
}

function setActiveSlide(index) {
    if (index < 1) index = totalSlides;
    if (index > totalSlides) index = 1;
    currentSlideIndex = index;

    document.querySelectorAll('[data-slide-tab]').forEach((tab) => {
        const isCurrent = Number(tab.getAttribute('data-slide-tab')) === currentSlideIndex;
        tab.classList.toggle('active', isCurrent);
        tab.setAttribute('aria-selected', isCurrent ? 'true' : 'false');
    });

    document.querySelectorAll('[data-slide-panel]').forEach((panel) => {
        const isCurrent = Number(panel.getAttribute('data-slide-panel')) === currentSlideIndex;
        panel.classList.toggle('hidden', !isCurrent);
    });
}

function stepSlide(delta) {
    setActiveSlide(currentSlideIndex + delta);
}

window.setActiveSlide = setActiveSlide;
window.stepSlide = stepSlide;

// --------------------------------------------------------------------------
// 11. Modals (Infographic, Super Sales Deck, Interactive Contact Hub)
// --------------------------------------------------------------------------
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';

    if (modalId === 'supersales-modal') {
        setActiveSlide(1);
    }

    const closeBtn = modal.querySelector('[data-modal-close]');
    if (closeBtn) closeBtn.focus();
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
}

window.openModal = openModal;
window.closeModal = closeModal;

window.addEventListener('click', (e) => {
    if (e.target.id === 'infographic-modal') closeModal('infographic-modal');
    if (e.target.id === 'supersales-modal') closeModal('supersales-modal');
    if (e.target.id === 'contact-modal') closeModal('contact-modal');
});

window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal('infographic-modal');
        closeModal('supersales-modal');
        closeModal('contact-modal');
    }

    const salesModal = document.getElementById('supersales-modal');
    if (salesModal && !salesModal.classList.contains('hidden')) {
        if (e.key === 'ArrowRight') stepSlide(1);
        if (e.key === 'ArrowLeft') stepSlide(-1);
    }
});

// --------------------------------------------------------------------------
// 12. Clipboard Helpers & Toast Feedback
// --------------------------------------------------------------------------
function copyText(text, successMsg) {
    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(
            () => showToast(successMsg),
            () => fallbackCopy(text, successMsg)
        );
    } else {
        fallbackCopy(text, successMsg);
    }
}

function fallbackCopy(text, successMsg) {
    const tempInput = document.createElement('input');
    tempInput.value = text;
    document.body.appendChild(tempInput);
    tempInput.select();
    try {
        document.execCommand('copy');
        showToast(successMsg);
    } catch (err) {
        showToast('Copy unavailable — please copy manually.');
    }
    document.body.removeChild(tempInput);
}

function copyPortfolioLink() {
    copyText(window.location.href, 'Portfolio link copied to clipboard!');
}

function copyEmailAddress() {
    copyText('Youssef.Haitham88@gmail.com', 'Email Youssef.Haitham88@gmail.com copied!');
}

function copyPhoneNumber() {
    copyText('+20 100 345 5122', 'Phone +20 100 345 5122 copied!');
}

window.copyPortfolioLink = copyPortfolioLink;
window.copyEmailAddress = copyEmailAddress;
window.copyPhoneNumber = copyPhoneNumber;

let toastTimer;
function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toast-message');
    if (!toast || !toastMsg) return;

    toastMsg.textContent = message;
    toast.classList.remove('hidden');
    toast.classList.add('flex');

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toast.classList.add('hidden');
        toast.classList.remove('flex');
    }, 2800);
}
