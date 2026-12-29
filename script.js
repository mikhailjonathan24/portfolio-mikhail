/* Portfolio interactions (vanilla JS). */

'use strict';

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, ch => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[ch]));
}

/* Dark / light mode */
const htmlEl             = document.documentElement;
const themeToggle        = document.getElementById('themeToggle');
const iconSun            = document.getElementById('iconSun');
const iconMoon           = document.getElementById('iconMoon');
const mobileThemeToggle  = document.getElementById('mobileThemeToggle');
const mobileIconSun      = document.getElementById('mobileIconSun');
const mobileIconMoon     = document.getElementById('mobileIconMoon');
const mobileThemeLabel   = document.getElementById('mobileThemeLabel');

/**
 * Apply the given theme ('dark' | 'light') to <html> and
 * keep both desktop and mobile toggle controls in sync.
 */
function applyTheme(theme) {
  const isDark = theme === 'dark';
  htmlEl.classList.toggle('dark', isDark);

  const label = isDark ? 'Switch to light mode' : 'Switch to dark mode';
  if (iconSun && iconMoon) {
    iconSun.classList.toggle('hidden', !isDark);
    iconMoon.classList.toggle('hidden', isDark);
  }
  if (themeToggle) {
    themeToggle.setAttribute('aria-label', label);
    themeToggle.setAttribute('aria-pressed', String(isDark));
  }
  if (mobileIconSun && mobileIconMoon) {
    mobileIconSun.classList.toggle('hidden', !isDark);
    mobileIconMoon.classList.toggle('hidden', isDark);
  }
  if (mobileThemeLabel) {
    mobileThemeLabel.textContent = isDark ? 'Light' : 'Dark';
  }
  if (mobileThemeToggle) {
    mobileThemeToggle.setAttribute('aria-label', label);
    mobileThemeToggle.setAttribute('aria-pressed', String(isDark));
  }
}

function toggleTheme() {
  const next = htmlEl.classList.contains('dark') ? 'light' : 'dark';
  applyTheme(next);
  localStorage.setItem('theme', next);
}

// Start in light mode unless the user has explicitly selected a theme.
const savedTheme = localStorage.getItem('theme');
applyTheme(savedTheme === 'dark' ? 'dark' : 'light');

// Toggle on button click (top bar & mobile sheet)
themeToggle?.addEventListener('click', toggleTheme);
mobileThemeToggle?.addEventListener('click', toggleTheme);

/* Hero orbit steps */
const orbitVisual = document.querySelector('.hero-visual');
const orbitCards = orbitVisual ? [...orbitVisual.querySelectorAll('[data-orbit]')] : [];
const orbitConnections = orbitVisual ? [...orbitVisual.querySelectorAll('[data-connection]')] : [];
const orbitDetailTitle = orbitVisual?.querySelector('.orbit-detail-title');
const orbitDetailText = orbitVisual?.querySelector('.orbit-detail-text');
const orbitSteps = {
  analyze: {
    title: 'Start with the signal.',
    text: 'I clean, process, and query raw datasets using SQL and Python to extract hidden patterns.'
  },
  visualize: {
    title: 'Make the insight clear.',
    text: 'I transform complex metrics into intuitive, interactive dashboards using Power BI and Tableau.'
  },
  deliver: {
    title: 'Connect insight to impact.',
    text: 'I translate analytical findings into clear insights to drive strategic business decisions.'
  },
  explore: {
    title: 'Ask better questions.',
    text: 'I approach every problem with business curiosity, defining clear questions before diving into data.'
  }
};

function updateOrbitConnections() {
  if (!orbitVisual) return;

  const visualRect = orbitVisual.getBoundingClientRect();
  const centerRect = orbitVisual.querySelector('.orbit-center').getBoundingClientRect();
  const center = {
    x: centerRect.left - visualRect.left + centerRect.width / 2,
    y: centerRect.top - visualRect.top + centerRect.height / 2
  };
  const radius = centerRect.width / 2;

  orbitConnections.forEach(path => {
    const card = orbitCards.find(item => item.dataset.orbit === path.dataset.connection);
    if (!card) return;

    const cardRect = card.getBoundingClientRect();
    const marker = getComputedStyle(card, '::after');
    const markerSize = parseFloat(marker.width);
    const markerLeft = marker.left === 'auto'
      ? cardRect.width - parseFloat(marker.right) - markerSize
      : parseFloat(marker.left);
    const markerTop = marker.top === 'auto'
      ? cardRect.height - parseFloat(marker.bottom) - markerSize
      : parseFloat(marker.top);
    const scaleX = cardRect.width / card.offsetWidth;
    const scaleY = cardRect.height / card.offsetHeight;
    const target = {
      x: cardRect.left - visualRect.left + (markerLeft + markerSize / 2) * scaleX,
      y: cardRect.top - visualRect.top + (markerTop + markerSize / 2) * scaleY
    };
    const direction = {
      x: target.x - center.x,
      y: target.y - center.y
    };
    const distance = Math.hypot(direction.x, direction.y);
    const start = {
      x: center.x + direction.x / distance * (radius + 2),
      y: center.y + direction.y / distance * (radius + 2)
    };

    path.setAttribute('pathLength', '1');
    path.setAttribute('d', `M ${start.x} ${start.y} L ${target.x} ${target.y}`);
  });
}

if (orbitVisual) {
  const orbitResizeObserver = new ResizeObserver(updateOrbitConnections);
  orbitResizeObserver.observe(orbitVisual);
  orbitCards.forEach(card => orbitResizeObserver.observe(card));
  window.addEventListener('resize', updateOrbitConnections, { passive: true });
  updateOrbitConnections();
}

function setActiveOrbitStep(step) {
  if (!orbitVisual || !orbitSteps[step]) return;

  orbitVisual.classList.add('has-active-orbit');
  orbitConnections.forEach(path => {
    path.classList.remove('is-active');
    if (path.dataset.connection === step) {
      path.classList.add('is-active');
    }
  });
  orbitCards.forEach(card => {
    const isActive = card.dataset.orbit === step;
    card.classList.toggle('is-active', isActive);
    card.setAttribute('aria-pressed', String(isActive));
  });
  orbitVisual.querySelector('.orbit-inner').classList.add('is-active');
  orbitDetailTitle.textContent = orbitSteps[step].title;
  orbitDetailText.textContent = orbitSteps[step].text;
  updateOrbitConnections();
}

function clearActiveOrbitStep() {
  if (!orbitVisual) return;

  orbitVisual.classList.remove('has-active-orbit');
  orbitConnections.forEach(path => path.classList.remove('is-active'));
  orbitCards.forEach(card => {
    card.classList.remove('is-active');
    card.setAttribute('aria-pressed', 'false');
  });
  orbitVisual.querySelector('.orbit-inner').classList.remove('is-active');
  orbitDetailTitle.textContent = 'Curiosity, backed by data.';
  orbitDetailText.textContent = 'Hover over a step to see how I turn questions into useful insights.';
}

