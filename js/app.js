import { SECTIONS } from './data/portfolioData.js';
import { VideoManager } from './media/videoManager.js';
import { InteractionCarousel } from './ui/carousel.js';
import { renderSectionElement } from './ui/sectionRenderer.js';
import { PortfolioNavigation } from './ui/navigation.js';
import { initRecommendationsMarquee } from './ui/recsMarquee.js';

const isHttp = window.location.protocol === 'http:' || window.location.protocol === 'https:';
if (!isHttp) {
  document.getElementById('local-warning')?.classList.add('visible');
}

if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}
window.scrollTo(0, 0);

const videoManager = new VideoManager({ isHttp });
const timelineRoot = document.getElementById('timeline-root');

SECTIONS.forEach((sec) => {
  const sectionEl = renderSectionElement(sec, videoManager);
  timelineRoot.appendChild(sectionEl);

  if (sec.kind === 'project') {
    sectionEl.querySelectorAll('.video-frame').forEach(el => videoManager.wireFrame(el));

    new InteractionCarousel(sectionEl, sec, {
      onSlideChange: () => videoManager.stopAll()
    });
  }
});

new PortfolioNavigation({
  pillContainer: document.getElementById('project-pill-inner'),
  headerEl: document.getElementById('top'),
  toTopBtn: document.getElementById('to-top-btn'),
  sections: SECTIONS,
  onSectionChange: () => videoManager.stopAll()
});

initRecommendationsMarquee(timelineRoot);
