    // Structured Resume Skill Data
    const SKILL_DOMAINS = [
      {
        id: 'frontend',
        title: 'Frontend Engineering',
        icon: 'fa-solid fa-code',
        accent: 'violet',
        description: 'Component-driven, responsive user interfaces built for speed and accessibility.',
        skills: ['React', 'TypeScript', 'JavaScript (ES6+)', 'Angular', 'HTML5', 'CSS3', 'SCSS', 'Bootstrap', 'jQuery']
      },
      {
        id: 'backend',
        title: 'Backend & API Architecture',
        icon: 'fa-solid fa-gears',
        accent: 'cyan',
        description: 'Scalable server-side logic, RESTful services, and secure authentication flows.',
        skills: ['Laravel (PHP)', 'REST APIs', 'Node.js', '.NET', 'Role-Based Access Control (RBAC)', 'Authentication']
      },
      {
        id: 'database',
        title: 'Database & SQL',
        icon: 'fa-solid fa-database',
        accent: 'sky',
        description: 'High-reliability relational data modeling, indexing, and query tuning.',
        skills: ['MySQL', 'SQL Query Optimization', 'Relational Schema Design', 'Migrations & Indexing']
      },
      {
        id: 'devops',
        title: 'Cloud & DevOps',
        icon: 'fa-brands fa-aws',
        accent: 'orange',
        description: 'Automated delivery pipelines, cloud hosting, and production release stability.',
        skills: ['AWS', 'Git', 'GitHub', 'CI/CD Release Workflows', 'Production Deployment & Hypercare']
      },
      {
        id: 'tools',
        title: 'State, Payments & Visualization',
        icon: 'fa-solid fa-chart-pie',
        accent: 'purple',
        description: 'Predictable client state, payment gateway integrations, and analytics UIs.',
        skills: ['Redux / Context API', 'NGRX', 'RxJS', 'Payment Gateways', 'Stripe', 'Paytm', 'Razorpay', 'D3.js', 'Vega Charts', 'Kendo UI', 'Agile/Scrum']
      }
    ];

    // Detailed Project Case Study Data
    const PROJECT_DETAILS = {
      medikallink: {
        title: 'MediKallink',
        category: 'Healthcare Operations Platform',
        summary: 'Healthcare platform streamlining medical operations. Engineered the Laravel backend, relational SQL database workflows, and secure multi-role login functionality.',
        tags: ['Laravel', 'PHP', 'MySQL', 'RBAC', 'REST APIs'],
        architecture: [
          'Engineered modular RESTful APIs in Laravel (PHP) to coordinate patient, clinical, and administrative workflows.',
          'Designed normalized MySQL relational schemas and transactional workflows to maintain strict data integrity across medical records.',
          'Implemented secure Role-Based Access Control (RBAC) and multi-role authentication separating doctors, staff, and system administrators.'
        ]
      },
      anymile: {
        title: 'AnyMile',
        category: 'End-to-End B2B Drone Delivery Platform',
        summary: 'End-to-end drone delivery platform for B2B operations. Built real-time order tracking modules using Angular and TypeScript.',
        tags: ['Angular', 'TypeScript', 'Real-Time Tracking', 'REST APIs'],
        architecture: [
          'Developed responsive, strongly typed Angular and TypeScript modules for B2B dispatch and logistics operators.',
          'Built real-time order tracking views providing live telemetry, delivery status transitions, and route visibility.',
          'Integrated asynchronous API polling/streams to ensure low-latency operational updates across active drone shipments.'
        ]
      },
      fairday: {
        title: 'FairDay',
        category: 'Employee Payroll & Workforce Monitoring Tool',
        summary: 'Employee payroll and monitoring tool. Integrated interactive data visualizations and reporting dashboards using D3.js, Vega Charts, and Kendo UI.',
        tags: ['D3.js', 'Vega Charts', 'Kendo UI', 'Analytics Dashboard'],
        architecture: [
          'Built interactive payroll breakdown charts and attendance analytics using D3.js and Vega Charts.',
          'Integrated enterprise Kendo UI data grids with sorting, filtering, and export capabilities for HR and finance teams.',
          'Streamlined complex workforce monitoring metrics into clean, actionable executive reporting views.'
        ]
      }
    };

    const EMAIL = 'msmnr29@gmail.com';
    const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // ---------- Scroll reveal (fade + small rise, runs once per element) ----------
    let revealObserver = null;

    function markRevealed(el) {
      el.classList.add('is-visible');
      // Once the entrance finishes, let the element use its own hover transitions again.
      const delay = parseFloat(el.style.getPropertyValue('--reveal-delay')) || 0;
      setTimeout(() => el.classList.add('reveal-done'), 700 + delay);
    }

    function observeEntranceElements(root = document) {
      const elements = [...root.querySelectorAll('[data-reveal]:not(.is-visible), [data-stagger] > :not(.is-visible)')];
      if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
        elements.forEach(el => el.classList.add('is-visible', 'reveal-done'));
        return;
      }

      document.documentElement.classList.add('reveal-ready');
      if (!revealObserver) {
        revealObserver = new IntersectionObserver((entries, observer) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              markRevealed(entry.target);
              observer.unobserve(entry.target);
            }
          });
        }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
      }

      elements.forEach(el => {
        // Stagger siblings that enter together, capped so nothing waits too long.
        const parent = el.parentElement;
        if (parent && parent.hasAttribute('data-stagger')) {
          const index = [...parent.children].indexOf(el);
          el.style.setProperty('--reveal-delay', `${Math.min(index, 5) * 90}ms`);
        }
        revealObserver.observe(el);
      });
    }

    // ---------- Toasts ----------
    function showToast(message) {
      const container = document.getElementById('toast-container');
      const toast = document.createElement('div');
      toast.className = 'toast';
      const icon = document.createElement('i');
      icon.className = 'fa-solid fa-circle-check text-teal-300';
      const text = document.createElement('span');
      text.textContent = message;
      toast.append(icon, text);
      container.appendChild(toast);
      setTimeout(() => {
        toast.classList.add('is-leaving');
        setTimeout(() => toast.remove(), 260);
      }, 2600);
    }

    async function copyTextToClipboard(text) {
      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(text);
          showToast('Email copied to clipboard');
          return;
        } catch (clipboardError) {
          // Fall through to the legacy approach.
        }
      }

      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        if (!document.execCommand('copy')) throw new Error('Clipboard copy was rejected.');
        showToast('Email copied to clipboard');
      } catch (clipboardError) {
        showToast('Could not copy. Please select the email manually.');
      } finally {
        textarea.remove();
      }
    }

    // ---------- Header, progress bar, nav indicator, back-to-top ----------
    function initScrollUi() {
      const progress = document.getElementById('scroll-progress');
      const header = document.querySelector('.site-header');
      const backToTop = document.getElementById('back-to-top');
      let ticking = false;

      const onScroll = () => {
        const max = document.documentElement.scrollHeight - innerHeight;
        progress.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
        header.classList.toggle('is-scrolled', scrollY > 12);
        backToTop.classList.toggle('is-visible', scrollY > innerHeight * 0.8);
        ticking = false;
      };
      addEventListener('scroll', () => {
        if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
      }, { passive: true });
      onScroll();

      backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
        document.querySelector('.site-header a[href="#hero"]').focus({ preventScroll: true });
      });

      // Sliding active-section pill in the desktop nav
      const nav = document.getElementById('desktop-nav');
      const indicator = document.getElementById('nav-indicator');
      const links = [...nav.querySelectorAll('.nav-link')];
      let activeLink = null;
      const moveIndicator = (link) => {
        activeLink = link;
        links.forEach(l => {
          l.classList.toggle('is-active', l === link);
          if (l === link) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current');
        });
        if (!link) { indicator.style.opacity = '0'; return; }
        indicator.style.opacity = '1';
        indicator.style.width = `${link.offsetWidth}px`;
        indicator.style.transform = `translateX(${link.offsetLeft}px)`;
      };
      addEventListener('resize', () => moveIndicator(activeLink));
      if ('IntersectionObserver' in window) {
        const sectionObserver = new IntersectionObserver(entries => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              moveIndicator(links.find(l => l.getAttribute('href') === `#${entry.target.id}`) || null);
            }
          });
        }, { rootMargin: '-45% 0px -50% 0px' });
        document.querySelectorAll('main > section').forEach(sec => sectionObserver.observe(sec));
      }
    }

    // ---------- Skills ----------
    const ACCENTS = {
      violet: 'bg-teal-500/15 text-teal-600 dark:text-teal-300',
      cyan: 'bg-sky-500/15 text-sky-600 dark:text-sky-300',
      sky: 'bg-indigo-500/15 text-indigo-600 dark:text-indigo-300',
      orange: 'bg-amber-500/15 text-amber-600 dark:text-amber-300',
      purple: 'bg-rose-500/15 text-rose-600 dark:text-rose-300'
    };

    function renderSkills(filter = 'all') {
      const grid = document.getElementById('skills-grid');
      const filtered = filter === 'all' ? SKILL_DOMAINS : SKILL_DOMAINS.filter(d => d.id === filter);

      grid.innerHTML = filtered.map(domain => `
        <div class="card card-hover p-6 flex flex-col justify-between">
          <div>
            <div class="flex items-center gap-3 mb-3">
              <span class="chip-icon !w-10 !h-10 ${ACCENTS[domain.accent]}"><i class="${domain.icon}"></i></span>
              <h3 class="font-display font-bold text-base text-slate-900 dark:text-white">${domain.title}</h3>
            </div>
            <p class="text-xs text-slate-500 dark:text-slate-400 mb-4 leading-relaxed">${domain.description}</p>
          </div>
          <div class="flex flex-wrap gap-2">
            ${domain.skills.map(skill => `<span class="skill-pill">${skill}</span>`).join('')}
          </div>
        </div>
      `).join('');
    }

    document.addEventListener('DOMContentLoaded', () => {
      renderSkills('all');
      observeEntranceElements();
      initScrollUi();

      const yearEl = document.getElementById('year');
      if (yearEl) yearEl.textContent = new Date().getFullYear();

      // Skill filters: quick crossfade between sets
      const filterButtons = document.querySelectorAll('.skill-filter-btn');
      filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
          if (btn.classList.contains('active')) return;
          filterButtons.forEach(b => {
            b.classList.toggle('active', b === btn);
            b.setAttribute('aria-pressed', String(b === btn));
          });
          const grid = document.getElementById('skills-grid');
          grid.classList.add('is-swapping');
          setTimeout(() => {
            renderSkills(btn.dataset.filter);
            // The grid is already on screen, so new cards skip the scroll entrance.
            grid.querySelectorAll(':scope > *').forEach(el => el.classList.add('is-visible', 'reveal-done'));
            grid.classList.remove('is-swapping');
          }, prefersReducedMotion() ? 0 : 200);
        });
      });

      // ---------- Theme toggle (remembers the choice) ----------
      const htmlEl = document.documentElement;
      const themeToggle = document.getElementById('theme-toggle');
      const themeIcon = document.getElementById('theme-icon');

      function syncThemeIcon() {
        const dark = htmlEl.classList.contains('dark');
        themeIcon.className = `fa-solid ${dark ? 'fa-sun' : 'fa-moon'} text-sm`;
        themeToggle.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
      }
      syncThemeIcon();

      themeToggle.addEventListener('click', (event) => {
        const applyTheme = () => {
          htmlEl.classList.toggle('dark');
          try { localStorage.setItem('theme', htmlEl.classList.contains('dark') ? 'dark' : 'light'); } catch (e) {}
          syncThemeIcon();
        };
        if (!document.startViewTransition || prefersReducedMotion()) {
          applyTheme();
          return;
        }
        const rect = themeToggle.getBoundingClientRect();
        const x = event.clientX || rect.left + rect.width / 2;
        const y = event.clientY || rect.top + rect.height / 2;
        const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
        const transition = document.startViewTransition(applyTheme);
        transition.ready.then(() => {
          document.documentElement.animate(
            { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
            { duration: 550, easing: 'cubic-bezier(0.4, 0, 0.2, 1)', pseudoElement: '::view-transition-new(root)' }
          );
        });
      });

      // ---------- Mobile navigation ----------
      const mobileMenuBtn = document.getElementById('mobile-menu-btn');
      const mobileMenu = document.getElementById('mobile-menu');
      function setMobileMenu(open) {
        mobileMenu.classList.toggle('is-open', open);
        mobileMenuBtn.setAttribute('aria-expanded', String(open));
        mobileMenuBtn.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
        mobileMenuBtn.innerHTML = `<i class="fa-solid ${open ? 'fa-xmark' : 'fa-bars'}"></i>`;
      }
      const closeMobileMenu = () => setMobileMenu(false);
      mobileMenuBtn.addEventListener('click', () => {
        setMobileMenu(mobileMenuBtn.getAttribute('aria-expanded') !== 'true');
      });
      document.querySelectorAll('.mobile-nav-link').forEach(link => link.addEventListener('click', closeMobileMenu));
      document.addEventListener('click', (e) => {
        if (mobileMenu.classList.contains('is-open') && !e.target.closest('.site-header')) closeMobileMenu();
      });

      // ---------- Copy email ----------
      document.getElementById('copy-email-hero').addEventListener('click', () => copyTextToClipboard(EMAIL));
      document.getElementById('copy-email-contact').addEventListener('click', () => copyTextToClipboard(EMAIL));

      // ---------- Modals ----------
      let lastFocusedElement = null;

      function openModal(modal, focusSelector) {
        lastFocusedElement = document.activeElement;
        modal.classList.remove('hidden', 'is-closing');
        modal.classList.add('flex');
        void modal.offsetWidth; // restart the transition
        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('modal-open');
        modal.querySelector(focusSelector).focus();
      }

      function closeModal(modal) {
        modal.classList.remove('is-open');
        modal.classList.add('is-closing');
        modal.setAttribute('aria-hidden', 'true');
        const finish = () => {
          if (!modal.classList.contains('is-closing')) return;
          modal.classList.add('hidden');
          modal.classList.remove('flex', 'is-closing');
        };
        if (prefersReducedMotion()) finish(); else setTimeout(finish, 260);
        if (!document.querySelector('[role="dialog"].is-open')) document.body.classList.remove('modal-open');
        if (lastFocusedElement) {
          lastFocusedElement.focus({ preventScroll: true });
          lastFocusedElement = null;
        }
      }

      // Escape closes things; Tab stays inside an open dialog
      document.addEventListener('keydown', (e) => {
        const openDialog = document.querySelector('[role="dialog"].is-open');
        if (e.key === 'Escape') {
          if (openDialog) closeModal(openDialog); else closeMobileMenu();
          return;
        }
        if (e.key === 'Tab' && openDialog) {
          const focusables = [...openDialog.querySelectorAll('button, [href], [tabindex]:not([tabindex="-1"])')]
            .filter(el => !el.disabled && el.offsetParent !== null);
          if (!focusables.length) return;
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
          else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
      });

      // Project case study modal
      const projectModal = document.getElementById('project-modal');
      const modalProjectBody = document.getElementById('modal-project-body');
      const modalProjectBadge = document.getElementById('modal-project-badge');

      document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('click', () => {
          const data = PROJECT_DETAILS[card.dataset.project];
          if (!data) return;

          modalProjectBadge.textContent = data.category;
          modalProjectBody.innerHTML = `
            <div>
              <h3 class="font-display text-2xl font-bold text-slate-900 dark:text-white">${data.title}</h3>
              <p class="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">${data.summary}</p>
            </div>
            <div>
              <h4 class="eyebrow mb-3">Architecture &amp; Highlights</h4>
              <ul class="check-list">
                ${data.architecture.map(item => `<li>${item}</li>`).join('')}
              </ul>
            </div>
            <div>
              <h4 class="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">Technologies Used</h4>
              <div class="flex flex-wrap gap-2">
                ${data.tags.map(tag => `<span class="skill-pill">${tag}</span>`).join('')}
              </div>
            </div>
          `;
          modalProjectBody.scrollTop = 0;
          openModal(projectModal, '#close-project-modal');
        });
      });

      document.getElementById('close-project-modal').addEventListener('click', () => closeModal(projectModal));
      projectModal.addEventListener('click', (e) => { if (e.target === projectModal) closeModal(projectModal); });

      // Resume modal
      const resumeModal = document.getElementById('resume-modal');
      ['open-resume-btn', 'open-resume-btn-2', 'mobile-resume-btn'].forEach(id => {
        const btn = document.getElementById(id);
        if (!btn) return;
        btn.addEventListener('click', () => {
          closeMobileMenu();
          openModal(resumeModal, '#close-resume-modal');
        });
      });
      document.getElementById('close-resume-modal').addEventListener('click', () => closeModal(resumeModal));
      resumeModal.addEventListener('click', (e) => { if (e.target === resumeModal) closeModal(resumeModal); });
      document.getElementById('print-resume-action').addEventListener('click', () => window.print());
    });