orbitCards.forEach(card => {
  card.addEventListener('pointerenter', () => setActiveOrbitStep(card.dataset.orbit));
  card.addEventListener('pointerleave', () => {
    if (!card.matches(':focus')) clearActiveOrbitStep();
  });
  card.addEventListener('focus', () => setActiveOrbitStep(card.dataset.orbit));
  card.addEventListener('blur', () => {
    if (!card.matches(':hover')) clearActiveOrbitStep();
  });
  card.addEventListener('click', () => {
    if (card.matches(':focus')) setActiveOrbitStep(card.dataset.orbit);
  });
});


/* Mobile bottom tab bar and More sheet */
const moreNavBtn        = document.getElementById('moreNavBtn');
const mobileMoreSheet   = document.getElementById('mobileMoreSheet');
const moreSheetBackdrop = document.getElementById('moreSheetBackdrop');
const moreSheetClose    = document.getElementById('moreSheetClose');
const moreSheetLinks    = mobileMoreSheet ? [...mobileMoreSheet.querySelectorAll('.more-sheet-link')] : [];
const bottomTabLinks    = [...document.querySelectorAll('#mobileBottomNav .bottom-tab[data-section]')];
const moreSheetSections = new Set(['education', 'organization', 'certifications']);
const desktopMq         = window.matchMedia('(min-width: 1024px)');

function getMoreSheetFocusable() {
  if (!mobileMoreSheet) return [];
  return [...mobileMoreSheet.querySelectorAll('a[href], button:not(:disabled)')];
}

function openMoreSheet() {
  if (!mobileMoreSheet || !moreNavBtn) return;
  mobileMoreSheet.classList.add('is-open');
  mobileMoreSheet.setAttribute('aria-hidden', 'false');
  moreNavBtn.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
  window.lenisInstance?.stop();
  moreSheetClose?.focus();
}

function closeMoreSheet({ restoreFocus = true } = {}) {
  if (!mobileMoreSheet || !mobileMoreSheet.classList.contains('is-open')) return;
  mobileMoreSheet.classList.remove('is-open');
  mobileMoreSheet.setAttribute('aria-hidden', 'true');
  moreNavBtn?.setAttribute('aria-expanded', 'false');

  const modalEl = document.getElementById('projectModal');
  if (!modalEl || !modalEl.classList.contains('active')) {
    document.body.style.overflow = '';
    window.lenisInstance?.start();
  }
  if (restoreFocus) moreNavBtn?.focus();
}

moreNavBtn?.addEventListener('click', () => {
  if (mobileMoreSheet?.classList.contains('is-open')) {
    closeMoreSheet();
  } else {
    openMoreSheet();
  }
});

moreSheetClose?.addEventListener('click', () => closeMoreSheet());
moreSheetBackdrop?.addEventListener('click', () => closeMoreSheet());

moreSheetLinks.forEach(link => {
  link.addEventListener('click', () => closeMoreSheet({ restoreFocus: false }));
});

document.addEventListener('keydown', e => {
  if (!mobileMoreSheet || !mobileMoreSheet.classList.contains('is-open')) return;

  if (e.key === 'Escape') {
    e.preventDefault();
    closeMoreSheet();
    return;
  }

  if (e.key === 'Tab') {
    const focusables = getMoreSheetFocusable();
    if (!focusables.length) return;
    const first = focusables[0];
    const last  = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
});

desktopMq.addEventListener?.('change', e => {
  if (e.matches) closeMoreSheet({ restoreFocus: false });
  updateNavIndicator();
});


/* Navbar scroll shadow, sliding pill, and active tab sync */
const navbar       = document.getElementById('navbar');
const navIndicator = document.getElementById('navIndicator');
const navLinks     = [...document.querySelectorAll('.nav-link')];
const navSections  = ['about', 'education', 'organization', 'projects', 'certifications', 'skills', 'contact'];

function updateNavIndicator() {
  if (!navIndicator || !desktopMq.matches) {
    if (navIndicator) navIndicator.style.opacity = '0';
    return;
  }

  const activeLink = navLinks.find(link => link.classList.contains('active'));
  if (!activeLink) {
    navIndicator.style.opacity = '0';
    return;
  }

  navIndicator.style.width = `${activeLink.offsetWidth}px`;
  navIndicator.style.transform = `translateX(${activeLink.offsetLeft}px)`;
  navIndicator.style.opacity = '1';
}

function getCurrentSectionId() {
  const scrollBottom = window.scrollY + window.innerHeight;
  const docHeight    = document.documentElement.scrollHeight;
  if (window.scrollY > 80 && scrollBottom >= docHeight - 24) {
    return 'contact';
  }

  let current = '';
  navSections.forEach(id => {
    const section = document.getElementById(id);
    if (!section) return;
    const rect = section.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.45 && rect.bottom >= 0) {
      current = id;
    }
  });
  return current;
}

function highlightNavLink() {
  const current = getCurrentSectionId();

  navLinks.forEach(link => {
    const isActive = link.dataset.section === current;
    link.classList.toggle('active', isActive);
    if (isActive) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  });

  bottomTabLinks.forEach(tab => {
    const isActive = tab.dataset.section === current;
    tab.classList.toggle('is-active', isActive);
    if (isActive) {
      tab.setAttribute('aria-current', 'location');
    } else {
      tab.removeAttribute('aria-current');
    }
  });

  if (moreNavBtn) {
    const inMore = moreSheetSections.has(current);
    moreNavBtn.classList.toggle('is-active', inMore);
    if (inMore) {
      moreNavBtn.setAttribute('aria-current', 'true');
    } else {
      moreNavBtn.removeAttribute('aria-current');
    }
  }

  moreSheetLinks.forEach(link => {
    const sectionId = link.dataset.section;
    const isActive = sectionId === 'hero' ? current === '' : sectionId === current;
    link.classList.toggle('is-active', isActive);
    if (isActive) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  });

  updateNavIndicator();
}

window.addEventListener('scroll', () => {
  navbar?.classList.toggle('scrolled', window.scrollY > 10);
  highlightNavLink();
}, { passive: true });

window.addEventListener('resize', updateNavIndicator, { passive: true });
document.fonts?.ready?.then(updateNavIndicator);
highlightNavLink();


/* Scroll-triggered fade-in animations */
const fadeEls = document.querySelectorAll('.fade-in');

if ('IntersectionObserver' in window) {
  const fadeObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          fadeObserver.unobserve(entry.target); // animate only once
        }
      });
    },
    { threshold: 0.12 }
  );
  fadeEls.forEach(el => fadeObserver.observe(el));
} else {
  // Fallback for browsers without IntersectionObserver
  fadeEls.forEach(el => el.classList.add('visible'));
}


/* Project modal pop-up */
const projectModal   = document.getElementById('projectModal');
const modalClose     = document.getElementById('modalClose');
const modalGallery   = document.getElementById('modalGallery');
const modalTitle     = document.getElementById('modalTitle');
const modalSubtitle  = document.getElementById('modalSubtitle');
const modalCaseStudy = document.getElementById('modalCaseStudy');
const modalLinkWrap  = document.getElementById('modalLinkWrap');
const modalLink      = document.getElementById('modalLink');
const modalLinkText  = document.getElementById('modalLinkText');
const modalRepoLink  = document.getElementById('modalRepoLink');
const projectDisplayOrder = [7, 8, 10, 9, 3, 6, 4, 5, 2, 1];
const projectGrid = document.querySelector('.projects-grid');

