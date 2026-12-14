/**
 * Single Responsibility: Manages an interaction block's slide transitions,
 * directional cross-fade for bottom info text, and touch swiping.
 */
export class InteractionCarousel {
  constructor(sectionEl, sectionData, { onSlideChange }) {
    this.sectionEl = sectionEl;
    this.data = sectionData;
    this.onSlideChange = onSlideChange || (() => {});
    this.currentIndex = 0;
    this.totalFrames = sectionData.media.length;

    this.shell = sectionEl.querySelector('.interaction-block');
    this.track = sectionEl.querySelector('.interaction-track');
    this.infoSlides = sectionEl.querySelectorAll('.info-slide');
    this.prevBtns = sectionEl.querySelectorAll('.prev');
    this.nextBtns = sectionEl.querySelectorAll('.next');
    this.dots = sectionEl.querySelectorAll('.dot-btn');
    this.frameLabel = sectionEl.querySelector('.frame-label');

    this._bindControls();
    this._bindTouchSwipe();
  }

  goTo(nextIdx) {
    const prevIdx = this.currentIndex;
    const clamped = Math.max(0, Math.min(this.totalFrames - 1, nextIdx));
    if (clamped === prevIdx) return;

    const dir = clamped > prevIdx ? 1 : -1;
    this.currentIndex = clamped;
    this.track.style.transform = `translateX(-${clamped * 100}%)`;

    if (this.data.progressInfo && this.infoSlides.length > 1) {
      this._crossFadeInfo(prevIdx, clamped, dir);
    }

    this.prevBtns.forEach(b => { b.disabled = clamped === 0; });
    this.nextBtns.forEach(b => { b.disabled = clamped === this.totalFrames - 1; });
    this.dots.forEach((d, i) => d.classList.toggle('active', i === clamped));

    if (this.frameLabel) {
      const num = String(clamped + 1).padStart(2, '0');
      const lbl = this.data.media[clamped]?.label || 'Media';
      this.frameLabel.textContent = `${num} / ${lbl}`;
    }

    this.onSlideChange();
  }

  _crossFadeInfo(prevIdx, nextIdx, dir) {
    const outgoing = this.infoSlides[prevIdx];
    const incoming = this.infoSlides[nextIdx];

    this.infoSlides.forEach((slide, i) => {
      if (i !== prevIdx && i !== nextIdx) {
        slide.classList.remove('is-active', 'exit-left', 'exit-right', 'prep-from-left', 'prep-from-right');
      }
    });

    if (outgoing) {
      outgoing.classList.remove('is-active', 'prep-from-left', 'prep-from-right', 'exit-left', 'exit-right');
      outgoing.classList.add(dir > 0 ? 'exit-left' : 'exit-right');
    }

    if (incoming) {
      incoming.classList.remove('is-active', 'exit-left', 'exit-right', 'prep-from-left', 'prep-from-right');
      incoming.classList.add(dir > 0 ? 'prep-from-right' : 'prep-from-left');
      void incoming.offsetWidth;
      incoming.classList.remove('prep-from-right', 'prep-from-left');
      incoming.classList.add('is-active');
    }
  }

  _bindControls() {
    this.prevBtns.forEach(b => b.addEventListener('click', () => this.goTo(this.currentIndex - 1)));
    this.nextBtns.forEach(b => b.addEventListener('click', () => this.goTo(this.currentIndex + 1)));
    this.dots.forEach((d, i) => d.addEventListener('click', () => this.goTo(i)));
  }

  _bindTouchSwipe() {
    if (this.totalFrames <= 1) return;
    let startX = 0;
    let startY = 0;
    let isHoriz = null;

    this.shell.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      isHoriz = null;
    }, { passive: true });

    this.shell.addEventListener('touchmove', (e) => {
      if (isHoriz === null) {
        const dx = Math.abs(e.touches[0].clientX - startX);
        const dy = Math.abs(e.touches[0].clientY - startY);
        if (dx > 14 || dy > 14) isHoriz = dx > dy;
      }
    }, { passive: true });

    this.shell.addEventListener('touchend', (e) => {
      if (!isHoriz) return;
      const deltaX = e.changedTouches[0].clientX - startX;
      if (Math.abs(deltaX) > 55) {
        this.goTo(this.currentIndex + (deltaX < 0 ? 1 : -1));
      }
    }, { passive: true });
  }
}
