/**
 * Single Responsibility: Top pill bar, Home state, scroll-reveal observers,
 * keyboard arrow routing, and floating "Top" button.
 */
export class PortfolioNavigation {
  constructor({ pillContainer, headerEl, toTopBtn, sections, onSectionChange }) {
    this.pillContainer = pillContainer;
    this.headerEl = headerEl;
    this.toTopBtn = toTopBtn;
    this.sections = sections;
    this.onSectionChange = onSectionChange || (() => {});
    this.activeSectionId = null;

    this._buildPills();
    this._bindObservers();
    this._bindKeyboardAndTop();
  }

  setActivePill(navKey) {
    this.pillContainer.querySelectorAll('button').forEach((btn) => {
      const isMatch = btn.dataset.navKey === String(navKey);
      btn.classList.toggle('active', isMatch);
      if (isMatch) {
        btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    });
  }

  _buildPills() {
    const homeBtn = document.createElement('button');
    homeBtn.textContent = 'Home';
    homeBtn.dataset.navKey = 'home';
    homeBtn.classList.add('active');
    homeBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      this.setActivePill('home');
    });
    this.pillContainer.appendChild(homeBtn);

    this.sections.forEach((sec) => {
      const btn = document.createElement('button');
      btn.textContent = sec.pillTitle || sec.title;
      btn.dataset.navKey = sec.id;
      btn.addEventListener('click', () => {
        document.getElementById(`section-${sec.id}`)?.scrollIntoView({ behavior: 'smooth' });
        this.setActivePill(sec.id);
      });
      this.pillContainer.appendChild(btn);
    });
  }

  _bindObservers() {
    const sectionEls = document.querySelectorAll('.project-section');

    // Visibility observer: fade in as soon as any part enters viewport,
    // fade back out once the entire section is completely off screen.
    const visibilityObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-active');
        } else {
          entry.target.classList.remove('is-active');
        }
      });
    }, { threshold: 0, rootMargin: '0px' });

    // Active-pill observer: tracks which section is primarily in view.
    const activeObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const secId = entry.target.dataset.sectionId;

        if (window.scrollY > 120) {
          if (this.activeSectionId && this.activeSectionId !== secId) {
            this.onSectionChange(secId);
          }
          this.activeSectionId = secId;
          this.setActivePill(secId);
        }
      });
    }, { threshold: 0.05, rootMargin: '-10% 0px -45% 0px' });

    sectionEls.forEach(el => {
      visibilityObserver.observe(el);
      activeObserver.observe(el);
    });


    const headerObserver = new IntersectionObserver((entries) => {
      const headerVisible = entries[0].isIntersecting;
      this.toTopBtn.classList.toggle('visible', !headerVisible);
      if (headerVisible && window.scrollY < 160) {
        this.activeSectionId = null;
        this.setActivePill('home');
      }
    }, { threshold: 0.35 });
    headerObserver.observe(this.headerEl);
  }

  _bindScrollVisibility() {
    const syncTopBtn = () => {
      const notAtTop = window.scrollY > 80;
      this.toTopBtn.classList.toggle('visible', notAtTop);
      if (!notAtTop) {
        this.activeSectionId = null;
        this.setActivePill('home');
      }
    };
    window.addEventListener('scroll', syncTopBtn, { passive: true });
    syncTopBtn();
  }

  _bindKeyboardAndTop() {
    this._bindScrollVisibility();
    window.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      if (!this.activeSectionId) return;
      const activeSection = document.getElementById(`section-${this.activeSectionId}`);
      if (!activeSection) return;
      const btn = activeSection.querySelector(e.key === 'ArrowRight' ? '.holo-arrow.next' : '.holo-arrow.prev');
      if (btn && !btn.disabled) btn.click();
    });

    this.toTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      this.setActivePill('home');
    });
  }
}