if (projectGrid) {
  const orderByProjectId = new Map(
    projectDisplayOrder.map((projectId, index) => [String(projectId), index])
  );
  Array.from(projectGrid.querySelectorAll('.project-card'))
    .sort((a, b) =>
      (orderByProjectId.get(a.dataset.project) ?? Infinity) -
      (orderByProjectId.get(b.dataset.project) ?? Infinity)
    )
    .forEach(card => projectGrid.appendChild(card));
}

const projectCards   = document.querySelectorAll('.project-card');

/**
 * Data for each project modal.
 * key  = value of data-project attribute on the card
 * images = array of { src, alt } for the gallery
 */
const projectData = {
  1: {
    title: 'Retail Sales & Profit Analysis: Project Gallery',
    caseStudy: {
      problem: 'Identify which products and store locations drove profit and where margins lagged.',
      approach: 'Compared product and store-level profitability metrics in Google Sheets.',
      outcome: 'Delivered recommendations to adjust the product mix and strengthen profit margins.'
    },
    images: [
      { src: 'Gambar/Projects Section/Project 1/Retail Sales & Profit Analysis - Project 1/Thumbnail Card/1.png', alt: 'Retail Sales & Profit Analysis, Slide 1' },
      { src: 'Gambar/Projects Section/Project 1/Retail Sales & Profit Analysis - Project 1/Thumbnail Card/2.png', alt: 'Retail Sales & Profit Analysis, Slide 2' },
      { src: 'Gambar/Projects Section/Project 1/Retail Sales & Profit Analysis - Project 1/Thumbnail Card/3.png', alt: 'Retail Sales & Profit Analysis, Slide 3' },
      { src: 'Gambar/Projects Section/Project 1/Retail Sales & Profit Analysis - Project 1/Thumbnail Card/4.png', alt: 'Retail Sales & Profit Analysis, Slide 4' },
      { src: 'Gambar/Projects Section/Project 1/Retail Sales & Profit Analysis - Project 1/Thumbnail Card/5.png', alt: 'Retail Sales & Profit Analysis, Slide 5' },
      { src: 'Gambar/Projects Section/Project 1/Retail Sales & Profit Analysis - Project 1/Thumbnail Card/6.png', alt: 'Retail Sales & Profit Analysis, Slide 6' },
      { src: 'Gambar/Projects Section/Project 1/Retail Sales & Profit Analysis - Project 1/Thumbnail Card/7.png', alt: 'Retail Sales & Profit Analysis, Slide 7' },
      { src: 'Gambar/Projects Section/Project 1/Retail Sales & Profit Analysis - Project 1/Thumbnail Card/8.png', alt: 'Retail Sales & Profit Analysis, Slide 8' },
    ]
  },
  2: {
    title: 'E-Commerce Customer Churn Analysis: Project Gallery',
    caseStudy: {
      problem: 'Understand why e-commerce customers stopped buying and which segments churned most.',
      approach: 'Cleaned data in Excel, queried churn segments in MySQL, and built a Power BI report.',
      outcome: 'Highlighted key retention drivers and behavioral trends to guide retention actions.'
    },
    images: [
      { src: 'Gambar/Projects Section/Project 2/E-Commerce Customer Churn Analysis - Project 2/Blue and Grey Modern Data Analyst Presentation.png', alt: 'E-Commerce Customer Churn Analysis, Cover' },
      { src: 'Gambar/Projects Section/Project 2/E-Commerce Customer Churn Analysis - Project 2/2.png', alt: 'E-Commerce Customer Churn Analysis, Slide 2' },
      { src: 'Gambar/Projects Section/Project 2/E-Commerce Customer Churn Analysis - Project 2/3.png', alt: 'E-Commerce Customer Churn Analysis, Slide 3' },
      { src: 'Gambar/Projects Section/Project 2/E-Commerce Customer Churn Analysis - Project 2/4.png', alt: 'E-Commerce Customer Churn Analysis, Slide 4' },
    ]
  },
  3: {
    title: 'Netflix Movies & TV Shows Content Analysis: Project Gallery',
    url: 'https://mikhailjonathan24.github.io/netflix-executive-dashboard/',
    repoUrl: 'https://github.com/mikhailjonathan24/netflix-executive-dashboard',
    caseStudy: {
      problem: 'Map how Netflix content evolved across genres, release years, and regions.',
      approach: 'Processed catalog data with Python in VS Code and published an interactive web dashboard.',
      outcome: 'Presented release-year, genre, and regional distribution patterns in one view.'
    },
    images: [
      { src: 'Gambar/Projects Section/Project 3/Netflix Movies & TV Shows Content Analysis/Netflix Executive Dashboard.png', alt: 'Netflix Executive Dashboard' },
    ]
  },
  4: {
    title: 'Global AI Adoption & Workforce Impact Analysis (2020 to 2026): Project Gallery',
    caseStudy: {
      problem: 'Assess how global AI adoption related to workforce shifts between 2020 and 2026.',
      approach: 'Queried datasets in BigQuery, analyzed trends in R and RStudio, and visualized in Tableau.',
      outcome: 'Surfaced industry shifts, job displacement patterns, and productivity trends by region.'
    },
    images: [
      { src: 'Gambar/Projects Section/Project 4/Global AI Adoption & Workforce Impact Analysis (2020–2026)/1.png', alt: 'Global AI Adoption, Slide 1' },
      { src: 'Gambar/Projects Section/Project 4/Global AI Adoption & Workforce Impact Analysis (2020–2026)/2.png', alt: 'Global AI Adoption, Slide 2' },
      { src: 'Gambar/Projects Section/Project 4/Global AI Adoption & Workforce Impact Analysis (2020–2026)/3.png', alt: 'Global AI Adoption, Slide 3' },
      { src: 'Gambar/Projects Section/Project 4/Global AI Adoption & Workforce Impact Analysis (2020–2026)/4.png', alt: 'Global AI Adoption, Slide 4' },
      { src: 'Gambar/Projects Section/Project 4/Global AI Adoption & Workforce Impact Analysis (2020–2026)/5.png', alt: 'Global AI Adoption, Slide 5' },
      { src: 'Gambar/Projects Section/Project 4/Global AI Adoption & Workforce Impact Analysis (2020–2026)/6.png', alt: 'Global AI Adoption, Slide 6' },
      { src: 'Gambar/Projects Section/Project 4/Global AI Adoption & Workforce Impact Analysis (2020–2026)/7.png', alt: 'Global AI Adoption, Slide 7' },
      { src: 'Gambar/Projects Section/Project 4/Global AI Adoption & Workforce Impact Analysis (2020–2026)/8.png', alt: 'Global AI Adoption, Slide 8' },
      { src: 'Gambar/Projects Section/Project 4/Global AI Adoption & Workforce Impact Analysis (2020–2026)/9.png', alt: 'Global AI Adoption, Slide 9' },
    ]
  },
  5: {
    title: 'Retail Sales & Customer Intelligence Dashboard: Project Gallery',
    url: 'https://datastudio.google.com/reporting/ddc4b016-cc34-4267-8470-75003b88c5e4',
    caseStudy: {
      problem: 'Track multi-category retail revenue and understand buyer age demographics.',
      approach: 'Prepared transaction data in Google Sheets and connected it to Looker Studio.',
      outcome: 'Unified 454K+ total revenue, sales volume, age-group splits, and monthly trends.'
    },
    images: [
      { src: 'Gambar/Projects Section/Project 5/Retail Sales & Customer Intelligence Dashboard/1.png', alt: 'Retail Sales & Customer Intelligence Dashboard' },
    ]
  },
  6: {
    title: 'Supply Chain & Inventory Analytics: Project Gallery',
    url: 'https://mikhailjonathan24.github.io/supply-chain-analytics/',
    repoUrl: 'https://github.com/mikhailjonathan24/supply-chain-analytics',
    caseStudy: {
      problem: 'Give decision-makers visibility into stockout risk and logistics cost drivers.',
      approach: 'Built Python ETL scripts and a single-screen dashboard with Tailwind and Chart.js.',
      outcome: 'Enabled real-time filtering across proxy metrics, stockouts, and logistics costs.'
    },
    images: [
      { src: 'Gambar/Projects Section/Project 6/Supply Chain & Inventory Analytics/1.png', alt: 'Supply Chain & Inventory Analytics' },
    ]
  },
  7: {
    title: 'Spotify Audio Trends & Popularity Dashboard: Project Gallery',
    url: 'https://mikhailjonathan24.github.io/spotify-data-analysis/',
    repoUrl: 'https://github.com/mikhailjonathan24/spotify-data-analysis',
    caseStudy: {
      problem: 'Explore how audio features and track popularity shifted across decades.',
      approach: 'Cleaned 580,000+ Spotify track records in Python into structured JSON models.',
      outcome: 'Delivered an interactive dashboard covering decade trends and metric correlations.'
    },
    images: [
      { src: 'Gambar/Projects Section/Project 7/Spotify Songs Analysis/Spotify Dashboard.png', alt: 'Spotify Songs Analysis Dashboard' },
    ]
  },
  8: {
    title: 'FMCG Promotional & Sales Performance Analysis: Project Gallery',
    url: 'https://datastudio.google.com/reporting/0669910b-c4e5-4b9d-ba4d-e76643d5e0d9',
    caseStudy: {
      problem: 'Evaluate whether a flat 15% discount lifted order volume and Average Order Value.',
      approach: 'Analyzed 20,000+ FMCG orders in Looker Studio across status, city, and shipping fees.',
      outcome: 'Recommended shifting from a flat 15% discount to a tiered discount model.'
    },
    images: [
      { src: 'Gambar/Projects Section/Project 8/FMCG Promotional & Sales Performance Analysis/Dashboard Penjualan FMCG 2025.png', alt: 'FMCG Promotional & Sales Performance Dashboard for 2025' },
    ]
  },
  9: {
    title: 'Retail Sales & Target KPI Tracking Dashboard: Project Gallery',
    document: 'Gambar/Projects Section/Project 9/Retail Sales & Target KPI Tracking Dashboard/Retail Sales KPI Dashboard_Mikhail Jonathan.pdf',
    linkLabel: 'Open Project PDF',
    caseStudy: {
      problem: 'Track monthly retail sales against revenue targets across channels and categories.',
      approach: 'Built an executive Power BI report with channel, category, and month slicers.',
      outcome: 'Monitored Achievement %, transaction success rates, ratings, and product contributions.'
    },
    images: []
  },
  10: {
    title: 'KarirNex Mart Sales & Profitability Performance: Project Gallery',
    document: 'Gambar/Projects Section/Project 10/KarirNex Mart Sales & Profitability Performance/KarirNex Mart - 2025 Sales Performance.pdf',
    linkLabel: 'Open Project PDF',
    caseStudy: {
      problem: 'Identify high-margin products alongside regional sales performance.',
      approach: 'Built an interactive Tableau dashboard tracking Revenue, Profit, and Profit Ratio.',
      outcome: 'Mapped Revenue vs. Profit Ratio quadrants across products, cities, and monthly trends.'
    },
    images: []
  }
};

