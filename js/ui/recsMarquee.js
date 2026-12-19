/**
 * - Slowly auto-scrolls leftward in an infinite loop when content overflows.
 * - Supports click-and-drag on desktop and native tap-and-slide on touch devices.
 */
export function initRecommendationsMarquee(rootEl = document) {
  const containers = rootEl.querySelectorAll('[data-recs-infinite="true"]');

  containers.forEach((box) => {
    const group = box.querySelector('.recs-marquee-group');
    if (!group) return;

    let paused = false;
    let isDragging = false;
    let dragStartX = 0;
    let dragStartScroll = 0;
    let resumeTimer = null;
    let lastTime = null;
    const speedPxPerSec = 20;

    const pauseNow = (delayMs = 0) => {
      paused = true;
      if (resumeTimer) {
        clearTimeout(resumeTimer);
        resumeTimer = null;
      }
      if (delayMs > 0) {
        resumeTimer = setTimeout(() => {
          if (!isDragging) {
            paused = false;
            lastTime = performance.now();
          }
        }, delayMs);
      }
    };

    const resumeNow = () => {
      if (resumeTimer) {
        clearTimeout(resumeTimer);
        resumeTimer = null;
      }
      if (!isDragging) {
        paused = false;
        lastTime = performance.now();
      }
    };

    // Pause on hover (desktop)
    box.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'touch') pauseNow(0);
    });
    box.addEventListener('pointerleave', (e) => {
      if (e.pointerType !== 'touch' && !isDragging) resumeNow();
    });

    // Click-and-drag scrolling (desktop mouse)
    box.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'touch' || e.button !== 0) return;
      isDragging = true;
      dragStartX = e.clientX;
      dragStartScroll = box.scrollLeft;
      box.classList.add('is-dragging');
      box.setPointerCapture?.(e.pointerId);
      pauseNow(0);
    });

    box.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const dx = e.clientX - dragStartX;
      box.scrollLeft = dragStartScroll - dx;
      normalizeLoop();
    });

    const endDrag = (e) => {
      if (!isDragging) return;
      isDragging = false;
      box.classList.remove('is-dragging');
      if (e?.pointerId !== undefined) {
        box.releasePointerCapture?.(e.pointerId);
      }
      pauseNow(900);
    };

    box.addEventListener('pointerup', endDrag);
    box.addEventListener('pointercancel', endDrag);

    // Native touch tap-and-slide pause/resume
    box.addEventListener('touchstart', () => pauseNow(0), { passive: true });
    box.addEventListener('touchend', () => pauseNow(1400), { passive: true });
    box.addEventListener('wheel', () => pauseNow(1200), { passive: true });

    const normalizeLoop = () => {
      const loopWidth = group.scrollWidth;
      if (!loopWidth) return;
      if (box.scrollLeft >= loopWidth) {
        box.scrollLeft -= loopWidth;
      } else if (box.scrollLeft <= 0) {
        box.scrollLeft += loopWidth;
      }
    };

    box.addEventListener('scroll', normalizeLoop, { passive: true });

    const step = (now) => {
      if (lastTime === null) lastTime = now;
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const loopWidth = group.scrollWidth;
      if (!paused && !isDragging && loopWidth > 0 && box.scrollWidth > box.clientWidth) {
        box.scrollLeft += speedPxPerSec * dt;
        if (box.scrollLeft >= loopWidth) {
          box.scrollLeft -= loopWidth;
        }
      }

      requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  });
}