function populatePreviewModal({ title, subtitle, caseStudy, images = [], document: docPath, url, repoUrl, linkLabel }) {
  modalTitle.textContent = title;
  if (modalSubtitle) {
    modalSubtitle.textContent = subtitle || 'Scroll through the project screenshots and documentation below.';
  }

  if (modalCaseStudy) {
    modalCaseStudy.textContent = '';
    if (caseStudy) {
      const items = [
        ['Problem', caseStudy.problem],
        ['Approach', caseStudy.approach],
        ['Findings', caseStudy.outcome]
      ].filter(([, text]) => Boolean(text));
      items.forEach(([label, text]) => {
        const block = document.createElement('div');
        block.className = 'modal-case-item';
        const heading = document.createElement('span');
        heading.className = 'modal-case-label';
        heading.textContent = label;
        const body = document.createElement('p');
        body.className = 'modal-case-text';
        body.textContent = text;
        block.appendChild(heading);
        block.appendChild(body);
        modalCaseStudy.appendChild(block);
      });
      modalCaseStudy.classList.remove('hidden');
    } else {
      modalCaseStudy.classList.add('hidden');
    }
  }

  modalGallery.textContent = '';
  images.forEach(img => {
    const el = document.createElement('img');
    el.src = img.src;
    el.alt = img.alt;
    el.className = 'w-full rounded-xl border border-[#D8E2EA] dark:border-[#2A4357] shadow object-contain bg-[#F5F7FA] dark:bg-[#182C3C]/50';
    modalGallery.appendChild(el);
  });
  if (docPath) {
    const frame = document.createElement('iframe');
    frame.src = `${docPath}#toolbar=1&navpanes=0&view=FitH`;
    frame.title = title;
    frame.loading = 'lazy';
    frame.className = 'h-[70vh] min-h-[24rem] w-full rounded-xl border border-[#D8E2EA] bg-white dark:border-[#2A4357]';
    modalGallery.appendChild(frame);
  }

  const link = url || docPath;
  if (link) {
    modalLink.href = link;
    modalLink.hidden = false;
    modalLink.classList.remove('hidden');
    modalLinkText.textContent = linkLabel || 'Open Live Dashboard';
  } else {
    modalLink.hidden = true;
    modalLink.classList.add('hidden');
  }
  if (modalRepoLink) {
    if (repoUrl) {
      modalRepoLink.href = repoUrl;
      modalRepoLink.hidden = false;
      modalRepoLink.classList.remove('hidden');
    } else {
      modalRepoLink.hidden = true;
      modalRepoLink.classList.add('hidden');
    }
  }
  modalLinkWrap.classList.toggle('hidden', !link && !repoUrl);
}

/** Populate the modal gallery for the given project id */
function loadModalContent(projectId) {
  const data = projectData[projectId];
  if (!data) return;

  populatePreviewModal({
    title: data.title,
    subtitle: data.caseStudy ? 'Case study summary, screenshots, and project links.' : 'Scroll through the project screenshots and documentation below.',
    caseStudy: data.caseStudy,
    images: data.images,
    document: data.document,
    url: data.url,
    repoUrl: data.repoUrl,
    linkLabel: data.linkLabel
  });
}

let lastFocusedBeforeModal = null;

function getModalFocusable() {
  return [...projectModal.querySelectorAll('a[href]:not([hidden]), button:not(:disabled), iframe, [tabindex]:not([tabindex="-1"])')]
    .filter(el => el.offsetParent !== null);
}

function showPreviewModal() {
  lastFocusedBeforeModal = document.activeElement;
  projectModal.classList.add('active');
  projectModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  window.lenisInstance?.stop();
  modalClose.focus();
}

function openModal(projectId) {
  if (!projectData[projectId]) return;
  loadModalContent(projectId);
  showPreviewModal();
}

function closeModal() {
  projectModal.classList.remove('active');
  projectModal.setAttribute('aria-hidden', 'true');
  const sheetEl = document.getElementById('mobileMoreSheet');
  if (!sheetEl || !sheetEl.classList.contains('is-open')) {
    document.body.style.overflow = '';
    window.lenisInstance?.start();
  }
  if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
    lastFocusedBeforeModal.focus();
    lastFocusedBeforeModal = null;
  }
}

projectCards.forEach(card => {
  card.addEventListener('click', () => openModal(card.dataset.project));
  card.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openModal(card.dataset.project);
    }
  });
});

modalClose.addEventListener('click', closeModal);

projectModal.addEventListener('click', e => {
  if (e.target === projectModal) closeModal();
});

document.addEventListener('keydown', e => {
  if (!projectModal.classList.contains('active')) return;
  if (e.key === 'Escape') {
    closeModal();
    return;
  }
  if (e.key === 'Tab') {
    const focusables = getModalFocusable();
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
});

/* Certifications */
const certificationsData = [
  {
    id: 'karirnex-dv',
    title: 'Exclusive Bootcamp Data Visualization: Power BI, Tableau, and Google Looker Studio',
    issuer: 'KarirNex',
    date: 'Oct 2026',
    highlight: 'Expert · 12 JP',
    credentialId: '307/B-1/39PTG1/KRX/XI/2026',
    description: 'Completed a 12-hour intensive bootcamp with a mini project and achieved the Expert predicate across Power BI, Tableau, and Google Looker Studio.',
    file: 'Certifications/Karirnex/Mikhail_Jonathan_Maxdrian_Paendong-exclusive-bootcamp-data-visualization-power-bi-tableu-and-google-looker-studio.pdf',
    fileType: 'pdf',
    featured: true
  },
  {
    id: 'hacktiv8-ai-agent',
    title: 'Data - AI Agent for Data Analysis',
    issuer: 'Hacktiv8 x IBM SkillsBuild',
    date: 'Oct 2026',
    highlight: '9 Hours · Final Project',
    credentialId: '14235/H8/CSR/ISUE/V/2026',
    description: 'Completed the 9-hour IBM SkillsBuild University Education program hosted by Hacktiv8 Indonesia and delivered a final project on AI-assisted data analysis.',
    file: 'Certifications/Hacktiv8 x IBM SkillsBuild/Data - AI Agent for Data Analysis_Mikhail Jonathan Maxdrian Paendong.pdf',
    fileType: 'pdf',
    featured: true
  },
  {
    id: 'oracle-sql',
    title: 'Database Programming with SQL',
    issuer: 'Oracle Academy',
    date: 'Jul 2026',
    highlight: 'Award of Completion',
    description: 'Completed all Oracle Academy coursework covering relational querying, joins, aggregations, subqueries, and SQL database programming.',
    file: 'Certifications/Oracle Academy/MIKHAIL JONATHAN MAXDRIAN PAENDONG_DATABASE PROGRAMING SQL.pdf',
    fileType: 'pdf',
    featured: true
  },
  {
    id: 'oracle-design',
    title: 'Database Design',
    issuer: 'Oracle Academy',
    date: 'Jul 2026',
    highlight: 'Award of Completion',
    description: 'Completed Oracle Academy coursework in entity-relationship modeling, normalization, schema architecture, and relational database design.',
    file: 'Certifications/Oracle Academy/MIKHAIL JONATHAN MAXDRIAN PAENDONG_DATABASE DESIGN ENGLISH.pdf',
    fileType: 'pdf',
    featured: true
  },
  {
    id: 'dqlab-sql-python',
    title: 'Study Case Bootcamp Data Analyst with SQL & Python',
    issuer: 'DQLab',
    date: 'Nov 2026',
    credentialId: '#DQLABMB14SPDFVWOO',
    description: 'Applied SQL querying and Python data manipulation in hands-on analytical case studies as part of the DQLab Study Case Bootcamp.',
    file: 'Certifications/DQLab/Study Case Bootcamp Data Analyst with SQL & Python_Mikhail Jonathan Maxdrian Paendong.pdf',
    fileType: 'pdf',
    featured: true
  },
  {
    id: 'ibm-getting-started',
    title: 'Getting Started with Data',
    issuer: 'IBM SkillsBuild',
    date: 'Oct 2026',
    highlight: 'Credly Verified',
    description: 'Earned the Credly-verified IBM SkillsBuild credential covering core data concepts, lifecycle workflows, and foundational analytical thinking.',
    file: 'Certifications/Hacktiv8 x IBM SkillsBuild/IBMDesign20261020-21-mtdg7w.pdf',
    fileType: 'pdf',
    verifyUrl: 'https://www.credly.com/badges/91e3b9ee-2d26-46c0-bc7e-feecddd2aeec',
    featured: true
  },
  {
    id: 'dqlab-excel',
    title: 'Study Case Bootcamp Data Analyst with Excel',
    issuer: 'DQLab',
    date: 'Nov 2026',
    credentialId: '#DQLABMB14EXCPCDIBM',
    description: 'Solved practical business analysis cases using Microsoft Excel formulas, pivot tables, data cleaning, and summary reporting.',
    file: 'Certifications/DQLab/Study Case Bootcamp Data Analyst with Excel_Mikhail Jonathan Maxdrian Paendong.pdf',
    fileType: 'pdf',
    featured: true
  },
  {
    id: 'myskill-looker',
    title: 'Data Visualization with Looker Data Studio',
    issuer: 'MySkill',
    date: 'Nov 2026',
    credentialId: '352830/DTA/LM/11/2026',
    description: 'Completed the MySkill × Lion Parcel short class focused on building interactive, stakeholder-ready reports in Google Looker Studio.',
    file: 'Certifications/MySkill/Data Visualization with Looker Data Studio - Mikhail Jonathan Maxdrian Paendong.pdf',
    fileType: 'pdf',
    featured: true
  },
  {
    id: 'dqlab-ml-ai',
    title: 'Study Case Bootcamp Machine Learning & AI for Beginner',
    issuer: 'DQLab',
    date: 'Nov 2026',
    credentialId: '#DQLABMB14MAIWLSUFA',
    description: 'Explored introductory machine learning concepts and applied AI workflows through guided DQLab study cases.',
    file: 'Certifications/DQLab/Study Case Bootcamp Machine learning & AI for Beginner_Mikhail Jonathan Maxdrian Paendong.pdf',
    fileType: 'pdf'
  },
  {
    id: 'dqlab-intro',
    title: 'Mini Bootcamp: Introduction to Data Analytics Batch 14',
    issuer: 'DQLab',
    date: '2026',
    credentialId: '#DQLABMBINTLC14TFQHWV',
    description: 'Participated in DQLab Batch 14 mini bootcamp covering foundational analytics frameworks, metrics, and data-driven storytelling.',
    file: 'Certifications/DQLab/Introduction to Data Analytics_Mikhail Jonathan Maxdrian Paendong.pdf',
    fileType: 'pdf'
  },
  {
    id: 'myskill-excel',
    title: 'Data Visualization with Microsoft Excel',
    issuer: 'MySkill',
    date: 'Nov 2026',
    credentialId: '354423/EXL/LM/11/2026',
    description: 'Completed the MySkill short class on designing clear business charts, visual hierarchies, and structured dashboards in Microsoft Excel.',
    file: 'Certifications/MySkill/Data Visualization with Microsoft Excel - Mikhail Jonathan Maxdrian Paendong.pdf',
    fileType: 'pdf'
  },
  {
    id: 'myskill-ds',
    title: 'Data Science Introduction',
    issuer: 'MySkill',
    date: 'Oct 2026',
    credentialId: '350889/DTA/LM/10/2026',
    description: 'Covered foundational data science workflows, exploratory data analysis, and problem framing in MySkill Short Class.',
    file: 'Certifications/MySkill/Data Science Introduction - Mikhail Jonathan Maxdrian Paendong.pdf',
    fileType: 'pdf'
  },
  {
    id: 'revou-da',
    title: 'Mini Course: Intro to Data Analytics',
    issuer: 'RevoU',
    date: 'Oct 2026',
    credentialId: 'DAMC-121026-01-1-00241',
    description: 'Completed a 1-week certified online course by RevoU covering end-to-end data analytics processes and business problem solving.',
    file: 'Certifications/RevoU/DAMC_672023242@student.uksw.edu_DAMC-121026-01-1-00241.pdf',
    fileType: 'pdf'
  },
  {
    id: 'ibm-granite',
    title: 'Classifying Data Using IBM Granite',
    issuer: 'IBM SkillsBuild',
    date: 'Oct 2026',
    credentialId: 'ALM-COURSE_4058910',
    description: 'Learned automated data classification techniques and prompt-driven categorization workflows using IBM Granite models.',
    file: 'Certifications/Hacktiv8 x IBM SkillsBuild/Completion Certificate _ SkillsBuild_Classifying Data Using IBM Granite.pdf',
    fileType: 'pdf'
  },
  {
    id: 'ibm-ai-agents',
    title: 'Unleashing the Power of AI Agents',
    issuer: 'IBM SkillsBuild',
    date: 'Oct 2026',
    credentialId: 'ALM-COURSE_3825456',
    description: 'Studied AI agent architectures, tool-use patterns, and practical task automation workflows in IBM SkillsBuild.',
    file: 'Certifications/Hacktiv8 x IBM SkillsBuild/Completion Certificate _ SkillsBuild_Unleashing the Power of AI Agents.pdf',
    fileType: 'pdf',
    verifyUrl: 'https://skills.yourlearning.ibm.com/certificate/ALM-COURSE_3825456'
  },
  {
    id: 'ibm-earn-share',
    title: 'Earn it! Accept it! Share it! | IBM SkillsBuild',
    issuer: 'IBM SkillsBuild',
    date: 'Oct 2026',
    credentialId: 'URL-CC7432BB7A8A',
    description: 'Completed the IBM SkillsBuild credentialing module covering how to earn, accept, and share verified digital badges.',
    file: 'Certifications/Hacktiv8 x IBM SkillsBuild/Completion Certificate _ SkillsBuild_Getting Started with Data.pdf',
    fileType: 'pdf'
  },
  {
    id: 'bisa-ds',
    title: 'Data Science',
    issuer: 'BISA AI Academy',
    date: 'Oct 2026',
    credentialId: '2026/250/74903',
    description: 'Completed asynchronous training in Data Science fundamentals, covering analytical workflows and introductory modeling concepts.',
    file: 'Certifications/BISA AI Academy/Data Science_Mikhail Jonathan Maxdrian Paendong.png',
    fileType: 'image'
  },
  {
    id: 'bisa-excel',
    title: 'Basic Excel',
    issuer: 'BISA AI Academy',
    date: 'Oct 2026',
    credentialId: '2026/294/74903',
    description: 'Completed asynchronous training in essential spreadsheet functions, formatting, and tabular data organization using Excel.',
    file: 'Certifications/BISA AI Academy/Basic Excel_Mikhail Jonathan Maxdrian Paendong.png',
    fileType: 'image'
  },
  {
    id: 'bisa-python',
    title: 'Dasar - Dasar Python',
    issuer: 'BISA AI Academy',
    date: 'Oct 2026',
    credentialId: '2026/249/74903',
    description: 'Completed asynchronous training in Python programming fundamentals, covering syntax, data structures, and control flow.',
    file: 'Certifications/BISA AI Academy/Dasar - Dasar Python_Mikhail Jonathan Maxdrian Paendong.png',
    fileType: 'image'
  }
];

const certificationsGrid = document.getElementById('certificationsGrid');
const certToggleWrap     = document.getElementById('certToggleWrap');
const certToggleBtn      = document.getElementById('certToggleBtn');
const certToggleText     = document.getElementById('certToggleText');
const certToggleIcon     = document.getElementById('certToggleIcon');

let showAllCerts = false;

function openCertificationModal(cert) {
  const metaParts = [cert.issuer, cert.date];
  if (cert.highlight) metaParts.push(cert.highlight);
  if (cert.credentialId) metaParts.push(`ID: ${cert.credentialId}`);

  populatePreviewModal({
    title: cert.title,
    subtitle: metaParts.join(' · '),
    images: cert.fileType === 'image' ? [{ src: cert.file, alt: cert.title }] : [],
    document: cert.fileType === 'pdf' ? cert.file : '',
    url: cert.verifyUrl || cert.file,
    linkLabel: cert.verifyUrl ? 'Verify Credential' : 'Open Certificate in New Tab'
  });
  showPreviewModal();
}

function createCertificationCard(cert) {
  const safeTitle = escapeHtml(cert.title);
  const safeIssuer = escapeHtml(cert.issuer);
  const safeDesc = escapeHtml(cert.description);
  const previewSrc = cert.fileType === 'image'
    ? cert.file
    : `Gambar/Previews/cert-${cert.id}.webp`;
  const safePreview = escapeHtml(previewSrc);

  const previewMarkup = `<div class="overflow-hidden rounded-t-2xl bg-[#EBF1F5] dark:bg-[#182C3C]">
         <img src="${safePreview}" alt="${safeTitle}" width="760" height="536" loading="lazy"
           class="w-full h-48 object-cover object-top project-thumb" />
       </div>`;

  const card = document.createElement('article');
  card.className = 'project-card cursor-pointer group';
  card.setAttribute('aria-label', `View ${cert.title} details`);
  card.setAttribute('role', 'button');
  card.setAttribute('tabindex', '0');

  card.innerHTML = `
    ${previewMarkup}
    <div class="p-5 space-y-3">
      <div class="flex items-center gap-2 flex-wrap">
        <span class="tag-badge">${safeIssuer}</span>
      </div>
      <h3 class="font-bold text-lg text-[#16425b] dark:text-[#F1F5F9] group-hover:text-[#2f6690] dark:group-hover:text-[#81c3d7] transition-colors">
        ${safeTitle}
      </h3>
      <p class="text-sm text-[#475569] dark:text-[#A4B2BD] leading-relaxed">
        ${safeDesc}
      </p>
      <span class="card-cta inline-flex items-center gap-1 text-sm font-semibold text-[#16425b] dark:text-[#CBD5E1] group-hover:text-[#2f6690] dark:group-hover:text-[#81c3d7] group-hover:underline mt-1" aria-hidden="true">
        View Details
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
          <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/>
        </svg>
      </span>
    </div>
  `;

  card.addEventListener('click', () => openCertificationModal(cert));
  card.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openCertificationModal(cert);
    }
  });

  return card;
}

function renderCertifications() {
  if (!certificationsGrid) return;

  const visibleList = showAllCerts
    ? certificationsData
    : certificationsData.filter(cert => cert.featured);

  certificationsGrid.textContent = '';
  if (!visibleList.length) {
    const empty = document.createElement('p');
    empty.className = 'col-span-full text-center text-sm text-[#475569] dark:text-[#A4B2BD] py-8';
    empty.textContent = 'No certifications added yet.';
    certificationsGrid.appendChild(empty);
  } else {
    visibleList.forEach(cert => certificationsGrid.appendChild(createCertificationCard(cert)));
  }

  if (certToggleWrap) {
    const shouldShowToggle = certificationsData.length > 8;
    certToggleWrap.classList.toggle('hidden', !shouldShowToggle);
    if (shouldShowToggle && certToggleText && certToggleIcon) {
      certToggleText.textContent = showAllCerts
        ? 'Show Featured Only'
        : `Show All Certifications (${certificationsData.length})`;
      certToggleIcon.classList.toggle('rotate-180', showAllCerts);
    }
  }

  if (typeof window.bindMotionCertCards === 'function') {
    window.bindMotionCertCards();
  }
  if (typeof window.bindSpotlightCards === 'function') {
    window.bindSpotlightCards();
  }
}

if (certificationsGrid) {
  if (certToggleBtn) {
    certToggleBtn.addEventListener('click', () => {
      showAllCerts = !showAllCerts;
      renderCertifications();
      if (window.lenisInstance) {
        window.lenisInstance.resize();
      }
      if (window.ScrollTrigger) {
        window.ScrollTrigger.refresh();
      }
    });
  }

  renderCertifications();
}


/* GSAP and ScrollTrigger word-by-word heading reveals */
function splitHeadingIntoWords(el) {
  if (el.dataset.splitDone === '1') {
    return [...el.querySelectorAll('.word-inner')];
  }
  const words = [];

  function walk(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      const parts = node.nodeValue.split(/(\s+)/);
      const frag = document.createDocumentFragment();
      parts.forEach(part => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          frag.appendChild(document.createTextNode(part));
        } else {
          const mask = document.createElement('span');
          mask.className = 'word-mask';
          const inner = document.createElement('span');
          inner.className = 'word-inner';
          inner.textContent = part;
          mask.appendChild(inner);
          frag.appendChild(mask);
          words.push(inner);
        }
      });
      node.parentNode.replaceChild(frag, node);
    } else if (node.nodeType === Node.ELEMENT_NODE && node.tagName !== 'BR') {
      [...node.childNodes].forEach(walk);
    }
  }

  [...el.childNodes].forEach(walk);
  el.dataset.splitDone = '1';
  return words;
}

function initHeadingWordReveals() {
  if (!window.gsap || !window.ScrollTrigger) return;

  gsap.registerPlugin(ScrollTrigger);

  const mm = gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
      const heroWords = splitHeadingIntoWords(heroTitle);
      gsap.from(heroWords, {
        yPercent: 115,
        opacity: 0,
        duration: 0.72,
        ease: 'power3.out',
        stagger: 0.065,
        delay: 0.1,
        clearProps: 'transform,opacity'
      });
    }

    document.querySelectorAll('.section-title').forEach(heading => {
      const words = splitHeadingIntoWords(heading);
      if (!words.length) return;

      const wrapper = heading.closest('div');
      const label = wrapper ? wrapper.querySelector('.section-label') : null;
      const subtitle = wrapper ? wrapper.querySelector('p') : null;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heading,
          start: 'top 86%',
          once: true
        }
      });

      if (label) {
        tl.from(label, {
          y: 12,
          opacity: 0,
          duration: 0.42,
          ease: 'power2.out',
          clearProps: 'transform,opacity'
        }, 0);
      }

      tl.from(words, {
        yPercent: 115,
        opacity: 0,
        duration: 0.65,
        ease: 'power3.out',
        stagger: 0.07,
        clearProps: 'transform,opacity'
      }, label ? 0.08 : 0);

      if (subtitle) {
        tl.from(subtitle, {
          y: 14,
          opacity: 0,
          duration: 0.48,
          ease: 'power2.out',
          clearProps: 'transform,opacity'
        }, 0.22);
      }
    });

    document.fonts?.ready?.then(() => ScrollTrigger.refresh());
  });
}

initHeadingWordReveals();


/* Motion card entrance and spring hover / press gestures */
function initMotionCards() {
  const M = window.Motion;
  if (!M || typeof M.animate !== 'function' || typeof M.inView !== 'function') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const { animate, inView, hover, press } = M;
  const springCfg = { type: 'spring', stiffness: 420, damping: 28, mass: 0.9 };
  const enterEase = [0.22, 1, 0.36, 1];

  document.documentElement.classList.add('motion-ready');

  function bindInteractiveCard(card, { liftY = -6, hoverScale = 1.015, pressScale = 0.98, childSelector, childScale = 1.06 } = {}) {
    if (card.dataset.motionBound === '1') return;
    card.dataset.motionBound = '1';

    const child = childSelector ? card.querySelector(childSelector) : null;
    let isHovered = false;

    if (typeof hover === 'function') {
      hover(card, () => {
        isHovered = true;
        animate(card, { y: liftY, scale: hoverScale }, springCfg);
        if (child) animate(child, { scale: childScale }, springCfg);
        return () => {
          isHovered = false;
          animate(card, { y: 0, scale: 1 }, springCfg);
          if (child) animate(child, { scale: 1 }, springCfg);
        };
      });
    }

    if (typeof press === 'function') {
      press(card, () => {
        animate(card, { scale: pressScale }, { type: 'spring', stiffness: 520, damping: 30 });
        return () => {
          animate(card, { scale: isHovered ? hoverScale : 1 }, springCfg);
        };
      });
    }
  }

  function revealCard(card, delaySec, fromScale = 0.985) {
    if (card.dataset.motionRevealed === '1') return;
    card.style.opacity = '0';
    card.style.transform = `translateY(22px) scale(${fromScale})`;

    inView(card, () => {
      if (card.dataset.motionRevealed === '1') return;
      card.dataset.motionRevealed = '1';
      animate(
        card,
        { opacity: [0, 1], y: [22, 0], scale: [fromScale, 1] },
        { duration: 0.48, delay: delaySec, ease: enterEase }
      );
    }, { amount: 'some', margin: '0px 0px -20px 0px' });
  }

  // Project cards
  document.querySelectorAll('.projects-grid .project-card').forEach((card, i) => {
    revealCard(card, (i % 4) * 0.055);
    bindInteractiveCard(card, { liftY: -6, hoverScale: 1.012, pressScale: 0.985, childSelector: '.project-thumb', childScale: 1.05 });
  });

  // Certification cards (re-called after Show All / Show Featured toggle)
  window.bindMotionCertCards = () => {
    document.querySelectorAll('#certificationsGrid .project-card').forEach((card, i) => {
      if (card.dataset.motionBound !== '1') {
        revealCard(card, (i % 4) * 0.045);
        bindInteractiveCard(card, { liftY: -6, hoverScale: 1.012, pressScale: 0.985, childSelector: '.project-thumb', childScale: 1.05 });
      }
    });
  };
  window.bindMotionCertCards();

  // Skill cards
  document.querySelectorAll('.skills-group .skill-card').forEach((card, i) => {
    revealCard(card, (i % 6) * 0.045, 0.95);
    bindInteractiveCard(card, { liftY: -5, hoverScale: 1.025, pressScale: 0.965, childSelector: '.skill-logo', childScale: 1.12 });
  });

  // Social cards
  document.querySelectorAll('.social-card').forEach((card, i) => {
    revealCard(card, (i % 5) * 0.055, 0.96);
    bindInteractiveCard(card, { liftY: -6, hoverScale: 1.025, pressScale: 0.96, childSelector: '.social-icon-wrap', childScale: 1.08 });
  });
}

initMotionCards();


/* Lenis smooth scroll synced with GSAP and anchor links */
function initLenis() {
  if (typeof window.Lenis !== 'function') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const lenis = new window.Lenis({
    lerp: 0.1,
    smoothWheel: true,
    syncTouch: false
  });
  window.lenisInstance = lenis;

  if (window.gsap && window.ScrollTrigger) {
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(time => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
  } else {
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }

  // Route in-page anchor navigation through Lenis with pill clearance offset
  document.addEventListener('click', e => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const href = link.getAttribute('href');
    if (!href || href === '#') return;
    const target = document.querySelector(href);
    if (!target) return;

    e.preventDefault();
    lenis.start();
    // Respect section[id] scroll-margin-top directly so offset is not double-applied
    lenis.scrollTo(target, { offset: 0 });
    history.replaceState(null, '', href);
  });

  document.fonts?.ready?.then(() => lenis.resize());
}

initLenis();


/* Projects tool filter */
function initProjectFilters() {
  const filterWrap = document.getElementById('projectFilters');
  const grid = document.querySelector('.projects-grid');
  if (!filterWrap || !grid) return;

  const cards = [...grid.querySelectorAll('.project-card')];
  const toolGroups = [
    { key: 'all', label: 'All', match: () => true },
    { key: 'python', label: 'Python', match: tags => tags.includes('python') },
    { key: 'power-bi', label: 'Power BI', match: tags => tags.includes('power bi') },
    { key: 'tableau', label: 'Tableau', match: tags => tags.includes('tableau') },
    { key: 'looker-studio', label: 'Looker Studio', match: tags => tags.includes('looker studio') },
    { key: 'sheets-excel', label: 'Sheets & Excel', match: tags => tags.includes('sheets') || tags.includes('excel') },
    { key: 'sql-r', label: 'SQL & R', match: tags => tags.includes('mysql') || tags.includes('bigquery') || tags.includes('r') }
  ];

  const cardMeta = cards.map(card => ({
    card,
    tags: [...card.querySelectorAll('.tag-badge')].map(el => el.textContent.trim().toLowerCase())
  }));

  const availableGroups = toolGroups.map(group => ({
    ...group,
    count: cardMeta.filter(item => group.match(item.tags)).length
  })).filter(group => group.key === 'all' || group.count > 0);

  let activeKey = 'all';

  function applyFilter(key) {
    activeKey = key;
    const group = availableGroups.find(g => g.key === key) || availableGroups[0];
    let shownIndex = 0;

    cardMeta.forEach(({ card, tags }) => {
      const visible = group.match(tags);
      card.hidden = !visible;
      if (visible) {
        if (window.Motion && typeof window.Motion.animate === 'function' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          card.dataset.motionRevealed = '1';
          window.Motion.animate(
            card,
            { opacity: [0, 1], y: [14, 0], scale: [0.985, 1] },
            { duration: 0.36, delay: (shownIndex % 4) * 0.04, ease: [0.22, 1, 0.36, 1] }
          );
        } else {
          card.style.opacity = '1';
          card.style.transform = '';
        }
        shownIndex += 1;
      }
    });

    filterWrap.querySelectorAll('.filter-chip').forEach(btn => {
      btn.setAttribute('aria-pressed', String(btn.dataset.filter === key));
    });

    if (window.lenisInstance) window.lenisInstance.resize();
    if (window.ScrollTrigger) window.ScrollTrigger.refresh();
  }

  availableGroups.forEach(group => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'filter-chip';
    btn.dataset.filter = group.key;
    btn.setAttribute('aria-pressed', String(group.key === activeKey));

    const lbl = document.createElement('span');
    lbl.textContent = group.label;
    const cnt = document.createElement('span');
    cnt.className = 'filter-chip-count';
    cnt.textContent = String(group.count);

    btn.appendChild(lbl);
    btn.appendChild(cnt);
    btn.addEventListener('click', () => applyFilter(group.key));
    filterWrap.appendChild(btn);
  });
}

initProjectFilters();

/* Spotlight card cursor-following sheen and border */
function initSpotlightCards() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  function attachSpotlight(card) {
    card.classList.add('spotlight-card');
    if (card.dataset.spotlightBound === '1') return;
    card.dataset.spotlightBound = '1';

    let rafId = 0;
    let lastX = 0;
    let lastY = 0;

    function updateSpot() {
      rafId = 0;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--spot-x', `${lastX - rect.left}px`);
      card.style.setProperty('--spot-y', `${lastY - rect.top}px`);
    }

    card.addEventListener('pointerenter', e => {
      if (e.pointerType !== 'mouse') return;
      lastX = e.clientX;
      lastY = e.clientY;
      updateSpot();
      card.classList.add('is-spotlit');
    });

    card.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      lastX = e.clientX;
      lastY = e.clientY;
      if (!rafId) rafId = requestAnimationFrame(updateSpot);
    });

    card.addEventListener('pointerleave', () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      card.classList.remove('is-spotlit');
    });
  }

  window.bindSpotlightCards = () => {
    document.querySelectorAll('.project-card, .skill-card, .social-card').forEach(attachSpotlight);
  };
  window.bindSpotlightCards();
}

initSpotlightCards();



